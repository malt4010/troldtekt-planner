export function lightConeRadius(ceilingHeight: number, angleDeg: number): number {
  return ceilingHeight * Math.tan((angleDeg / 2) * (Math.PI / 180));
}
