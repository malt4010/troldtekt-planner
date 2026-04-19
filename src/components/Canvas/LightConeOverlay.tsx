import { Room } from '../../types';
import { COLORS } from '../../constants';
import { lightConeRadius } from '../../utils/lightCone';

interface Props {
  room: Room;
}

export function LightConeOverlay({ room }: Props) {
  if (!room.showLightCones || room.spots.length === 0) return null;

  const radius = lightConeRadius(room.ceilingHeight, room.lightConeAngle);

  return (
    <g className="light-cone-overlay">
      {room.spots.map((spot) => (
        <circle
          key={spot.id}
          cx={spot.x}
          cy={spot.y}
          r={radius}
          fill={COLORS.lightCone}
          fillOpacity={0.15}
          stroke={COLORS.lightCone}
          strokeWidth={2}
          strokeOpacity={0.3}
          pointerEvents="none"
        />
      ))}
    </g>
  );
}
