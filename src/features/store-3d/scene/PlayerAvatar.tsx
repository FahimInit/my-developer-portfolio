'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  findNearestInteractable,
  resolvePlayerPosition,
} from '@/features/store-3d/engine/collision';
import type { InputController } from '@/features/store-3d/engine/inputController';
import {
  INTERACTABLES,
  OBSTACLES,
  PLAYER_RADIUS,
  STORE_BOUNDS,
  getZoneLabel,
} from '@/features/store-3d/engine/storeLayout';
import { getContactShadowTexture } from '@/features/store-3d/scene/CanvasTextureFactory';
import { useStore3D } from '@/features/store-3d/store';

const WALK_SPEED = 5.6;

function lerpAngle(current: number, target: number, t: number): number {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * t;
}

export function PlayerAvatar({
  inputController,
}: {
  inputController: InputController;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const leftArmPivotRef = useRef<THREE.Group>(null);
  const rightArmPivotRef = useRef<THREE.Group>(null);
  const leftLegPivotRef = useRef<THREE.Group>(null);
  const rightLegPivotRef = useRef<THREE.Group>(null);
  const shadowTex = useMemo(() => getContactShadowTexture(), []);
  const initialSim = useMemo(() => {
    const { sim } = useStore3D.getState();
    return { x: sim.x, z: sim.z, rotY: sim.rotY };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useStore3D.getState();
    const { sim } = store;

    if (sim.teleportTo) {
      sim.x = sim.teleportTo.x;
      sim.z = sim.teleportTo.z;
      sim.rotY = sim.teleportTo.rotY;
      sim.speed = 0;
      sim.teleportTo = null;
    }

    let moveX = 0;
    let moveZ = 0;

    if (!store.activeModal) {
      const kb = inputController.getMoveVector();
      const stickX = sim.stickX;
      const stickZ = sim.stickZ;
      const stickLen = Math.hypot(stickX, stickZ);

      if (kb.x !== 0 || kb.z !== 0 || stickLen > 0.08) {
        sim.targetPath = [];
        sim.pendingStationId = null;
        sim.walkMarker = null;

        const rawX = kb.x + stickX;
        const rawZ = kb.z + stickZ;
        const mag = Math.hypot(rawX, rawZ);
        if (mag > 1) {
          moveX = rawX / mag;
          moveZ = rawZ / mag;
        } else {
          moveX = rawX;
          moveZ = rawZ;
        }
      } else if (sim.targetPath.length > 0) {
        const nextWp = sim.targetPath[0];
        if (nextWp) {
          const dx = nextWp.x - sim.x;
          const dz = nextWp.z - sim.z;
          const dist = Math.hypot(dx, dz);

          if (dist < 0.22) {
            sim.targetPath.shift();
            if (sim.targetPath.length === 0) {
              sim.walkMarker = null;
              if (sim.pendingStationId) {
                const pendingId = sim.pendingStationId;
                sim.pendingStationId = null;
                store.openStationModal(pendingId);
              }
            }
          } else {
            moveX = dx / dist;
            moveZ = dz / dist;
          }
        }
      }
    }

    const moveMag = Math.hypot(moveX, moveZ);
    if (moveMag > 0.01) {
      const nextX = sim.x + moveX * WALK_SPEED * dt;
      const nextZ = sim.z + moveZ * WALK_SPEED * dt;
      const resolved = resolvePlayerPosition(
        nextX,
        nextZ,
        PLAYER_RADIUS,
        OBSTACLES,
        STORE_BOUNDS
      );
      sim.x = resolved.x;
      sim.z = resolved.z;
      sim.speed = WALK_SPEED * Math.min(1, moveMag);

      const targetYaw = Math.atan2(moveX, moveZ);
      sim.rotY = lerpAngle(sim.rotY, targetYaw, Math.min(1, dt * 12));
    } else {
      sim.speed = 0;
    }

    if (rootRef.current) {
      rootRef.current.position.set(sim.x, 0, sim.z);
    }

    if (bodyRef.current) {
      bodyRef.current.rotation.y = sim.rotY;
      const bob =
        sim.speed > 0.2 ? Math.abs(Math.sin(state.clock.elapsedTime * 10.5)) * 0.04 : 0;
      bodyRef.current.position.y = bob;
    }

    const swing =
      sim.speed > 0.2 ? Math.sin(state.clock.elapsedTime * 10.5) * 0.5 : 0;
    if (leftArmPivotRef.current) leftArmPivotRef.current.rotation.x = swing;
    if (rightArmPivotRef.current) rightArmPivotRef.current.rotation.x = -swing;
    if (leftLegPivotRef.current) leftLegPivotRef.current.rotation.x = -swing * 0.9;
    if (rightLegPivotRef.current) rightLegPivotRef.current.rotation.x = swing * 0.9;

    const nearest = findNearestInteractable(sim.x, sim.z, INTERACTABLES);
    const nextStationId = nearest ? nearest.station.id : null;
    if (store.nearbyStationId !== nextStationId) {
      store.setNearbyStation(nextStationId);
    }

    const nextZone = getZoneLabel(sim.x, sim.z);
    if (store.activeZone !== nextZone) {
      store.setActiveZone(nextZone);
    }
  });

  return (
    <group ref={rootRef} position={[initialSim.x, 0, initialSim.z]}>
      {/* Soft ground contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <planeGeometry args={[1.25, 1.25]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>

      {/* Stylized humanoid shopper (Roblox-inspired clean proportions, muted everyday wardrobe) */}
      <group ref={bodyRef} rotation={[0, initialSim.rotY, 0]}>
        {/* Left Leg (hip-pivoted at y=0.56) */}
        <group ref={leftLegPivotRef} position={[-0.12, 0.56, 0]}>
          <mesh position={[0, -0.23, 0]}>
            <boxGeometry args={[0.16, 0.46, 0.17]} />
            <meshStandardMaterial color="#2d3748" roughness={0.75} />
          </mesh>
          <mesh position={[0, -0.49, 0.03]}>
            <boxGeometry args={[0.17, 0.09, 0.24]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.44, 0.01]}>
            <boxGeometry args={[0.165, 0.05, 0.2]} />
            <meshStandardMaterial color="#475569" roughness={0.6} />
          </mesh>
        </group>

        {/* Right Leg (hip-pivoted at y=0.56) */}
        <group ref={rightLegPivotRef} position={[0.12, 0.56, 0]}>
          <mesh position={[0, -0.23, 0]}>
            <boxGeometry args={[0.16, 0.46, 0.17]} />
            <meshStandardMaterial color="#2d3748" roughness={0.75} />
          </mesh>
          <mesh position={[0, -0.49, 0.03]}>
            <boxGeometry args={[0.17, 0.09, 0.24]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.44, 0.01]}>
            <boxGeometry args={[0.165, 0.05, 0.2]} />
            <meshStandardMaterial color="#475569" roughness={0.6} />
          </mesh>
        </group>

        {/* Torso: relaxed muted slate-blue overshirt + white crew-neck collar */}
        <mesh position={[0, 0.84, 0]}>
          <boxGeometry args={[0.46, 0.56, 0.24]} />
          <meshStandardMaterial color="#475c7a" roughness={0.68} />
        </mesh>
        <mesh position={[0, 1.1, 0.03]}>
          <boxGeometry args={[0.2, 0.07, 0.18]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.6} />
        </mesh>

        {/* Minimalist muted-olive daypack on back (-Z) */}
        <mesh position={[0, 0.86, -0.17]}>
          <boxGeometry args={[0.34, 0.42, 0.12]} />
          <meshStandardMaterial color="#3f4a45" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.8, -0.235]}>
          <boxGeometry args={[0.26, 0.18, 0.02]} />
          <meshStandardMaterial color="#526059" roughness={0.75} />
        </mesh>

        {/* Left Arm (shoulder-pivoted at y=1.08) */}
        <group ref={leftArmPivotRef} position={[-0.31, 1.08, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <boxGeometry args={[0.14, 0.4, 0.15]} />
            <meshStandardMaterial color="#475c7a" roughness={0.68} />
          </mesh>
          <mesh position={[0, -0.45, 0]}>
            <boxGeometry args={[0.12, 0.11, 0.12]} />
            <meshStandardMaterial color="#e8be9e" roughness={0.6} />
          </mesh>
        </group>

        {/* Right Arm (shoulder-pivoted at y=1.08) */}
        <group ref={rightArmPivotRef} position={[0.31, 1.08, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <boxGeometry args={[0.14, 0.4, 0.15]} />
            <meshStandardMaterial color="#475c7a" roughness={0.68} />
          </mesh>
          <mesh position={[0, -0.45, 0]}>
            <boxGeometry args={[0.12, 0.11, 0.12]} />
            <meshStandardMaterial color="#e8be9e" roughness={0.6} />
          </mesh>
        </group>

        {/* Neck */}
        <mesh position={[0, 1.15, 0]}>
          <cylinderGeometry args={[0.075, 0.085, 0.1, 12]} />
          <meshStandardMaterial color="#e8be9e" roughness={0.6} />
        </mesh>

        {/* Smooth stylized cylindrical head (classic Roblox-inspired silhouette) */}
        <mesh position={[0, 1.35, 0]}>
          <cylinderGeometry args={[0.175, 0.165, 0.33, 18]} />
          <meshStandardMaterial color="#e8be9e" roughness={0.58} />
        </mesh>

        {/* Sculpted dark hair cap + back hair + subtle side fringe */}
        <mesh position={[0, 1.5, -0.01]}>
          <cylinderGeometry args={[0.185, 0.18, 0.11, 18]} />
          <meshStandardMaterial color="#26211e" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.38, -0.09]}>
          <boxGeometry args={[0.34, 0.24, 0.19]} />
          <meshStandardMaterial color="#26211e" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.46, 0.13]}>
          <boxGeometry args={[0.28, 0.06, 0.09]} />
          <meshStandardMaterial color="#26211e" roughness={0.85} />
        </mesh>

        {/* Crisp minimalist eyes & eyebrows (+Z face) */}
        <mesh position={[-0.06, 1.36, 0.162]}>
          <boxGeometry args={[0.032, 0.048, 0.02]} />
          <meshBasicMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0.06, 1.36, 0.162]}>
          <boxGeometry args={[0.032, 0.048, 0.02]} />
          <meshBasicMaterial color="#1e293b" />
        </mesh>
        <mesh position={[-0.06, 1.41, 0.162]}>
          <boxGeometry args={[0.048, 0.015, 0.02]} />
          <meshBasicMaterial color="#26211e" />
        </mesh>
        <mesh position={[0.06, 1.41, 0.162]}>
          <boxGeometry args={[0.048, 0.015, 0.02]} />
          <meshBasicMaterial color="#26211e" />
        </mesh>
      </group>
    </group>
  );
}
