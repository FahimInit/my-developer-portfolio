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
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const shadowTex = useMemo(() => getContactShadowTexture(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useStore3D.getState();
    const { sim } = store;

    // 1. Instant fast-travel teleport
    if (sim.teleportTo) {
      sim.x = sim.teleportTo.x;
      sim.z = sim.teleportTo.z;
      sim.rotY = sim.teleportTo.rotY;
      sim.speed = 0;
      sim.teleportTo = null;
    }

    // Pause movement while a modal is open
    let moveX = 0;
    let moveZ = 0;

    if (!store.activeModal) {
      const kb = inputController.getMoveVector();
      const stickX = sim.stickX;
      const stickZ = sim.stickZ;
      const stickLen = Math.hypot(stickX, stickZ);

      if (kb.x !== 0 || kb.z !== 0 || stickLen > 0.08) {
        // Manual steering cancels any active click-to-move path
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

    // 2. Apply transform & procedural walking motion directly via refs (0 React re-renders)
    if (rootRef.current) {
      rootRef.current.position.set(sim.x, 0, sim.z);
    }

    if (bodyRef.current) {
      bodyRef.current.rotation.y = sim.rotY;
      const bob =
        sim.speed > 0.2 ? Math.abs(Math.sin(state.clock.elapsedTime * 11)) * 0.045 : 0;
      bodyRef.current.position.y = bob;
    }

    const swing =
      sim.speed > 0.2 ? Math.sin(state.clock.elapsedTime * 11) * 0.48 : 0;
    if (leftArmRef.current) leftArmRef.current.rotation.x = swing;
    if (rightArmRef.current) rightArmRef.current.rotation.x = -swing;
    if (leftLegRef.current) leftLegRef.current.rotation.x = -swing * 0.85;
    if (rightLegRef.current) rightLegRef.current.rotation.x = swing * 0.85;

    // 3. Discrete proximity & zone updates (only call store setters on actual change)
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
    <group ref={rootRef} position={[0, 0, 6.8]}>
      {/* Ground contact shadow disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <planeGeometry args={[1.25, 1.25]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>

      {/* Architectural minimalist avatar */}
      <group ref={bodyRef}>
        {/* Legs */}
        <mesh ref={leftLegRef} position={[-0.11, 0.28, 0]}>
          <boxGeometry args={[0.13, 0.54, 0.14]} />
          <meshStandardMaterial color="#1f2531" roughness={0.7} />
        </mesh>
        <mesh ref={rightLegRef} position={[0.11, 0.28, 0]}>
          <boxGeometry args={[0.13, 0.54, 0.14]} />
          <meshStandardMaterial color="#1f2531" roughness={0.7} />
        </mesh>

        {/* Torso */}
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[0.42, 0.54, 0.24]} />
          <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.35} />
        </mesh>

        {/* Arms */}
        <mesh ref={leftArmRef} position={[-0.29, 0.78, 0]}>
          <boxGeometry args={[0.11, 0.46, 0.12]} />
          <meshStandardMaterial color="#27303f" roughness={0.6} />
        </mesh>
        <mesh ref={rightArmRef} position={[0.29, 0.78, 0]}>
          <boxGeometry args={[0.11, 0.46, 0.12]} />
          <meshStandardMaterial color="#27303f" roughness={0.6} />
        </mesh>

        {/* Head */}
        <mesh position={[0, 1.24, 0]}>
          <boxGeometry args={[0.3, 0.3, 0.28]} />
          <meshStandardMaterial color="#64748b" roughness={0.4} metalness={0.3} />
        </mesh>

        {/* Amber directional visor strip (shows facing direction clearly) */}
        <mesh position={[0, 1.25, 0.145]}>
          <boxGeometry args={[0.22, 0.06, 0.02]} />
          <meshBasicMaterial color="#d97706" />
        </mesh>
      </group>
    </group>
  );
}
