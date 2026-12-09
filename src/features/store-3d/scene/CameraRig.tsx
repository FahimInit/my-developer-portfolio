'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore3D } from '@/features/store-3d/store';

export function CameraRig() {
  const { camera, size } = useThree();
  const lookTarget = useRef(new THREE.Vector3(0, 1.0, 6.0));
  const desiredPos = useRef(new THREE.Vector3());
  const desiredLook = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const { sim } = useStore3D.getState();

    const isMobile = size.width < 768;
    const offsetY = isMobile ? 12.6 : 9.8;
    const offsetZ = isMobile ? 12.8 : 10.2;

    const targetCamX = Math.max(-7.5, Math.min(7.5, sim.x * 0.85));
    const targetCamZ = sim.z + offsetZ;

    desiredPos.current.set(targetCamX, offsetY, targetCamZ);
    desiredLook.current.set(sim.x * 0.9, 1.0, sim.z - 0.7);

    const smooth = 1 - Math.exp(-7.5 * dt);
    camera.position.lerp(desiredPos.current, smooth);
    lookTarget.current.lerp(desiredLook.current, smooth);
    camera.lookAt(lookTarget.current);
  });

  return null;
}
