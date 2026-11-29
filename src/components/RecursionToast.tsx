import { useEffect, useState, useRef } from "react";

/**
 * Easter egg recursion toast triggered when clicking the self-referential
 * "Portfolio ↗" link in the hero, footer, or Command Palette.
 *
 * Detects the redirect depth via ?recursion=<depth>.
 * After 20 redirects, triggers a RangeError: Maximum call stack size exceeded (Stack Overflow).
 */
export function RecursionToast() {
  const [isOpen, setIsOpen] = useState(false);
  const [depth, setDepth] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const recurseVal = parseInt(params.get("recursion") || "0", 10);

    if (recurseVal > 0) {
      setDepth(recurseVal);
      setIsOpen(true);

      if (recurseVal < 20) {
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          setIsOpen(false);
          const cleanUrl = window.location.pathname + window.location.hash;
          window.history.replaceState({}, "", cleanUrl);
        }, 10000);
      }
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (!isOpen || depth === 0) return null;

  const isStackOverflow = depth >= 20;

  function handleDismiss() {
    setIsOpen(false);
    const cleanUrl = window.location.pathname + window.location.hash;
    window.history.replaceState({}, "", cleanUrl);
  }

  return (
    <aside
      role="alert"
      aria-live="assertive"
      className={`recursion-toast ${isStackOverflow ? "is-overflow" : ""}`}
    >
      <div className="recursion-toast-content">
        <div className="recursion-toast-icon" aria-hidden="true">
          {isStackOverflow ? "💥" : "🔄"}
        </div>
        <div className="recursion-toast-body">
          <div className="eyebrow" style={{ marginBottom: "0.2rem" }}>
            STACK FRAME #{depth}
          </div>
          <p className="recursion-toast-title">
            {isStackOverflow
              ? "RangeError: Maximum call stack size exceeded"
              : "And that, ladies and gentlemen, is recursion."}
          </p>
          <p className="recursion-toast-desc">
            {isStackOverflow ? (
              <>
                <strong className="recursion-danger">Stack Overflow!</strong>{" "}
                Call stack reached depth {depth} without encountering a base
                case.
              </>
            ) : (
              <>
                You just redirected to the exact same page!{" "}
                {depth > 1 ? (
                  <span className="recursion-toast-highlight">
                    (Stack frame depth #{depth}. Base case not found!)
                  </span>
                ) : (
                  <span className="recursion-toast-highlight">
                    (To understand recursion, one must first understand
                    recursion.)
                  </span>
                )}
              </>
            )}
          </p>
          {isStackOverflow && (
            <div className="recursion-overflow-actions">
              <a
                href="/"
                className="recursion-reset-btn"
                onClick={handleDismiss}
              >
                Reset Call Stack (Pop frames) ↺
              </a>
            </div>
          )}
        </div>
        <button
          type="button"
          className="recursion-toast-close"
          onClick={handleDismiss}
          title="Close notification"
          aria-label="Dismiss recursion toast"
        >
          ✕
        </button>
      </div>
      {!isStackOverflow && (
        <div className="recursion-progress-track">
          <div className="recursion-progress-bar" />
        </div>
      )}
    </aside>
  );
}
