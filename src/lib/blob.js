// Organic shapes. Every outline is a hand-placed ring of points (0–100 box),
// smoothed into a closed curve. None of them is symmetric on purpose.

export const SHAPES = {
  a: [[12, 22], [38, 8], [70, 10], [92, 30], [96, 58], [80, 86], [52, 95], [24, 88], [6, 62]],
  b: [[30, 6], [62, 4], [86, 24], [90, 56], [78, 88], [48, 97], [20, 84], [10, 50], [14, 22]],
  c: [[22, 10], [60, 6], [92, 14], [94, 40], [70, 74], [36, 94], [10, 80], [14, 44]],
  d: [[10, 28], [34, 8], [68, 6], [94, 26], [96, 62], [72, 90], [38, 96], [12, 80], [4, 52]],
  e: [[8, 40], [30, 18], [66, 6], [94, 22], [90, 56], [62, 90], [30, 92], [12, 68]],
  f: [[14, 20], [48, 6], [86, 18], [94, 52], [70, 88], [34, 92], [10, 60]],
  // six-cornered box seen from above: corners plus edge midpoints, slightly off
  hex: [[50, 3], [72, 15], [93, 27], [95, 50], [92, 74], [71, 86], [50, 97], [28, 85], [7, 73], [5, 50], [8, 26], [29, 15]],
};

const r = (n) => Math.round(n * 1000) / 1000;

/** Closed Catmull-Rom spline through the points, as an SVG path. */
export function blobPath(points, { scale = 1, tension = 1 } = {}) {
  const p = points.map(([x, y]) => [x * scale, y * scale]);
  const n = p.length;
  let d = `M${r(p[0][0])},${r(p[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n];
    const p1 = p[i];
    const p2 = p[(i + 1) % n];
    const p3 = p[(i + 2) % n];
    const c1 = [p1[0] + ((p2[0] - p0[0]) / 6) * tension, p1[1] + ((p2[1] - p0[1]) / 6) * tension];
    const c2 = [p2[0] - ((p3[0] - p1[0]) / 6) * tension, p2[1] - ((p3[1] - p1[1]) / 6) * tension];
    d += `C${r(c1[0])},${r(c1[1])} ${r(c2[0])},${r(c2[1])} ${r(p2[0])},${r(p2[1])}`;
  }
  return d + 'Z';
}
