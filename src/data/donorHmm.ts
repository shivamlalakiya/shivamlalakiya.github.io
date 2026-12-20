// Donor lifecycle as a hidden Markov model: the state is never observed, only whether a
// gift arrived each year. Forward filtering turns that record into a belief over states.
// Numbers are illustrative, not fitted and not taken from the paper.
// Check: node --experimental-strip-types scripts/donorHmm.check.ts

export const STATES = ["New", "Active", "Lapsing", "Lapsed"] as const;

// TRANSITION[from][to], rows sum to 1.
export const TRANSITION = [
  [0, 0.6, 0.3, 0.1],
  [0, 0.8, 0.15, 0.05],
  [0, 0.35, 0.3, 0.35],
  [0, 0.12, 0, 0.88],
];
// P(gift this year | state).
export const GIFT = [0.9, 0.9, 0.4, 0.05];

export const DONORS: Record<string, number[]> = {
  Steady: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  Fading: [1, 1, 1, 0, 1, 0, 0, 0, 0, 0],
  Comeback: [1, 1, 0, 0, 0, 0, 1, 1, 1, 1],
};

const normalize = (v: number[]) => {
  const s = v.reduce((a, b) => a + b, 0);
  return v.map((x) => x / s);
};
const step = (belief: number[]) =>
  STATES.map((_, j) => belief.reduce((acc, b, i) => acc + b * TRANSITION[i][j], 0));

// Belief over states after each year's observation. Year 0 is the first gift: state New.
export function filter(gifts: number[]): number[][] {
  const out: number[][] = [];
  let belief = [1, 0, 0, 0];
  gifts.forEach((g, t) => {
    if (t > 0) belief = step(belief);
    belief = normalize(belief.map((b, i) => b * (g ? GIFT[i] : 1 - GIFT[i])));
    out.push(belief);
  });
  return out;
}

// Forecast: probability of a gift next year given the belief now.
export const nextGift = (belief: number[]) => step(belief).reduce((acc, p, i) => acc + p * GIFT[i], 0);
