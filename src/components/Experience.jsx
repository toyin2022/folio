import React from "react";
import { experiences } from "../constants";

const Experience = () => {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative py-24 sm:py-28 border-t border-hairline"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <h2
            id="work-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink text-balance"
          >
            Work Experience
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-ink-secondary max-w-[60ch]">
            Five years building and scaling production software across startups,
            enterprise agencies, and independent engineering contracts.
          </p>
        </div>

        <ol className="mt-12 border-t border-hairline divide-y divide-hairline">
          {experiences.map((exp) => (
            <li
              key={`${exp.company_name}-${exp.date}`}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 bg-[#0A0B0D]/60 px-2 sm:px-4 -mx-2 sm:-mx-4"
            >
              {/* Date & Company */}
              <div className="lg:col-span-4 flex flex-col gap-2">
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {exp.date}
                </span>

                <div className="flex items-center gap-3 mt-1">
                  <div className="w-8 h-8 rounded-md bg-surface-elevated border border-hairline flex items-center justify-center p-1.5 flex-shrink-0">
                    <img
                      src={exp.icon}
                      alt=""
                      aria-hidden="true"
                      width={20}
                      height={20}
                      loading="lazy"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                  {exp.company_url ? (
                    <a
                      href={exp.company_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-brass hover:text-ink transition-colors duration-150 inline-flex items-center gap-1.5"
                    >
                      <span>{exp.company_name}</span>
                      <svg
                        aria-hidden="true"
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.75}
                          d="M7 17L17 7M9 7h8v8"
                        />
                      </svg>
                    </a>
                  ) : (
                    <span className="text-sm font-medium text-brass">
                      {exp.company_name}
                    </span>
                  )}
                </div>
              </div>

              {/* Role & Achievements */}
              <div className="lg:col-span-8">
                <h3 className="font-display text-xl font-semibold text-ink tracking-tight">
                  {exp.title}
                </h3>

                <ul className="mt-4 space-y-2.5">
                  {exp.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="text-sm sm:text-[15px] leading-relaxed text-ink-secondary flex items-start gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-hairline-strong flex-shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
