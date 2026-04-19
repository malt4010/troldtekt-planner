import { Room } from '../../types';
import { COLORS } from '../../constants';
import { getBattenPositions } from '../../utils/panelLayout';

interface Props {
  room: Room;
}

export function BattenGrid({ room }: Props) {
  const positions = getBattenPositions(room);
  const battenWidth = 8;

  return (
    <g className="batten-grid">
      {positions.map((pos, i) =>
        room.battenDirection === 'horizontal' ? (
          <line
            key={i}
            x1={0}
            y1={pos}
            x2={room.width}
            y2={pos}
            stroke={COLORS.batten}
            strokeWidth={battenWidth}
            opacity={0.6}
          />
        ) : (
          <line
            key={i}
            x1={pos}
            y1={0}
            x2={pos}
            y2={room.depth}
            stroke={COLORS.batten}
            strokeWidth={battenWidth}
            opacity={0.6}
          />
        )
      )}
    </g>
  );
}
