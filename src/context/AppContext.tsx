import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, AppAction, Room } from '../types';
import { DEFAULT_ROOM } from '../constants';

const STORAGE_KEY = 'troldtekt-planner-state';

let nextId = 1;
function genId(prefix: string) {
  return `${prefix}-${Date.now()}-${nextId++}`;
}

function createRoom(index: number): Room {
  return {
    id: genId('room'),
    name: `Rum ${index}`,
    ...DEFAULT_ROOM,
    doors: [],
    spots: [],
  };
}

const initialRoom = createRoom(1);
const initialState: AppState = {
  rooms: [initialRoom],
  activeRoomId: initialRoom.id,
};

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOAD_STATE':
      return action.state;

    case 'ADD_ROOM': {
      const room = createRoom(state.rooms.length + 1);
      return {
        ...state,
        rooms: [...state.rooms, room],
        activeRoomId: room.id,
      };
    }

    case 'DELETE_ROOM': {
      const rooms = state.rooms.filter((r) => r.id !== action.id);
      return {
        ...state,
        rooms,
        activeRoomId:
          state.activeRoomId === action.id
            ? rooms[0]?.id ?? null
            : state.activeRoomId,
      };
    }

    case 'SET_ACTIVE_ROOM':
      return { ...state, activeRoomId: action.id };

    case 'UPDATE_ROOM':
      return {
        ...state,
        rooms: state.rooms.map((r) =>
          r.id === action.id ? { ...r, ...action.updates } : r
        ),
      };

    case 'ADD_DOOR':
      return {
        ...state,
        rooms: state.rooms.map((r) =>
          r.id === action.roomId
            ? { ...r, doors: [...r.doors, action.door] }
            : r
        ),
      };

    case 'UPDATE_DOOR':
      return {
        ...state,
        rooms: state.rooms.map((r) =>
          r.id === action.roomId
            ? {
                ...r,
                doors: r.doors.map((d) =>
                  d.id === action.doorId ? { ...d, ...action.updates } : d
                ),
              }
            : r
        ),
      };

    case 'DELETE_DOOR':
      return {
        ...state,
        rooms: state.rooms.map((r) =>
          r.id === action.roomId
            ? { ...r, doors: r.doors.filter((d) => d.id !== action.doorId) }
            : r
        ),
      };

    case 'ADD_SPOT':
      return {
        ...state,
        rooms: state.rooms.map((r) =>
          r.id === action.roomId
            ? { ...r, spots: [...r.spots, action.spot] }
            : r
        ),
      };

    case 'DELETE_SPOT':
      return {
        ...state,
        rooms: state.rooms.map((r) =>
          r.id === action.roomId
            ? { ...r, spots: r.spots.filter((s) => s.id !== action.spotId) }
            : r
        ),
      };

    case 'MOVE_SPOT':
      return {
        ...state,
        rooms: state.rooms.map((r) =>
          r.id === action.roomId
            ? {
                ...r,
                spots: r.spots.map((s) =>
                  s.id === action.spotId
                    ? { ...s, x: action.x, y: action.y }
                    : s
                ),
              }
            : r
        ),
      };

    case 'TOGGLE_LIGHT_CONES':
      return {
        ...state,
        rooms: state.rooms.map((r) =>
          r.id === action.roomId
            ? { ...r, showLightCones: !r.showLightCones }
            : r
        ),
      };

    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  activeRoom: Room | null;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AppState;
        if (parsed.rooms && parsed.rooms.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return init;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const activeRoom = state.rooms.find((r) => r.id === state.activeRoomId) ?? null;

  return (
    <AppContext.Provider value={{ state, dispatch, activeRoom }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
