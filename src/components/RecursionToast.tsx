import { useEffect, useState } from "react";
import { CornerDownLeft, Layers, RotateCcw, X } from "lucide-react";
import {
  RECURSION_EVENT,
  readRecursionDepth,
  setRecursionDepth,
} from "../hooks/useRecursionHref";

const MAX_STACK_DEPTH = 8;

function DrosteLayer({
  level,
  maxVisible,
}: {
  level: number;
  maxVisible: number;
}) {
  if (level >= maxVisible) {
    return (
      <div className="droste-core">
        <span>f({level})</span>
      </div>
    );
  }
  return (
    <div className="droste-frame">
      <div className="droste-mini-bar">
        <span className="droste-dot" />
        <span>SB. · depth={level}</span>
      </div>
      <DrosteLayer level={level + 1} maxVisible={maxVisible} />
    </div>
  );
}

/**
 * Interactive Droste Call-Stack Visualizer triggered by the self-referential
 * "Portfolio ↗" link or Command Palette. Updates ?recursion=<depth> seamlessly
 * without full-page reloads and simulates Stack Overflow at depth >= 8.
 */
export function RecursionToast() {
  const [depth, setDepth] = useState(0);

  useEffect(() => {
    const sync = () => setDepth(readRecursionDepth());
    sync();
    window.addEventListener(RECURSION_EVENT, sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener(RECURSION_EVENT, sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  if (depth === 0) return null;

  const isStackOverflow = depth >= MAX_STACK_DEPTH;
  const visibleLayers = Math.min(depth, 5);
  const frames = Array.from({ length: Math.min(depth, MAX_STACK_DEPTH) }, (_, i) => i + 1).reverse();

  function handleDismiss() {
    setRecursionDepth(0);
  }

  return (
    <aside
      role="alert"
      aria-live="assertive"
      className={`recursion-toast droste-panel${isStackOverflow ? " is-overflow" : ""}`}
    >
      <div className="recursion-toast-content">
        <div className="recursion-toast-body">
          <div className="droste-header-row">
            <span className="eyebrow">
              {isStackOverflow
                ? `STACK OVERFLOW // DEPTH ${depth}`
                : `CALL STACK // FRAME #${depth}`}
            </span>
            <button
              type="button"
              className="recursion-toast-close"
              onClick={handleDismiss}
              title="Close call stack"
              aria-label="Dismiss recursion toast"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <p className="recursion-toast-title">
            {isStackOverflow
              ? "RangeError: Maximum call stack size exceeded"
              : "And that, ladies and gentlemen, is recursion."}
          </p>

          <p className="recursion-toast-desc">
            {isStackOverflow
              ? `Portfolio.render() called itself ${depth} times without hitting a base case.`
              : `portfolio() invoked portfolio() at depth #${depth}. Push another frame or unwind.`}
          </p>

          <div className="droste-stage" aria-hidden="true">
            <DrosteLayer level={1} maxVisible={visibleLayers} />
          </div>

          <ul className="callstack-trace" aria-label="Active call stack frames">
            {frames.slice(0, 4).map((frameNum) => (
              <li
                key={frameNum}
                className={frameNum === depth ? "is-top-frame" : undefined}
              >
                <span>
                  0x7f{String(frameNum).padStart(2, "0")} · renderPortfolio({frameNum})
                </span>
                <span>{frameNum === depth ? "ACTIVE" : "PAUSED"}</span>
              </li>
            ))}
          </ul>

          <div className="droste-actions">
            {!isStackOverflow && (
              <button
                type="button"
                className="project-lab-btn"
                onClick={() => setRecursionDepth(depth + 1)}
              >
                <Layers size={13} aria-hidden="true" />
                <span>Recurse +1</span>
              </button>
            )}
            <button
              type="button"
              className="mini-btn"
              onClick={() => setRecursionDepth(depth - 1)}
            >
              <CornerDownLeft size={12} aria-hidden="true" />
              <span>Pop frame</span>
            </button>
            <button
              type="button"
              className={
                isStackOverflow ? "recursion-reset-btn" : "mini-btn"
              }
              onClick={handleDismiss}
            >
              <RotateCcw size={12} aria-hidden="true" />
              <span>{isStackOverflow ? "Unwind Base Case" : "Reset"}</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
