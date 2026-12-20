// Split-conformal quantile: which calibration score becomes the interval width.
// Pure model, shared by the explainer and its check (scripts/conformalRank.check.ts).
// Assumes exchangeable, continuous (tie-free) scores: rank k covers k/(n+1).

export type RankModel = {
  n: number;
  level: number; // target coverage, 1 - alpha
  scores: number[]; // calibration scores in arrival order
  sorted: number[];
  rank: number; // correct rank ceil((n+1)(1-alpha)); may exceed n
  feasible: boolean; // rank <= n; otherwise the honest answer is +infinity
  width: number; // Infinity when infeasible
  coverage: number; // guaranteed coverage of the correct rule
  naiveRank: number; // ceil(n(1-alpha)): the level read as a rank on n points
  naiveWidth: number; // always finite, which is the bug
  naiveCoverage: number;
  floorN: number; // smallest n for which rank <= n at this level
};

// Deterministic "residuals" so the picture is stable between renders.
export const calibrationScores = (n: number) =>
  Array.from({ length: n }, (_, i) => +(0.15 + Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1).toFixed(2));

export function rankModel(n: number, level: number): RankModel {
  const scores = calibrationScores(n);
  const sorted = [...scores].sort((a, b) => a - b);
  // 1e-9 guards float noise like 11 * 0.9 = 9.900000000000002.
  const rank = Math.ceil((n + 1) * level - 1e-9);
  const feasible = rank <= n;
  const naiveRank = Math.min(n, Math.max(1, Math.ceil(n * level - 1e-9)));
  return {
    n,
    level,
    scores,
    sorted,
    rank,
    feasible,
    width: feasible ? sorted[rank - 1] : Infinity,
    coverage: feasible ? rank / (n + 1) : 1,
    naiveRank,
    naiveWidth: sorted[naiveRank - 1],
    naiveCoverage: naiveRank / (n + 1),
    floorN: Math.ceil(level / (1 - level) - 1e-9),
  };
}
