import React, { Suspense, lazy } from "react";
import { BrowserRouter } from "react-router-dom";

import { WORLD_CHAPTERS, scrollWorldState } from "./scene/worldConfig";
import { useScrollWorld } from "./hooks/useScrollWorld";

const PortfolioWorld = lazy(() => import("./scene/PortfolioWorld"));

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Works from "./components/Works";
import Experience from "./components/Experience";
import Feedbacks from "./components/Feedbacks";
import Arcade from "./components/Arcade";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const ChapterRail = ({ activeChapter }) => {
  const handleJump = (e, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (scrollWorldState.lenis && !scrollWorldState.reducedMotion) {
      e.preventDefault();
      scrollWorldState.lenis.scrollTo(el, { offset: -72 });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <aside
      aria-label="Section progress"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
    >
      {WORLD_CHAPTERS.map((chapter) => {
        const active = activeChapter === chapter.id;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            onClick={(e) => handleJump(e, chapter.id)}
            aria-current={active ? "location" : undefined}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={`font-mono text-[10px] transition-opacity duration-150 ${
                active
                  ? "text-brass opacity-100"
                  : "text-ink-muted opacity-0 group-hover:opacity-100"
              }`}
            >
              {chapter.label}
            </span>
            <span
              aria-hidden="true"
              className={`block h-[2px] rounded-full transition-[width,background-color] duration-200 ${
                active
                  ? "w-6 bg-brass"
                  : "w-3 bg-hairline-strong group-hover:w-5 group-hover:bg-ink-secondary"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
};

const PortfolioShell = () => {
  const { activeChapter } = useScrollWorld();

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      {/* Persistent Fixed Scroll-Driven 3D World (lazy-loaded so above-the-fold renders immediately) */}
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none bg-[#0A0B0D]"
          />
        }
      >
        <PortfolioWorld />
      </Suspense>

      {/* Semantic Foreground Story */}
      <Navbar activeChapter={activeChapter} />
      <ChapterRail activeChapter={activeChapter} />

      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Works />
        <Experience />
        <Feedbacks />
        <Arcade />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <PortfolioShell />
    </BrowserRouter>
  );
};

export default App;
