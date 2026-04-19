import { Room } from '../../types';
import { COLORS } from '../../constants';

interface Props {
  room: Room;
}

export function RoomOutline({ room }: Props) {
  const wallWidth = 12;

  // Door rendering helper
  const renderDoors = () => {
    return room.doors.map((door) => {
      let x = 0, y = 0, w = 0, h = 0;
      switch (door.wall) {
        case 'south':
          x = door.position;
          y = -wallWidth / 2;
          w = door.width;
          h = wallWidth;
          break;
        case 'north':
          x = door.position;
          y = room.depth - wallWidth / 2;
          w = door.width;
          h = wallWidth;
          break;
        case 'west':
          x = -wallWidth / 2;
          y = door.position;
          w = wallWidth;
          h = door.width;
          break;
        case 'east':
          x = room.width - wallWidth / 2;
          y = door.position;
          w = wallWidth;
          h = door.width;
          break;
      }
      return (
        <rect
          key={door.id}
          x={x}
          y={y}
          width={w}
          height={h}
          fill={COLORS.door}
          stroke={COLORS.door}
          strokeWidth={1}
        />
      );
    });
  };

  return (
    <g className="room-outline">
      {/* Room boundary */}
      <rect
        x={0}
        y={0}
        width={room.width}
        height={room.depth}
        fill="none"
        stroke={COLORS.wall}
        strokeWidth={wallWidth}
      />

      {/* Doors */}
      {renderDoors()}

      {/* Dimension labels */}
      <text
        x={room.width / 2}
        y={-40}
        textAnchor="middle"
        fontSize="48"
        fill="#666"
      >
        {room.width} mm
      </text>
      <text
        x={-40}
        y={room.depth / 2}
        textAnchor="middle"
        fontSize="48"
        fill="#666"
        transform={`rotate(-90, -40, ${room.depth / 2})`}
      >
        {room.depth} mm
      </text>
    </g>
  );
}
