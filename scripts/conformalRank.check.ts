// Run: node --experimental-strip-types scripts/conformalRank.check.ts
import assert from "node:assert/strict";
import { rankModel } from "../src/data/conformalRank.ts";

// n = 9, 90%: rank = ceil(10 * 0.9) = 9, naive = ceil(8.1) = 9. Same answer.
let m = rankModel(9, 0.9);
assert.equal(m.rank, 9);
assert.equal(m.naiveRank, 9);

// n = 20, 90%: rank = ceil(18.9) = 19 covers 19/21; naive ceil(18) = 18 covers 18/21 < 0.9.
m = rankModel(20, 0.9);
assert.equal(m.rank, 19);
assert.equal(m.naiveRank, 18);
assert.ok(m.coverage >= 0.9 && m.naiveCoverage < 0.9);

// n = 10, 95%: rank = ceil(10.45) = 11 > 10, so the honest width is infinite; naive stays finite.
m = rankModel(10, 0.95);
assert.equal(m.feasible, false);
assert.equal(m.width, Infinity);
assert.ok(Number.isFinite(m.naiveWidth));
assert.equal(m.floorN, 19); // need n >= 19 for 95%

// Float noise: 11 * 0.9 must give rank 9 at n = 10, not 10.
assert.equal(rankModel(10, 0.9).rank, 10); // ceil(9.9) = 10
assert.equal(rankModel(8, 0.9).rank, 9); // ceil(8.1) = 9 > 8: infeasible
assert.equal(rankModel(8, 0.9).feasible, false);

// The correct rule never under-covers whenever it is feasible.
for (let n = 2; n <= 60; n++)
  for (const level of [0.8, 0.85, 0.9, 0.95])
    if (rankModel(n, level).feasible) assert.ok(rankModel(n, level).coverage >= level - 1e-12);

console.log("conformalRank: ok");
