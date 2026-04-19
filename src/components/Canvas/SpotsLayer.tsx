import { useCallback } from 'react';
import { Room } from '../../types';
import { useApp } from '../../context/AppContext';
import { SpotMarker } from './SpotMarker';

interface Props {
  room: Room;
}

export function SpotsLayer({ room }: Props) {
  const { dispatch } = useApp();

  const handleClick = useCallback(
    (e: React.MouseEvent<SVGRectElement>) => {
      if (e.altKey) return; // alt is for panning
      e.stopPropagation();

      const svg = (e.target as SVGElement).closest('svg');
      if (!svg) return;

      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const svgPt = pt.matrixTransform(svg.getScreenCTM()?.inverse());

      const x = Math.round(svgPt.x);
      const y = Math.round(svgPt.y);

      // Only place if within room bounds
      if (x >= 0 && x <= room.width && y >= 0 && y <= room.depth) {
        dispatch({
          type: 'ADD_SPOT',
          roomId: room.id,
          spot: {
            id: `spot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            x,
            y,
          },
        });
      }
    },
    [dispatch, room.id, room.width, room.depth]
  );

  return (
    <g className="spots-layer">
      {/* Invisible click target covering the room */}
      <rect
        x={0}
        y={0}
        width={room.width}
        height={room.depth}
        fill="transparent"
        onClick={handleClick}
        style={{ cursor: 'crosshair' }}
      />

      {room.spots.map((spot) => (
        <SpotMarker key={spot.id} spot={spot} room={room} />
      ))}
    </g>
  );
}
