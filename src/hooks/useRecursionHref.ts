import { useCallback, useEffect, useState } from "react";
import type { MouseEvent } from "react";

export const RECURSION_EVENT = "portfolio:recursion";

export function readRecursionDepth(): number {
  if (typeof window === "undefined") return 0;
  const params = new URLSearchParams(window.location.search);
  const parsed = parseInt(params.get("recursion") || "0", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

export function setRecursionDepth(nextDepth: number) {
  if (typeof window === "undefined") return;
  const cleanPath = window.location.pathname + window.location.hash;
  const nextUrl = nextDepth > 0 ? `/?recursion=${nextDepth}` : cleanPath;
  window.history.pushState({}, "", nextUrl);
  window.dispatchEvent(new CustomEvent(RECURSION_EVENT));
}

/**
 * Shared hook synchronizing ?recursion=<depth> across in-place pushState
 * transitions and browser back/forward navigation.
 */
export function useRecursionState() {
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

  const recurseDeeper = useCallback(() => {
    setRecursionDepth(readRecursionDepth() + 1);
  }, []);

  const handleLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }
      event.preventDefault();
      recurseDeeper();
    },
    [recurseDeeper],
  );

  return {
    depth,
    nextHref: `/?recursion=${depth + 1}`,
    recurseDeeper,
    handleLinkClick,
  };
}
