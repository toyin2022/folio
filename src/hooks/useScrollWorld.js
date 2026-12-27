import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { WORLD_CHAPTERS, scrollWorldState } from "../scene/worldConfig";

gsap.registerPlugin(ScrollTrigger);

export function useScrollWorld() {
  const [activeChapter, setActiveChapter] = useState(WORLD_CHAPTERS[0].id);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    scrollWorldState.reducedMotion = mqReduced.matches;

    let lenis = null;
    let rafCallback = null;

    const initSmoothScroll = () => {
      if (scrollWorldState.reducedMotion) return;
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      scrollWorldState.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      rafCallback = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    };

    initSmoothScroll();

    // Build deterministic chapter progress mapping from actual DOM section positions
    const triggers = [];
    const maxIdx = WORLD_CHAPTERS.length - 1;

    const computeExactProgress = () => {
      const viewportMid = window.scrollY + window.innerHeight * 0.38;
      const anchors = WORLD_CHAPTERS.map((ch) => {
        const el = document.getElementById(ch.id);
        return el ? el.offsetTop : 0;
      });

      let progress = 0;
      if (viewportMid <= anchors[0]) {
        progress = 0;
      } else if (viewportMid >= anchors[maxIdx]) {
        progress = maxIdx;
      } else {
        for (let i = 0; i < maxIdx; i++) {
          const start = anchors[i];
          const end = Math.max(anchors[i + 1], start + 1);
          if (viewportMid >= start && viewportMid <= end) {
            progress = i + (viewportMid - start) / (end - start);
            break;
          }
        }
      }

      scrollWorldState.exact = progress;
      const nearest = Math.round(progress);
      if (nearest !== scrollWorldState.chapterIndex) {
        scrollWorldState.chapterIndex = nearest;
        setActiveChapter(WORLD_CHAPTERS[nearest].id);
      }
    };

    // Master ScrollTrigger syncing exact progress cleanly on scroll, resize, and reload
    const masterTrigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: computeExactProgress,
      onRefresh: computeExactProgress,
    });
    triggers.push(masterTrigger);

    // Initial sync after fonts/layout settle
    computeExactProgress();
    const rafInit = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      computeExactProgress();
    });

    const handleReducedChange = (e) => {
      scrollWorldState.reducedMotion = e.matches;
      if (e.matches && lenis) {
        if (rafCallback) gsap.ticker.remove(rafCallback);
        lenis.destroy();
        lenis = null;
        scrollWorldState.lenis = null;
      } else if (!e.matches && !lenis) {
        initSmoothScroll();
      }
    };

    mqReduced.addEventListener("change", handleReducedChange);
    window.addEventListener("scroll", computeExactProgress, { passive: true });
    window.addEventListener("resize", computeExactProgress, { passive: true });

    return () => {
      cancelAnimationFrame(rafInit);
      mqReduced.removeEventListener("change", handleReducedChange);
      window.removeEventListener("scroll", computeExactProgress);
      window.removeEventListener("resize", computeExactProgress);
      triggers.forEach((tr) => tr.kill());
      if (rafCallback) gsap.ticker.remove(rafCallback);
      if (lenis) {
        lenis.destroy();
        scrollWorldState.lenis = null;
      }
    };
  }, []);

  return { activeChapter };
}
