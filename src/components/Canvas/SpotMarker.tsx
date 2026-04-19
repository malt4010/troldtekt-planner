import { Room, Spot } from '../../types';
import { COLORS } from '../../constants';
import { checkSpotCollision } from '../../utils/geometry';
import { useApp } from '../../context/AppContext';
import { useCallback, useState } from 'react';

interface Props {
  spot: Spot;
  room: Room;
}

export function SpotMarker({ spot, room }: Props) {
  const { dispatch } = useApp();
  const radius = room.spotDiameter / 2;
  const collision = checkSpotCollision(spot.x, spot.y, radius, room);
  const hasWarning = collision.hitsBatten || collision.hitsPanelEdge;
  const [dragging, setDragging] = useState(false);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      setDragging(true);

      const svg = (e.target as SVGElement).closest('svg')!;

      const onMove = (me: globalThis.MouseEvent) => {
        const pt = svg.createSVGPoint();
        pt.x = me.clientX;
        pt.y = me.clientY;
        const svgPt = pt.matrixTransform(svg.getScreenCTM()?.inverse());
        const x = Math.round(Math.max(0, Math.min(room.width, svgPt.x)));
        const y = Math.round(Math.max(0, Math.min(room.depth, svgPt.y)));
        dispatch({ type: 'MOVE_SPOT', roomId: room.id, spotId: spot.id, x, y });
      };

      const onUp = () => {
        setDragging(false);
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };

      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    },
    [dispatch, room.id, room.width, room.depth, spot.id]
  );

  const handleRightClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dispatch({ type: 'DELETE_SPOT', roomId: room.id, spotId: spot.id });
    },
    [dispatch, room.id, spot.id]
  );

  return (
    <g className="spot-marker" style={{ cursor: dragging ? 'grabbing' : 'grab' }}>
      {/* Outer ring */}
      <circle
        cx={spot.x}
        cy={spot.y}
        r={radius + 4}
        fill="none"
        stroke={hasWarning ? COLORS.spotWarning : COLORS.spot}
        strokeWidth={3}
        strokeDasharray={hasWarning ? '8 4' : 'none'}
      />
      {/* Inner circle */}
      <circle
        cx={spot.x}
        cy={spot.y}
        r={radius}
        fill={hasWarning ? COLORS.spotWarning : COLORS.spot}
        fillOpacity={0.3}
        stroke={hasWarning ? COLORS.spotWarning : COLORS.spot}
        strokeWidth={2}
        onMouseDown={handleMouseDown}
        onContextMenu={handleRightClick}
      />
      {/* Center dot */}
      <circle cx={spot.x} cy={spot.y} r={3} fill={COLORS.spot} />
    </g>
  );
}
