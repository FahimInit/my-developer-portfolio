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
  getPosScreenTexture,
  getProductBoxTexture,
  getSignTexture,
  getTechPanelTexture,
  getWoodSlatTexture,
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
      const targetY = station.position.y + 0.08 + (active ? 0.08 : 0);
      groupRef.current.position.y +=
        (targetY - groupRef.current.position.y) * Math.min(1, dt * 10);
    }

    if (stripRef.current) {
      const mat = stripRef.current.material as THREE.MeshBasicMaterial;
      mat.color.set(active ? '#f59e0b' : isLatest ? '#d97706' : '#475569');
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
      position={[station.position.x, station.position.y + 0.08, station.position.z]}
      rotation={[-0.1, 0, 0]}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      onClick={onClick}
    >
      {/* Large readable display carton */}
      <mesh>
        <boxGeometry args={[1.26, 0.8, 0.62]} />
        <meshStandardMaterial color="#1f2531" roughness={0.55} metalness={0.25} />
      </mesh>

      {/* High-contrast 768px product label facing south (+Z) */}
      <mesh position={[0, 0, 0.315]}>
        <planeGeometry args={[1.18, 0.74]} />
        <meshBasicMaterial map={boxTex} />
      </mesh>

      {/* Shelf-edge highlight strip */}
      <mesh ref={stripRef} position={[0, -0.43, 0.28]}>
        <boxGeometry args={[1.2, 0.04, 0.08]} />
        <meshBasicMaterial color={isLatest ? '#d97706' : '#475569'} />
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
    mat.color.set(active ? '#f59e0b' : '#475569');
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
      <mesh>
        <boxGeometry args={[4.6, 2.7, 0.45]} />
        <meshStandardMaterial color="#1a1f29" roughness={0.5} metalness={0.5} />
      </mesh>

      <mesh position={[0, 0.05, 0.235]}>
        <planeGeometry args={[4.3, 2.3]} />
        <meshBasicMaterial map={panelTex} />
      </mesh>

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
    () => getSignTexture('AISLE 01', 'SAAS & PLATFORMS', '#94a3b8'),
    []
  );
  const aisle2Sign = useMemo(
    () => getSignTexture('AISLE 02', 'WEB & LMS APPS', '#d97706'),
    []
  );
  const kioskTex = useMemo(() => getKioskScreenTexture(), []);
  const woodTex = useMemo(() => getWoodSlatTexture(), []);
  const posScreenTex = useMemo(() => getPosScreenTexture(), []);
  const cashLaneSignTex = useMemo(
    () => getSignTexture('LANE 01', 'CASH COUNTER', '#d97706'),
    []
  );
  const aboutSignTex = useMemo(
    () => getCounterSignTexture('WEST COUNTER', 'ABOUT FAHIM', 'Experience & Education'),
    []
  );
  const checkoutSignTex = useMemo(
    () => getCounterSignTexture('CASH COUNTER', 'CHECKOUT & POS', 'Estimate / Print Receipt'),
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
      <mesh position={[-4.2, 2.78, -0.5]}>
        <boxGeometry args={[3.5, 0.9, 0.08]} />
        <meshStandardMaterial color="#1f2530" roughness={0.5} />
      </mesh>
      <mesh position={[-4.2, 2.78, -0.45]}>
        <planeGeometry args={[3.35, 0.82]} />
        <meshBasicMaterial map={aisle1Sign} />
      </mesh>

      <mesh position={[4.2, 2.78, -0.5]}>
        <boxGeometry args={[3.5, 0.9, 0.08]} />
        <meshStandardMaterial color="#1f2530" roughness={0.5} />
      </mesh>
      <mesh position={[4.2, 2.78, -0.45]}>
        <planeGeometry args={[3.35, 0.82]} />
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
            <boxGeometry args={[1.3, 0.95, 0.08]} />
            <meshStandardMaterial color="#181d26" roughness={0.4} metalness={0.6} />
          </mesh>
          <mesh position={[0.02, 1.48, 0.045]} rotation={[-0.25, 0.4, 0]}>
            <planeGeometry args={[1.2, 0.86]} />
            <meshBasicMaterial map={kioskTex} />
          </mesh>
        </group>
      )}

      {/* West Wall: About / Experience Counter */}
      {aboutStation && (
        <group position={[-9.6, 0, 3.4]} {...bindHover(aboutStation)}>
          <mesh position={[0, 0.52, 0]}>
            <boxGeometry args={[1.4, 1.04, 3.6]} />
            <meshStandardMaterial map={woodTex} roughness={0.75} />
          </mesh>
          <mesh position={[0.05, 1.08, 0]}>
            <boxGeometry args={[1.55, 0.08, 3.7]} />
            <meshStandardMaterial color="#2f3848" roughness={0.4} metalness={0.5} />
          </mesh>
          <mesh position={[0.72, 0.56, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[2.6, 0.88]} />
            <meshBasicMaterial map={aboutSignTex} />
          </mesh>
          <mesh position={[0.72, 1.02, 0]}>
            <boxGeometry args={[0.04, 0.04, 3.4]} />
            <meshBasicMaterial color="#64748b" />
          </mesh>
        </group>
      )}

      {/* East Wall: Realistic Supermarket Cash Counter & Checkout Lane */}
      {checkoutStation && (
        <group position={[9.2, 0, 3.8]} {...bindHover(checkoutStation)}>
          {/* Main L-shaped counter base */}
          <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[1.8, 1.0, 4.4]} />
            <meshStandardMaterial map={woodTex} roughness={0.75} />
          </mesh>
          {/* Steel floor plinth */}
          <mesh position={[-0.02, 0.08, 0]}>
            <boxGeometry args={[1.86, 0.16, 4.46]} />
            <meshStandardMaterial color="#1f2531" roughness={0.5} metalness={0.5} />
          </mesh>
          {/* Brushed counter surface */}
          <mesh position={[-0.04, 1.04, 0]}>
            <boxGeometry args={[1.92, 0.08, 4.5]} />
            <meshStandardMaterial color="#2d3646" roughness={0.38} metalness={0.55} />
          </mesh>

          {/* Conveyor belt on south end of counter */}
          <mesh position={[-0.36, 1.095, 0.95]}>
            <boxGeometry args={[0.88, 0.03, 1.85]} />
            <meshStandardMaterial color="#0f1217" roughness={0.9} />
          </mesh>
          <mesh position={[-0.36, 1.115, 0.05]}>
            <boxGeometry args={[0.88, 0.03, 0.06]} />
            <meshStandardMaterial color="#64748b" roughness={0.35} metalness={0.8} />
          </mesh>

          {/* Recessed Barcode Scanner Glass Pad + Amber Laser Line */}
          <mesh position={[-0.36, 1.095, -0.2]}>
            <boxGeometry args={[0.56, 0.03, 0.48]} />
            <meshStandardMaterial color="#1e293b" roughness={0.2} metalness={0.8} />
          </mesh>
          <mesh position={[-0.36, 1.115, -0.2]}>
            <boxGeometry args={[0.42, 0.01, 0.03]} />
            <meshBasicMaterial color="#f59e0b" />
          </mesh>

          {/* Metallic Cash Register Drawer */}
          <mesh position={[0.18, 1.15, -0.75]}>
            <boxGeometry args={[0.68, 0.14, 0.62]} />
            <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.65} />
          </mesh>

          {/* Dual-Screen POS Monitor */}
          <mesh position={[0.14, 1.48, -0.75]} rotation={[0, -Math.PI / 2, 0]}>
            <boxGeometry args={[0.84, 0.54, 0.06]} />
            <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.7} />
          </mesh>
          <mesh position={[0.1, 1.48, -0.75]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[0.76, 0.46]} />
            <meshBasicMaterial map={posScreenTex} />
          </mesh>

          {/* Card Payment Terminal on Stand */}
          <mesh position={[-0.56, 1.24, -0.82]} rotation={[0.35, -0.6, 0]}>
            <boxGeometry args={[0.18, 0.28, 0.08]} />
            <meshStandardMaterial color="#181e28" roughness={0.4} metalness={0.6} />
          </mesh>
          <mesh position={[-0.58, 1.27, -0.82]} rotation={[0.35, -0.6, 0]}>
            <boxGeometry args={[0.14, 0.12, 0.09]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>

          {/* Thermal Receipt Printer + Protruding Paper Strip */}
          <mesh position={[0.18, 1.18, -1.35]}>
            <boxGeometry args={[0.32, 0.2, 0.32]} />
            <meshStandardMaterial color="#1e2430" roughness={0.5} />
          </mesh>
          <mesh position={[0.04, 1.32, -1.35]} rotation={[0, 0, 0.25]}>
            <boxGeometry args={[0.02, 0.24, 0.16]} />
            <meshBasicMaterial color="#f1f5f9" />
          </mesh>

          {/* Front Impulse Display Rack */}
          <mesh position={[-0.98, 0.48, 1.35]}>
            <boxGeometry args={[0.24, 0.72, 1.1]} />
            <meshStandardMaterial color="#252c38" roughness={0.6} />
          </mesh>
          {[-0.3, 0, 0.3].map((dz, idx) => (
            <mesh key={`imp-${idx}`} position={[-0.98, 0.9, 1.35 + dz]}>
              <boxGeometry args={[0.16, 0.18, 0.22]} />
              <meshStandardMaterial
                color={idx === 1 ? '#d97706' : '#475569'}
                roughness={0.5}
              />
            </mesh>
          ))}

          {/* Sign panel facing store center (-X) */}
          <mesh position={[-0.92, 0.54, -0.35]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[2.5, 0.84]} />
            <meshBasicMaterial map={checkoutSignTex} />
          </mesh>

          {/* Amber checkout edge accent */}
          <mesh position={[-0.93, 1.0, 0]}>
            <boxGeometry args={[0.04, 0.045, 4.35]} />
            <meshBasicMaterial color="#d97706" />
          </mesh>

          {/* Overhead Illuminated Lane 01 Sign & Beacon */}
          <mesh position={[-0.1, 2.85, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <boxGeometry args={[2.8, 0.78, 0.08]} />
            <meshStandardMaterial color="#181d26" roughness={0.45} />
          </mesh>
          <mesh position={[-0.15, 2.85, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[2.65, 0.7]} />
            <meshBasicMaterial map={cashLaneSignTex} />
          </mesh>
          <mesh position={[-0.1, 3.4, 0]}>
            <boxGeometry args={[0.24, 0.24, 0.24]} />
            <meshBasicMaterial color="#d97706" />
          </mesh>

          {/* Minimalist Cashier Attendant standing behind counter facing West */}
          <group position={[1.15, 0, -0.45]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh position={[0, 0.82, 0]}>
              <boxGeometry args={[0.42, 0.56, 0.24]} />
              <meshStandardMaterial color="#27303f" roughness={0.55} />
            </mesh>
            {/* Amber apron front */}
            <mesh position={[0, 0.76, 0.125]}>
              <boxGeometry args={[0.32, 0.44, 0.02]} />
              <meshStandardMaterial color="#b45309" roughness={0.7} />
            </mesh>
            <mesh position={[0, 1.26, 0]}>
              <boxGeometry args={[0.28, 0.28, 0.26]} />
              <meshStandardMaterial color="#64748b" roughness={0.45} />
            </mesh>
            <mesh position={[0, 1.42, 0.02]}>
              <boxGeometry args={[0.3, 0.06, 0.3]} />
              <meshStandardMaterial color="#1e293b" roughness={0.6} />
            </mesh>
          </group>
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
