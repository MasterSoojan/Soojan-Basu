import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, ShieldAlert, CheckCircle2 } from "lucide-react";

type StageState = "idle" | "running" | "fallback" | "done";

type EvalStage = {
  id: string;
  label: string;
  rawWeight: number;
  status: StageState;
  engine: string;
  score: number | null;
};

const initialStages: EvalStage[] = [
  {
    id: "impl",
    label: "New Implementation",
    rawWeight: 0.4,
    status: "idle",
    engine: "Primary LLM",
    score: null,
  },
  {
    id: "mig",
    label: "Migration",
    rawWeight: 0.35,
    status: "idle",
    engine: "Primary LLM",
    score: null,
  },
  {
    id: "ams",
    label: "AMS Support",
    rawWeight: 0.25,
    status: "idle",
    engine: "Primary LLM",
    score: null,
  },
];

/**
 * Interactive simulation of the Humanize concurrent asyncio LLM evaluation
 * pipeline with fault-tolerant multi-engine fallback and deterministic scoring.
 */
export function AiPipelineSim() {
  const [injectFault, setInjectFault] = useState(false);
  const [running, setRunning] = useState(false);
  const [phaseLabel, setPhaseLabel] = useState("Ready to dispatch asyncio.gather()");
  const [stages, setStages] = useState<EvalStage[]>(initialStages);
  const timersRef = useRef<number[]>([]);

  function clearTimers() {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }

  useEffect(() => clearTimers, []);

  function reset() {
    clearTimers();
    setRunning(false);
    setStages(initialStages);
    setPhaseLabel("Ready to dispatch asyncio.gather()");
  }

  function runSimulation() {
    clearTimers();
    setRunning(true);
    setPhaseLabel("1/3 · Extracting web context & dispatching asyncio.gather()...");
    setStages(
      initialStages.map((s) => ({
        ...s,
        status: "running",
        engine: "Primary LLM",
        score: null,
      })),
    );

    const t1 = window.setTimeout(() => {
      setStages((prev) =>
        prev.map((s) =>
          s.id === "impl"
            ? { ...s, status: "done", engine: "Primary LLM", score: 88 }
            : s.id === "mig" && injectFault
              ? { ...s, status: "fallback", engine: "Timeout → Fallback LLM" }
              : s,
        ),
      );
      if (injectFault) {
        setPhaseLabel("2/3 · Primary LLM timed out on Migration — failing over to Secondary Engine...");
      } else {
        setPhaseLabel("2/3 · Concurrent Pydantic structured outputs validating...");
      }
    }, 520);

    const t2 = window.setTimeout(() => {
      setStages((prev) =>
        prev.map((s) =>
          s.id === "ams"
            ? { ...s, status: "done", engine: "Primary LLM", score: 82 }
            : s.id === "mig"
              ? {
                  ...s,
                  status: "done",
                  engine: injectFault ? "Fallback LLM (OK)" : "Primary LLM",
                  score: 91,
                }
              : s,
        ),
      );
      setPhaseLabel("3/3 · Deterministic normalizer computed score & DOCX/PDF report ready.");
      setRunning(false);
    }, injectFault ? 1250 : 950);

    timersRef.current.push(t1, t2);
  }

  const allDone = stages.every((s) => s.status === "done" && s.score !== null);
  const weightedTotal = allDone
    ? Math.round(
        stages.reduce((acc, s) => acc + (s.score ?? 0) * s.rawWeight, 0) * 10,
      ) / 10
    : null;

  return (
    <div className="sim-stage">
      <div className="sim-controls-row">
        <button
          type="button"
          className="button primary"
          onClick={runSimulation}
          disabled={running}
        >
          <Play size={14} aria-hidden="true" />
          <span>{running ? "Running Pipeline..." : "Run Concurrent Pipeline"}</span>
        </button>

        <button
          type="button"
          className={`domain-pill`}
          aria-pressed={injectFault}
          onClick={() => setInjectFault(!injectFault)}
        >
          <ShieldAlert size={14} aria-hidden="true" />
          <span>
            {injectFault ? "Fault Injection: ON (Timeout)" : "Inject Primary LLM Timeout"}
          </span>
        </button>

        <button type="button" className="chess-mini-btn" onClick={reset}>
          <RotateCcw size={12} aria-hidden="true" /> Reset
        </button>
      </div>

      <p className="eyebrow">{phaseLabel}</p>

      <div className="sim-pipeline-nodes">
        {stages.map((stage) => {
          const stateClass =
            stage.status === "running"
              ? " is-running"
              : stage.status === "fallback"
                ? " is-fallback"
                : stage.status === "done"
                  ? " is-done"
                  : "";
          return (
            <div className={`sim-node${stateClass}`} key={stage.id}>
              <span className="eyebrow">WEIGHT {Math.round(stage.rawWeight * 100)}%</span>
              <strong>{stage.label}</strong>
              <span className="font-mono-tech muted" style={{ fontSize: "0.75rem" }}>
                {stage.engine}
              </span>
              <span className="font-mono-tech" style={{ fontSize: "0.85rem", fontWeight: 700 }}>
                {stage.score !== null ? `Normalized: ${stage.score}/100` : "Awaiting coroutine..."}
              </span>
            </div>
          );
        })}
      </div>

      {weightedTotal !== null && (
        <div className="focus-telemetry-card">
          <div className="focus-telemetry-text">
            <strong>
              <CheckCircle2 size={13} style={{ display: "inline", verticalAlign: "-2px" }} aria-hidden="true" />{" "}
              DETERMINISTIC SCORE: {weightedTotal} / 100
            </strong>
            <span>
              LLM assessments validated cleanly; deterministic scoring & DOCX/PDF export complete.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
