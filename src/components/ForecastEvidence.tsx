import "./styles/Explainer.css";
import { mergedPRs } from "../data/opensource";

// Prototype: an Evidence drawer for the hero fan chart (Visualize puts one on every lesson).
// Recomputes the same monthly counts FanChart uses, so the numbers shown are the inputs.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const stamp = (d: string) => {
  const [m, , y] = d.replace(",", "").split(" ");
  return Number(y) * 12 + MONTHS.indexOf(m);
};
const stamps = mergedPRs.map((pr) => stamp(pr.merged));
const first = Math.min(...stamps);
const perMonth = Array.from({ length: Math.max(...stamps) - first + 1 }, (_, i) => ({
  label: `${MONTHS[(first + i) % 12]} ${String(Math.floor((first + i) / 12)).slice(2)}`,
  count: stamps.filter((s) => s === first + i).length,
}));
const counts = perMonth.map((p) => p.count);
const mean = counts.reduce((a, b) => a + b, 0) / counts.length;
const sd = Math.sqrt(counts.reduce((a, b) => a + (b - mean) ** 2, 0) / (counts.length - 1));
const peak = Math.max(...counts);

const ForecastEvidence = () => (
  <details className="evidence evidence-fan">
    <summary data-cursor="disable">Evidence: how the band is made</summary>
    <div className="ev-bars" aria-label="Merged pull requests per month">
      {perMonth.map((p) => (
        <span key={p.label} title={`${p.label}: ${p.count}`}>
          <i style={{ height: `${(p.count / peak) * 100}%` }} />
          <em>{p.count}</em>
        </span>
      ))}
    </div>
    <p><b>Inputs</b> {mergedPRs.length} merged PRs over {counts.length} months: {mean.toFixed(1)} a month on average, sd {sd.toFixed(1)}. Every one is listed under Research, Open Source.</p>
    <p><b>Method</b> Next h months add mean × h, give or take 1.645 × sd × √h (a normal 90% interval). The lower edge never drops below today's total.</p>
    <p><b>Limits</b> Merges come in batches (several land the same day), so months are not independent and the band is a rough guide, not a promise.</p>
  </details>
);

export default ForecastEvidence;
