import { PROJECTS, TECH_STACK } from '@/data/portfolio-catalog';

export interface Point2D {
  x: number;
  z: number;
}

export interface AABB {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface StoreBounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export type StationType = 'directory' | 'project' | 'skills' | 'about' | 'checkout';

export interface InteractableStation {
  id: string;
  type: StationType;
  label: string;
  zone: string;
  position: { x: number; y: number; z: number };
  standPoint: Point2D;
  interactRadius: number;
  projectId?: string;
  skillGroupIndex?: number;
}

export interface FastTravelTarget {
  id: string;
  label: string;
  shortLabel: string;
  x: number;
  z: number;
  rotY: number;
}

export const STORE_WIDTH = 22;
export const STORE_DEPTH = 18;
export const PLAYER_RADIUS = 0.42;

export const STORE_BOUNDS: StoreBounds = {
  minX: -10.5,
  maxX: 10.5,
  minZ: -8.4,
  maxZ: 8.4,
};

export const PLAYER_SPAWN = {
  x: 0,
  z: 6.8,
  rotY: Math.PI,
};

export const OBSTACLES: AABB[] = [
  { id: 'kiosk', minX: -4.3, maxX: -2.7, minZ: 5.8, maxZ: 7.0 },
  { id: 'basket-dock', minX: 2.8, maxX: 4.4, minZ: 5.8, maxZ: 7.0 },
  { id: 'promo-island', minX: -1.1, maxX: 1.1, minZ: -4.4, maxZ: -3.2 },
  { id: 'aisle-1', minX: -6.2, maxX: -2.2, minZ: -1.5, maxZ: 0.5 },
  { id: 'aisle-2', minX: 2.2, maxX: 6.2, minZ: -1.5, maxZ: 0.5 },
  { id: 'tech-wall', minX: -8.8, maxX: 8.8, minZ: -8.8, maxZ: -7.3 },
  { id: 'nw-planter', minX: -10.5, maxX: -9.1, minZ: -7.1, maxZ: -5.9 },
  { id: 'ne-planter', minX: 9.1, maxX: 10.5, minZ: -7.1, maxZ: -5.9 },
  { id: 'about-counter', minX: -10.6, maxX: -8.6, minZ: 1.4, maxZ: 5.4 },
  { id: 'checkout-counter', minX: 8.0, maxX: 10.6, minZ: 1.4, maxZ: 6.2 },
];

function buildProjectStations(): InteractableStation[] {
  const aisle1 = PROJECTS.filter((p) => p.aisleId === 'aisle-1');
  const aisle2 = PROJECTS.filter((p) => p.aisleId === 'aisle-2');

  const layoutAisle = (
    items: typeof PROJECTS,
    centerX: number,
    zoneName: string
  ): InteractableStation[] => {
    const count = Math.max(1, items.length);
    const span = count <= 1 ? 0 : count === 2 ? 2.0 : 2.7;
    return items.map((project, idx) => {
      const offset = count > 1 ? -span / 2 + (span * idx) / (count - 1) : 0;
      const x = Number((centerX + offset).toFixed(2));
      return {
        id: `project:${project.id}`,
        type: 'project',
        label: project.title,
        zone: zoneName,
        position: { x, y: 1.32, z: 0.3 },
        standPoint: { x, z: 1.55 },
        interactRadius: 2.25,
        projectId: project.id,
      };
    });
  };

  return [
    ...layoutAisle(aisle1, -4.2, 'Aisle 01 · SaaS & Platforms'),
    ...layoutAisle(aisle2, 4.2, 'Aisle 02 · Web & LMS'),
  ];
}

function buildSkillStations(): InteractableStation[] {
  const xPositions = [-5.6, 0, 5.6];
  return TECH_STACK.map((group, idx) => {
    const x = xPositions[idx] ?? 0;
    return {
      id: `skills:${idx}`,
      type: 'skills',
      label: `${group.label} Stack`,
      zone: 'Tech Stack Wall',
      position: { x, y: 1.6, z: -7.7 },
      standPoint: { x, z: -6.1 },
      interactRadius: 2.35,
      skillGroupIndex: idx,
    };
  });
}

export const INTERACTABLES: InteractableStation[] = [
  {
    id: 'directory-kiosk',
    type: 'directory',
    label: 'Store Directory',
    zone: 'Entrance',
    position: { x: -3.5, y: 1.25, z: 6.4 },
    standPoint: { x: -1.7, z: 6.4 },
    interactRadius: 2.3,
  },
  ...buildProjectStations(),
  ...buildSkillStations(),
  {
    id: 'about-counter',
    type: 'about',
    label: 'About & Experience',
    zone: 'About Counter',
    position: { x: -9.5, y: 1.2, z: 3.4 },
    standPoint: { x: -7.4, z: 3.4 },
    interactRadius: 2.5,
  },
  {
    id: 'checkout-counter',
    type: 'checkout',
    label: 'Cash Counter & Checkout',
    zone: 'Cash Counter',
    position: { x: 9.2, y: 1.2, z: 3.8 },
    standPoint: { x: 6.8, z: 3.8 },
    interactRadius: 2.6,
  },
];

export const FAST_TRAVEL_ZONES: FastTravelTarget[] = [
  { id: 'entrance', label: 'Entrance & Directory', shortLabel: 'Entrance', x: 0, z: 6.8, rotY: Math.PI },
  { id: 'aisle-1', label: 'Aisle 01 · SaaS & Platforms', shortLabel: 'Aisle 01', x: -4.2, z: 1.85, rotY: Math.PI },
  { id: 'aisle-2', label: 'Aisle 02 · Web & LMS', shortLabel: 'Aisle 02', x: 4.2, z: 1.85, rotY: Math.PI },
  { id: 'tech-wall', label: 'Tech Stack Wall', shortLabel: 'Tech Wall', x: 0, z: -5.8, rotY: Math.PI },
  { id: 'about', label: 'About & Experience', shortLabel: 'About', x: -7.2, z: 3.4, rotY: -Math.PI / 2 },
  { id: 'checkout', label: 'Cash Counter & Receipt', shortLabel: 'Cash Counter', x: 6.7, z: 3.8, rotY: Math.PI / 2 },
];

export function getZoneLabel(x: number, z: number): string {
  if (z >= 4.8 && x >= -4.8 && x <= 4.8) return 'Entrance';
  if (z <= -4.8) return 'Tech Stack Wall';
  if (x <= -6.4 && z >= 0.8) return 'About Counter';
  if (x >= 6.0 && z >= 0.8) return 'Cash Counter';
  if (x < 0 && z >= -2.6 && z <= 2.8) return 'Aisle 01 · SaaS';
  if (x >= 0 && z >= -2.6 && z <= 2.8) return 'Aisle 02 · Web & LMS';
  return 'Main Concourse';
}
