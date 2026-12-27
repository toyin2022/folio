import React from "react";
import { capabilities } from "../constants";

const Skills = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-24 sm:py-28 border-t border-hairline"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <h2
            id="skills-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink text-balance"
          >
            System Design &amp; Engineering Practice
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-ink-secondary max-w-[62ch]">
            How I approach software architecture, production reliability, and
            end-to-end delivery—pairing the right tools to the problem rather
            than chasing checklists.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {capabilities.map((cap) => (
            <article
              key={cap.title}
              className="panel-surface rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="font-mono text-xs text-brass">{cap.domain}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink tracking-tight">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {cap.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-hairline pt-5">
                  {cap.practices.map((practice) => (
                    <li
                      key={practice}
                      className="text-sm leading-relaxed text-ink flex items-start gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-brass flex-shrink-0"
                      />
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-hairline flex flex-wrap gap-1.5">
                {cap.stack.map((tool) => (
                  <span
                    key={tool}
                    translate="no"
                    className="font-mono text-[11px] text-ink-secondary px-2.5 py-1 rounded bg-surface-elevated border border-hairline"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
