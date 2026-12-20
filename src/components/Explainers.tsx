import { useState } from "react";
import RankExplainer from "./RankExplainer";
import DonorLifecycle from "./DonorLifecycle";

// One section, one explainer at a time, so adding explainers doesn't lengthen the page.
const EXPLAINERS = [
  { label: "Conformal ranks", Component: RankExplainer },
  { label: "Donor lifecycle", Component: DonorLifecycle },
];

const Explainers = () => {
  const [active, setActive] = useState(0);
  const { Component } = EXPLAINERS[active];
  const switcher = (
    <div className="ex-switch" role="group" aria-label="Choose an explainer">
      {EXPLAINERS.map((e, i) => (
        <button
          key={e.label}
          aria-pressed={i === active}
          data-explainer={i}
          className={i === active ? "ex-switch-active" : ""}
          onClick={() => {
            setActive(i);
            // The switcher remounts with the explainer; keep keyboard focus on it.
            requestAnimationFrame(() =>
              document.querySelector<HTMLElement>(`[data-explainer="${i}"]`)?.focus()
            );
          }}
          data-cursor="disable"
        >
          {e.label}
        </button>
      ))}
    </div>
  );
  return <Component key={active} switcher={switcher} />;
};

export default Explainers;
