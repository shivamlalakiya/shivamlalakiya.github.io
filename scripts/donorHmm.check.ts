// Run: node --experimental-strip-types scripts/donorHmm.check.ts
import assert from "node:assert/strict";
import { DONORS, TRANSITION, filter, nextGift } from "../src/data/donorHmm.ts";

for (const row of TRANSITION) assert.ok(Math.abs(row.reduce((a, b) => a + b, 0) - 1) < 1e-12);

for (const gifts of Object.values(DONORS))
  for (const b of filter(gifts)) assert.ok(Math.abs(b.reduce((a, x) => a + x, 0) - 1) < 1e-12);

const argmax = (b: number[]) => b.indexOf(Math.max(...b));

// Year 0 is certainly New; a steady giver ends Active.
assert.equal(filter([1])[0][0], 1);
assert.equal(argmax(filter(DONORS.Steady).at(-1)!), 1);

// Five silent years: most likely Lapsed, and the next-gift forecast falls hard.
const fading = filter(DONORS.Fading);
assert.equal(argmax(fading.at(-1)!), 3);
assert.ok(nextGift(fading.at(-1)!) < 0.2);
assert.ok(nextGift(filter(DONORS.Steady).at(-1)!) > 0.7);

// Comeback: Lapsed after the gap, Active again after the first returning gift.
const comeback = filter(DONORS.Comeback);
assert.equal(argmax(comeback[5]), 3);
assert.equal(argmax(comeback[6]), 1);

console.log("donorHmm: ok");
