import React from "react";
import { useSearchParams } from "react-router-dom";
import { projects } from "../constants";
import { scrollWorldState } from "../scene/worldConfig";

const CATEGORIES = [
  "All",
  "Full Stack",
  "Backend & Systems",
  "Mobile Apps",
  "SaaS & Microservices",
];

const ExternalIcon = () => (
  <svg
    aria-hidden="true"
    className="w-3.5 h-3.5 flex-shrink-0"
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
);

const FeaturedCaseStudy = ({ project }) => {
  return (
    <article className="panel-surface rounded-lg overflow-hidden mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Flagship Narrative + 4-System Architecture */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="font-mono text-[11px] text-brass px-2.5 py-1 rounded bg-surface-elevated border border-hairline">
                Flagship Venture
              </span>
              {project.status && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium bg-[#0A0B0D] text-ink-secondary border border-hairline">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-status"
                  />
                  <span>{project.status}</span>
                </span>
              )}
            </div>

            <p className="font-mono text-xs text-ink-muted">{project.role}</p>
            <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-ink tracking-tight text-balance">
              {project.name}
            </h3>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-ink-secondary max-w-[64ch]">
              {project.description}
            </p>

            {/* 4 Built Systems Breakdown */}
            {project.systems?.length > 0 && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {project.systems.map((sys) => (
                  <div
                    key={sys.label}
                    className="rounded-md bg-[#0A0B0D]/80 border border-hairline p-4"
                  >
                    <h4 className="font-display text-sm font-semibold text-ink">
                      {sys.label}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {sys.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4 pt-5 border-t border-hairline">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag.name}
                  translate="no"
                  className="font-mono text-[11px] text-ink-secondary px-2 py-0.5 rounded bg-surface-elevated border border-hairline"
                >
                  {tag.name}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.source_code_link && (
                <a
                  href={project.source_code_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-ink text-canvas text-xs font-semibold hover:bg-white transition-colors duration-150"
                >
                  <span>Live Website</span>
                  <ExternalIcon />
                </a>
              )}

              {project.play_store_link && (
                <a
                  href={project.play_store_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-hairline-strong bg-surface-elevated text-ink text-xs font-medium hover:border-brass transition-colors duration-150"
                >
                  <span>Google Play</span>
                  <ExternalIcon />
                </a>
              )}

              {project.app_store_link ? (
                <a
                  href={project.app_store_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-hairline-strong bg-surface-elevated text-ink text-xs font-medium hover:border-brass transition-colors duration-150"
                >
                  <span>Apple App Store</span>
                  <ExternalIcon />
                </a>
              ) : (
                project.app_store_badge && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-hairline bg-[#0A0B0D] text-ink-secondary text-xs font-mono">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-status"
                    />
                    <span>{project.app_store_badge}</span>
                  </span>
                )
              )}

              {project.doc_link && (
                <a
                  href={project.doc_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-hairline-strong bg-surface-elevated text-ink text-xs font-medium hover:border-brass transition-colors duration-150"
                >
                  <span>API Docs</span>
                  <ExternalIcon />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right: Authentic Mobile Product Screens */}
        <div className="lg:col-span-5 bg-[#0C0E12] border-t lg:border-t-0 lg:border-l border-hairline p-6 sm:p-8 flex flex-col justify-center">
          <div className="grid grid-cols-3 gap-3 items-center">
            {project.gallery?.map((shot, idx) => (
              <div
                key={shot.alt}
                className={`rounded-md overflow-hidden border border-hairline bg-[#0A0B0D] ${
                  idx === 1 ? "scale-[1.03] border-hairline-strong" : ""
                }`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={360}
                  height={640}
                  loading="lazy"
                  className="w-full h-auto object-cover block"
                />
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[11px] text-ink-muted text-center">
            Verified Markets · Split-Buy &amp; Negotiation · Live Rider Handover
          </p>
        </div>
      </div>
    </article>
  );
};

const ProjectCard = ({ project }) => {
  const isLive = project.status?.toLowerCase().includes("live");

  return (
    <article className="panel-surface rounded-lg overflow-hidden flex flex-col justify-between hover:border-hairline-strong transition-colors duration-200">
      <div>
        {/* Framed Thumbnail (unobstructed — tags live cleanly in the card body below) */}
        <div className="relative aspect-[16/10] w-full bg-[#0C0E12] border-b border-hairline overflow-hidden">
          <img
            src={project.image}
            alt={project.name}
            width={640}
            height={400}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-[#0A0B0D] text-ink border border-hairline-strong">
              {project.category}
            </span>
            {project.status && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-medium bg-[#0A0B0D] text-ink-secondary border border-hairline">
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full ${
                    isLive ? "bg-status" : "bg-brass"
                  }`}
                />
                <span>{project.status}</span>
              </span>
            )}
          </div>

          {project.role && (
            <p className="font-mono text-xs text-brass mb-1.5">{project.role}</p>
          )}
          <h3 className="font-display text-xl font-semibold text-ink tracking-tight leading-snug">
            {project.name}
          </h3>

          {project.architecture && (
            <p className="mt-2.5 font-mono text-[11px] text-ink-muted leading-relaxed">
              {project.architecture}
            </p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-ink-secondary line-clamp-4">
            {project.description}
          </p>
        </div>
      </div>

      {/* Footer: Stack & Links */}
      <div className="px-6 pb-6 pt-0 flex flex-col gap-4">
        {project.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag.name}
                translate="no"
                className="font-mono text-[11px] text-ink-secondary px-2 py-0.5 rounded bg-surface-elevated border border-hairline"
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}

        <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-2.5">
          {project.source_code_link && (
            <a
              href={project.source_code_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-ink text-canvas text-xs font-semibold hover:bg-white transition-colors duration-150"
            >
              <span>Live Site</span>
              <ExternalIcon />
            </a>
          )}

          {project.play_store_link && (
            <a
              href={project.play_store_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-ink text-canvas text-xs font-semibold hover:bg-white transition-colors duration-150"
            >
              <span>Google Play</span>
              <ExternalIcon />
            </a>
          )}

          {project.doc_link && (
            <a
              href={project.doc_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border border-hairline-strong bg-surface-elevated text-ink text-xs font-medium hover:border-brass transition-colors duration-150"
            >
              <span>API Docs</span>
              <ExternalIcon />
            </a>
          )}

          {project.is_private &&
            !project.doc_link &&
            !project.source_code_link &&
            !project.play_store_link && (
              <span className="text-xs text-ink-muted font-mono">
                Private Enterprise Codebase
              </span>
            )}
        </div>
      </div>
    </article>
  );
};

const Works = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get("category") || "All";
  const activeTab = CATEGORIES.includes(rawCategory) ? rawCategory : "All";

  const filteredProjects =
    activeTab === "All"
      ? projects
      : projects.filter(
          (p) =>
            p.category === activeTab ||
            (Array.isArray(p.categories) && p.categories.includes(activeTab))
        );

  const featuredProject = filteredProjects.find((p) => p.featured);
  const standardProjects = filteredProjects.filter((p) => !p.featured);

  const handleSelectCategory = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === "All") {
      next.delete("category");
    } else {
      next.set("category", cat);
    }
    setSearchParams(next, { replace: true });
  };

  const handleContactJump = (e) => {
    const el = document.getElementById("contact");
    if (!el) return;
    if (scrollWorldState.lenis && !scrollWorldState.reducedMotion) {
      e.preventDefault();
      scrollWorldState.lenis.scrollTo(el, { offset: -72 });
      window.history.replaceState(null, "", "#contact");
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-24 sm:py-28 border-t border-hairline"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink text-balance"
            >
              Selected Projects
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-ink-secondary max-w-[60ch]">
              Production systems spanning end-to-end commerce ecosystems,
              backend microservices, live mobile apps, and enterprise web
              platforms.
            </p>
          </div>

          <p className="font-mono text-xs text-ink-muted tabular-nums">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </div>

        {/* Category Filter */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectCategory(cat)}
                className={`px-3.5 py-2 rounded-md text-xs sm:text-[13px] font-medium border transition-colors duration-150 ${
                  isActive
                    ? "bg-ink text-canvas border-ink"
                    : "bg-surface/85 text-ink-secondary border-hairline hover:text-ink hover:border-hairline-strong"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Flagship Case Study */}
        <div className="mt-10">
          {featuredProject && <FeaturedCaseStudy project={featuredProject} />}

          {/* Standard Projects Grid */}
          {standardProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {standardProjects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
          )}
        </div>

        {/* Post-Projects Conversion Bar */}
        <div className="mt-12 panel-surface rounded-lg p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-semibold text-ink">
              Hiring for backend architecture, mobile, or full-stack leadership?
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              Open to senior engineering leadership, system design consulting,
              and high-impact product builds.
            </p>
          </div>
          <a
            href="#contact"
            onClick={handleContactJump}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-ink text-canvas text-sm font-semibold hover:bg-white transition-colors duration-150 flex-shrink-0"
          >
            Start a Conversation
          </a>
        </div>
      </div>
    </section>
  );
};

export default Works;
