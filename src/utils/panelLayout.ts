import { Room, PanelTile } from '../types';
import { PANEL_DIMENSIONS } from '../constants';

export function computePanelLayout(room: Room): PanelTile[] {
  const dim = PANEL_DIMENSIONS[room.panelSize];

  // Panels span perpendicular to battens
  // If battens are horizontal, panels long axis is vertical and vice versa
  const panelW = room.battenDirection === 'horizontal' ? dim.w : dim.h;
  const panelH = room.battenDirection === 'horizontal' ? dim.h : dim.w;

  const tiles: PanelTile[] = [];

  const cols = Math.ceil(room.width / panelW);
  const rows = Math.ceil(room.depth / panelH);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * panelW;
      const y = row * panelH;
      const w = Math.min(panelW, room.width - x);
      const h = Math.min(panelH, room.depth - y);
      const isCut = w < panelW || h < panelH;

      tiles.push({ x, y, w, h, isCut });
    }
  }

  return tiles;
}

export function getPanelEdges(room: Room): { horizontal: number[]; vertical: number[] } {
  const dim = PANEL_DIMENSIONS[room.panelSize];
  const panelW = room.battenDirection === 'horizontal' ? dim.w : dim.h;
  const panelH = room.battenDirection === 'horizontal' ? dim.h : dim.w;

  const vertical: number[] = [];
  for (let x = 0; x <= room.width; x += panelW) {
    vertical.push(x);
  }
  if (vertical[vertical.length - 1] !== room.width) {
    vertical.push(room.width);
  }

  const horizontal: number[] = [];
  for (let y = 0; y <= room.depth; y += panelH) {
    horizontal.push(y);
  }
  if (horizontal[horizontal.length - 1] !== room.depth) {
    horizontal.push(room.depth);
  }

  return { horizontal, vertical };
}

export function getBattenPositions(room: Room): number[] {
  const positions: number[] = [];
  const span = room.battenDirection === 'horizontal' ? room.depth : room.width;

  // First batten at half spacing from edge
  const start = room.battenSpacing / 2;
  for (let pos = start; pos < span; pos += room.battenSpacing) {
    positions.push(pos);
  }

  return positions;
}
