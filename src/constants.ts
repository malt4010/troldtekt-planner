import { PanelSize } from './types';

export const PANEL_DIMENSIONS: Record<PanelSize, { w: number; h: number }> = {
  '600x600': { w: 600, h: 600 },
  '600x1200': { w: 600, h: 1200 },
  '300x1200': { w: 300, h: 1200 },
};

export const PANEL_SIZE_LABELS: Record<PanelSize, string> = {
  '600x600': '600 x 600 mm',
  '600x1200': '600 x 1200 mm',
  '300x1200': '300 x 1200 mm',
};

export const DEFAULT_ROOM = {
  width: 4000,
  depth: 3000,
  panelSize: '600x1200' as PanelSize,
  battenDirection: 'horizontal' as const,
  battenSpacing: 406,
  spotDiameter: 68,
  ceilingHeight: 2400,
  lightConeAngle: 60,
  showLightCones: false,
};

export const COLORS = {
  wall: '#2c3e50',
  batten: '#8B7355',
  panelFill: '#e8dcc8',
  panelStroke: '#c4b59a',
  panelCutFill: '#ddd0b8',
  spot: '#333',
  spotWarning: '#e74c3c',
  lightCone: '#fff3a0',
  door: '#e67e22',
  background: '#f5f5f5',
};
