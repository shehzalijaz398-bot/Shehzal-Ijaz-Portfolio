"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { Sparkles } from "lucide-react";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { SILK_EASE } from "@/components/common/MotionPrimitives";

const SECTION_CHAPTERS = [
  { id: "home", num: "01", label: "Intro" },
  { id: "about", num: "02", label: "About" },
  { id: "skills", num: "03", label: "Skills" },
  { id: "services", num: "04", label: "Capabilities" },
  { id: "projects", num: "05", label: "Projects" },
  { id: "experience", num: "06", label: "Experience" },
  { id: "internships", num: "07", label: "Offers" },
  { id: "education", num: "08", label: "Education" },
  { id: "resume", num: "09", label: "Resume" },
  { id: "contact", num: "10", label: "Contact" },
] as const;

/**
 * Coordinates GSAP ScrollTrigger geometry across pinned sections once fonts and
 * async resources settle so every scroll timeline fires at exact coordinates.
 */
export const GlobalScrollSync: React.FC = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    let timer = 0;
    const scheduleRefresh = (delay = 220) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, delay);
    };

    scheduleRefresh(450);

    const onLoad = () => scheduleRefresh(250);
    window.addEventListener("load", onLoad, { passive: true });

    let alive = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (alive) scheduleRefresh(180);
      });
    }

    return () => {
      alive = false;
      window.clearTimeout(timer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return null;
};

/**
 * Minimal vertical chapter telemetry rail docked cleanly on wide viewports (xl+).
 * Displays live active section index, scroll percentage, and smooth anchor jump.
 */
export const FloatingSectionRail: React.FC = () => {
  const { tier, prefersReducedMotion } = usePerformanceTier();
  const { scrollYProgress } = useScroll();
  const [activeId, setActiveId] = useState<string>("home");
  const [percent, setPercent] = useState<number>(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextPct = Math.min(100, Math.max(0, Math.round(latest * 100)));
    setPercent((prev) => (prev === nextPct ? prev : nextPct));

    if (typeof window === "undefined") return;
    const probeY = window.scrollY + window.innerHeight * 0.38;
    let foundId: string = SECTION_CHAPTERS[0].id;
    for (const ch of SECTION_CHAPTERS) {
      const el = document.getElementById(ch.id);
      if (el && el.offsetTop <= probeY) {
        foundId = ch.id;
      }
    }
    setActiveId((prev) => (prev === foundId ? prev : foundId));
  });

  if (tier === "reduced") return null;

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 82);
    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <aside
      aria-label="Page section navigation progress"
      className="fixed right-4 2xl:right-7 top-1/2 -translate-y-1/2 z-[900] hidden xl:flex flex-col items-end gap-2 pointer-events-none select-none"
    >
      <div className="pointer-events-auto flex flex-col items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-2 py-3 backdrop-blur-md shadow-[0_12px_32px_-12px_rgba(0,0,0,0.28)]">
        {SECTION_CHAPTERS.map((ch) => {
          const isActive = ch.id === activeId;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => jumpTo(ch.id)}
              aria-label={`Jump to ${ch.label}`}
              aria-current={isActive ? "location" : undefined}
              className="group relative flex h-5 w-5 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
            >
              {/* Hover/Active Label Popover */}
              <span className="pointer-events-none absolute right-8 whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-primary)] opacity-0 translate-x-1 shadow-md transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
                <span className="text-[var(--accent-primary)] mr-1">{ch.num}</span>
                {ch.label}
              </span>

              {isActive && (
                <motion.span
                  layoutId="floating-rail-indicator"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0.5 rounded-full border border-[var(--accent-primary)]/70 bg-[var(--accent-primary)]/18"
                />
              )}

              <span
                className={`relative z-10 rounded-full transition-all duration-200 ${
                  isActive
                    ? "h-2 w-2 bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]"
                    : "h-1.5 w-1.5 bg-[var(--text-muted)]/45 group-hover:bg-[var(--text-primary)]"
                }`}
              />
            </button>
          );
        })}

        <span className="mt-1 border-t border-[var(--border-subtle)] pt-1.5 font-mono text-[9px] font-bold tracking-tighter text-[var(--text-muted)]">
          {String(percent).padStart(2, "0")}%
        </span>
      </div>
    </aside>
  );
};

interface VelocityMarqueeBannerProps {
  items: readonly string[];
  baseVelocity?: number;
  reverse?: boolean;
}

/**
 * Scroll-velocity coupled kinetic marquee divider.
 * Accelerates and reverses subtly with page scroll momentum on full GPU hardware,
 * falls back to silky constant-rate GPU translate3d on lite devices, and stays static under reduced motion.
 */
export const VelocityMarqueeBanner: React.FC<VelocityMarqueeBannerProps> = ({
  items,
  baseVelocity = -18,
  reverse = false,
}) => {
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const isReduced = tier === "reduced";

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 55, stiffness: 360 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4.2], { clamp: false });

  const directionFactor = useRef<number>(reverse ? -1 : 1);
  const trackRef = useRef<HTMLDivElement>(null);

  useAnimationFrame((_, delta) => {
    if (isReduced) return;
    const dt = Math.min(delta, 48) / 1000;
    let moveBy = directionFactor.current * baseVelocity * dt;

    if (isFullMotion) {
      const vf = velocityFactor.get();
      if (vf < 0) directionFactor.current = reverse ? 1 : -1;
      else if (vf > 0) directionFactor.current = reverse ? -1 : 1;
      moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 4);
    }

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);

    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${next}%, 0, 0)`;
    }
  });

  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <motion.div
      aria-hidden="true"
      initial={isReduced ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: SILK_EASE }}
      className="relative w-full overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 py-3 sm:py-3.5 select-none"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center whitespace-nowrap will-change-transform"
      >
        {repeatedItems.map((label, idx) => (
          <div key={`${label}-${idx}`} className="inline-flex items-center">
            <span className="px-4 sm:px-6 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-secondary)]">
              {label}
            </span>
            <Sparkles size={12} className="text-[var(--accent-primary)] shrink-0" />
          </div>
        ))}
      </div>
    </motion.div>
  );
};
