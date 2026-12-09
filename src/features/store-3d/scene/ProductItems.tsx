'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { PROJECTS, TECH_STACK } from '@/data/portfolio-catalog';
import {
  INTERACTABLES,
  type InteractableStation,
} from '@/features/store-3d/engine/storeLayout';
import {
  getCounterSignTexture,
  getKioskScreenTexture,
  getProductBoxTexture,
  getSignTexture,
  getTechPanelTexture,
} from '@/features/store-3d/scene/CanvasTextureFactory';
import { useStore3D } from '@/features/store-3d/store';

function handleStationSelect(station: InteractableStation): void {
  const state = useStore3D.getState();
  const dist = Math.hypot(
    state.sim.x - station.position.x,
    state.sim.z - station.position.z
  );

  if (dist <= station.interactRadius + 0.35) {
    state.openStationModal(station.id);
  } else {
    state.walkTo(station.standPoint.x, station.standPoint.z, station.id);
  }
}

function ProjectBoxMesh({
  station,
  isLatest,
}: {
  station: InteractableStation;
  isLatest: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const stripRef = useRef<THREE.Mesh>(null);
  const setHoveredStation = useStore3D((s) => s.setHoveredStation);

  const project = PROJECTS.find((p) => p.id === station.projectId);
  const boxTex = useMemo(
    () => (project ? getProductBoxTexture(project, isLatest) : null),
    [project, isLatest]
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const { nearbyStationId, hoveredStationId } = useStore3D.getState();
    const active = hoveredStationId === station.id || nearbyStationId === station.id;

    if (groupRef.current) {
      const targetY = station.position.y + (active ? 0.07 : 0);
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * Math.min(1, dt * 10);
    }

    if (stripRef.current) {
      const mat = stripRef.current.material as THREE.MeshBasicMaterial;
      mat.color.set(active ? '#d97706' : isLatest ? '#92400e' : '#334155');
    }
  });

  if (!project || !boxTex) return null;

  const onPointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    setHoveredStation(station.id);
  };

  const onPointerOut = () => {
    document.body.style.cursor = 'auto';
    if (useStore3D.getState().hoveredStationId === station.id) {
      setHoveredStation(null);
    }
  };

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    handleStationSelect(station);
  };

  return (
    <group
      ref={groupRef}
      position={[station.position.x, station.position.y, station.position.z]}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      onClick={onClick}
    >
      {/* Product carton body */}
      <mesh>
        <boxGeometry args={[0.96, 0.62, 0.56]} />
        <meshStandardMaterial color="#1f2531" roughness={0.55} metalness={0.25} />
      </mesh>

      {/* Crisp product label on front (+Z) face */}
      <mesh position={[0, 0, 0.285]}>
        <planeGeometry args={[0.9, 0.56]} />
        <meshBasicMaterial map={boxTex} />
      </mesh>

      {/* Subtle amber/slate base highlight bar */}
      <mesh ref={stripRef} position={[0, -0.34, 0.26]}>
        <boxGeometry args={[0.92, 0.035, 0.08]} />
        <meshBasicMaterial color={isLatest ? '#d97706' : '#334155'} />
      </mesh>
    </group>
  );
}

function TechBayCabinet({ station }: { station: InteractableStation }) {
  const frameRef = useRef<THREE.Mesh>(null);
  const setHoveredStation = useStore3D((s) => s.setHoveredStation);

  const skillIdx = station.skillGroupIndex ?? 0;
  const group = TECH_STACK[skillIdx];
  const panelTex = useMemo(
    () => (group ? getTechPanelTexture(group, skillIdx) : null),
    [group, skillIdx]
  );

  useFrame(() => {
    if (!frameRef.current) return;
    const { nearbyStationId, hoveredStationId } = useStore3D.getState();
    const active = hoveredStationId === station.id || nearbyStationId === station.id;
    const mat = frameRef.current.material as THREE.MeshBasicMaterial;
    mat.color.set(active ? '#d97706' : '#475569');
  });

  if (!group || !panelTex) return null;

  return (
    <group
      position={[station.position.x, 1.55, -8.35]}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        setHoveredStation(station.id);
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
        if (useStore3D.getState().hoveredStationId === station.id) {
          setHoveredStation(null);
        }
      }}
      onClick={(e) => {
        e.stopPropagation();
        handleStationSelect(station);
      }}
    >
      {/* Cold-storage cabinet surround */}
      <mesh>
        <boxGeometry args={[4.6, 2.7, 0.45]} />
        <meshStandardMaterial color="#1a1f29" roughness={0.5} metalness={0.5} />
      </mesh>

      {/* Backlit skills graphic */}
      <mesh position={[0, 0.05, 0.235]}>
        <planeGeometry args={[4.3, 2.3]} />
        <meshBasicMaterial map={panelTex} />
      </mesh>

      {/* Active highlight strip */}
      <mesh ref={frameRef} position={[0, -1.26, 0.24]}>
        <boxGeometry args={[4.3, 0.05, 0.05]} />
        <meshBasicMaterial color="#475569" />
      </mesh>
    </group>
  );
}

export function ProductItems() {
  const walkRingRef = useRef<THREE.Mesh>(null);
  const setHoveredStation = useStore3D((s) => s.setHoveredStation);

  const aisle1Sign = useMemo(
    () => getSignTexture('AISLE 01', 'SAAS & PLATFORMS', '#64748b'),
    []
  );
  const aisle2Sign = useMemo(
    () => getSignTexture('AISLE 02', 'WEB & LMS APPS', '#d97706'),
    []
  );
  const kioskTex = useMemo(() => getKioskScreenTexture(), []);
  const aboutSignTex = useMemo(
    () => getCounterSignTexture('WEST COUNTER', 'ABOUT FAHIM', 'Experience & Education'),
    []
  );
  const checkoutSignTex = useMemo(
    () => getCounterSignTexture('EAST COUNTER', 'CHECKOUT', 'Start Project / Print Receipt'),
    []
  );

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  useFrame((state) => {
    const ring = walkRingRef.current;
    if (!ring) return;
    const marker = useStore3D.getState().sim.walkMarker;
    const now = performance.now();

    if (marker && now < marker.expiresAt) {
      ring.visible = true;
      ring.position.set(marker.x, 0.025, marker.z);
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 7) * 0.12;
      ring.scale.set(pulse, pulse, 1);
    } else {
      ring.visible = false;
    }
  });

  const projectStations = INTERACTABLES.filter((s) => s.type === 'project');
  const skillStations = INTERACTABLES.filter((s) => s.type === 'skills');
  const directoryStation = INTERACTABLES.find((s) => s.type === 'directory');
  const aboutStation = INTERACTABLES.find((s) => s.type === 'about');
  const checkoutStation = INTERACTABLES.find((s) => s.type === 'checkout');

  const bindHover = (station: InteractableStation) => ({
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      document.body.style.cursor = 'pointer';
      setHoveredStation(station.id);
    },
    onPointerOut: () => {
      document.body.style.cursor = 'auto';
      if (useStore3D.getState().hoveredStationId === station.id) {
        setHoveredStation(null);
      }
    },
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      handleStationSelect(station);
    },
  });

  return (
    <group>
      {/* Overhead Aisle Signs */}
      <mesh position={[-4.2, 2.75, -0.5]}>
        <boxGeometry args={[3.4, 0.85, 0.08]} />
        <meshStandardMaterial color="#1f2530" roughness={0.5} />
      </mesh>
      <mesh position={[-4.2, 2.75, -0.45]}>
        <planeGeometry args={[3.25, 0.78]} />
        <meshBasicMaterial map={aisle1Sign} />
      </mesh>

      <mesh position={[4.2, 2.75, -0.5]}>
        <boxGeometry args={[3.4, 0.85, 0.08]} />
        <meshStandardMaterial color="#1f2530" roughness={0.5} />
      </mesh>
      <mesh position={[4.2, 2.75, -0.45]}>
        <planeGeometry args={[3.25, 0.78]} />
        <meshBasicMaterial map={aisle2Sign} />
      </mesh>

      {/* Project Product Boxes */}
      {projectStations.map((station) => (
        <ProjectBoxMesh
          key={station.id}
          station={station}
          isLatest={station.projectId === PROJECTS[0]?.id}
        />
      ))}

      {/* Tech Stack Wall Cabinets */}
      {skillStations.map((station) => (
        <TechBayCabinet key={station.id} station={station} />
      ))}

      {/* Entrance Directory Kiosk */}
      {directoryStation && (
        <group position={[-3.5, 0, 6.4]} {...bindHover(directoryStation)}>
          <mesh position={[0, 0.65, 0]}>
            <boxGeometry args={[1.1, 1.3, 0.7]} />
            <meshStandardMaterial color="#232934" roughness={0.45} metalness={0.55} />
          </mesh>
          <mesh position={[0, 1.48, 0]} rotation={[-0.25, 0.4, 0]}>
            <boxGeometry args={[1.25, 0.92, 0.08]} />
            <meshStandardMaterial color="#181d26" roughness={0.4} metalness={0.6} />
          </mesh>
          <mesh position={[0.02, 1.48, 0.045]} rotation={[-0.25, 0.4, 0]}>
            <planeGeometry args={[1.15, 0.84]} />
            <meshBasicMaterial map={kioskTex} />
          </mesh>
        </group>
      )}

      {/* West Wall: About / Experience Counter */}
      {aboutStation && (
        <group position={[-9.6, 0, 3.4]} {...bindHover(aboutStation)}>
          <mesh position={[0, 0.52, 0]}>
            <boxGeometry args={[1.4, 1.04, 3.6]} />
            <meshStandardMaterial color="#212733" roughness={0.65} metalness={0.3} />
          </mesh>
          {/* Counter top */}
          <mesh position={[0.05, 1.08, 0]}>
            <boxGeometry args={[1.55, 0.08, 3.7]} />
            <meshStandardMaterial color="#2f3848" roughness={0.4} metalness={0.5} />
          </mesh>
          {/* Sign panel facing store center (+X) */}
          <mesh position={[0.72, 0.56, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[2.6, 0.88]} />
            <meshBasicMaterial map={aboutSignTex} />
          </mesh>
          {/* Accent indicator strip */}
          <mesh position={[0.72, 1.02, 0]}>
            <boxGeometry args={[0.04, 0.04, 3.4]} />
            <meshBasicMaterial color="#64748b" />
          </mesh>
        </group>
      )}

      {/* East Wall: Checkout & Receipt Counter */}
      {checkoutStation && (
        <group position={[9.5, 0, 3.8]} {...bindHover(checkoutStation)}>
          {/* Main counter */}
          <mesh position={[0, 0.52, 0]}>
            <boxGeometry args={[1.6, 1.04, 4.0]} />
            <meshStandardMaterial color="#212733" roughness={0.65} metalness={0.3} />
          </mesh>
          <mesh position={[-0.05, 1.08, 0]}>
            <boxGeometry args={[1.75, 0.08, 4.1]} />
            <meshStandardMaterial color="#2f3848" roughness={0.4} metalness={0.5} />
          </mesh>
          {/* POS Terminal & Receipt Dispenser */}
          <mesh position={[-0.2, 1.38, -0.5]} rotation={[0, -Math.PI / 2, 0]}>
            <boxGeometry args={[0.68, 0.48, 0.06]} />
            <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.7} />
          </mesh>
          <mesh position={[-0.24, 1.38, -0.5]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[0.6, 0.4]} />
            <meshBasicMaterial color="#d97706" />
          </mesh>
          <mesh position={[-0.18, 1.24, 0.55]}>
            <cylinderGeometry args={[0.1, 0.1, 0.24, 12]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.8} />
          </mesh>
          {/* Sign panel facing store center (-X) */}
          <mesh position={[-0.82, 0.56, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[2.8, 0.92]} />
            <meshBasicMaterial map={checkoutSignTex} />
          </mesh>
          {/* Amber checkout accent strip */}
          <mesh position={[-0.82, 1.02, 0]}>
            <boxGeometry args={[0.04, 0.045, 3.8]} />
            <meshBasicMaterial color="#d97706" />
          </mesh>
        </group>
      )}

      {/* Click-to-Move Floor Target Marker */}
      <mesh
        ref={walkRingRef}
        visible={false}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.025, 0]}
      >
        <ringGeometry args={[0.24, 0.34, 24]} />
        <meshBasicMaterial color="#d97706" transparent opacity={0.85} />
      </mesh>
    </group>
  );
}
