// Genera trazos de pincel sueltos (grosor variable) y los escribe como módulo TS.
//
// Cada trazo es una forma rellena: se recorre una línea central (una bézier
// cuadrática) y se desplazan dos bordes a izquierda y derecha según un perfil de
// grosor. Así el trazo arranca grueso y muere en punta, como una pincelada real.
//
// Uso (desde la raíz del repo): node tools/stroke-gen.mjs
import { writeFileSync } from 'node:fs';

const CANVAS = { width: 300, height: 140 };
const SAMPLES = 50;

function outline({ x0, y0, x1, y1, bow, maxW, minW, power }) {
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;

  // Control point: the midpoint, pushed perpendicular to the chord.
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx + (-dy / len) * bow;
  const cy = my + (dx / len) * bow;

  const point = (t) => {
    const u = 1 - t;
    return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1];
  };

  const tangent = (t) => {
    const u = 1 - t;
    return [2 * u * (cx - x0) + 2 * t * (x1 - cx), 2 * u * (cy - y0) + 2 * t * (y1 - cy)];
  };

  // Thick at the start, a slight belly, dead at the tip.
  const widthAt = (t) => minW + (maxW - minW) * Math.pow(1 - t, power) * (0.75 + 0.35 * Math.sin(Math.PI * t));

  const left = [];
  const right = [];

  for (let i = 0; i <= SAMPLES; i++) {
    const t = i / SAMPLES;
    const [px, py] = point(t);
    const [tx, ty] = tangent(t);
    const tl = Math.hypot(tx, ty) || 1;
    const ux = -ty / tl;
    const uy = tx / tl;
    const w = widthAt(t) / 2;

    left.push([px + ux * w, py + uy * w]);
    right.push([px - ux * w, py - uy * w]);
  }

  return [...left, ...right.reverse()];
}

const round = (n) => n.toFixed(2).replace(/\.?0+$/, '');
const fmt = ([x, y]) => `${round(x)} ${round(y)}`;

const toPath = (points) =>
  ['M' + fmt(points[0]), ...points.slice(1).map((p) => 'L' + fmt(p)), 'Z'].join(' ');

const strokes = [
  // Long diagonal sweep.
  { x0: 20, y0: 120, x1: 286, y1: 30, bow: 28, maxW: 22, minW: 1.2, power: 0.9 },
  // Short, fat dash.
  { x0: 34, y0: 80, x1: 178, y1: 56, bow: -12, maxW: 24, minW: 1.5, power: 0.75 },
  // Thin, long flick.
  { x0: 26, y0: 126, x1: 240, y1: 14, bow: 42, maxW: 12, minW: 0.7, power: 1.05 },
].map((config) => toPath(outline(config)));

const file = `/**
 * Generado por \`tools/stroke-gen.mjs\` — no editar a mano.
 *
 * Pinceladas sueltas para el fondo: formas rellenas con grosor variable, no
 * líneas de trazo uniforme. Todas comparten un lienzo de ${CANVAS.width} × ${CANVAS.height}.
 */
export interface BrushStroke {
  d: string;
  width: number;
  height: number;
}

export const BRUSH_STROKES: readonly BrushStroke[] = [
${strokes.map((d) => `  { d: '${d}', width: ${CANVAS.width}, height: ${CANVAS.height} },`).join('\n')}
];
`;

writeFileSync('src/app/components/ink-layer/strokes.path.ts', file, 'utf8');
console.log(`trazos generados: ${strokes.length} · longitudes ${strokes.map((s) => s.length).join(', ')}`);
