import { useApp } from '../../context/AppContext';

export function RoomList() {
  const { state, dispatch } = useApp();

  return (
    <div className="section">
      <h2>Rum</h2>
      <div className="room-list">
        {state.rooms.map((room) => (
          <div
            key={room.id}
            className={`room-item ${room.id === state.activeRoomId ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_ACTIVE_ROOM', id: room.id })}
          >
            <span className="room-name">{room.name}</span>
            <span className="room-dims">
              {room.width / 1000} x {room.depth / 1000} m
            </span>
            {state.rooms.length > 1 && (
              <button
                className="btn-delete"
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch({ type: 'DELETE_ROOM', id: room.id });
                }}
                title="Slet rum"
              >
                &times;
              </button>
            )}
          </div>
        ))}
      </div>
      <button
        className="btn-primary"
        onClick={() => dispatch({ type: 'ADD_ROOM' })}
      >
        + Tilf&oslash;j rum
      </button>
    </div>
  );
}
