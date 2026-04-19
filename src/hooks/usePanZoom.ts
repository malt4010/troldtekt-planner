import { useState, useCallback, useRef, MouseEvent, WheelEvent } from 'react';

interface ViewBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function usePanZoom(initialViewBox: ViewBox) {
  const [viewBox, setViewBox] = useState<ViewBox>(initialViewBox);
  const isPanning = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });
  const svgRef = useRef<SVGSVGElement | null>(null);

  const resetView = useCallback((vb: ViewBox) => {
    setViewBox(vb);
  }, []);

  const onWheel = useCallback((e: WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 1.1 : 0.9;
    const svg = svgRef.current;
    if (!svg) return;

    const rect = svg.getBoundingClientRect();
    const mx = (e.clientX - rect.left) / rect.width;
    const my = (e.clientY - rect.top) / rect.height;

    setViewBox((vb) => {
      const newW = vb.width * factor;
      const newH = vb.height * factor;
      return {
        x: vb.x - (newW - vb.width) * mx,
        y: vb.y - (newH - vb.height) * my,
        width: newW,
        height: newH,
      };
    });
  }, []);

  const onMouseDown = useCallback((e: MouseEvent<SVGSVGElement>) => {
    if (e.button === 1 || (e.button === 0 && e.altKey)) {
      isPanning.current = true;
      lastMouse.current = { x: e.clientX, y: e.clientY };
      e.preventDefault();
    }
  }, []);

  const onMouseMove = useCallback((e: MouseEvent<SVGSVGElement>) => {
    if (!isPanning.current) return;
    const svg = svgRef.current;
    if (!svg) return;

    const rect = svg.getBoundingClientRect();
    setViewBox((vb) => {
      const dx = ((e.clientX - lastMouse.current.x) / rect.width) * vb.width;
      const dy = ((e.clientY - lastMouse.current.y) / rect.height) * vb.height;
      lastMouse.current = { x: e.clientX, y: e.clientY };
      return { ...vb, x: vb.x - dx, y: vb.y - dy };
    });
  }, []);

  const onMouseUp = useCallback(() => {
    isPanning.current = false;
  }, []);

  return {
    viewBox,
    svgRef,
    resetView,
    handlers: {
      onWheel,
      onMouseDown,
      onMouseMove,
      onMouseUp,
      onMouseLeave: onMouseUp,
    },
  };
}
