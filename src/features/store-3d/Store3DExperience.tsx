'use client';

import { useCallback, useEffect, useMemo } from 'react';
import { useViewMode } from '@/components/layout/ViewModeProvider';
import { createInputController } from '@/features/store-3d/engine/inputController';
import { StoreScene } from '@/features/store-3d/scene/StoreScene';
import { useStore3D } from '@/features/store-3d/store';
import { StoreHUD } from '@/features/store-3d/ui/StoreHUD';
import { StoreModals } from '@/features/store-3d/ui/StoreModals';
import {
  WebGLErrorBoundary,
  detectWebGLSupport,
} from '@/features/store-3d/ui/WebGLErrorBoundary';

interface Store3DExperienceProps {
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
}

export default function Store3DExperience({
  contactEmail,
  linkedinUrl,
  githubUrl,
}: Store3DExperienceProps) {
  const { setViewMode } = useViewMode();

  const fallbackToClassic = useCallback(() => {
    setViewMode('classic');
  }, [setViewMode]);

  useEffect(() => {
    if (!detectWebGLSupport()) {
      fallbackToClassic();
    }
  }, [fallbackToClassic]);

  const inputController = useMemo(
    () =>
      createInputController({
        onInteract: () => {
          const state = useStore3D.getState();
          if (state.activeModal) return;
          if (state.nearbyStationId) {
            state.openStationModal(state.nearbyStationId);
          }
        },
        onEscape: () => {
          const state = useStore3D.getState();
          if (state.activeModal) {
            state.closeModal();
          } else if (state.showMiniMap) {
            state.toggleMiniMap();
          }
        },
      }),
    []
  );

  useEffect(() => {
    return () => {
      inputController.dispose();
    };
  }, [inputController]);

  return (
    <WebGLErrorBoundary onFallback={fallbackToClassic}>
      <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#dbe7f3]">
        <StoreScene
          inputController={inputController}
          onContextLost={fallbackToClassic}
        />
        <StoreHUD />
        <StoreModals
          contactEmail={contactEmail}
          linkedinUrl={linkedinUrl}
          githubUrl={githubUrl}
        />
      </div>
    </WebGLErrorBoundary>
  );
}
