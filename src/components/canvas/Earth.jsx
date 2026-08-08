import React, { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Earth = () => {
  const earth = useGLTF("./planet/scene.gltf");

  return (
    <primitive object={earth.scene} scale={2.4} position-y={0} rotation-y={0} />
  );
};

const MobileGlobeFallback = () => (
  <div className="w-full h-full flex flex-col items-center justify-center relative select-none">
    <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-accent/30 via-accent-cyan/20 to-accent-emerald/30 border border-white/20 shadow-glow flex items-center justify-center animate-pulse-slow relative">
      <div className="absolute inset-0 rounded-full border border-accent-cyan/40 animate-ping opacity-25" />
      <div className="text-center p-4">
        <span className="text-4xl block mb-2">🌍</span>
        <span className="text-xs font-bold text-accent-cyan tracking-wider uppercase block">
          Global Engineering
        </span>
        <span className="text-[10px] text-secondary block mt-1">
          Available Worldwide
        </span>
      </div>
    </div>
  </div>
);

const EarthCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  if (isMobile) {
    return <MobileGlobeFallback />;
  }

  return (
    <Canvas
      shadows={false}
      frameloop="demand"
      dpr={[1, 1.5]}
      gl={{ preserveDrawingBuffer: true, powerPreference: "low-power" }}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [-4, 3, 6],
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate
          autoRotateSpeed={1.5}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth />
        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
