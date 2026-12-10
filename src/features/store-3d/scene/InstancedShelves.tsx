'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getFloorMatTexture,
  getFloorTileTexture,
  getSignTexture,
  getWoodSlatTexture,
} from '@/features/store-3d/scene/CanvasTextureFactory';
import { useStore3D } from '@/features/store-3d/store';

interface TransformSpec {
  pos: [number, number, number];
  scale?: [number, number, number];
  color?: string;
}

function applyTransforms(
  mesh: THREE.InstancedMesh | null,
  items: TransformSpec[]
): void {
  if (!mesh) return;
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();

  items.forEach((item, idx) => {
    dummy.position.set(item.pos[0], item.pos[1], item.pos[2]);
    if (item.scale) {
      dummy.scale.set(item.scale[0], item.scale[1], item.scale[2]);
    } else {
      dummy.scale.set(1, 1, 1);
    }
    dummy.updateMatrix();
    mesh.setMatrixAt(idx, dummy.matrix);
    if (item.color) {
      col.set(item.color);
      mesh.setColorAt(idx, col);
    }
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
}

// Muted, realistic retail packaging tones (no loud cartoon/neon hues)
const STOCK_PALETTE = [
  '#5c7a99',
  '#6b8e7b',
  '#c2785c',
  '#c2a582',
  '#dfd9cd',
  '#64748b',
  '#d97706',
];

export function InstancedShelves() {
  const walkTo = useStore3D((s) => s.walkTo);
  const isMobile = useThree((s) => s.size.width < 768);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);

  const uprightsRef = useRef<THREE.InstancedMesh>(null);
  const decksRef = useRef<THREE.InstancedMesh>(null);
  const railsRef = useRef<THREE.InstancedMesh>(null);
  const cratesRef = useRef<THREE.InstancedMesh>(null);
  const beamsRef = useRef<THREE.InstancedMesh>(null);
  const lightsRef = useRef<THREE.InstancedMesh>(null);

  const floorTex = useMemo(() => getFloorTileTexture(), []);
  const woodTex = useMemo(() => getWoodSlatTexture(), []);
  const matTex = useMemo(() => getFloorMatTexture(), []);
  const entranceBannerTex = useMemo(
    () => getSignTexture('CONCEPT STORE // 01', 'FAHIM.DEV MARKET', '#d97706'),
    []
  );

  const resources = useMemo(() => {
    const postGeo = new THREE.BoxGeometry(0.12, 2.35, 0.12);
    const deckGeo = new THREE.BoxGeometry(3.85, 0.08, 1.85);
    const railGeo = new THREE.BoxGeometry(3.85, 0.045, 0.03);
    const crateGeo = new THREE.BoxGeometry(0.46, 0.34, 0.38);
    const beamGeo = new THREE.BoxGeometry(21.6, 0.16, 0.18);
    const lightGeo = new THREE.BoxGeometry(3.8, 0.06, 0.14);

    const steelMat = new THREE.MeshStandardMaterial({
      color: '#b8c2cc',
      roughness: 0.35,
      metalness: 0.55,
    });
    const deckMat = new THREE.MeshStandardMaterial({
      color: '#f1efe9',
      roughness: 0.55,
      metalness: 0.08,
    });
    const railMat = new THREE.MeshStandardMaterial({
      color: '#475569',
      roughness: 0.4,
      metalness: 0.6,
    });
    const crateMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.55,
      metalness: 0.08,
    });
    const beamMat = new THREE.MeshStandardMaterial({
      color: '#cbd5e1',
      roughness: 0.45,
      metalness: 0.45,
      transparent: true,
      opacity: 1,
    });
    const lightMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 1,
    });

    return {
      postGeo,
      deckGeo,
      railGeo,
      crateGeo,
      beamGeo,
      lightGeo,
      steelMat,
      deckMat,
      railMat,
      crateMat,
      beamMat,
      lightMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      resources.postGeo.dispose();
      resources.deckGeo.dispose();
      resources.railGeo.dispose();
      resources.crateGeo.dispose();
      resources.beamGeo.dispose();
      resources.lightGeo.dispose();
      resources.steelMat.dispose();
      resources.deckMat.dispose();
      resources.railMat.dispose();
      resources.crateMat.dispose();
      resources.beamMat.dispose();
      resources.lightMat.dispose();
    };
  }, [resources]);

  const uprights = useMemo<TransformSpec[]>(() => {
    const list: TransformSpec[] = [];
    for (const cx of [-4.2, 4.2]) {
      for (const dx of [-1.92, 0, 1.92]) {
        for (const dz of [-0.92, 0.92]) {
          list.push({ pos: [cx + dx, 1.18, -0.5 + dz] });
        }
      }
    }
    for (const x of [-8.4, -2.8, 2.8, 8.4]) {
      list.push({ pos: [x, 1.45, -7.8], scale: [1.3, 1.25, 1.3] });
    }
    for (const z of [-6, -1, 7.2]) {
      list.push({ pos: [-10.82, 1.8, z], scale: [1.5, 1.6, 1.5] });
      list.push({ pos: [10.82, 1.8, z], scale: [1.5, 1.6, 1.5] });
    }
    return list;
  }, []);

  const decks = useMemo<TransformSpec[]>(() => {
    const list: TransformSpec[] = [];
    for (const cx of [-4.2, 4.2]) {
      for (const y of [0.18, 0.94, 1.95]) {
        list.push({ pos: [cx, y, -0.5] });
      }
    }
    return list;
  }, []);

  const rails = useMemo<TransformSpec[]>(() => {
    const list: TransformSpec[] = [];
    for (const cx of [-4.2, 4.2]) {
      for (const y of [0.2, 0.96, 1.97]) {
        list.push({ pos: [cx, y, 0.43] });
        list.push({ pos: [cx, y, -1.43] });
      }
    }
    return list;
  }, []);

  const crates = useMemo<TransformSpec[]>(() => {
    const list: TransformSpec[] = [];
    let cIdx = 0;
    const nextColor = () => {
      const col = STOCK_PALETTE[cIdx % STOCK_PALETTE.length] ?? '#5c7a99';
      cIdx += 1;
      return col;
    };

    for (const cx of [-4.2, 4.2]) {
      for (const dx of [-1.5, -0.9, -0.3, 0.3, 0.9, 1.5]) {
        list.push({
          pos: [cx + dx, 0.42, 0.04],
          scale: [1, 0.9 + (cIdx % 3) * 0.14, 1],
          color: nextColor(),
        });
        list.push({
          pos: [cx + dx, 0.42, -1.02],
          scale: [1, 0.85 + (cIdx % 2) * 0.2, 1],
          color: nextColor(),
        });
        list.push({
          pos: [cx + dx, 1.18, -1.02],
          scale: [0.95, 0.95 + (cIdx % 3) * 0.12, 1],
          color: nextColor(),
        });
        if (Math.abs(dx) > 0.5) {
          list.push({
            pos: [cx + dx, 2.16, -0.5],
            scale: [1.1, 0.9, 1.2],
            color: nextColor(),
          });
        }
      }
    }
    return list;
  }, []);

  const beams = useMemo<TransformSpec[]>(
    () => [
      { pos: [0, 6.95, -4.2] },
      { pos: [0, 6.95, 0.8] },
      { pos: [0, 6.95, 5.2] },
    ],
    []
  );

  const lightStrips = useMemo<TransformSpec[]>(
    () => [
      { pos: [-5.5, 6.82, -4.2] },
      { pos: [0, 6.82, -4.2] },
      { pos: [5.5, 6.82, -4.2] },
      { pos: [-4.2, 6.82, 0.8] },
      { pos: [4.2, 6.82, 0.8] },
      { pos: [0, 6.82, 5.2] },
    ],
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const simZ = useStore3D.getState().sim.z;
    const targetOpacity = simZ < 4.6 ? 0.15 : 1.0;
    const smooth = Math.min(1, dt * 10);

    const nextOpacity =
      resources.beamMat.opacity +
      (targetOpacity - resources.beamMat.opacity) * smooth;
    resources.beamMat.opacity = nextOpacity;
    resources.beamMat.depthWrite = nextOpacity > 0.5;
    resources.lightMat.opacity = nextOpacity;
    resources.lightMat.depthWrite = nextOpacity > 0.5;
  });

  useEffect(() => {
    applyTransforms(uprightsRef.current, uprights);
    applyTransforms(decksRef.current, decks);
    applyTransforms(railsRef.current, rails);
    applyTransforms(cratesRef.current, crates);
    applyTransforms(beamsRef.current, beams);
    applyTransforms(lightsRef.current, lightStrips);
  }, [uprights, decks, rails, crates, beams, lightStrips]);

  const handleFloorPointerDown = (e: ThreeEvent<PointerEvent>) => {
    pointerDownPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleFloorClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const down = pointerDownPos.current;
    if (down) {
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      if (moved > 8) return;
    }
    walkTo(e.point.x, e.point.z, null);
  };

  return (
    <group>
      {/* Bright satin porcelain tiled mall floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        onPointerDown={handleFloorPointerDown}
        onClick={handleFloorClick}
      >
        <planeGeometry args={[22, 18]} />
        <meshStandardMaterial
          map={floorTex}
          roughness={0.42}
          metalness={0.08}
        />
      </mesh>

      {/* Entrance Welcome Floor Mat */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 7.8]}>
        <planeGeometry args={[2.8, 1.4]} />
        <meshBasicMaterial map={matTex} />
      </mesh>

      {/* Cash Counter Queue Floor Line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[6.8, 0.012, 3.8]}>
        <planeGeometry args={[0.1, 3.2]} />
        <meshBasicMaterial color="#d97706" />
      </mesh>

      {/* Warm gallery off-white interior walls + panoramic side glass */}
      <mesh position={[0, 2.2, -9]}>
        <boxGeometry args={[22.2, 4.4, 0.25]} />
        <meshStandardMaterial color="#f5f4f0" roughness={0.75} />
      </mesh>
      <mesh position={[-11, 0.48, 0]}>
        <boxGeometry args={[0.25, 0.96, 18]} />
        <meshStandardMaterial color="#e5e3dc" roughness={0.75} />
      </mesh>
      <mesh position={[-11, 2.4, 4.1]}>
        <boxGeometry args={[0.25, 3.6, 9.8]} />
        <meshStandardMaterial color="#f5f4f0" roughness={0.75} />
      </mesh>
      <mesh position={[-11, 2.5, -4.8]}>
        <boxGeometry args={[0.06, 3.1, 8.2]} />
        <meshBasicMaterial color="#bae6fd" transparent opacity={0.14} depthWrite={false} />
      </mesh>
      <mesh position={[11, 0.48, 0]}>
        <boxGeometry args={[0.25, 0.96, 18]} />
        <meshStandardMaterial color="#e5e3dc" roughness={0.75} />
      </mesh>
      <mesh position={[11, 2.4, 4.1]}>
        <boxGeometry args={[0.25, 3.6, 9.8]} />
        <meshStandardMaterial color="#f5f4f0" roughness={0.75} />
      </mesh>
      <mesh position={[11, 2.5, -4.8]}>
        <boxGeometry args={[0.06, 3.1, 8.2]} />
        <meshBasicMaterial color="#bae6fd" transparent opacity={0.14} depthWrite={false} />
      </mesh>

      {/* Light oak architectural wall accents behind West & East counters */}
      <mesh position={[-10.84, 2.1, 3.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[4.6, 3.6]} />
        <meshStandardMaterial map={woodTex} roughness={0.7} />
      </mesh>
      <mesh position={[10.84, 2.1, 3.8]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[5.2, 3.6]} />
        <meshStandardMaterial map={woodTex} roughness={0.7} />
      </mesh>

      {/* Low South Storefront Curb */}
      <mesh position={[-6.8, 0.16, 8.95]}>
        <boxGeometry args={[8.4, 0.32, 0.18]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[6.8, 0.16, 8.95]}>
        <boxGeometry args={[8.4, 0.32, 0.18]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Entrance Welcome Archway Header on North Wall */}
      <mesh
        position={[0, 3.45, -8.82]}
        scale={isMobile ? [0.78, 0.82, 1] : [1, 1, 1]}
      >
        <planeGeometry args={[6.4, 1.35]} />
        <meshBasicMaterial map={entranceBannerTex} />
      </mesh>

      {/* Double-sided Gondola Center Spines */}
      <mesh position={[-4.2, 1.15, -0.5]}>
        <boxGeometry args={[3.76, 1.98, 0.08]} />
        <meshStandardMaterial color="#e4e2da" roughness={0.7} />
      </mesh>
      <mesh position={[4.2, 1.15, -0.5]}>
        <boxGeometry args={[3.76, 1.98, 0.08]} />
        <meshStandardMaterial color="#e4e2da" roughness={0.7} />
      </mesh>

      {/* Center Promotional Display Island */}
      <group position={[0, 0, -3.8]}>
        <mesh position={[0, 0.42, 0]}>
          <boxGeometry args={[2.0, 0.84, 1.0]} />
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.88, 0]}>
          <boxGeometry args={[2.1, 0.08, 1.1]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.35} metalness={0.15} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[2.06, 0.06, 1.06]} />
          <meshBasicMaterial color="#d97706" />
        </mesh>
        <mesh position={[-0.55, 1.12, 0]}>
          <boxGeometry args={[0.45, 0.4, 0.42]} />
          <meshStandardMaterial color="#5c7a99" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.18, 0]}>
          <boxGeometry args={[0.48, 0.52, 0.44]} />
          <meshStandardMaterial color="#d97706" roughness={0.45} />
        </mesh>
        <mesh position={[0.55, 1.12, 0]}>
          <boxGeometry args={[0.45, 0.4, 0.42]} />
          <meshStandardMaterial color="#6b8e7b" roughness={0.5} />
        </mesh>
      </group>

      {/* Entrance Basket & Trolley Dock */}
      <group position={[3.6, 0, 6.4]}>
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[1.4, 0.08, 1.0]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.5} />
        </mesh>
        {[0.18, 0.34, 0.5, 0.66].map((y, i) => (
          <mesh key={`basket-${i}`} position={[-0.32, y, 0]}>
            <boxGeometry args={[0.52, 0.14, 0.38]} />
            <meshStandardMaterial
              color={i === 3 ? '#d97706' : '#475569'}
              roughness={0.5}
            />
          </mesh>
        ))}
        <mesh position={[0.35, 0.48, 0]}>
          <boxGeometry args={[0.48, 0.72, 0.58]} />
          <meshStandardMaterial
            color="#64748b"
            roughness={0.35}
            metalness={0.75}
            wireframe
          />
        </mesh>
      </group>

      {/* Indoor Architectural Corner Planters */}
      {(
        [
          [-9.8, -6.5],
          [9.8, -6.5],
        ] as [number, number][]
      ).map(([x, z], i) => (
        <group key={`in-plant-${i}`} position={[x, 0, z]}>
          <mesh position={[0, 0.32, 0]}>
            <boxGeometry args={[1.1, 0.64, 1.0]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.07, 0.09, 0.6, 8]} />
            <meshStandardMaterial color="#6e523c" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.35, 0]}>
            <boxGeometry args={[0.72, 0.78, 0.72]} />
            <meshStandardMaterial color="#3d6b47" roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Instanced Structural Uprights */}
      <instancedMesh
        ref={uprightsRef}
        args={[resources.postGeo, resources.steelMat, uprights.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={decksRef}
        args={[resources.deckGeo, resources.deckMat, decks.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={railsRef}
        args={[resources.railGeo, resources.railMat, rails.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={cratesRef}
        args={[resources.crateGeo, resources.crateMat, crates.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={beamsRef}
        args={[resources.beamGeo, resources.beamMat, beams.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={lightsRef}
        args={[resources.lightGeo, resources.lightMat, lightStrips.length]}
        frustumCulled={false}
      />
    </group>
  );
}
