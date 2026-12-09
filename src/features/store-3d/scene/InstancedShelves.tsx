'use client';

import { useEffect, useMemo, useRef } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getFloorTileTexture,
  getSignTexture,
} from '@/features/store-3d/scene/CanvasTextureFactory';
import { useStore3D } from '@/features/store-3d/store';

interface TransformSpec {
  pos: [number, number, number];
  scale?: [number, number, number];
}

function applyTransforms(
  mesh: THREE.InstancedMesh | null,
  items: TransformSpec[]
): void {
  if (!mesh) return;
  const dummy = new THREE.Object3D();
  items.forEach((item, idx) => {
    dummy.position.set(item.pos[0], item.pos[1], item.pos[2]);
    if (item.scale) {
      dummy.scale.set(item.scale[0], item.scale[1], item.scale[2]);
    } else {
      dummy.scale.set(1, 1, 1);
    }
    dummy.updateMatrix();
    mesh.setMatrixAt(idx, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
}

export function InstancedShelves() {
  const walkTo = useStore3D((s) => s.walkTo);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);

  const uprightsRef = useRef<THREE.InstancedMesh>(null);
  const decksRef = useRef<THREE.InstancedMesh>(null);
  const cratesRef = useRef<THREE.InstancedMesh>(null);
  const lightsRef = useRef<THREE.InstancedMesh>(null);

  const floorTex = useMemo(() => getFloorTileTexture(), []);
  const entranceBannerTex = useMemo(
    () => getSignTexture('CONCEPT STORE // 01', 'FAHIM.DEV MARKET', '#d97706'),
    []
  );

  // Shared geometries & materials for minimal draw calls and explicit disposal
  const resources = useMemo(() => {
    const postGeo = new THREE.BoxGeometry(0.12, 2.35, 0.12);
    const deckGeo = new THREE.BoxGeometry(3.8, 0.08, 1.8);
    const crateGeo = new THREE.BoxGeometry(0.56, 0.36, 0.44);
    const lightGeo = new THREE.BoxGeometry(3.6, 0.06, 0.14);

    const steelMat = new THREE.MeshStandardMaterial({
      color: '#2c3442',
      roughness: 0.45,
      metalness: 0.65,
    });
    const deckMat = new THREE.MeshStandardMaterial({
      color: '#202631',
      roughness: 0.72,
      metalness: 0.25,
    });
    const crateMat = new THREE.MeshStandardMaterial({
      color: '#262d3a',
      roughness: 0.65,
      metalness: 0.2,
    });
    const lightMat = new THREE.MeshBasicMaterial({
      color: '#e2e8f0',
    });

    return {
      postGeo,
      deckGeo,
      crateGeo,
      lightGeo,
      steelMat,
      deckMat,
      crateMat,
      lightMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      resources.postGeo.dispose();
      resources.deckGeo.dispose();
      resources.crateGeo.dispose();
      resources.lightGeo.dispose();
      resources.steelMat.dispose();
      resources.deckMat.dispose();
      resources.crateMat.dispose();
      resources.lightMat.dispose();
    };
  }, [resources]);

  const uprights = useMemo<TransformSpec[]>(() => {
    const list: TransformSpec[] = [];
    // Aisle 01 & Aisle 02 corner/mid uprights
    for (const cx of [-4.2, 4.2]) {
      for (const dx of [-1.9, 0, 1.9]) {
        for (const dz of [-0.9, 0.9]) {
          list.push({ pos: [cx + dx, 1.18, -0.5 + dz] });
        }
      }
    }
    // North tech wall uprights separating 3 bays
    for (const x of [-8.4, -2.8, 2.8, 8.4]) {
      list.push({ pos: [x, 1.45, -7.8], scale: [1.3, 1.25, 1.3] });
    }
    return list;
  }, []);

  const decks = useMemo<TransformSpec[]>(() => {
    const list: TransformSpec[] = [];
    for (const cx of [-4.2, 4.2]) {
      for (const y of [0.18, 0.98, 1.82]) {
        list.push({ pos: [cx, y, -0.5] });
      }
    }
    return list;
  }, []);

  const crates = useMemo<TransformSpec[]>(() => {
    const list: TransformSpec[] = [];
    // Populate back faces (z = -1.0) and lower shelf tiers (y = 0.4) with matte dark crates
    for (const cx of [-4.2, 4.2]) {
      for (const dx of [-1.35, -0.45, 0.45, 1.35]) {
        list.push({ pos: [cx + dx, 0.4, 0.05] });
        list.push({ pos: [cx + dx, 0.4, -1.0] });
        list.push({ pos: [cx + dx, 1.2, -1.0] });
      }
    }
    return list;
  }, []);

  const lightStrips = useMemo<TransformSpec[]>(
    () => [
      { pos: [-5.5, 4.4, -4.2] },
      { pos: [0, 4.4, -4.2] },
      { pos: [5.5, 4.4, -4.2] },
      { pos: [-4.2, 4.4, 0.8] },
      { pos: [4.2, 4.4, 0.8] },
      { pos: [0, 4.4, 5.2] },
    ],
    []
  );

  useEffect(() => {
    applyTransforms(uprightsRef.current, uprights);
    applyTransforms(decksRef.current, decks);
    applyTransforms(cratesRef.current, crates);
    applyTransforms(lightsRef.current, lightStrips);
  }, [uprights, decks, crates, lightStrips]);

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

      {/* Perimeter architectural walls */}
      {/* North Wall */}
      <mesh position={[0, 2.2, -9]}>
        <boxGeometry args={[22.2, 4.4, 0.25]} />
        <meshStandardMaterial color="#151921" roughness={0.85} />
      </mesh>

      {/* West Wall */}
      <mesh position={[-11, 2.2, 0]}>
        <boxGeometry args={[0.25, 4.4, 18]} />
        <meshStandardMaterial color="#151921" roughness={0.85} />
      </mesh>

      {/* East Wall */}
      <mesh position={[11, 2.2, 0]}>
        <boxGeometry args={[0.25, 4.4, 18]} />
        <meshStandardMaterial color="#151921" roughness={0.85} />
      </mesh>

      {/* Low South Storefront Curb (keeps isometric camera unobstructed) */}
      <mesh position={[-6.8, 0.22, 8.95]}>
        <boxGeometry args={[8.4, 0.44, 0.18]} />
        <meshStandardMaterial color="#1d222c" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[6.8, 0.22, 8.95]}>
        <boxGeometry args={[8.4, 0.44, 0.18]} />
        <meshStandardMaterial color="#1d222c" roughness={0.6} metalness={0.4} />
      </mesh>

      {/* Entrance Welcome Archway Header */}
      <mesh position={[0, 3.6, -8.82]}>
        <planeGeometry args={[6.4, 1.35]} />
        <meshBasicMaterial map={entranceBannerTex} />
      </mesh>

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

      {/* Instanced Filler Crates */}
      <instancedMesh
        ref={cratesRef}
        args={[resources.crateGeo, resources.crateMat, crates.length]}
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
