import { FlaskConical, ArrowUpRight } from "lucide-react";
import { projects } from "../content/portfolio";
import { projectDomainMap } from "../content/labs";
import type { DomainFocus, LabId } from "../content/labs";
import { BentoPanel } from "./BentoPanel";
import { ProjectSchematic } from "./ProjectSchematic";
import { SectionHeading } from "./SectionHeading";

type ProjectsProps = {
  activeDomain?: DomainFocus;
  onOpenLab?: (labId: LabId) => void;
};

/**
 * Selected projects bento grid rendering custom SVG architecture schematics,
 * impact summaries, stack chips, external links, and Interactive Lab triggers.
 */
export function Projects({
  activeDomain = "all",
  onOpenLab,
}: ProjectsProps) {
  return (
    <section id="projects" tabIndex={-1} aria-label="Selected projects">
      <SectionHeading
        number="02 / Selected projects"
        title="Ideas made tangible."
        description="Systems across commercial web platforms, BLE hardware wearables, closed-loop robotics, and trust verification."
      />

      <div className="project-grid">
        {projects.map((project, index) => {
          const domains = projectDomainMap[project.id] ?? [];
          const matchesFocus =
            activeDomain === "all" || domains.includes(activeDomain);
          const isFeatured = index === 0;
          const classes = [
            "project-card",
            isFeatured ? "is-featured" : "",
            activeDomain !== "all" && !matchesFocus ? "is-dimmed" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <BentoPanel
              as="article"
              className={classes}
              key={project.id}
              reticles={isFeatured}
            >
              <div className="project-schematic-wrap">
                <div className="project-schematic-head">
                  <span className="project-code-tag">{project.label}</span>
                  <span className="eyebrow">{project.category}</span>
                </div>
                <div className="project-svg-stage">
                  <ProjectSchematic projectId={project.id} />
                </div>
                <span className="project-graphic-caption">
                  {project.graphic}
                </span>
              </div>

              <div className="project-body">
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <ul className="detail-list">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="project-footer">
                  <ul className="tags" aria-label="Technology stack">
                    {project.stack.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="project-lab-btn"
                      onClick={() => onOpenLab?.(project.id as LabId)}
                    >
                      <FlaskConical size={13} aria-hidden="true" />
                      <span>Open Lab</span>
                    </button>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-action-link repo-link"
                        aria-label={`${project.title} source code on GitHub`}
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                        </svg>
                        <span>GitHub</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-action-link live-link"
                        aria-label={`${project.title} live deployment`}
                      >
                        <span className="live-dot" aria-hidden="true" />
                        <span>Live Demo</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </BentoPanel>
          );
        })}
      </div>
    </section>
  );
}
