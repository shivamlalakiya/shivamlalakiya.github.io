import { useState, type ReactNode } from "react";
import "./styles/Explainer.css";
import { DONORS, GIFT, STATES, TRANSITION, filter, nextGift } from "../data/donorHmm";
import { publications } from "../data/publications";

// Prototype: the donor-lifecycle HMM paper as a state diagram. Same pattern as RankExplainer:
// one model (src/data/donorHmm.ts), guided steps, Explore mode, Evidence drawer.

const paper = publications.find((p) => p.title.startsWith("Smart Segmentation"));
const pct = (v: number) => `${Math.round(v * 100)}%`;
const top = (b: number[]) => b.indexOf(Math.max(...b));

type Step = { title: string; donor: string; t: number; text: (b: number[], t: number) => string };

const STEPS: Step[] = [
  {
    title: "Hidden states",
    donor: "Steady", t: 0,
    text: () => "The model never sees a donor's state. Each year it sees one thing: did a gift arrive. Year 1 is a first gift, so the donor starts as New.",
  },
  {
    title: "Yearly odds",
    donor: "Steady", t: 4,
    text: (b) => `Arrows are the odds of moving between states in a year. A donor who keeps giving settles into Active (${pct(b[1])} sure), with a ${pct(nextGift(b))} chance of a gift next year.`,
  },
  {
    title: "Silence is evidence",
    donor: "Fading", t: 6,
    text: (b, t) => `No gift in year ${t + 1} either. Every quiet year moves the belief toward Lapsed, now ${pct(b[3])}, and the chance of a gift next year falls to ${pct(nextGift(b))}.`,
  },
  {
    title: "A lapse is not a loss",
    donor: "Comeback", t: 6,
    text: (b) => `Four silent years said Lapsed. One gift in year 7 moves the belief back to Active (${pct(b[1])}). The reactivation arrow is what lets the model believe it.`,
  },
];

const W = 680, H = 384, NR = 36;
const POS = [
  { x: 100, y: 180 },
  { x: 340, y: 72 },
  { x: 580, y: 180 },
  { x: 340, y: 300 },
];
const EDGES = TRANSITION.flatMap((row, i) =>
  row.map((p, j) => ({ i, j, p })).filter((e) => e.p > 0 && e.i !== e.j)
);

// Curved edge from node i to j, bent to one side so A->B and B->A don't overlap.
const edgePath = (i: number, j: number) => {
  const a = POS[i], b = POS[j];
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  const sx = a.x + ux * NR, sy = a.y + uy * NR, ex = b.x - ux * (NR + 6), ey = b.y - uy * (NR + 6);
  const bend = Math.abs(dx) < 1 ? 46 : 28; // the short vertical pair needs more room
  const cx = (sx + ex) / 2 - uy * bend, cy = (sy + ey) / 2 + ux * bend;
  return { d: `M${sx},${sy} Q${cx},${cy} ${ex},${ey}`, lx: (sx + 2 * cx + ex) / 4 - uy * 10, ly: (sy + 2 * cy + ey) / 4 + ux * 10 };
};

const DonorLifecycle = ({ switcher }: { switcher?: ReactNode }) => {
  const [donor, setDonor] = useState("Steady");
  const [gifts, setGifts] = useState(DONORS.Steady);
  const [t, setT] = useState(0);
  const [step, setStep] = useState<number | null>(0);

  const beliefs = filter(gifts);
  const b = beliefs[t];
  const prev = t > 0 ? beliefs[t - 1] : null;
  const flows = EDGES.map((e) => (prev ? prev[e.i] * e.p : 0));
  const maxFlow = Math.max(...flows, 1e-9);
  const likely = top(b);

  const go = (i: number) => {
    setStep(i);
    setDonor(STEPS[i].donor);
    setGifts(DONORS[STEPS[i].donor]);
    setT(STEPS[i].t);
  };
  const pickDonor = (name: string) => {
    setStep(null);
    setDonor(name);
    setGifts(DONORS[name]);
  };
  const flip = () => {
    if (t === 0) return; // year 1 is the first gift by definition
    setStep(null);
    setDonor("Custom");
    setGifts(gifts.map((g, i) => (i === t ? 1 - g : g)));
  };

  const caption = step !== null
    ? STEPS[step].text(b, t)
    : `Year ${t + 1}: ${gifts[t] ? "a gift" : "no gift"}. Most likely ${STATES[likely]} (${pct(b[likely])}). Chance of a gift next year: ${pct(nextGift(b))}.`;

  return (
    <div className="explainer section-container" id="lifecycle">
      <div className="section-mark"><span>Explainer</span></div>
      {switcher}
      <div className="section-hero">
        <h2 className="section-headline">You never see a lapsed donor. You infer one.</h2>
        <p className="section-subhead">
          A hidden Markov model of the donor lifecycle, from my segmentation paper. Pick a donor and step through the years.
        </p>
      </div>

      <div className="explainer-steps" role="tablist" aria-label="Walkthrough steps">
        {STEPS.map((st, i) => (
          <button key={st.title} role="tab" aria-selected={step === i}
            className={`explainer-step ${step === i ? "explainer-step-active" : ""}`}
            onClick={() => go(i)} data-cursor="disable">
            <span>{i + 1}</span> {st.title}
          </button>
        ))}
        <button role="tab" aria-selected={step === null}
          className={`explainer-step ${step === null ? "explainer-step-active" : ""}`}
          onClick={() => setStep(null)} data-cursor="disable">
          Explore
        </button>
      </div>

      <div className="explainer-body">
        <figure className="explainer-figure">
          <div className="hmm-years" aria-label="Giving record by year">
            {gifts.map((g, i) => (
              <button key={i}
                className={`hmm-year ${g ? "hmm-year-gift" : ""} ${i === t ? "hmm-year-now" : ""} ${i > t ? "hmm-year-future" : ""}`}
                onClick={() => { setStep(null); setT(i); }}
                aria-label={`Year ${i + 1}: ${g ? "gift" : "no gift"}`}
                aria-pressed={i === t}
                data-cursor="disable">
                <i />
                <span>Y{i + 1}</span>
              </button>
            ))}
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={caption}>
            <defs>
              <marker id="hmm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
                <path d="M0,0 L10,5 L0,10 z" className="hmm-arrowhead" />
              </marker>
            </defs>
            {EDGES.map((e, k) => {
              const { d, lx, ly } = edgePath(e.i, e.j);
              const hot = flows[k] / maxFlow;
              return (
                <g key={`${e.i}-${e.j}`} className={`hmm-edge ${e.i === 3 && e.j === 1 ? "hmm-edge-re" : ""}`}
                  style={{ opacity: prev ? 0.25 + 0.75 * hot : 0.55 }}>
                  <path d={d} strokeWidth={1 + 5 * e.p} markerEnd="url(#hmm-arrow)" />
                  <text x={lx} y={ly} textAnchor="middle">{pct(e.p)}</text>
                </g>
              );
            })}
            {STATES.map((name, i) => (
              <g key={name} className={`hmm-node ${i === likely ? "hmm-node-top" : ""}`}>
                <circle className="hmm-node-ring" cx={POS[i].x} cy={POS[i].y} r={NR} />
                <circle className="hmm-node-fill" cx={POS[i].x} cy={POS[i].y} r={NR * Math.sqrt(b[i])} />
                <text className="hmm-node-name" x={POS[i].x} y={i === 3 ? POS[i].y + NR + 20 : POS[i].y - NR - 24} textAnchor="middle">{name}</text>
                <text className="hmm-node-p" x={POS[i].x} y={POS[i].y + 5} textAnchor="middle">{pct(b[i])}</text>
                {TRANSITION[i][i] > 0 && (
                  <text className="hmm-node-stay" x={POS[i].x} y={i === 3 ? POS[i].y + NR + 36 : POS[i].y - NR - 9} textAnchor="middle">
                    stays {pct(TRANSITION[i][i])}
                  </text>
                )}
              </g>
            ))}
          </svg>
          <figcaption aria-live="polite">{caption}</figcaption>
        </figure>

        <div className="explainer-panel">
          <div className="ex-control">
            <span>Donor</span>
            <div className="hmm-donors">
              {Object.keys(DONORS).map((name) => (
                <button key={name} className={`explainer-step ${donor === name ? "explainer-step-active" : ""}`}
                  onClick={() => pickDonor(name)} data-cursor="disable">{name}</button>
              ))}
            </div>
          </div>
          <label className="ex-control">
            <span>Year <b>{t + 1}</b></span>
            <input type="range" min={0} max={gifts.length - 1} value={t}
              onChange={(e) => { setStep(null); setT(+e.target.value); }} />
          </label>
          <button className="explainer-step hmm-flip" onClick={flip} disabled={t === 0} data-cursor="disable">
            {t === 0 ? "Year 1 is the first gift" : `Change year ${t + 1} to ${gifts[t] ? "no gift" : "a gift"}`}
          </button>

          <dl className="ex-readout">
            <div>
              <dt>Most likely state</dt>
              <dd className="ex-k">{STATES[likely]} <small>{pct(b[likely])} sure</small></dd>
            </div>
            <div>
              <dt>Chance of a gift next year</dt>
              <dd className="ex-naive">{pct(nextGift(b))}</dd>
            </div>
          </dl>

          <details className="evidence">
            <summary data-cursor="disable">Evidence</summary>
            <p><b>Illustrative</b> Transition and gift odds here are made up to show the mechanics. They are not fitted, and not the paper's estimates.</p>
            <p><b>Assumes</b> yearly steps, next year depends only on this year's state, and the only signal is gift or no gift (gift probability by state: {GIFT.map(pct).join(", ")}). The paper also clusters donors first; that is not shown.</p>
            <p><b>Method</b> Forward filtering: carry the belief through the arrows, then reweight by how likely this year's record is in each state.</p>
            <p>
              <b>Sources</b>{" "}
              {paper?.link && <a href={paper.link} target="_blank" rel="noreferrer" data-cursor="disable">the segmentation paper</a>}
              {", "}
              <a href="https://ieeexplore.ieee.org/document/18626" target="_blank" rel="noreferrer" data-cursor="disable">Rabiner's HMM tutorial</a>.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
};

export default DonorLifecycle;
