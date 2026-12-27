import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { profile } from "../constants";
import { scrollWorldState } from "../scene/worldConfig";

const Hero = () => {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-hero-reveal]", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    },
    { scope: heroRef }
  );

  const scrollToSection = (e, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (scrollWorldState.lenis && !scrollWorldState.reducedMotion) {
      e.preventDefault();
      scrollWorldState.lenis.scrollTo(el, { offset: -72 });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100dvh] flex flex-col justify-between pt-28 pb-10 sm:pt-32 sm:pb-12"
    >
      <div className="max-w-editorial mx-auto w-full px-5 sm:px-8 lg:px-12 my-auto">
        <div className="max-w-2xl">
          <h1
            data-hero-reveal
            className="font-display text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.03em] leading-[1.06] text-ink text-balance"
          >
            {profile.name}
          </h1>

          <p
            data-hero-reveal
            className="mt-3 font-display text-xl sm:text-2xl lg:text-[26px] font-medium text-brass tracking-[-0.015em]"
          >
            {profile.role}
          </p>

          <p
            data-hero-reveal
            className="mt-6 text-base sm:text-[17px] leading-[1.7] text-ink-secondary max-w-[60ch] text-pretty"
          >
            {profile.summary}
          </p>

          {/* Primary Actions */}
          <div
            data-hero-reveal
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, "projects")}
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-ink text-canvas font-semibold text-sm hover:bg-white transition-colors duration-150"
            >
              View Selected Work
            </a>

            <a
              href={profile.resumePath}
              download={profile.resumeFileName}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-hairline-strong bg-surface/85 text-ink font-medium text-sm hover:border-brass hover:bg-surface-elevated transition-colors duration-150"
            >
              <span>Download Resume</span>
              <svg
                aria-hidden="true"
                className="w-4 h-4 text-ink-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.75}
                  d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
                />
              </svg>
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              className="inline-flex items-center justify-center px-4 py-3 rounded-md text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>

      {/* Grounded Focus Strip (replaces vanity stat counters) */}
      <div className="max-w-editorial mx-auto w-full px-5 sm:px-8 lg:px-12 mt-14">
        <div
          data-hero-reveal
          className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-hairline bg-[#0A0B0D]/75"
        >
          {profile.highlights.map((item, idx) => (
            <div
              key={item.label}
              className={`py-4 px-4 sm:px-6 ${
                idx > 0 ? "border-t md:border-t-0 md:border-l border-hairline" : ""
              }`}
            >
              <p className="font-mono text-[11px] text-ink-muted">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
