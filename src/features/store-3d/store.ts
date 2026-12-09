import { create } from 'zustand';
import { findPath } from '@/features/store-3d/engine/pathfinding';
import {
  INTERACTABLES,
  PLAYER_SPAWN,
  getZoneLabel,
  type Point2D,
} from '@/features/store-3d/engine/storeLayout';

export type ActiveModal =
  | { type: 'project'; projectId: string }
  | { type: 'skills'; groupIndex: number }
  | { type: 'about' }
  | { type: 'directory' }
  | { type: 'checkout'; tab: 'estimate' | 'receipt' }
  | null;

export interface SimulationState {
  x: number;
  z: number;
  rotY: number;
  speed: number;
  targetPath: Point2D[];
  walkMarker: { x: number; z: number; expiresAt: number } | null;
  pendingStationId: string | null;
  teleportTo: { x: number; z: number; rotY: number } | null;
  stickX: number;
  stickZ: number;
}

interface Store3DState {
  sim: SimulationState;
  activeZone: string;
  nearbyStationId: string | null;
  hoveredStationId: string | null;
  activeModal: ActiveModal;
  showMiniMap: boolean;
  showThumbstick: boolean;

  walkTo: (x: number, z: number, pendingStationId?: string | null) => void;
  fastTravel: (x: number, z: number, rotY?: number) => void;
  openStationModal: (stationId: string) => void;
  openDirectory: () => void;
  openCheckout: (tab?: 'estimate' | 'receipt') => void;
  closeModal: () => void;
  setNearbyStation: (id: string | null) => void;
  setHoveredStation: (id: string | null) => void;
  setActiveZone: (zone: string) => void;
  toggleMiniMap: () => void;
  toggleThumbstick: () => void;
  setShowThumbstick: (visible: boolean) => void;
}

export const useStore3D = create<Store3DState>((set, get) => ({
  // Mutated directly by useFrame in PlayerAvatar / CameraRig without triggering React re-renders.
  sim: {
    x: PLAYER_SPAWN.x,
    z: PLAYER_SPAWN.z,
    rotY: PLAYER_SPAWN.rotY,
    speed: 0,
    targetPath: [],
    walkMarker: null,
    pendingStationId: null,
    teleportTo: null,
    stickX: 0,
    stickZ: 0,
  },

  activeZone: getZoneLabel(PLAYER_SPAWN.x, PLAYER_SPAWN.z),
  nearbyStationId: null,
  hoveredStationId: null,
  activeModal: null,
  showMiniMap: false,
  showThumbstick: false,

  walkTo: (x, z, pendingStationId = null) => {
    const { sim } = get();
    const path = findPath(sim.x, sim.z, x, z);
    sim.targetPath = path;
    sim.pendingStationId = pendingStationId;
    sim.walkMarker = {
      x,
      z,
      expiresAt: performance.now() + 2600,
    };
  },

  fastTravel: (x, z, rotY = Math.PI) => {
    const { sim } = get();
    sim.targetPath = [];
    sim.pendingStationId = null;
    sim.walkMarker = null;
    sim.teleportTo = { x, z, rotY };
    set({
      activeZone: getZoneLabel(x, z),
      activeModal: null,
      showMiniMap: false,
    });
  },

  openStationModal: (stationId) => {
    const station = INTERACTABLES.find((item) => item.id === stationId);
    if (!station) return;

    switch (station.type) {
      case 'project':
        if (station.projectId) {
          set({ activeModal: { type: 'project', projectId: station.projectId } });
        }
        break;
      case 'skills':
        set({
          activeModal: { type: 'skills', groupIndex: station.skillGroupIndex ?? 0 },
        });
        break;
      case 'about':
        set({ activeModal: { type: 'about' } });
        break;
      case 'directory':
        set({ activeModal: { type: 'directory' } });
        break;
      case 'checkout':
        set({ activeModal: { type: 'checkout', tab: 'estimate' } });
        break;
    }
  },

  openDirectory: () => set({ activeModal: { type: 'directory' } }),

  openCheckout: (tab = 'estimate') => set({ activeModal: { type: 'checkout', tab } }),

  closeModal: () => set({ activeModal: null }),

  setNearbyStation: (id) => {
    if (get().nearbyStationId !== id) {
      set({ nearbyStationId: id });
    }
  },

  setHoveredStation: (id) => {
    if (get().hoveredStationId !== id) {
      set({ hoveredStationId: id });
    }
  },

  setActiveZone: (zone) => {
    if (get().activeZone !== zone) {
      set({ activeZone: zone });
    }
  },

  toggleMiniMap: () => set((state) => ({ showMiniMap: !state.showMiniMap })),

  toggleThumbstick: () => set((state) => ({ showThumbstick: !state.showThumbstick })),

  setShowThumbstick: (visible) => set({ showThumbstick: visible }),
}));
