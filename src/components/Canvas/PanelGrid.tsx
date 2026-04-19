import { Room } from '../../types';
import { COLORS } from '../../constants';
import { computePanelLayout } from '../../utils/panelLayout';

interface Props {
  room: Room;
}

export function PanelGrid({ room }: Props) {
  const tiles = computePanelLayout(room);

  return (
    <g className="panel-grid">
      {tiles.map((tile, i) => (
        <rect
          key={i}
          x={tile.x}
          y={tile.y}
          width={tile.w}
          height={tile.h}
          fill={tile.isCut ? COLORS.panelCutFill : COLORS.panelFill}
          stroke={COLORS.panelStroke}
          strokeWidth={2}
        />
      ))}
    </g>
  );
}
