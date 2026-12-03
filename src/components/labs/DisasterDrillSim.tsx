import { useState } from "react";

type Drill = {
  id: string;
  hazard: string;
  prompt: string;
  options: { label: string; correct: boolean; feedback: string }[];
};

const drills: Drill[] = [
  {
    id: "quake",
    hazard: "Earthquake Tremor",
    prompt: "First immediate action indoors during strong seismic shaking:",
    options: [
      {
        label: "Take elevator down immediately",
        correct: false,
        feedback: "Unsafe — power loss can trap elevators during tremors.",
      },
      {
        label: "Drop, Cover under sturdy desk, Hold On",
        correct: true,
        feedback: "Correct! Protects head and neck from falling debris.",
      },
      {
        label: "Stand directly in front of glass windows",
        correct: false,
        feedback: "Unsafe — shattering glass is a primary indoor hazard.",
      },
    ],
  },
  {
    id: "electrical",
    hazard: "Electrical Panel Fire",
    prompt: "Safe extinguisher choice for an energized circuit breaker fire:",
    options: [
      {
        label: "Pour water bucket directly",
        correct: false,
        feedback: "Dangerous — water conducts electricity and spreads arc risk.",
      },
      {
        label: "Cut main supply + Class C / CO₂ extinguisher",
        correct: true,
        feedback: "Correct! Non-conductive agent eliminates electrocution hazard.",
      },
    ],
  },
];

/**
 * Interactive preparedness drill demonstrating DisasterReady's shared DRY quiz engine.
 */
export function DisasterDrillSim() {
  const [drillIdx, setDrillIdx] = useState(0);
  const [chosenIdx, setChosenIdx] = useState<number | null>(null);

  const drill = drills[drillIdx];
  const chosen = chosenIdx !== null ? drill.options[chosenIdx] : null;

  return (
    <div className="sim-stage">
      <div className="sim-controls-row">
        {drills.map((d, idx) => (
          <button
            key={d.id}
            type="button"
            className="domain-pill"
            aria-pressed={drillIdx === idx}
            onClick={() => {
              setDrillIdx(idx);
              setChosenIdx(null);
            }}
          >
            {d.hazard}
          </button>
        ))}
      </div>

      <p style={{ margin: 0, fontWeight: 600, fontSize: "0.92rem" }}>
        {drill.prompt}
      </p>

      <div className="sim-controls-row">
        {drill.options.map((opt, idx) => (
          <button
            key={opt.label}
            type="button"
            className="mini-btn"
            style={{ padding: "0.45rem 0.75rem", fontSize: "0.76rem" }}
            aria-pressed={chosenIdx === idx}
            onClick={() => setChosenIdx(idx)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {chosen && (
        <div className={`sim-node ${chosen.correct ? "is-done" : "is-fallback"}`}>
          <span className="eyebrow">
            {chosen.correct ? "PREPAREDNESS VERIFIED" : "HAZARD WARNING"}
          </span>
          <span style={{ fontSize: "0.84rem" }}>{chosen.feedback}</span>
        </div>
      )}
    </div>
  );
}
