'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import type * as THREE from 'three';
import type { InputController } from '@/features/store-3d/engine/inputController';
import { CameraRig } from '@/features/store-3d/scene/CameraRig';
import { disposeAllTextures } from '@/features/store-3d/scene/CanvasTextureFactory';
import { ExteriorPlaza } from '@/features/store-3d/scene/ExteriorPlaza';
import { InstancedShelves } from '@/features/store-3d/scene/InstancedShelves';
import { LightingRig } from '@/features/store-3d/scene/LightingRig';
import { PlayerAvatar } from '@/features/store-3d/scene/PlayerAvatar';
import { ProductItems } from '@/features/store-3d/scene/ProductItems';
import { useStore3D } from '@/features/store-3d/store';

interface StoreSceneProps {
  inputController: InputController;
  onContextLost: () => void;
}

export function StoreScene({ inputController, onContextLost }: StoreSceneProps) {
  const glRef = useRef<THREE.WebGLRenderer | null>(null);
  const cleanupListenerRef = useRef<(() => void) | null>(null);
  const isUnmountingRef = useRef(false);

  const initialCameraPos = useMemo<[number, number, number]>(() => {
    const { sim } = useStore3D.getState();
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const baseY = isMobile ? 6.6 : 5.4;
    const baseZ = isMobile ? 9.2 : 7.8;
    const camX = Math.max(-8.4, Math.min(8.4, sim.x * (isMobile ? 0.98 : 0.9)));
    return [camX, baseY, sim.z + baseZ];
  }, []);

  useEffect(() => {
    isUnmountingRef.current = false;
    return () => {
      isUnmountingRef.current = true;
      cleanupListenerRef.current?.();
      cleanupListenerRef.current = null;
      disposeAllTextures();
      if (glRef.current) {
        glRef.current.dispose();
        glRef.current.forceContextLoss();
        glRef.current = null;
      }
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      shadows={false}
      camera={{ fov: 44, near: 0.2, far: 110, position: initialCameraPos }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        glRef.current = gl;
        const handleContextLost = (event: Event) => {
          event.preventDefault();
          if (!isUnmountingRef.current) {
            onContextLost();
          }
        };
        gl.domElement.addEventListener('webglcontextlost', handleContextLost);
        cleanupListenerRef.current = () => {
          gl.domElement.removeEventListener('webglcontextlost', handleContextLost);
        };
      }}
      className="h-full w-full touch-none select-none"
    >
      <LightingRig />
      <ExteriorPlaza />
      <InstancedShelves />
      <ProductItems />
      <PlayerAvatar inputController={inputController} />
      <CameraRig />
    </Canvas>
  );
}
