import { useState, type ReactNode } from "react";
import "./styles/Explainer.css";
import { rankModel, type RankModel } from "../data/conformalRank";
import { publications } from "../data/publications";

// Prototype (idea borrowed from Visualize's lesson pattern): one live model drives the
// figure and the readouts, a short guided walkthrough sets it to telling states, and an
// Evidence drawer says what the picture assumes. The paper is the arXiv rank audit.

const paper = publications.find((p) => p.title.startsWith("A Level Is Not a Rank"));
const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

type Step = { title: string; n: number; level: number; sorted: boolean; naive: boolean; text: (m: RankModel) => string };

const STEPS: Step[] = [
  {
    title: "Scores arrive",
    n: 20, level: 0.9, sorted: false, naive: false,
    text: (m) => `Each of ${m.n} held-out points gives a score: how far off the model was. The interval width will be one of these.`,
  },
  {
    title: "Sort, pick a rank",
    n: 20, level: 0.9, sorted: true, naive: false,
    text: (m) => `Sort them. The level picks a rank, not a score: k = ⌈(n+1)(1−α)⌉ = ⌈${m.n + 1} × ${m.level}⌉ = ${m.rank}. That tile covers ${m.rank}/${m.n + 1} = ${pct(m.coverage)}.`,
  },
  {
    title: "Off by one",
    n: 20, level: 0.9, sorted: true, naive: true,
    text: (m) => `Read ${m.level * 100}% as a rank on n points and you get ⌈n(1−α)⌉ = ${m.naiveRank}. One tile lower, a narrower interval, and coverage drops to ${pct(m.naiveCoverage)}, under the target.`,
  },
  {
    title: "Below the floor",
    n: 10, level: 0.95, sorted: true, naive: true,
    text: (m) => `At ${m.level * 100}% with ${m.n} points the rank is ${m.rank}, past the end of the rail. The honest width is infinite until n ≥ ${m.floorN}. Returning the top score instead is a silent finite return.`,
  },
];

const W = 680, H = 230, L = 18, R = 70, BASE = 170, TOP = 34;

const RankExplainer = ({ switcher }: { switcher?: ReactNode }) => {
  const [n, setN] = useState(20);
  const [level, setLevel] = useState(0.9);
  const [step, setStep] = useState<number | null>(0);
  const m = rankModel(n, level);
  const s = step === null ? null : STEPS[step];
  const sorted = s ? s.sorted : true;
  const naive = s ? s.naive : true;

  const go = (i: number) => {
    setStep(i);
    setN(STEPS[i].n);
    setLevel(STEPS[i].level);
  };

  const slot = (W - L - R) / (n + 1); // one extra slot past the end, for k = n + 1
  const tileW = Math.max(4, slot - 4);
  const order = m.scores.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v || a.i - b.i);
  const posOf = new Map(order.map((o, r) => [o.i, r]));
  const h = (v: number) => (v / 1.2) * (BASE - TOP);
  const xAt = (r: number) => L + r * slot + (slot - tileW) / 2;

  const caption = s
    ? s.text(m)
    : m.feasible
      ? `Rank ${m.rank} of ${n} covers ${pct(m.coverage)} against a ${pct(level)} target. The naive rank ${m.naiveRank} covers ${pct(m.naiveCoverage)}.`
      : `No score is wide enough: rank ${m.rank} is past n = ${n}. The correct width is infinite until n ≥ ${m.floorN}.`;

  return (
    <div className="explainer section-container" id="explainer">
      <div className="section-mark"><span>Explainer</span></div>
      {switcher}
      <div className="section-hero">
        <h2 className="section-headline">A level is not a rank.</h2>
        <p className="section-subhead">
          The one-line bug behind my conformal-prediction audit. Step through it, or drag the controls.
        </p>
      </div>

      <div className="explainer-steps" role="tablist" aria-label="Walkthrough steps">
        {STEPS.map((st, i) => (
          <button
            key={st.title}
            role="tab"
            aria-selected={step === i}
            className={`explainer-step ${step === i ? "explainer-step-active" : ""}`}
            onClick={() => go(i)}
            data-cursor="disable"
          >
            <span>{i + 1}</span> {st.title}
          </button>
        ))}
        <button
          role="tab"
          aria-selected={step === null}
          className={`explainer-step ${step === null ? "explainer-step-active" : ""}`}
          onClick={() => setStep(null)}
          data-cursor="disable"
        >
          Explore
        </button>
      </div>

      <div className="explainer-body">
        <figure className="explainer-figure">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={caption}>
            <line className="ex-rail" x1={L} x2={W - R} y1={BASE + 1} y2={BASE + 1} />
            {m.scores.map((v, i) => {
              const r = sorted ? posOf.get(i)! : i;
              const isK = sorted && m.feasible && r === m.rank - 1;
              const isNaive = sorted && naive && r === m.naiveRank - 1;
              return (
                <rect
                  key={i}
                  className={`ex-tile ${isK ? "ex-tile-k" : ""} ${isNaive && !isK ? "ex-tile-naive" : ""}`}
                  style={{ transform: `translate(${xAt(r)}px, ${BASE - h(v)}px)` }}
                  width={tileW}
                  height={h(v)}
                  rx={2}
                />
              );
            })}
            {sorted && (
              <g className={`ex-inf ${m.feasible ? "" : "ex-inf-on"}`}>
                <rect x={xAt(n)} y={TOP} width={tileW} height={BASE - TOP} rx={2} />
                <text x={xAt(n) + tileW / 2} y={TOP - 8} textAnchor="middle">∞</text>
              </g>
            )}
            {sorted && (() => {
              const kx = xAt(Math.min(m.rank, n + 1) - 1) + tileW / 2;
              const nx = xAt(m.naiveRank - 1) + tileW / 2;
              const same = naive && m.naiveRank === m.rank;
              return (
                <>
                  <text className="ex-mark ex-mark-k" x={kx} y={BASE + 22} textAnchor="middle">k={m.rank}</text>
                  {naive && !same && (
                    <text className="ex-mark ex-mark-naive" x={nx} y={BASE + 40} textAnchor="middle">naive {m.naiveRank}</text>
                  )}
                </>
              );
            })()}
            <text className="ex-axis" x={L} y={H - 4}>{sorted ? "smallest score" : "arrival order"}</text>
            <text className="ex-axis" x={W - R} y={H - 4} textAnchor="end">{sorted ? "largest" : ""}</text>
          </svg>
          <figcaption aria-live="polite">{caption}</figcaption>
        </figure>

        <div className="explainer-panel">
          <label className="ex-control">
            <span>Calibration points <b>n = {n}</b></span>
            <input type="range" min={4} max={40} value={n} onChange={(e) => { setStep(null); setN(+e.target.value); }} />
          </label>
          <label className="ex-control">
            <span>Target coverage <b>{Math.round(level * 100)}%</b></span>
            <input type="range" min={80} max={98} value={Math.round(level * 100)} onChange={(e) => { setStep(null); setLevel(+e.target.value / 100); }} />
          </label>

          <dl className="ex-readout">
            <div>
              <dt>Correct rank ⌈(n+1)(1−α)⌉</dt>
              <dd className="ex-k">{m.rank}{m.feasible ? "" : " > n"} <small>covers {m.feasible ? pct(m.coverage) : "100% (width ∞)"}</small></dd>
            </div>
            <div>
              <dt>Naive rank ⌈n(1−α)⌉</dt>
              <dd className="ex-naive">{m.naiveRank} <small>covers {pct(m.naiveCoverage)}{m.naiveCoverage < level ? `, ${((level - m.naiveCoverage) * 100).toFixed(1)} pts short` : ""}</small></dd>
            </div>
            <div>
              <dt>Feasibility floor</dt>
              <dd>n ≥ {m.floorN}</dd>
            </div>
          </dl>

          <details className="evidence">
            <summary data-cursor="disable">Evidence</summary>
            <p><b>Assumes</b> calibration and test points are exchangeable and scores have no ties. Then the rank-k score covers a new point with probability exactly k/(n+1), averaged over calibration draws.</p>
            <p><b>Not shown</b> ties, weighted or conditional conformal, and the specific libraries and 39 conversion sites the audit covers. Scores here are synthetic.</p>
            <p>
              <b>Sources</b>{" "}
              {paper?.link && <a href={paper.link} target="_blank" rel="noreferrer" data-cursor="disable">the audit preprint</a>}
              {", "}
              <a href="https://arxiv.org/abs/2107.07511" target="_blank" rel="noreferrer" data-cursor="disable">Angelopoulos &amp; Bates, a gentle introduction</a>.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
};

export default RankExplainer;
