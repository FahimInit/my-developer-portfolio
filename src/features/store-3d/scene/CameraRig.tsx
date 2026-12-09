'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore3D } from '@/features/store-3d/store';

export function CameraRig() {
  const { camera, size } = useThree();
  const lookTarget = useRef(new THREE.Vector3(0, 1.38, 4.9));
  const desiredPos = useRef(new THREE.Vector3());
  const desiredLook = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const { sim, nearbyStationId } = useStore3D.getState();

    const isMobile = size.width < 768;
    const baseY = isMobile ? 6.6 : 5.4;
    const baseZ = isMobile ? 9.2 : 7.8;

    // Subtle zoom-in when near a shelf/counter so signage and labels stay sharp
    const zoomFactor = nearbyStationId ? 0.89 : 1.0;
    const offsetY = baseY * zoomFactor;
    const offsetZ = baseZ * zoomFactor;

    const targetCamX = Math.max(-8.2, Math.min(8.2, sim.x * 0.9));
    const targetCamZ = sim.z + offsetZ;

    desiredPos.current.set(targetCamX, offsetY, targetCamZ);
    desiredLook.current.set(sim.x * 0.92, 1.38, sim.z - (isMobile ? 1.6 : 1.9));

    const smooth = 1 - Math.exp(-7.5 * dt);
    camera.position.lerp(desiredPos.current, smooth);
    lookTarget.current.lerp(desiredLook.current, smooth);
    camera.lookAt(lookTarget.current);
  });

  return null;
}
