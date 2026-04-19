import { Room, WallSide } from '../types';
import { getBattenPositions, getPanelEdges } from './panelLayout';

export function getWallLength(room: Room, wall: WallSide): number {
  if (wall === 'north' || wall === 'south') return room.width;
  return room.depth;
}

export interface SpotCollision {
  hitsBatten: boolean;
  hitsPanelEdge: boolean;
}

export function checkSpotCollision(
  x: number,
  y: number,
  radius: number,
  room: Room
): SpotCollision {
  const battens = getBattenPositions(room);
  const edges = getPanelEdges(room);

  let hitsBatten = false;
  let hitsPanelEdge = false;

  // Check battens
  if (room.battenDirection === 'horizontal') {
    for (const pos of battens) {
      if (Math.abs(y - pos) < radius) {
        hitsBatten = true;
        break;
      }
    }
  } else {
    for (const pos of battens) {
      if (Math.abs(x - pos) < radius) {
        hitsBatten = true;
        break;
      }
    }
  }

  // Check panel edges (excluding room boundaries)
  for (const ey of edges.horizontal) {
    if (ey > 0 && ey < room.depth && Math.abs(y - ey) < radius) {
      hitsPanelEdge = true;
      break;
    }
  }
  if (!hitsPanelEdge) {
    for (const ex of edges.vertical) {
      if (ex > 0 && ex < room.width && Math.abs(x - ex) < radius) {
        hitsPanelEdge = true;
        break;
      }
    }
  }

  return { hitsBatten, hitsPanelEdge };
}
