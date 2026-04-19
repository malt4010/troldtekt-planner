interface Props {
  viewBox: { x: number; y: number; width: number; height: number };
}

export function ScaleIndicator({ viewBox }: Props) {
  // Show a scale bar in bottom-left
  const barLengthMm = viewBox.width > 5000 ? 1000 : 500;
  const label = barLengthMm >= 1000 ? `${barLengthMm / 1000} m` : `${barLengthMm} mm`;

  const x = viewBox.x + viewBox.width * 0.05;
  const y = viewBox.y + viewBox.height * 0.92;

  return (
    <g className="scale-indicator">
      <line
        x1={x}
        y1={y}
        x2={x + barLengthMm}
        y2={y}
        stroke="#666"
        strokeWidth={4}
      />
      <line x1={x} y1={y - 15} x2={x} y2={y + 15} stroke="#666" strokeWidth={3} />
      <line
        x1={x + barLengthMm}
        y1={y - 15}
        x2={x + barLengthMm}
        y2={y + 15}
        stroke="#666"
        strokeWidth={3}
      />
      <text
        x={x + barLengthMm / 2}
        y={y + 50}
        textAnchor="middle"
        fontSize="36"
        fill="#666"
      >
        {label}
      </text>
    </g>
  );
}
