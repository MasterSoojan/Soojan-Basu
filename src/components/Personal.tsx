import { personal } from "../content/portfolio";
import { BentoPanel } from "./BentoPanel";
import { ChessMiniBoard } from "./ChessMiniBoard";
import { SectionHeading } from "./SectionHeading";

/**
 * Personal section showcasing competitive cricket, an interactive tactical
 * chess board, spoken languages, and everyday curiosities.
 */
export function Personal() {
  return (
    <section id="beyond-code" aria-label="Beyond code">
      <SectionHeading
        number="05 / Beyond code"
        title="A little more about me."
      />
      <div className="personal-grid">
        <BentoPanel as="article" className="personal-card cricket-feature">
          <span className="eyebrow">CAB Leagues · All-Rounder</span>
          <h3>On the field</h3>
          <p>{personal.cricket}</p>
          <ul className="tags" aria-label="Cricket divisions">
            <li>CAB U-13</li>
            <li>CAB U-15</li>
            <li>CAB U-18</li>
            <li>2nd Division</li>
          </ul>
        </BentoPanel>

        <BentoPanel as="article" className="personal-card chess-feature" reticles>
          <span className="eyebrow">Tactical Challenge</span>
          <h3>At the board</h3>
          <p>{personal.chess}</p>
          <ChessMiniBoard />
        </BentoPanel>

        <BentoPanel as="article" className="personal-card curiosities-feature">
          <span className="eyebrow">Telemetry & Specs</span>
          <h3>Everyday curiosities</h3>
          <p>{personal.interests.join(" · ")}</p>
          <h4>Languages</h4>
          <ul className="tags" aria-label="Spoken languages">
            {personal.languages.map((lang) => (
              <li key={lang}>{lang}</li>
            ))}
          </ul>
        </BentoPanel>
      </div>
    </section>
  );
}
