import React from "react";
import { profile } from "../constants";
import { scrollWorldState } from "../scene/worldConfig";

const Footer = () => {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    if (scrollWorldState.lenis && !scrollWorldState.reducedMotion) {
      scrollWorldState.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  return (
    <footer className="relative z-10 border-t border-hairline bg-[#0A0B0D]/95">
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p translate="no" className="font-display text-sm font-semibold text-ink">
            {profile.name}
          </p>
          <p className="text-xs text-ink-muted mt-1">
            {profile.role} — &copy; {year}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-secondary">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors duration-150"
          >
            GitHub
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-ink transition-colors duration-150"
          >
            Email
          </a>
          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors duration-150"
          >
            WhatsApp
          </a>
          <a
            href={profile.resumePath}
            download={profile.resumeFileName}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors duration-150"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={handleBackToTop}
            className="text-brass hover:text-ink transition-colors duration-150"
          >
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
