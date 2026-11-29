import { Cpu, ArrowUpRight } from "lucide-react";
import { experience, experienceOverview } from "../content/portfolio";
import { highlightDomainMap } from "../content/labs";
import type { DomainFocus, LabId } from "../content/labs";
import { BentoPanel } from "./BentoPanel";
import { SectionHeading } from "./SectionHeading";

type ExperienceProps = {
  activeDomain?: DomainFocus;
  onOpenLab?: (labId: LabId) => void;
};

/**
 * Professional experience timeline rendering company context, role metadata,
 * domain-filterable deliverable cards, and an interactive AI pipeline launcher.
 */
export function Experience({
  activeDomain = "all",
  onOpenLab,
}: ExperienceProps) {
  return (
    <section id="experience" tabIndex={-1} aria-label="Professional experience">
      <SectionHeading
        number="01 / Experience"
        title="Practical work. Thoughtful engineering."
        description={experienceOverview.description}
      />

      <BentoPanel className="experience-company-note">
        <div className="experience-company-copy">
          <span className="eyebrow">{experienceOverview.companyName}</span>
          <p>{experienceOverview.companySummary}</p>
        </div>
        <button
          type="button"
          className="button secondary"
          onClick={() => onOpenLab?.("ai-product")}
        >
          <Cpu size={15} aria-hidden="true" />
          <span>Inspect AI Pipeline Lab</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </BentoPanel>

      <div className="experience-timeline">
        {experience.map((item) => (
          <BentoPanel
            as="article"
            className="experience-card"
            key={item.id}
            reticles
          >
            <div className="experience-meta">
              <span className="badge-pill">{item.dates}</span>
              <h3>{item.role}</h3>
              <p className="experience-company">{item.company}</p>
              <p className="experience-mode muted">{item.mode}</p>
            </div>

            <div className="experience-content">
              <div className="experience-header">
                <h4>{item.title}</h4>
                {item.summary && (
                  <p className="experience-summary">{item.summary}</p>
                )}
              </div>

              {item.highlights && item.highlights.length > 0 ? (
                <div
                  className="experience-highlights"
                  aria-label="Key deliverables and architecture"
                >
                  {item.highlights.map((highlight) => {
                    const domains = highlightDomainMap[highlight.title] ?? [];
                    const matchesFocus =
                      activeDomain === "all" || domains.includes(activeDomain);
                    const stateClass =
                      activeDomain === "all"
                        ? ""
                        : matchesFocus
                          ? " is-emphasized"
                          : " is-dimmed";

                    return (
                      <div
                        className={`highlight-card${stateClass}`}
                        key={highlight.title}
                      >
                        <div className="highlight-top">
                          <span className="highlight-badge">
                            {highlight.category}
                          </span>
                          <h5 className="highlight-title">{highlight.title}</h5>
                        </div>
                        <p className="highlight-desc">
                          {highlight.description}
                        </p>
                        {highlight.tags && highlight.tags.length > 0 && (
                          <div
                            className="highlight-tags"
                            aria-label="Component tools"
                          >
                            {highlight.tags.map((tag) => (
                              <span className="highlight-tag" key={tag}>
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <ul className="detail-list">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}

              <div className="experience-footer">
                <span className="skills-label">Skills & Technologies</span>
                <ul className="tags" aria-label="Skills used">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </div>
          </BentoPanel>
        ))}
      </div>
    </section>
  );
}
