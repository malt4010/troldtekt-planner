export type WallSide = 'north' | 'south' | 'east' | 'west';
export type BattenDirection = 'horizontal' | 'vertical';
export type PanelSize = '600x600' | '600x1200' | '300x1200';

export interface Door {
  id: string;
  wall: WallSide;
  position: number; // mm from left/bottom edge of that wall
  width: number;    // mm
}

export interface Spot {
  id: string;
  x: number; // mm from room origin
  y: number; // mm from room origin
}

export interface Room {
  id: string;
  name: string;
  width: number;          // mm
  depth: number;          // mm
  panelSize: PanelSize;
  battenDirection: BattenDirection;
  battenSpacing: number;  // center-to-center mm, default 406
  doors: Door[];
  spots: Spot[];
  spotDiameter: number;   // mm, default 68
  ceilingHeight: number;  // mm, default 2400
  lightConeAngle: number; // degrees, default 60
  showLightCones: boolean;
}

export interface PanelTile {
  x: number;
  y: number;
  w: number;
  h: number;
  isCut: boolean;
}

export interface MaterialSummary {
  fullPanels: number;
  cutPanels: number;
  totalPanelsNeeded: number;
  wastePercent: number;
}

export interface AppState {
  rooms: Room[];
  activeRoomId: string | null;
}

export type AppAction =
  | { type: 'ADD_ROOM' }
  | { type: 'DELETE_ROOM'; id: string }
  | { type: 'SET_ACTIVE_ROOM'; id: string }
  | { type: 'UPDATE_ROOM'; id: string; updates: Partial<Room> }
  | { type: 'ADD_DOOR'; roomId: string; door: Door }
  | { type: 'UPDATE_DOOR'; roomId: string; doorId: string; updates: Partial<Door> }
  | { type: 'DELETE_DOOR'; roomId: string; doorId: string }
  | { type: 'ADD_SPOT'; roomId: string; spot: Spot }
  | { type: 'DELETE_SPOT'; roomId: string; spotId: string }
  | { type: 'MOVE_SPOT'; roomId: string; spotId: string; x: number; y: number }
  | { type: 'TOGGLE_LIGHT_CONES'; roomId: string }
  | { type: 'LOAD_STATE'; state: AppState };
