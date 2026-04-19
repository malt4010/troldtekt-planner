import { Room } from '../../types';
import { computePanelLayout } from '../../utils/panelLayout';
import { computeMaterials } from '../../utils/materialCalc';

interface Props {
  room: Room;
}

export function MaterialList({ room }: Props) {
  const tiles = computePanelLayout(room);
  const materials = computeMaterials(tiles, room.panelSize);

  return (
    <div className="section">
      <h2>Materialeliste</h2>
      <table className="material-table">
        <tbody>
          <tr>
            <td>Hele plader</td>
            <td>{materials.fullPanels}</td>
          </tr>
          <tr>
            <td>Sk&aring;rede plader</td>
            <td>{materials.cutPanels}</td>
          </tr>
          <tr className="total-row">
            <td>Total plader</td>
            <td>{materials.totalPanelsNeeded}</td>
          </tr>
          <tr>
            <td>Spild</td>
            <td>{materials.wastePercent.toFixed(1)}%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
