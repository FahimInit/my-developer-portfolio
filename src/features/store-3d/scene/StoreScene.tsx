'use client';

import { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import type { InputController } from '@/features/store-3d/engine/inputController';
import { CameraRig } from '@/features/store-3d/scene/CameraRig';
import { disposeAllTextures } from '@/features/store-3d/scene/CanvasTextureFactory';
import { InstancedShelves } from '@/features/store-3d/scene/InstancedShelves';
import { LightingRig } from '@/features/store-3d/scene/LightingRig';
import { PlayerAvatar } from '@/features/store-3d/scene/PlayerAvatar';
import { ProductItems } from '@/features/store-3d/scene/ProductItems';

interface StoreSceneProps {
  inputController: InputController;
  onContextLost: () => void;
}

export function StoreScene({ inputController, onContextLost }: StoreSceneProps) {
  useEffect(() => {
    return () => {
      disposeAllTextures();
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      shadows={false}
      camera={{ fov: 42, near: 0.2, far: 90, position: [0, 9.8, 17.0] }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          'webglcontextlost',
          (event) => {
            event.preventDefault();
            onContextLost();
          },
          { once: true }
        );
      }}
      className="h-full w-full touch-none select-none"
    >
      <LightingRig />
      <InstancedShelves />
      <ProductItems />
      <PlayerAvatar inputController={inputController} />
      <CameraRig />
    </Canvas>
  );
}
