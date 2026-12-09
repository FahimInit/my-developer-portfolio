'use client';

import { useEffect, useMemo, useRef } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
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

const STOCK_PALETTE = [
  '#2c3545',
  '#3b4d66',
  '#526075',
  '#574c41',
  '#364740',
  '#92400e',
];

export function InstancedShelves() {
  const walkTo = useStore3D((s) => s.walkTo);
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
      color: '#303949',
      roughness: 0.42,
      metalness: 0.68,
    });
    const deckMat = new THREE.MeshStandardMaterial({
      color: '#1f2531',
      roughness: 0.72,
      metalness: 0.25,
    });
    const railMat = new THREE.MeshStandardMaterial({
      color: '#64748b',
      roughness: 0.35,
      metalness: 0.75,
    });
    const crateMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.62,
      metalness: 0.18,
    });
    const beamMat = new THREE.MeshStandardMaterial({
      color: '#1b202a',
      roughness: 0.6,
      metalness: 0.5,
    });
    const lightMat = new THREE.MeshBasicMaterial({
      color: '#e2e8f0',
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
    // North tech wall uprights separating 3 bays
    for (const x of [-8.4, -2.8, 2.8, 8.4]) {
      list.push({ pos: [x, 1.45, -7.8], scale: [1.3, 1.25, 1.3] });
    }
    // Side wall architectural pilasters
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
      const col = STOCK_PALETTE[cIdx % STOCK_PALETTE.length] ?? '#3b4d66';
      cIdx += 1;
      return col;
    };

    for (const cx of [-4.2, 4.2]) {
      // Lower shelf front + back stock
      for (const dx of [-1.5, -0.9, -0.3, 0.3, 0.9, 1.5]) {
        list.push({
          pos: [cx + dx, 0.42, 0.04],
          scale: [1, 0.9 + ((cIdx % 3) * 0.14), 1],
          color: nextColor(),
        });
        list.push({
          pos: [cx + dx, 0.42, -1.02],
          scale: [1, 0.85 + ((cIdx % 2) * 0.2), 1],
          color: nextColor(),
        });
        // Back upper shelf stock
        list.push({
          pos: [cx + dx, 1.18, -1.02],
          scale: [0.95, 0.95 + ((cIdx % 3) * 0.12), 1],
          color: nextColor(),
        });
        // Top-cap reserve stock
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
      { pos: [0, 5.25, -4.2] },
      { pos: [0, 5.25, 0.8] },
      { pos: [0, 5.25, 5.2] },
    ],
    []
  );

  const lightStrips = useMemo<TransformSpec[]>(
    () => [
      { pos: [-5.5, 5.12, -4.2] },
      { pos: [0, 5.12, -4.2] },
      { pos: [5.5, 5.12, -4.2] },
      { pos: [-4.2, 5.12, 0.8] },
      { pos: [4.2, 5.12, 0.8] },
      { pos: [0, 5.12, 5.2] },
    ],
    []
  );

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
      {/* Matte slate tiled floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        onPointerDown={handleFloorPointerDown}
        onClick={handleFloorClick}
      >
        <planeGeometry args={[22, 18]} />
        <meshStandardMaterial
          map={floorTex}
          roughness={0.85}
          metalness={0.12}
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

      {/* Perimeter architectural walls: North wall + panoramic side windows on West & East */}
      <mesh position={[0, 2.2, -9]}>
        <boxGeometry args={[22.2, 4.4, 0.25]} />
        <meshStandardMaterial color="#151921" roughness={0.85} />
      </mesh>
      {/* West Wall: solid counter backing + low curb + glass panoramic window looking out at plaza */}
      <mesh position={[-11, 0.48, 0]}>
        <boxGeometry args={[0.25, 0.96, 18]} />
        <meshStandardMaterial color="#151921" roughness={0.85} />
      </mesh>
      <mesh position={[-11, 2.4, 4.1]}>
        <boxGeometry args={[0.25, 3.6, 9.8]} />
        <meshStandardMaterial color="#151921" roughness={0.85} />
      </mesh>
      <mesh position={[-11, 2.5, -4.8]}>
        <boxGeometry args={[0.06, 3.1, 8.2]} />
        <meshBasicMaterial color="#94a3b8" transparent opacity={0.11} depthWrite={false} />
      </mesh>
      {/* East Wall: solid counter backing + low curb + glass panoramic window looking out at plaza */}
      <mesh position={[11, 0.48, 0]}>
        <boxGeometry args={[0.25, 0.96, 18]} />
        <meshStandardMaterial color="#151921" roughness={0.85} />
      </mesh>
      <mesh position={[11, 2.4, 4.1]}>
        <boxGeometry args={[0.25, 3.6, 9.8]} />
        <meshStandardMaterial color="#151921" roughness={0.85} />
      </mesh>
      <mesh position={[11, 2.5, -4.8]}>
        <boxGeometry args={[0.06, 3.1, 8.2]} />
        <meshBasicMaterial color="#94a3b8" transparent opacity={0.11} depthWrite={false} />
      </mesh>

      {/* Warm wood-slat architectural wall accents behind West & East counters */}
      <mesh position={[-10.84, 2.1, 3.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[4.6, 3.6]} />
        <meshStandardMaterial map={woodTex} roughness={0.8} />
      </mesh>
      <mesh position={[10.84, 2.1, 3.8]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[5.2, 3.6]} />
        <meshStandardMaterial map={woodTex} roughness={0.8} />
      </mesh>

      {/* Low South Storefront Curb */}
      <mesh position={[-6.8, 0.16, 8.95]}>
        <boxGeometry args={[8.4, 0.32, 0.18]} />
        <meshStandardMaterial color="#1d222c" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[6.8, 0.16, 8.95]}>
        <boxGeometry args={[8.4, 0.32, 0.18]} />
        <meshStandardMaterial color="#1d222c" roughness={0.6} metalness={0.4} />
      </mesh>

      {/* Entrance Welcome Archway Header on North Wall (sits cleanly below ceiling light strips) */}
      <mesh position={[0, 3.45, -8.82]}>
        <planeGeometry args={[6.4, 1.35]} />
        <meshBasicMaterial map={entranceBannerTex} />
      </mesh>

      {/* Double-sided Gondola Center Spines */}
      <mesh position={[-4.2, 1.15, -0.5]}>
        <boxGeometry args={[3.76, 1.98, 0.08]} />
        <meshStandardMaterial color="#171b23" roughness={0.8} />
      </mesh>
      <mesh position={[4.2, 1.15, -0.5]}>
        <boxGeometry args={[3.76, 1.98, 0.08]} />
        <meshStandardMaterial color="#171b23" roughness={0.8} />
      </mesh>

      {/* Center Promotional Display Island (matches OBSTACLES 'promo-island') */}
      <group position={[0, 0, -3.8]}>
        <mesh position={[0, 0.42, 0]}>
          <boxGeometry args={[2.0, 0.84, 1.0]} />
          <meshStandardMaterial map={woodTex} roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.88, 0]}>
          <boxGeometry args={[2.1, 0.08, 1.1]} />
          <meshStandardMaterial color="#2f3848" roughness={0.4} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[2.06, 0.06, 1.06]} />
          <meshBasicMaterial color="#d97706" />
        </mesh>
        {/* Display items on promo island */}
        <mesh position={[-0.55, 1.12, 0]}>
          <boxGeometry args={[0.45, 0.4, 0.42]} />
          <meshStandardMaterial color="#3b4d66" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.18, 0]}>
          <boxGeometry args={[0.48, 0.52, 0.44]} />
          <meshStandardMaterial color="#d97706" roughness={0.45} />
        </mesh>
        <mesh position={[0.55, 1.12, 0]}>
          <boxGeometry args={[0.45, 0.4, 0.42]} />
          <meshStandardMaterial color="#364740" roughness={0.5} />
        </mesh>
      </group>

      {/* Entrance Basket & Trolley Dock (matches OBSTACLES 'basket-dock') */}
      <group position={[3.6, 0, 6.4]}>
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[1.4, 0.08, 1.0]} />
          <meshStandardMaterial color="#252c38" roughness={0.6} />
        </mesh>
        {/* Stack of dark shopping baskets */}
        {[0.18, 0.34, 0.5, 0.66].map((y, i) => (
          <mesh key={`basket-${i}`} position={[-0.32, y, 0]}>
            <boxGeometry args={[0.52, 0.14, 0.38]} />
            <meshStandardMaterial
              color={i === 3 ? '#d97706' : '#334155'}
              roughness={0.55}
            />
          </mesh>
        ))}
        {/* Sleek steel cart frame */}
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

      {/* Indoor Architectural Corner Planters (matches 'nw-planter' & 'ne-planter') */}
      {(
        [
          [-9.8, -6.5],
          [9.8, -6.5],
        ] as [number, number][]
      ).map(([x, z], i) => (
        <group key={`in-plant-${i}`} position={[x, 0, z]}>
          <mesh position={[0, 0.32, 0]}>
            <boxGeometry args={[1.1, 0.64, 1.0]} />
            <meshStandardMaterial color="#222834" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.07, 0.09, 0.6, 8]} />
            <meshStandardMaterial color="#3b2f26" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.35, 0]}>
            <boxGeometry args={[0.72, 0.78, 0.72]} />
            <meshStandardMaterial color="#203b30" roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Instanced Structural Uprights */}
      <instancedMesh
        ref={uprightsRef}
        args={[resources.postGeo, resources.steelMat, uprights.length]}
        frustumCulled={false}
      />

      {/* Instanced Shelf Decks */}
      <instancedMesh
        ref={decksRef}
        args={[resources.deckGeo, resources.deckMat, decks.length]}
        frustumCulled={false}
      />

      {/* Instanced Shelf-Edge Price Rails */}
      <instancedMesh
        ref={railsRef}
        args={[resources.railGeo, resources.railMat, rails.length]}
        frustumCulled={false}
      />

      {/* Instanced Varied Retail Merchandise */}
      <instancedMesh
        ref={cratesRef}
        args={[resources.crateGeo, resources.crateMat, crates.length]}
        frustumCulled={false}
      />

      {/* Instanced Ceiling Steel Trusses */}
      <instancedMesh
        ref={beamsRef}
        args={[resources.beamGeo, resources.beamMat, beams.length]}
        frustumCulled={false}
      />

      {/* Instanced Emissive Ceiling Light Strips */}
      <instancedMesh
        ref={lightsRef}
        args={[resources.lightGeo, resources.lightMat, lightStrips.length]}
        frustumCulled={false}
      />
    </group>
  );
}
