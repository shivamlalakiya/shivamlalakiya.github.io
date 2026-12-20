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
    <div className="ex-switch" role="tablist" aria-label="Choose an explainer">
      {EXPLAINERS.map((e, i) => (
        <button
          key={e.label}
          role="tab"
          aria-selected={i === active}
          className={i === active ? "ex-switch-active" : ""}
          onClick={() => setActive(i)}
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
