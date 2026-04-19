import { Room, WallSide } from '../../types';
import { useApp } from '../../context/AppContext';
import { getWallLength } from '../../utils/geometry';

interface Props {
  room: Room;
}

const WALL_LABELS: Record<WallSide, string> = {
  south: 'Syd',
  north: 'Nord',
  west: 'Vest',
  east: '\u00d8st',
};

export function DoorEditor({ room }: Props) {
  const { dispatch } = useApp();

  const addDoor = () => {
    dispatch({
      type: 'ADD_DOOR',
      roomId: room.id,
      door: {
        id: `door-${Date.now()}`,
        wall: 'south',
        position: 500,
        width: 900,
      },
    });
  };

  return (
    <div className="section">
      <h2>D&oslash;re</h2>
      {room.doors.map((door) => (
        <div key={door.id} className="door-item">
          <label>
            V&aelig;g
            <select
              value={door.wall}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_DOOR',
                  roomId: room.id,
                  doorId: door.id,
                  updates: { wall: e.target.value as WallSide },
                })
              }
            >
              {Object.entries(WALL_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Position (mm)
            <input
              type="number"
              value={door.position}
              min={0}
              max={getWallLength(room, door.wall) - door.width}
              step={50}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_DOOR',
                  roomId: room.id,
                  doorId: door.id,
                  updates: { position: Number(e.target.value) },
                })
              }
            />
          </label>
          <label>
            Bredde (mm)
            <input
              type="number"
              value={door.width}
              min={600}
              max={2000}
              step={50}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_DOOR',
                  roomId: room.id,
                  doorId: door.id,
                  updates: { width: Number(e.target.value) },
                })
              }
            />
          </label>
          <button
            className="btn-delete-small"
            onClick={() =>
              dispatch({
                type: 'DELETE_DOOR',
                roomId: room.id,
                doorId: door.id,
              })
            }
          >
            Slet
          </button>
        </div>
      ))}
      <button className="btn-secondary" onClick={addDoor}>
        + Tilf&oslash;j d&oslash;r
      </button>
    </div>
  );
}
