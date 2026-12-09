'use client';

import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

interface BoxTransform {
  pos: [number, number, number];
  scale: [number, number, number];
  color?: string;
}

function applyBoxInstances(
  mesh: THREE.InstancedMesh | null,
  items: BoxTransform[]
): void {
  if (!mesh) return;
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();

  items.forEach((item, idx) => {
    dummy.position.set(item.pos[0], item.pos[1], item.pos[2]);
    dummy.scale.set(item.scale[0], item.scale[1], item.scale[2]);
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

export function ExteriorPlaza() {
  const buildingsRef = useRef<THREE.InstancedMesh>(null);
  const windowsRef = useRef<THREE.InstancedMesh>(null);
  const markingsRef = useRef<THREE.InstancedMesh>(null);
  const lampPolesRef = useRef<THREE.InstancedMesh>(null);
  const lampHeadsRef = useRef<THREE.InstancedMesh>(null);
  const mullionsRef = useRef<THREE.InstancedMesh>(null);

  const resources = useMemo(() => {
    const unitBox = new THREE.BoxGeometry(1, 1, 1);

    const buildingMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.85,
      metalness: 0.08,
    });
    const windowMat = new THREE.MeshBasicMaterial({
      color: '#8ca6be',
    });
    const markingMat = new THREE.MeshBasicMaterial({
      color: '#f8fafc',
    });
    const poleMat = new THREE.MeshStandardMaterial({
      color: '#64748b',
      roughness: 0.4,
      metalness: 0.65,
    });
    const lampMat = new THREE.MeshBasicMaterial({
      color: '#fef9c3',
    });
    const mullionMat = new THREE.MeshStandardMaterial({
      color: '#475569',
      roughness: 0.4,
      metalness: 0.6,
    });

    return {
      unitBox,
      buildingMat,
      windowMat,
      markingMat,
      poleMat,
      lampMat,
      mullionMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      resources.unitBox.dispose();
      resources.buildingMat.dispose();
      resources.windowMat.dispose();
      resources.markingMat.dispose();
      resources.poleMat.dispose();
      resources.lampMat.dispose();
      resources.mullionMat.dispose();
    };
  }, [resources]);

  const buildings = useMemo<BoxTransform[]>(() => {
    const specs: BoxTransform[] = [
      // North skyline backdrop (soft daylight architectural tones)
      { pos: [-24, 6, -24], scale: [8, 12, 7], color: '#cbd5e1' },
      { pos: [-14, 8.5, -26], scale: [9, 17, 7], color: '#c0cad6' },
      { pos: [-3, 5, -23], scale: [8, 10, 6], color: '#d5dde6' },
      { pos: [7, 9.5, -26], scale: [8, 19, 7], color: '#c4ceda' },
      { pos: [18, 6.5, -24], scale: [9, 13, 7], color: '#cbd5e1' },
      { pos: [27, 5, -22], scale: [7, 10, 6], color: '#d5dde6' },
      // West side buildings
      { pos: [-22, 5.5, -10], scale: [7, 11, 9], color: '#cbd5e1' },
      { pos: [-23, 7.5, 2], scale: [8, 15, 10], color: '#c0cad6' },
      { pos: [-22, 4.5, 14], scale: [7, 9, 8], color: '#d5dde6' },
      // East side buildings
      { pos: [22, 6.5, -10], scale: [7, 13, 9], color: '#cbd5e1' },
      { pos: [23, 5, 2], scale: [8, 10, 9], color: '#d5dde6' },
      { pos: [22, 7, 14], scale: [7, 14, 9], color: '#c0cad6' },
    ];
    return specs;
  }, []);

  const buildingWindows = useMemo<BoxTransform[]>(() => {
    const list: BoxTransform[] = [];
    buildings.forEach((b) => {
      const floors = Math.max(2, Math.floor(b.scale[1] / 3.2));
      for (let f = 1; f < floors; f++) {
        list.push({
          pos: [b.pos[0], f * 2.8, b.pos[2] + b.scale[2] * 0.5 + 0.05],
          scale: [b.scale[0] * 0.72, 0.28, 0.06],
        });
      }
    });
    return list;
  }, [buildings]);

  const markings = useMemo<BoxTransform[]>(() => {
    const list: BoxTransform[] = [];
    for (let x = -2.1; x <= 2.1; x += 0.7) {
      list.push({ pos: [x, -0.004, 11.1], scale: [0.36, 0.01, 2.0] });
    }
    for (const x of [-10, -5.8, -1.6, 2.6, 6.8, 11]) {
      list.push({ pos: [x, -0.03, 15.8], scale: [0.14, 0.01, 4.2] });
    }
    return list;
  }, []);

  const lampCoords: [number, number][] = useMemo(
    () => [
      [-12.6, 11.2],
      [12.6, 11.2],
      [-12.6, 2.0],
      [12.6, 2.0],
      [-12.6, -7.5],
      [12.6, -7.5],
    ],
    []
  );

  const lampPoles = useMemo<BoxTransform[]>(
    () =>
      lampCoords.map(([x, z]) => ({
        pos: [x, 2.4, z],
        scale: [0.14, 4.8, 0.14],
      })),
    [lampCoords]
  );

  const lampHeads = useMemo<BoxTransform[]>(
    () =>
      lampCoords.map(([x, z]) => ({
        pos: [x, 4.82, z],
        scale: [0.46, 0.16, 0.46],
      })),
    [lampCoords]
  );

  const mullions = useMemo<BoxTransform[]>(
    () => [
      { pos: [-10.8, 1.8, 9.0], scale: [0.14, 3.6, 0.14] },
      { pos: [-7.4, 1.8, 9.0], scale: [0.12, 3.6, 0.12] },
      { pos: [-3.9, 1.8, 9.0], scale: [0.14, 3.6, 0.14] },
      { pos: [3.9, 1.8, 9.0], scale: [0.14, 3.6, 0.14] },
      { pos: [7.4, 1.8, 9.0], scale: [0.12, 3.6, 0.12] },
      { pos: [10.8, 1.8, 9.0], scale: [0.14, 3.6, 0.14] },
    ],
    []
  );

  useEffect(() => {
    applyBoxInstances(buildingsRef.current, buildings);
    applyBoxInstances(windowsRef.current, buildingWindows);
    applyBoxInstances(markingsRef.current, markings);
    applyBoxInstances(lampPolesRef.current, lampPoles);
    applyBoxInstances(lampHeadsRef.current, lampHeads);
    applyBoxInstances(mullionsRef.current, mullions);
  }, [buildings, buildingWindows, markings, lampPoles, lampHeads, mullions]);

  const exteriorTrees: [number, number][] = [
    [-6.8, 10.5],
    [6.8, 10.5],
    [-12.6, 1.2],
    [12.6, 1.2],
    [-12.6, -5.5],
    [12.6, -5.5],
    [-12.6, -10.5],
    [12.6, -10.5],
  ];

  const parkedCars: { x: number; z: number; rotY: number; color: string }[] = [
    { x: -15.6, z: -2.2, rotY: 0, color: '#cbd5e1' },
    { x: 15.6, z: -3.4, rotY: Math.PI, color: '#64748b' },
    { x: -7.9, z: 15.8, rotY: 0, color: '#334155' },
    { x: 8.9, z: 15.8, rotY: 0, color: '#e2e8f0' },
  ];

  return (
    <group>
      {/* Daylight exterior asphalt plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <planeGeometry args={[76, 68]} />
        <meshStandardMaterial color="#7d8590" roughness={0.95} />
      </mesh>

      {/* Sunlit concrete sidewalk apron around store */}
      <mesh position={[0, -0.02, 0.2]}>
        <boxGeometry args={[28, 0.04, 24.4]} />
        <meshStandardMaterial color="#dedcd6" roughness={0.85} />
      </mesh>

      {/* Transparent South Storefront Glass Panels */}
      <mesh position={[-7.35, 1.75, 9.0]}>
        <boxGeometry args={[6.7, 3.1, 0.04]} />
        <meshBasicMaterial
          color="#bae6fd"
          transparent
          opacity={0.14}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[7.35, 1.75, 9.0]}>
        <boxGeometry args={[6.7, 3.1, 0.04]} />
        <meshBasicMaterial
          color="#bae6fd"
          transparent
          opacity={0.14}
          depthWrite={false}
        />
      </mesh>

      {/* Side Roadway Curbs */}
      <mesh position={[-14.3, 0.02, -1]}>
        <boxGeometry args={[0.3, 0.06, 30]} />
        <meshStandardMaterial color="#b8bcc4" roughness={0.8} />
      </mesh>
      <mesh position={[14.3, 0.02, -1]}>
        <boxGeometry args={[0.3, 0.06, 30]} />
        <meshStandardMaterial color="#b8bcc4" roughness={0.8} />
      </mesh>

      {/* Exterior daylight trees in concrete planters */}
      {exteriorTrees.map(([x, z], i) => (
        <group key={`ext-tree-${i}`} position={[x, 0, z]}>
          <mesh position={[0, 0.24, 0]}>
            <boxGeometry args={[1.1, 0.48, 1.1]} />
            <meshStandardMaterial color="#d1d5db" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.95, 0]}>
            <cylinderGeometry args={[0.1, 0.13, 1.0, 8]} />
            <meshStandardMaterial color="#6e523c" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.75, 0]}>
            <boxGeometry args={[0.95, 1.08, 0.95]} />
            <meshStandardMaterial color="#3f6a49" roughness={0.85} />
          </mesh>
          <mesh position={[0, 2.45, 0]}>
            <boxGeometry args={[0.64, 0.68, 0.64]} />
            <meshStandardMaterial color="#4e7d58" roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Minimalist parked vehicles in muted real-world tones */}
      {parkedCars.map((car, i) => (
        <group
          key={`car-${i}`}
          position={[car.x, 0, car.z]}
          rotation={[0, car.rotY, 0]}
        >
          <mesh position={[0, 0.42, 0]}>
            <boxGeometry args={[1.85, 0.56, 3.7]} />
            <meshStandardMaterial color={car.color} roughness={0.4} metalness={0.45} />
          </mesh>
          <mesh position={[0, 0.9, -0.15]}>
            <boxGeometry args={[1.55, 0.48, 1.9]} />
            <meshStandardMaterial color="#334155" roughness={0.25} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0.44, -1.86]}>
            <boxGeometry args={[1.5, 0.09, 0.04]} />
            <meshBasicMaterial color="#fef9c3" />
          </mesh>
          <mesh position={[0, 0.46, 1.86]}>
            <boxGeometry args={[1.5, 0.08, 0.04]} />
            <meshBasicMaterial color="#dc2626" />
          </mesh>
        </group>
      ))}

      {/* Instanced batches */}
      <instancedMesh
        ref={buildingsRef}
        args={[resources.unitBox, resources.buildingMat, buildings.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={windowsRef}
        args={[resources.unitBox, resources.windowMat, buildingWindows.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={markingsRef}
        args={[resources.unitBox, resources.markingMat, markings.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={lampPolesRef}
        args={[resources.unitBox, resources.poleMat, lampPoles.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={lampHeadsRef}
        args={[resources.unitBox, resources.lampMat, lampHeads.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={mullionsRef}
        args={[resources.unitBox, resources.mullionMat, mullions.length]}
        frustumCulled={false}
      />
    </group>
  );
}
