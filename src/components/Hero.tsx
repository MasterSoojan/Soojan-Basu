/** @jsxImportSource react */
// Preserve React JSX when this component is imported by the Node-side renderer
// test; Playwright otherwise rewrites JSX into its own component descriptors.
import { useState } from "react";
import { ArrowUpRight, Box, Download, Cpu, Layers, Sparkles, Terminal } from "lucide-react";
import { profile, education, experience } from "../content/portfolio";
import { domainConfigs } from "../content/labs";
import type { DomainFocus, LabId } from "../content/labs";
import { BentoPanel } from "./BentoPanel";
import { CyberCore3DCanvas } from "./CyberCore3DCanvas";
import { ExternalProfiles } from "./ExternalProfiles";
import { ReactiveTopologyCanvas } from "./ReactiveTopologyCanvas";

type HeroProps = {
  activeDomain?: DomainFocus;
  onSelectDomain?: (domain: DomainFocus) => void;
  onOpenLab?: (labId: LabId) => void;
};

/**
 * Precision Engineering Lab hero bento combining a switchable 2D PCB / 3D Neural-Core
 * topology canvas, interactive domain focus switcher, framed portrait badge, and telemetry facts.
 */
export function Hero({
  activeDomain = "all",
  onSelectDomain,
  onOpenLab,
}: HeroProps) {
  const [canvasMode, setCanvasMode] = useState<"2d" | "3d">("2d");
  const currentDomain =
    domainConfigs.find((item) => item.id === activeDomain) ?? domainConfigs[0];

  return (
    <BentoPanel
      as="section"
      id="home"
      tabIndex={-1}
      className="hero-bento"
      aria-labelledby="hero-title"
      reticles
    >
      {canvasMode === "3d" ? (
        <CyberCore3DCanvas />
      ) : (
        <ReactiveTopologyCanvas />
      )}

      <div className="hero-main">
        <div className="hero-telemetry-bar">
          <div className="status-pill">
            <span className="status-pulse" aria-hidden="true" />
            <span>Open to developer opportunities</span>
          </div>
          <span className="coord-pill">
            22.5726°N · 88.3639°E · {profile.location}
          </span>
          <div
            className="canvas-mode-switch"
            role="group"
            aria-label="Hero backdrop visualization mode"
          >
            <button
              type="button"
              className="canvas-mode-btn"
              aria-pressed={canvasMode === "2d"}
              onClick={() => setCanvasMode("2d")}
            >
              2D Mesh
            </button>
            <button
              type="button"
              className="canvas-mode-btn"
              aria-pressed={canvasMode === "3d"}
              onClick={() => setCanvasMode("3d")}
            >
              <Box size={11} aria-hidden="true" />
              <span>3D Core</span>
            </button>
          </div>
        </div>

        <div className="hero-headline-block">
          <h1 id="hero-title">
            {profile.givenName} <span>{profile.familyName}.</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-description">{profile.introduction}</p>
        </div>

        <div className="domain-switcher-wrap">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.65rem" }}>
            <span className="domain-switcher-label">
              Filter lab telemetry focus
            </span>
            {activeDomain !== "all" && (
              <a
                href="#projects"
                className="eyebrow"
                style={{ textDecoration: "none", fontSize: "0.7rem" }}
              >
                Jump to highlighted projects ↓
              </a>
            )}
          </div>
          <div
            className="domain-switcher"
            role="group"
            aria-label="Filter portfolio by engineering domain"
          >
            {domainConfigs.map((domain) => (
              <button
                key={domain.id}
                type="button"
                className="domain-pill"
                aria-pressed={activeDomain === domain.id}
                onClick={() => onSelectDomain?.(domain.id)}
              >
                {domain.id === "all" && <Layers size={13} aria-hidden="true" />}
                {domain.id === "ai" && <Sparkles size={13} aria-hidden="true" />}
                {domain.id === "web" && <Terminal size={13} aria-hidden="true" />}
                {domain.id === "embedded" && <Cpu size={13} aria-hidden="true" />}
                <span>{domain.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="actions">
          <a className="button primary" href="#projects">
            <span>Explore my work</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="button secondary" href={profile.resume} download>
            <Download size={16} aria-hidden="true" />
            <span>Download resume</span>
          </a>
          <button
            type="button"
            className="button signal"
            onClick={() => onOpenLab?.(currentDomain.defaultLab)}
          >
            <span>Launch {currentDomain.shortLabel} Lab ⚡</span>
          </button>
        </div>

        <div className="social-links">
          <ExternalProfiles />
          <a href={`mailto:${profile.email}`}>Email me ↗</a>
        </div>
      </div>

      <aside className="hero-aside" aria-label="At a glance">
        <div className="portrait-stage">
          <div
            className="monogram"
            aria-hidden={profile.avatarUrl ? undefined : true}
          >
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="monogram-img"
                fetchPriority="high"
              />
            ) : (
              <span className="monogram-letters">{profile.initials}</span>
            )}
          </div>
          <div className="portrait-badge-meta">
            <span className="portrait-id">ID // SB-2027</span>
            <strong className="font-display">{profile.name}</strong>
            <p className="portrait-summary">
              Engineering deterministic workflows around probabilistic AI and
              real-world hardware.
            </p>
          </div>
        </div>

        <div className="glance-grid">
          <div className="glance">
            <span className="eyebrow">Currently</span>
            <strong>{experience[0].headlineRole}</strong>
            <span>{experience[0].shortCompany}</span>
          </div>
          <div className="glance">
            <span className="eyebrow">Studying</span>
            <strong>
              {education.shortDegree} · Class of {education.graduationYear}
            </strong>
            <span>{education.institution}</span>
          </div>
          <div className="glance">
            <span className="eyebrow">Building across</span>
            <strong>AI / Web / Hardware</strong>
            <span>From structured data to connected devices.</span>
          </div>
        </div>

        <div className="focus-telemetry-card">
          <div className="focus-telemetry-text">
            <strong>{currentDomain.metric}</strong>
            <span>{currentDomain.summary}</span>
          </div>
          <button
            type="button"
            className="lab-mini-btn"
            onClick={() => onOpenLab?.(currentDomain.defaultLab)}
          >
            Inspect
          </button>
        </div>
      </aside>
    </BentoPanel>
  );
}
