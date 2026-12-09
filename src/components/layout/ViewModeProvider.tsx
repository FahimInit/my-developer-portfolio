'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { detectWebGLSupport } from '@/features/store-3d/ui/WebGLErrorBoundary';
import type { ViewMode } from '@/types';

interface ViewModeContextValue {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  webglSupported: boolean;
  ready: boolean;
}

const ViewModeContext = createContext<ViewModeContextValue | null>(null);

const VIEW_STORAGE_KEY = 'portfolio_view_mode';

export function ViewModeProvider({ children }: { children: ReactNode }) {
  const [viewMode, setViewModeState] = useState<ViewMode>('3d');
  const [webglSupported, setWebglSupported] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const hasWebGL = detectWebGLSupport();
    setWebglSupported(hasWebGL);

    if (!hasWebGL) {
      setViewModeState('classic');
      setReady(true);
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const urlView = params.get('view');

    if (urlView === 'classic' || urlView === '3d') {
      setViewModeState(urlView);
      setReady(true);
      return;
    }

    try {
      const saved = window.localStorage.getItem(VIEW_STORAGE_KEY);
      if (saved === 'classic' || saved === '3d') {
        setViewModeState(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }

    setReady(true);
  }, []);

  const setViewMode = useCallback(
    (nextMode: ViewMode) => {
      const resolved: ViewMode = nextMode === '3d' && !webglSupported ? 'classic' : nextMode;
      setViewModeState(resolved);

      try {
        window.localStorage.setItem(VIEW_STORAGE_KEY, resolved);
      } catch {
        // Ignore storage write errors
      }

      try {
        const url = new URL(window.location.href);
        if (resolved === 'classic') {
          url.searchParams.set('view', 'classic');
        } else {
          url.searchParams.delete('view');
        }
        window.history.replaceState({}, '', url.toString());
      } catch {
        // Ignore history errors
      }
    },
    [webglSupported]
  );

  return (
    <ViewModeContext.Provider
      value={{ viewMode, setViewMode, webglSupported, ready }}
    >
      {children}
    </ViewModeContext.Provider>
  );
}

export function useViewMode(): ViewModeContextValue {
  const ctx = useContext(ViewModeContext);
  if (!ctx) {
    throw new Error('useViewMode must be used inside ViewModeProvider');
  }
  return ctx;
}
