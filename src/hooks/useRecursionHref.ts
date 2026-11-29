import { useEffect, useState } from "react";

/**
 * Hook to get the next recursion URL for the "Portfolio ↗" navigation link.
 * Reads the current ?recursion query parameter from the URL and returns the incremented query URL.
 */
export function useRecursionHref(): string {
  const [href, setHref] = useState("/?recursion=1");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const current = parseInt(params.get("recursion") || "0", 10);
      setHref(`/?recursion=${current + 1}`);
    }
  }, []);

  return href;
}
