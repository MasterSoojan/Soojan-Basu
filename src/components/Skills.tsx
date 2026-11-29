import { useState } from "react";
import { Search } from "lucide-react";
import { skills } from "../content/portfolio";
import { skillGroupDomainMap } from "../content/labs";
import type { DomainFocus } from "../content/labs";
import { BentoPanel } from "./BentoPanel";
import { SectionHeading } from "./SectionHeading";

type SkillsProps = {
  activeDomain?: DomainFocus;
};

/**
 * Technical toolkit capability matrix with live keyword search
 * and domain-aware highlighting.
 */
export function Skills({ activeDomain = "all" }: SkillsProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  return (
    <section id="skills" tabIndex={-1} aria-label="Technical capabilities">
      <SectionHeading
        number="03 / Toolkit"
        title="Technologies I build with."
        description="Core languages, AI orchestration, cloud infrastructure, databases, and embedded hardware stacks."
      />

      <div className="toolkit-controls">
        <div className="toolkit-search-wrap">
          <Search
            size={15}
            className="toolkit-search-icon"
            aria-hidden="true"
          />
          <label htmlFor="toolkit-search" className="sr-only">
            Filter skills by technology name
          </label>
          <input
            id="toolkit-search"
            type="search"
            className="toolkit-search-input"
            placeholder="Filter tools (e.g. LangGraph, ESP32, AWS)..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        {normalizedQuery && (
          <button
            type="button"
            className="chess-mini-btn"
            onClick={() => setQuery("")}
          >
            Clear filter
          </button>
        )}
      </div>

      <div className="two-column">
        {skills.map((group) => {
          const groupDomain = skillGroupDomainMap[group.title] ?? "all";
          const domainMatched =
            activeDomain === "all" || activeDomain === groupDomain;
          const matchingItems = normalizedQuery
            ? group.items.filter((item) =>
                item.toLowerCase().includes(normalizedQuery),
              )
            : group.items;

          return (
            <BentoPanel
              as="article"
              className="skill-card"
              key={group.title}
              reticles={domainMatched && activeDomain !== "all"}
            >
              <div className="skill-card-head">
                <h3>{group.title}</h3>
                <span className="skill-count">
                  {matchingItems.length}/{group.items.length}
                </span>
              </div>
              <ul className="tags">
                {group.items.map((item) => {
                  const isQueryMatch =
                    normalizedQuery.length > 0 &&
                    item.toLowerCase().includes(normalizedQuery);
                  const isDimmed =
                    normalizedQuery.length > 0 && !isQueryMatch;

                  return (
                    <li
                      key={item}
                      className={
                        isQueryMatch || (activeDomain !== "all" && domainMatched && !normalizedQuery)
                          ? "is-highlighted"
                          : undefined
                      }
                      style={isDimmed ? { opacity: 0.32 } : undefined}
                    >
                      {item}
                    </li>
                  );
                })}
              </ul>
            </BentoPanel>
          );
        })}
      </div>
    </section>
  );
}
