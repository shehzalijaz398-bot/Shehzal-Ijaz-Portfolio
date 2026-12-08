"use client";

import { useSyncExternalStore } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

export type MotionTier = "reduced" | "lite" | "full";

export interface PerformanceProfile {
  /** "reduced": user prefers-reduced-motion; "lite": touch/mobile or low-spec device; "full": flagship/desktop */
  tier: MotionTier;
  isLowEnd: boolean;
  isTouch: boolean;
  prefersReducedMotion: boolean;
}

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
};

function detectLiteHardware(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as NavigatorWithHints;

  // Respect data-saver mode or very slow network as lite signal
  if (nav.connection?.saveData) return true;
  if (nav.connection?.effectiveType && /2g/i.test(nav.connection.effectiveType)) return true;

  // Low CPU core count or constrained RAM
  const lowCores = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4;
  const lowMem = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;

  // Mobile/coarse pointer viewports benefit greatly from GPU-only transforms without heavy multi-pass blurs
  const isNarrowViewport = window.matchMedia("(max-width: 767px)").matches;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

  return lowCores || lowMem || (isNarrowViewport && isCoarsePointer);
}

function detectTouch(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}

const subscribe = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mqWidth = window.matchMedia("(max-width: 767px)");
  const mqPointer = window.matchMedia("(pointer: coarse)");
  mqWidth.addEventListener("change", cb);
  mqPointer.addEventListener("change", cb);
  window.addEventListener("resize", cb, { passive: true });
  return () => {
    mqWidth.removeEventListener("change", cb);
    mqPointer.removeEventListener("change", cb);
    window.removeEventListener("resize", cb);
  };
};

/**
 * Classifies the visitor's device capability so high-level animations automatically
 * favor GPU-only transform/opacity compositing on mobile & low-end hardware while
 * preserving full 3D/parallax fidelity on desktop GPUs.
 */
export function usePerformanceTier(): PerformanceProfile {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isLite = useSyncExternalStore(
    subscribe,
    () => detectLiteHardware(),
    () => true
  );
  const isTouch = useSyncExternalStore(
    subscribe,
    () => detectTouch(),
    () => false
  );

  const tier: MotionTier = prefersReducedMotion ? "reduced" : isLite ? "lite" : "full";

  return {
    tier,
    isLowEnd: isLite,
    isTouch,
    prefersReducedMotion,
  };
}
