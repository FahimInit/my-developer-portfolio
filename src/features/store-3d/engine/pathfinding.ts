import {
  OBSTACLES,
  PLAYER_RADIUS,
  STORE_BOUNDS,
  type Point2D,
} from '@/features/store-3d/engine/storeLayout';

const CELL_SIZE = 0.5;
const GRID_MIN_X = -11;
const GRID_MIN_Z = -9;
const COLS = 44; // 22m / 0.5
const ROWS = 36; // 18m / 0.5
const INFLATE = PLAYER_RADIUS + 0.14;

// Precompute static occupancy grid once at module load.
const blockedGrid = new Uint8Array(COLS * ROWS);

function idx(col: number, row: number): number {
  return row * COLS + col;
}

function worldToCell(x: number, z: number): { col: number; row: number } {
  const col = Math.max(0, Math.min(COLS - 1, Math.floor((x - GRID_MIN_X) / CELL_SIZE)));
  const row = Math.max(0, Math.min(ROWS - 1, Math.floor((z - GRID_MIN_Z) / CELL_SIZE)));
  return { col, row };
}

function cellToWorld(col: number, row: number): Point2D {
  return {
    x: GRID_MIN_X + (col + 0.5) * CELL_SIZE,
    z: GRID_MIN_Z + (row + 0.5) * CELL_SIZE,
  };
}

function initGrid(): void {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const { x, z } = cellToWorld(c, r);
      const outOfBounds =
        x < STORE_BOUNDS.minX + PLAYER_RADIUS ||
        x > STORE_BOUNDS.maxX - PLAYER_RADIUS ||
        z < STORE_BOUNDS.minZ + PLAYER_RADIUS ||
        z > STORE_BOUNDS.maxZ - PLAYER_RADIUS;

      if (outOfBounds) {
        blockedGrid[idx(c, r)] = 1;
        continue;
      }

      for (const box of OBSTACLES) {
        if (
          x >= box.minX - INFLATE &&
          x <= box.maxX + INFLATE &&
          z >= box.minZ - INFLATE &&
          z <= box.maxZ + INFLATE
        ) {
          blockedGrid[idx(c, r)] = 1;
          break;
        }
      }
    }
  }
}

initGrid();

function isWalkable(col: number, row: number): boolean {
  if (col < 0 || col >= COLS || row < 0 || row >= ROWS) return false;
  return blockedGrid[idx(col, row)] === 0;
}

function findNearestWalkable(startCol: number, startRow: number): { col: number; row: number } {
  if (isWalkable(startCol, startRow)) {
    return { col: startCol, row: startRow };
  }

  for (let radius = 1; radius <= 8; radius++) {
    let bestCol = -1;
    let bestRow = -1;
    let bestDistSq = Infinity;

    for (let dr = -radius; dr <= radius; dr++) {
      for (let dc = -radius; dc <= radius; dc++) {
        const c = startCol + dc;
        const r = startRow + dr;
        if (!isWalkable(c, r)) continue;
        const distSq = dc * dc + dr * dr;
        if (distSq < bestDistSq) {
          bestDistSq = distSq;
          bestCol = c;
          bestRow = r;
        }
      }
    }

    if (bestCol !== -1) {
      return { col: bestCol, row: bestRow };
    }
  }

  return { col: startCol, row: startRow };
}

function hasLineOfSight(a: Point2D, b: Point2D): boolean {
  const dist = Math.hypot(b.x - a.x, b.z - a.z);
  const steps = Math.max(2, Math.ceil(dist / 0.25));

  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = a.x + (b.x - a.x) * t;
    const z = a.z + (b.z - a.z) * t;
    const cell = worldToCell(x, z);
    if (!isWalkable(cell.col, cell.row)) {
      return false;
    }
  }
  return true;
}

const NEIGHBORS: [number, number, number][] = [
  [1, 0, 1],
  [-1, 0, 1],
  [0, 1, 1],
  [0, -1, 1],
  [1, 1, Math.SQRT2],
  [-1, 1, Math.SQRT2],
  [1, -1, Math.SQRT2],
  [-1, -1, Math.SQRT2],
];

/**
 * Computes a smoothed 2D waypoint path around aisles using 8-directional grid A*.
 */
export function findPath(
  startX: number,
  startZ: number,
  goalX: number,
  goalZ: number
): Point2D[] {
  const rawStart = worldToCell(startX, startZ);
  const rawGoal = worldToCell(goalX, goalZ);

  const start = findNearestWalkable(rawStart.col, rawStart.row);
  const goal = findNearestWalkable(rawGoal.col, rawGoal.row);

  if (start.col === goal.col && start.row === goal.row) {
    const endPoint = cellToWorld(goal.col, goal.row);
    return [{ x: endPoint.x, z: endPoint.z }];
  }

  const total = COLS * ROWS;
  const gScore = new Float32Array(total).fill(Infinity);
  const fScore = new Float32Array(total).fill(Infinity);
  const cameFrom = new Int32Array(total).fill(-1);
  const closed = new Uint8Array(total);
  const inOpen = new Uint8Array(total);

  const startIdx = idx(start.col, start.row);
  const goalIdx = idx(goal.col, goal.row);

  gScore[startIdx] = 0;
  fScore[startIdx] = Math.hypot(goal.col - start.col, goal.row - start.row);
  const openList: number[] = [startIdx];
  inOpen[startIdx] = 1;

  while (openList.length > 0) {
    let bestPos = 0;
    let current = openList[0] ?? startIdx;
    let bestF = fScore[current] ?? Infinity;

    for (let i = 1; i < openList.length; i++) {
      const candidate = openList[i];
      if (candidate === undefined) continue;
      const candidateF = fScore[candidate] ?? Infinity;
      if (candidateF < bestF) {
        bestF = candidateF;
        current = candidate;
        bestPos = i;
      }
    }

    if (current === goalIdx) {
      const rawPoints: Point2D[] = [];
      let cursor = current;
      while (cursor !== -1 && cursor !== startIdx) {
        const c = cursor % COLS;
        const r = Math.floor(cursor / COLS);
        rawPoints.push(cellToWorld(c, r));
        cursor = cameFrom[cursor] ?? -1;
      }
      rawPoints.reverse();

      if (rawPoints.length <= 1) {
        return rawPoints;
      }

      // String-pulling smoothing for straight walkable segments.
      const smoothed: Point2D[] = [];
      let anchor: Point2D = { x: startX, z: startZ };
      let i = 0;

      while (i < rawPoints.length) {
        let furthest = i;
        for (let j = rawPoints.length - 1; j > i; j--) {
          const targetPt = rawPoints[j];
          if (targetPt && hasLineOfSight(anchor, targetPt)) {
            furthest = j;
            break;
          }
        }
        const chosen = rawPoints[furthest];
        if (chosen) {
          smoothed.push(chosen);
          anchor = chosen;
        }
        i = furthest + 1;
      }

      return smoothed;
    }

    openList.splice(bestPos, 1);
    inOpen[current] = 0;
    closed[current] = 1;

    const curCol = current % COLS;
    const curRow = Math.floor(current / COLS);
    const curG = gScore[current] ?? 0;

    for (const [dc, dr, stepCost] of NEIGHBORS) {
      const nc = curCol + dc;
      const nr = curRow + dr;
      if (!isWalkable(nc, nr)) continue;

      // Prevent diagonal corner cutting across shelf edges.
      if (dc !== 0 && dr !== 0) {
        if (!isWalkable(curCol + dc, curRow) || !isWalkable(curCol, curRow + dr)) {
          continue;
        }
      }

      const neighborIdx = idx(nc, nr);
      if (closed[neighborIdx] === 1) continue;

      const tentativeG = curG + stepCost;
      if (tentativeG < (gScore[neighborIdx] ?? Infinity)) {
        cameFrom[neighborIdx] = current;
        gScore[neighborIdx] = tentativeG;
        fScore[neighborIdx] = tentativeG + Math.hypot(goal.col - nc, goal.row - nr);

        if (inOpen[neighborIdx] === 0) {
          openList.push(neighborIdx);
          inOpen[neighborIdx] = 1;
        }
      }
    }
  }

  return [];
}
