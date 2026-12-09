import type { AABB, InteractableStation, Point2D, StoreBounds } from '@/features/store-3d/engine/storeLayout';

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Resolves 2D circle-vs-AABB collisions across multiple passes for smooth wall-sliding.
 */
export function resolvePlayerPosition(
  rawX: number,
  rawZ: number,
  radius: number,
  obstacles: AABB[],
  bounds: StoreBounds
): Point2D {
  let x = clamp(rawX, bounds.minX + radius, bounds.maxX - radius);
  let z = clamp(rawZ, bounds.minZ + radius, bounds.maxZ - radius);

  for (let pass = 0; pass < 3; pass++) {
    for (const box of obstacles) {
      const closestX = clamp(x, box.minX, box.maxX);
      const closestZ = clamp(z, box.minZ, box.maxZ);
      const dx = x - closestX;
      const dz = z - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq >= radius * radius) continue;

      if (distSq > 1e-6) {
        const dist = Math.sqrt(distSq);
        const push = radius - dist;
        x += (dx / dist) * push;
        z += (dz / dist) * push;
      } else {
        // Center is inside AABB: push out along minimum penetration axis.
        const penLeft = Math.abs(x - box.minX);
        const penRight = Math.abs(box.maxX - x);
        const penTop = Math.abs(z - box.minZ);
        const penBottom = Math.abs(box.maxZ - z);
        const minPen = Math.min(penLeft, penRight, penTop, penBottom);

        if (minPen === penLeft) x = box.minX - radius;
        else if (minPen === penRight) x = box.maxX + radius;
        else if (minPen === penTop) z = box.minZ - radius;
        else z = box.maxZ + radius;
      }
    }

    x = clamp(x, bounds.minX + radius, bounds.maxX - radius);
    z = clamp(z, bounds.minZ + radius, bounds.maxZ - radius);
  }

  return { x, z };
}

export function findNearestInteractable(
  x: number,
  z: number,
  stations: InteractableStation[]
): { station: InteractableStation; distance: number } | null {
  let best: InteractableStation | null = null;
  let bestDist = Infinity;

  for (const station of stations) {
    const dx = x - station.position.x;
    const dz = z - station.position.z;
    const dist = Math.hypot(dx, dz);

    if (dist <= station.interactRadius && dist < bestDist) {
      best = station;
      bestDist = dist;
    }
  }

  return best ? { station: best, distance: bestDist } : null;
}
