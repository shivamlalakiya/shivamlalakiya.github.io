import "./styles/TechStack.css";

// Grouped by what the tool is for in my work, not by logo.
const groups = [
  { use: "Modeling", tools: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "pandas"] },
  { use: "Data", tools: ["SQL", "Snowflake", "Airflow"] },
  { use: "Shipping", tools: ["AWS", "Docker"] },
  { use: "Web", tools: ["React", "TypeScript"] },
];

const TechStack = () => (
  <div className="techstack section-container" id="stack">
    <div className="section-mark"><span>Stack</span></div>
    <h2 className="section-headline">What I reach for.</h2>
    <dl className="stack-list">
      {groups.map((g) => (
        <div className="stack-row" key={g.use}>
          <dt>{g.use}</dt>
          <dd>{g.tools.join(", ")}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export default TechStack;
