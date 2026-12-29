/**
 * The M² monogram.
 *
 * The M is four folded strokes, one per discipline: software, automation, data, AI.
 * The raised 2 is what happens when they are combined. The SVG logo, the favicon and
 * the 3D sculpture are all built from these points (y points down, as in SVG).
 */
export type Pt = [number, number];

export const STROKES: { id: string; pts: Pt[] }[] = [
  { id: "software", pts: [[0, 0], [22.5, 0], [22.5, 88], [0, 88]] },
  { id: "automation", pts: [[25, 0], [48.75, 46], [48.75, 88], [25, 42]] },
  { id: "data", pts: [[51.25, 46], [75, 0], [75, 42], [51.25, 88]] },
  { id: "ai", pts: [[77.5, 0], [100, 0], [100, 88], [77.5, 88]] },
];

export const TWO: Pt[] = [
  [108, -14], [137, -14], [137, 3.2], [120, 17], [137, 17], [137, 27],
  [108, 27], [108, 12.4], [126.5, -2.6], [126.5, -4], [108, -4],
];

export const VIEWBOX = "0 -14 137 102";
export const toPoints = (pts: Pt[]) => pts.map((p) => p.join(",")).join(" ");
