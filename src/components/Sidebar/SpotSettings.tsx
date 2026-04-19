import { Room } from '../../types';
import { useApp } from '../../context/AppContext';

interface Props {
  room: Room;
}

export function SpotSettings({ room }: Props) {
  const { dispatch } = useApp();

  const update = (updates: Partial<Room>) => {
    dispatch({ type: 'UPDATE_ROOM', id: room.id, updates });
  };

  return (
    <div className="section">
      <h2>Spots</h2>

      <p className="hint">Klik p&aring; loftet for at placere spots. H&oslash;jreklik for at slette. Tr&aelig;k for at flytte.</p>

      <label>
        Udsk&aelig;ringsdiameter (mm)
        <input
          type="number"
          value={room.spotDiameter}
          min={30}
          max={200}
          step={1}
          onChange={(e) => update({ spotDiameter: Number(e.target.value) })}
        />
      </label>

      <label>
        Lofth&oslash;jde (mm)
        <input
          type="number"
          value={room.ceilingHeight}
          min={1500}
          max={5000}
          step={100}
          onChange={(e) => update({ ceilingHeight: Number(e.target.value) })}
        />
      </label>

      <label>
        Spredningsvinkel (grader)
        <input
          type="number"
          value={room.lightConeAngle}
          min={5}
          max={180}
          step={5}
          onChange={(e) => update({ lightConeAngle: Number(e.target.value) })}
        />
      </label>

      <div className="toggle-row">
        <span>Vis lyskegler</span>
        <button
          className={`toggle ${room.showLightCones ? 'on' : ''}`}
          onClick={() =>
            dispatch({ type: 'TOGGLE_LIGHT_CONES', roomId: room.id })
          }
        >
          {room.showLightCones ? 'Til' : 'Fra'}
        </button>
      </div>

      {room.spots.length > 0 && (
        <p className="spot-count">{room.spots.length} spot(s) placeret</p>
      )}
    </div>
  );
}
