import { mergedPRs } from "../data/opensource";

// Cumulative merged PRs by month, with a naive mean-rate forecast and a 90% interval.
// The band is the one idea of the page: say what you expect, and how sure you are.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const AHEAD = 3;
const Z90 = 1.645;

const stamp = (d: string) => {
  const [m, , y] = d.replace(",", "").split(" ");
  return Number(y) * 12 + MONTHS.indexOf(m);
};

const stamps = mergedPRs.map((pr) => stamp(pr.merged));
const first = Math.min(...stamps);
const last = Math.max(...stamps);
const perMonth = Array.from({ length: last - first + 1 }, (_, i) => stamps.filter((s) => s === first + i).length);
const mean = perMonth.reduce((a, b) => a + b, 0) / perMonth.length;
const sd = Math.sqrt(perMonth.reduce((a, b) => a + (b - mean) ** 2, 0) / (perMonth.length - 1));

const observed: number[] = [];
perMonth.reduce((acc, n) => (observed.push(acc + n), acc + n), 0);
const total = observed[observed.length - 1];
const forecast = Array.from({ length: AHEAD }, (_, i) => {
  const h = i + 1;
  return { mid: total + mean * h, lo: Math.max(total, total + mean * h - Z90 * sd * Math.sqrt(h)), hi: total + mean * h + Z90 * sd * Math.sqrt(h) };
});

const W = 560, H = 340, L = 36, R = 16, T = 20, B = 34;
const n = observed.length + AHEAD;
const x = (i: number) => L + (i * (W - L - R)) / (n - 1);
const yMax = Math.ceil(forecast[AHEAD - 1].hi / 10) * 10;
const y = (v: number) => T + (1 - v / yMax) * (H - T - B);
const label = (i: number) => {
  const s = first + i;
  return `${MONTHS[s % 12]}${s % 12 === 0 || i === 0 || i === n - 1 ? ` ${Math.floor(s / 12)}` : ""}`;
};

const obsPath = observed.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" ");
const anchor = observed.length - 1;
const fPts = [{ mid: total, lo: total, hi: total }, ...forecast];
const bandPath =
  fPts.map((p, i) => `${i ? "L" : "M"}${x(anchor + i)},${y(p.hi)}`).join(" ") +
  " " + [...fPts].reverse().map((p, i) => `L${x(anchor + fPts.length - 1 - i)},${y(p.lo)}`).join(" ") + " Z";
const midPath = fPts.map((p, i) => `${i ? "L" : "M"}${x(anchor + i)},${y(p.mid)}`).join(" ");
const end = forecast[AHEAD - 1];

const FanChart = () => (
  <figure className="fan" aria-label={`Merged open-source pull requests, cumulative: ${total} so far, forecast ${Math.round(end.lo)} to ${Math.round(end.hi)} by ${label(n - 1)}`}>
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-hidden="true">
      {[0, yMax / 2, yMax].map((v) => (
        <g key={v}>
          {v === 0 && <line className="fan-grid" x1={L} x2={W - R} y1={y(v)} y2={y(v)} />}
          <text className="fan-tick" x={L - 8} y={y(v) + 4} textAnchor="end">{Math.round(v)}</text>
        </g>
      ))}
      {[0, anchor, n - 1].map((i) => (
        <text key={i} className="fan-tick" x={x(i)} y={H - 10} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"}>{label(i)}</text>
      ))}
      <path className="fan-band" d={bandPath} />
      <path className="fan-mid" d={midPath} />
      <path className="fan-line" d={obsPath} pathLength={1} />
      {observed.map((v, i) => (i % 2 === 0 || i === anchor) && <circle key={i} className="fan-dot" cx={x(i)} cy={y(v)} r={3.5} />)}
      <line className="fan-now" x1={x(anchor)} x2={x(anchor)} y1={T} y2={H - B} />
    </svg>
    <figcaption>
      <strong>{total} merged pull requests</strong> into open-source forecasting and conformal-prediction libraries since {label(0)}.
      Shaded: a 90% interval for the next {AHEAD} months, from the average monthly rate. Expect {Math.round(end.lo)} to {Math.round(end.hi)} by {label(n - 1)}.
    </figcaption>
  </figure>
);

export default FanChart;
