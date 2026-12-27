import React, { Suspense, useEffect, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import SystemsCore from "./SystemsCore";
import { scrollWorldState } from "./worldConfig";

function detectWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

const StaticArchitecturalBackdrop = () => (
  <div
    aria-hidden="true"
    className="fixed inset-0 z-0 pointer-events-none bg-[#0A0B0D]"
    style={{
      backgroundImage:
        "radial-gradient(circle at 74% 38%, rgba(212, 185, 150, 0.08), transparent 46%), linear-gradient(to right, rgba(35, 39, 48, 0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(35, 39, 48, 0.28) 1px, transparent 1px)",
      backgroundSize: "100% 100%, 72px 72px, 72px 72px",
    }}
  />
);

const PortfolioWorld = () => {
  const [webglReady, setWebglReady] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setWebglReady(detectWebGL());

    const mqMobile = window.matchMedia("(max-width: 768px)");
    const updateMobile = () => setIsMobile(mqMobile.matches);
    updateMobile();
    mqMobile.addEventListener("change", updateMobile);

    const handlePointerMove = (e) => {
      if (scrollWorldState.reducedMotion || mqMobile.matches) return;
      scrollWorldState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollWorldState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleVisibility = () => {
      scrollWorldState.isHidden = document.hidden;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      mqMobile.removeEventListener("change", updateMobile);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  if (!webglReady || contextLost) {
    return <StaticArchitecturalBackdrop />;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0A0B0D]"
    >
      <Suspense fallback={<StaticArchitecturalBackdrop />}>
        <Canvas
          dpr={isMobile ? [1, 1.35] : [1, 1.75]}
          camera={{ position: [1.6, 0.4, 7.6], fov: 40, near: 0.1, far: 60 }}
          gl={{
            antialias: !isMobile,
            alpha: false,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const onLost = (e) => {
              e.preventDefault();
              setContextLost(true);
            };
            const onRestored = () => {
              setContextLost(false);
            };
            canvas.addEventListener("webglcontextlost", onLost, false);
            canvas.addEventListener("webglcontextrestored", onRestored, false);
          }}
        >
          <SystemsCore isMobile={isMobile} />
        </Canvas>
      </Suspense>

      {/* Directional contrast scrim so editorial typography always remains legible */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(10, 11, 13, 0.88) 0%, rgba(10, 11, 13, 0.56) 48%, rgba(10, 11, 13, 0.34) 100%), linear-gradient(180deg, rgba(10, 11, 13, 0.4) 0%, rgba(10, 11, 13, 0.15) 30%, rgba(10, 11, 13, 0.55) 100%)",
        }}
      />
    </div>
  );
};

export default PortfolioWorld;
