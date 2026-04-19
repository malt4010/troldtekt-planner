import { useEffect, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import { usePanZoom } from '../../hooks/usePanZoom';
import { RoomOutline } from './RoomOutline';
import { BattenGrid } from './BattenGrid';
import { PanelGrid } from './PanelGrid';
import { SpotsLayer } from './SpotsLayer';
import { LightConeOverlay } from './LightConeOverlay';
import { ScaleIndicator } from './ScaleIndicator';

export function CeilingCanvas() {
  const { activeRoom } = useApp();
  const margin = 400;

  const defaultVB = {
    x: -margin,
    y: -margin,
    width: (activeRoom?.width ?? 4000) + margin * 2,
    height: (activeRoom?.depth ?? 3000) + margin * 2,
  };

  const { viewBox, svgRef, resetView, handlers } = usePanZoom(defaultVB);

  useEffect(() => {
    if (activeRoom) {
      resetView({
        x: -margin,
        y: -margin,
        width: activeRoom.width + margin * 2,
        height: activeRoom.depth + margin * 2,
      });
    }
  }, [activeRoom?.id]);

  const handleClick = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      // Only handle left click without alt (alt is for panning)
      if (e.button !== 0 || e.altKey) return;
      // Handled in SpotsLayer
    },
    []
  );

  if (!activeRoom) {
    return (
      <div className="canvas-empty">
        <p>Tilf&oslash;j et rum for at komme i gang</p>
      </div>
    );
  }

  const vbStr = `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`;

  return (
    <svg
      ref={svgRef}
      className="ceiling-canvas"
      viewBox={vbStr}
      preserveAspectRatio="xMidYMid meet"
      onClick={handleClick}
      {...handlers}
    >
      <defs>
        <pattern
          id="bg-grid"
          width="100"
          height="100"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 100 0 L 0 0 0 100"
            fill="none"
            stroke="#eee"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      {/* Background grid */}
      <rect
        x={viewBox.x}
        y={viewBox.y}
        width={viewBox.width}
        height={viewBox.height}
        fill="url(#bg-grid)"
      />

      {/* Layers back to front */}
      <PanelGrid room={activeRoom} />
      <BattenGrid room={activeRoom} />
      <RoomOutline room={activeRoom} />
      <LightConeOverlay room={activeRoom} />
      <SpotsLayer room={activeRoom} />
      <ScaleIndicator viewBox={viewBox} />
    </svg>
  );
}
