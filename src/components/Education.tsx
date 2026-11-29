import { achievements, education } from "../content/portfolio";
import { BentoPanel } from "./BentoPanel";
import { SectionHeading } from "./SectionHeading";

/**
 * Education and competitive achievements section rendering degree credentials,
 * CGPA progress gauge, coursework, secondary schooling, and hackathons.
 */
export function Education() {
  const cgpaPercent = Math.min(100, (parseFloat(education.cgpa) / 10) * 100);

  return (
    <section
      id="education"
      tabIndex={-1}
      aria-label="Education and achievements"
    >
      <SectionHeading
        number="04 / Education & achievements"
        title="Always learning. Always building."
      />
      <div className="two-column">
        <BentoPanel as="article" className="education-card" reticles>
          <p className="eyebrow">{education.graduation}</p>
          <h3>{education.degree}</h3>
          <p className="education-institution">{education.institution}</p>

          <div className="grade-meter-wrap">
            <p className="grade">
              {education.cgpa} <span>CGPA</span>
            </p>
            <div
              className="grade-bar-track"
              role="progressbar"
              aria-label="Academic CGPA out of 10"
              aria-valuenow={parseFloat(education.cgpa)}
              aria-valuemin={0}
              aria-valuemax={10}
            >
              <div
                className="grade-bar-fill"
                style={{ width: `${cgpaPercent}%` }}
              />
            </div>
          </div>

          <div>
            <h4>Coursework</h4>
            <p className="muted" style={{ marginTop: "0.35rem", fontSize: "0.9rem", lineHeight: 1.6 }}>
              {education.coursework}
            </p>
          </div>

          <div className="education-schooling">
            <p className="eyebrow">Secondary schooling</p>
            <h4>{education.schooling.institution}</h4>
            <ul className="school-records">
              {education.schooling.records.map((record) => (
                <li key={record.level}>
                  <strong>{record.level}</strong>
                  <span>
                    {record.score} · {record.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </BentoPanel>

        <BentoPanel as="article" className="education-card" reticles>
          <p className="eyebrow">Competitive Track Record</p>
          <h3>Hackathons</h3>
          <ul className="achievements">
            {achievements.map((item) => (
              <li key={item.event}>
                <span className="eyebrow">{item.level}</span>
                <h4>{item.event}</h4>
                <p>{item.outcome}</p>
              </li>
            ))}
          </ul>
        </BentoPanel>
      </div>
    </section>
  );
}
