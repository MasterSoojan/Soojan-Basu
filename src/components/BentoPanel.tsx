/** @jsxImportSource react */
import type { ReactNode } from "react";
import { useSpotlight } from "../hooks/useSpotlight";

type BentoPanelProps = {
  as?: "div" | "section" | "article";
  id?: string;
  tabIndex?: number;
  className?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  reticles?: boolean;
  children: ReactNode;
};

/**
 * Precision engineered surface panel with local cursor spotlight tracking
 * and optional corner registration reticles.
 */
export function BentoPanel({
  as = "div",
  id,
  tabIndex,
  className = "",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  reticles = false,
  children,
}: BentoPanelProps) {
  const { ref, onPointerMove } = useSpotlight<HTMLElement>();
  const combinedClass = className ? `bento-panel ${className}` : "bento-panel";
  const Tag = as;

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      id={id}
      tabIndex={tabIndex}
      className={combinedClass}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      onPointerMove={onPointerMove}
    >
      {reticles && (
        <>
          <span className="bento-reticle tl" aria-hidden="true" />
          <span className="bento-reticle tr" aria-hidden="true" />
          <span className="bento-reticle bl" aria-hidden="true" />
          <span className="bento-reticle br" aria-hidden="true" />
        </>
      )}
      {children}
    </Tag>
  );
}
