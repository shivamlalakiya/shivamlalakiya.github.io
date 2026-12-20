import { lazy, Suspense, useEffect, useState } from "react";
import "./styles/TechStack.css";

// The 3D balls are decoration for wide screens; the list below carries the content everywhere.
const TechBalls = lazy(() => import("./TechBalls"));
const wide = () => window.innerWidth > 1024;

// Grouped by what the tool is for in my work, not by logo.
const groups = [
  { use: "Languages", tools: ["Python", "SQL (T-SQL)", "R", "TypeScript", "Shell", "Java", "MATLAB"] },
  { use: "Forecasting and ML", tools: ["ARIMA", "LSTM", "Prophet", "Propensity models", "Conformal prediction", "Computer vision", "PyTorch", "TensorFlow", "scikit-learn", "pandas"] },
  { use: "LLMs and NLP", tools: ["Transformers (BERT)", "RAG", "LangGraph", "MCP", "Agents"] },
  { use: "Data engineering", tools: ["ETL", "Airflow", "dbt", "Kafka", "Snowflake", "SQL Server", "SQL Server Agent", "REST APIs"] },
  { use: "Shipping", tools: ["AWS", "Docker", "Git", "CI/CD"] },
  { use: "Platforms and BI", tools: ["Salesforce", "Tableau", "Power BI", "React", "Next.js"] },
];

const TechStack = () => {
  const [showBalls, setShowBalls] = useState(wide);
  useEffect(() => {
    const onResize = () => setShowBalls(wide());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
  <div className="techstack section-container" id="stack">
    <div className="section-mark"><span>Stack</span></div>
    <h2 className="section-headline">What I reach for.</h2>
    {showBalls && (
      <Suspense fallback={null}>
        <TechBalls />
      </Suspense>
    )}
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
};

export default TechStack;
