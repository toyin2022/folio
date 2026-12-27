import React, { useEffect, useState } from "react";
import { navLinks, profile } from "../constants";
import { scrollWorldState } from "../scene/worldConfig";

const Navbar = ({ activeChapter }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (e, targetId) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (scrollWorldState.lenis && !scrollWorldState.reducedMotion) {
      e.preventDefault();
      scrollWorldState.lenis.scrollTo(el, { offset: -72 });
      window.history.replaceState(null, "", `#${targetId}`);
    }
    setMenuOpen(false);
  };

  const handleBrandClick = (e) => {
    if (scrollWorldState.lenis && !scrollWorldState.reducedMotion) {
      e.preventDefault();
      scrollWorldState.lenis.scrollTo(0);
      window.history.replaceState(null, "", window.location.pathname);
    }
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? "bg-[#0A0B0D]/88 backdrop-blur-xl border-b border-hairline shadow-[0_8px_28px_rgba(0,0,0,0.5)]"
          : "bg-[#0A0B0D]/60 backdrop-blur-md border-b border-hairline/40"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-ink focus:text-canvas focus:text-sm focus:font-semibold focus:rounded"
      >
        Skip to main content
      </a>

      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6">
        {/* Brand */}
        <a
          href="#hero"
          onClick={handleBrandClick}
          className="flex items-center gap-3 group min-w-0"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-md bg-surface-elevated border border-hairline-strong flex items-center justify-center font-display text-sm font-bold text-ink group-hover:border-brass transition-colors duration-200 flex-shrink-0"
          >
            TO
          </span>
          <span className="flex items-baseline gap-2.5 truncate">
            <span
              translate="no"
              className="font-display text-[15px] font-semibold tracking-tight text-ink"
            >
              {profile.name}
            </span>
            <span className="hidden xl:inline text-xs text-ink-muted font-normal truncate">
              {profile.shortRole}
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          <ul className="flex items-center gap-6">
            {navLinks.map((nav) => {
              const isActive = activeChapter === nav.id;
              return (
                <li key={nav.id}>
                  <a
                    href={`#${nav.id}`}
                    onClick={(e) => handleNavClick(e, nav.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative py-1 text-[13px] font-medium transition-colors duration-150 ${
                      isActive
                        ? "text-ink"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {nav.title}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-brass transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="h-4 w-px bg-hairline" aria-hidden="true" />

          <a
            href={profile.resumePath}
            download={profile.resumeFileName}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-[13px] font-medium text-ink border border-hairline-strong bg-surface hover:bg-surface-elevated hover:border-brass transition-colors duration-150"
          >
            <span>Resume</span>
            <svg
              aria-hidden="true"
              className="w-3.5 h-3.5 text-ink-secondary"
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
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-hairline bg-surface text-ink hover:border-hairline-strong transition-colors duration-150"
        >
          {menuOpen ? (
            <svg
              aria-hidden="true"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.75}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.75}
                d="M4 7h16M4 12h16M4 17h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-b border-hairline bg-[#0A0B0D]/98 px-5 sm:px-8 py-5 overscroll-contain"
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col divide-y divide-hairline">
              {navLinks.map((nav) => {
                const isActive = activeChapter === nav.id;
                return (
                  <li key={nav.id}>
                    <a
                      href={`#${nav.id}`}
                      onClick={(e) => handleNavClick(e, nav.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center justify-between py-3 text-sm font-medium transition-colors duration-150 ${
                        isActive ? "text-brass" : "text-ink-secondary hover:text-ink"
                      }`}
                    >
                      <span>{nav.title}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="pt-4 mt-2 border-t border-hairline flex flex-col sm:flex-row gap-3">
              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center px-4 py-2.5 rounded-md bg-ink text-canvas text-sm font-semibold hover:bg-white transition-colors duration-150"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="flex-1 text-center px-4 py-2.5 rounded-md border border-hairline-strong text-ink text-sm font-medium hover:border-brass transition-colors duration-150"
              >
                Get in Touch
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
