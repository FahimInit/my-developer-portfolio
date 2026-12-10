'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { detectWebGLSupport } from '@/lib/webgl';
import type { ViewMode } from '@/types';

interface ViewModeContextValue {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  webglSupported: boolean;
  ready: boolean;
}

const ViewModeContext = createContext<ViewModeContextValue | null>(null);

const VIEW_STORAGE_KEY = 'portfolio_view_mode';

function persistViewMode(mode: ViewMode): void {
  try {
    window.localStorage.setItem(VIEW_STORAGE_KEY, mode);
  } catch {
    // Ignore storage access restrictions
  }
}

export function ViewModeProvider({ children }: { children: ReactNode }) {
  const [viewMode, setViewModeState] = useState<ViewMode>('classic');
  const [webglSupported, setWebglSupported] = useState(false);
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

    if (urlView === '3d') {
      setViewModeState('3d');
      persistViewMode('3d');
      setReady(true);
      return;
    }

    if (urlView === 'classic') {
      setViewModeState('classic');
      persistViewMode('classic');
      setReady(true);
      return;
    }

    try {
      const saved = window.localStorage.getItem(VIEW_STORAGE_KEY);
      if (saved === '3d') {
        setViewModeState('3d');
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
      persistViewMode(resolved);

      try {
        const url = new URL(window.location.href);
        if (resolved === '3d') {
          url.searchParams.set('view', '3d');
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
