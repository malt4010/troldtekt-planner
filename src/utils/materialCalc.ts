import { PanelTile, PanelSize, MaterialSummary } from '../types';
import { PANEL_DIMENSIONS } from '../constants';

export function computeMaterials(
  tiles: PanelTile[],
  panelSize: PanelSize
): MaterialSummary {
  const dim = PANEL_DIMENSIONS[panelSize];
  const fullPanelArea = dim.w * dim.h;

  let fullPanels = 0;
  let cutAreaTotal = 0;

  for (const tile of tiles) {
    if (!tile.isCut) {
      fullPanels++;
    } else {
      cutAreaTotal += tile.w * tile.h;
    }
  }

  // Estimate how many full panels needed for cut pieces
  const cutPanels = Math.ceil(cutAreaTotal / fullPanelArea);
  const totalPanelsNeeded = fullPanels + cutPanels;

  const totalAreaPurchased = totalPanelsNeeded * fullPanelArea;
  const totalAreaUsed = tiles.reduce((sum, t) => sum + t.w * t.h, 0);
  const wastePercent =
    totalAreaPurchased > 0
      ? ((totalAreaPurchased - totalAreaUsed) / totalAreaPurchased) * 100
      : 0;

  return { fullPanels, cutPanels, totalPanelsNeeded, wastePercent };
}
