"use client";

import React, { Suspense, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { FloatingElements } from "./FloatingElements";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

const emptySubscribe = () => () => {};

export const HeroScene: React.FC = () => {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const prefersReducedMotion = usePrefersReducedMotion();

  if (!isMounted || prefersReducedMotion) {
    return (
      <div
        className="absolute inset-0 pointer-events-none -z-10 overflow-hidden flex items-center justify-center"
        aria-hidden="true"
      >
        {/* Ambient CSS atmospheric fallback */}
        <div className="w-[450px] h-[450px] rounded-full bg-[#F28B42]/12 blur-[130px] pointer-events-none" />
        <div className="w-[350px] h-[350px] rounded-full bg-[#D6AE78]/10 blur-[110px] pointer-events-none -ml-32 mt-32" />
      </div>
    );
  }

  return (
    <div
      className="absolute inset-0 pointer-events-none -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          dpr={[1, 1.5]}
          className="w-full h-full pointer-events-none"
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[6, 6, 4]} intensity={1.5} color="#F28B42" />
          <pointLight position={[-6, -6, -2]} intensity={0.8} color="#D6AE78" />
          <FloatingElements />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default HeroScene;
