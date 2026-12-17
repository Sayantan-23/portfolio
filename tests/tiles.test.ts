import test from "node:test";
import assert from "node:assert/strict";
import { deal, otherShape, startingSheet, touching } from "../lib/tiles";

const accents = (sheet: ReturnType<typeof deal>) =>
  sheet.flatMap((tile, i) => (tile?.color === "c-acc" ? [i] : []));

test("every deal keeps the fixed colour mix, the empty cells, and no touching accents", () => {
  for (let n = 0; n < 500; n++) {
    const sheet = deal();
    assert.deepEqual(sheet.flatMap((t, i) => (t ? [] : [i])), [0, 7, 12, 15]);
    const count = (c: string) => sheet.filter((t) => t?.color === c).length;
    assert.deepEqual([count("c-ink"), count("c-acc"), count("c-tone"), count("c-mute")], [5, 3, 2, 2]);
    const acc = accents(sheet);
    assert.ok(!acc.some((a) => acc.some((b) => a !== b && touching(a, b))), `touching accents in ${acc}`);
  }
});

test("touching means sharing an edge, never wrapping across rows", () => {
  assert.ok(touching(1, 2) && touching(1, 5));
  assert.ok(!touching(3, 4) && !touching(1, 6));
});

test("hover always picks a different shape, and the server sheet matches the mockup", () => {
  for (const shape of ["", "qtl", "ring"] as const) assert.notEqual(otherShape(shape), shape);
  assert.equal(startingSheet.length, 16);
  assert.deepEqual(accents(startingSheet), [3, 6, 13]);
});
