import { useApp } from '../../context/AppContext';
import { RoomList } from './RoomList';
import { RoomSettings } from './RoomSettings';
import { DoorEditor } from './DoorEditor';
import { SpotSettings } from './SpotSettings';
import { MaterialList } from './MaterialList';

export function Sidebar() {
  const { activeRoom } = useApp();

  return (
    <div className="sidebar">
      <h1 className="sidebar-title">Troldtekt Planner</h1>
      <RoomList />
      {activeRoom && (
        <>
          <RoomSettings room={activeRoom} />
          <DoorEditor room={activeRoom} />
          <SpotSettings room={activeRoom} />
          <MaterialList room={activeRoom} />
        </>
      )}
    </div>
  );
}
