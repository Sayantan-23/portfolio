// The hero's 4×4 tile sheet. Colours are a fixed mix, so every deal is balanced; only their places
// change, and two accent tiles never touch. Four cells stay empty.
export const shapes = ["", "qtl", "qtr", "qbl", "qbr", "arch", "ring", "dots", "qbr", "qtl"] as const;
export type Shape = (typeof shapes)[number];
export type Tile = { shape: Shape; color: string; rot: number } | null;

export const shapeName = (shape: Shape) =>
  ({ "": "square", arch: "arch", ring: "ring", dots: "dots" } as Record<string, string>)[shape] ?? "quarter";

const empty = new Set([0, 7, 12, 15]);
const cells = [...Array(16).keys()].filter((i) => !empty.has(i));
const mix = ["c-ink", "c-ink", "c-ink", "c-ink", "c-ink", "c-acc", "c-acc", "c-acc", "c-tone", "c-tone", "c-mute", "c-mute"];

export const touching = (a: number, b: number) =>
  Math.abs(a - b) === 4 || (Math.abs(a - b) === 1 && Math.floor(a / 4) === Math.floor(b / 4));

const pick = <T,>(list: readonly T[], random: () => number) => list[Math.floor(random() * list.length)];

export function deal(random = Math.random): Tile[] {
  let colors = mix;
  for (let n = 0; n < 200; n++) {
    colors = mix.map((c) => [random(), c] as const).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
    const accents = cells.filter((_, k) => colors[k] === "c-acc");
    if (!accents.some((a) => accents.some((b) => a !== b && touching(a, b)))) break;
  }
  const sheet: Tile[] = Array(16).fill(null);
  cells.forEach((cell, k) => (sheet[cell] = { shape: pick(shapes, random), color: colors[k], rot: 0 }));
  return sheet;
}

export const otherShape = (shape: Shape, random = Math.random) => pick(shapes.filter((s) => s !== shape), random);

// The mockup's arrangement: rendered on the server, and shown as-is without JavaScript.
export const startingSheet: Tile[] = (
  [null, ["qbr", "c-ink"], ["", "c-tone"], ["qbl", "c-acc"], ["qtr", "c-mute"], ["dots", "c-ink"], ["qtl", "c-acc"], null,
   ["", "c-ink"], ["arch", "c-tone"], ["ring", "c-mute"], ["qbl", "c-ink"], null, ["", "c-acc"], ["qtl", "c-ink"], null] as const
).map((t) => (t ? { shape: t[0], color: t[1], rot: 0 } : null));

// Where each cell flies in from: x, y, turn.
export const flyFrom = [
  [-220, -160, -90], [-140, -220, 180], [60, -180, 90], [240, -140, -180],
  [-260, -40, 90], [-80, 40, -90], [120, -60, 180], [300, 20, 90],
  [-200, 120, -180], [-40, 200, 90], [160, 160, -90], [280, 100, 180],
  [-240, 240, 90], [-100, 180, -180], [80, 260, 90], [220, 200, -90],
] as const;
