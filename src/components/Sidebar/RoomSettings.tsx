import { Room, PanelSize, BattenDirection } from '../../types';
import { useApp } from '../../context/AppContext';
import { PANEL_SIZE_LABELS } from '../../constants';

interface Props {
  room: Room;
}

export function RoomSettings({ room }: Props) {
  const { dispatch } = useApp();

  const update = (updates: Partial<Room>) => {
    dispatch({ type: 'UPDATE_ROOM', id: room.id, updates });
  };

  return (
    <div className="section">
      <h2>Rumindstillinger</h2>

      <label>
        Navn
        <input
          type="text"
          value={room.name}
          onChange={(e) => update({ name: e.target.value })}
        />
      </label>

      <label>
        Bredde (mm)
        <input
          type="number"
          value={room.width}
          min={500}
          max={20000}
          step={100}
          onChange={(e) => update({ width: Number(e.target.value) })}
        />
      </label>

      <label>
        Dybde (mm)
        <input
          type="number"
          value={room.depth}
          min={500}
          max={20000}
          step={100}
          onChange={(e) => update({ depth: Number(e.target.value) })}
        />
      </label>

      <label>
        Pladest&oslash;rrelse
        <select
          value={room.panelSize}
          onChange={(e) => update({ panelSize: e.target.value as PanelSize })}
        >
          {Object.entries(PANEL_SIZE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label>
        L&aelig;gteretning
        <select
          value={room.battenDirection}
          onChange={(e) =>
            update({ battenDirection: e.target.value as BattenDirection })
          }
        >
          <option value="horizontal">Vandret</option>
          <option value="vertical">Lodret</option>
        </select>
      </label>

      <label>
        L&aelig;gteafstand c/c (mm)
        <input
          type="number"
          value={room.battenSpacing}
          min={200}
          max={1000}
          step={1}
          onChange={(e) => update({ battenSpacing: Number(e.target.value) })}
        />
      </label>
    </div>
  );
}
