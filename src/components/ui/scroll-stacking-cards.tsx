/**
 * Project Deck. Designed & built by Aakash Mehra.
 *
 * A scroll-dealt deck of websites. Each card is a whole site, its live front page edge to edge. As
 * you scroll, the next card rises from below leaning toward you in 3D and out of focus, and flattens and
 * sharpens as it lands in the middle of the window; the cards beneath lean back a touch, sink back
 * and dim. The bottom-right corner of each card is cut away to hold the visit button: the project's
 * name and address.
 *
 * Enhanced with hover-triggered HD walkthrough video playback and full-website feature breakdowns.
 */
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, CheckCircle2, Play, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";

export type Project = {
  name: string;
  /** One sentence for screen readers: what the site is. */
  summary: string;
  url: string;
  /** Short address shown on the button when the real one is long (a preview URL). */
  display?: string;
  /** Crisp 16:9 HD screenshot of the site's hero/dashboard. */
  image: string;
  /** Optional HD walkthrough video (.webm) played smoothly on hover/inspect. */
  video?: string;
  /** Detailed bullet points explaining all sections & features of the website on hover. */
  features?: string[];
  /** Project category & role badge context. */
  category?: string;
  role?: string;
  /** Confirmed tech stack tags. */
  technologies?: string[];
  /** The arrow's colour, from the site's own brand. */
  accent: string;
};

export const DEFAULT_PROJECTS: Project[] = [];

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export type ProjectDeckProps = {
  projects?: Project[];
  /** The page ground; the cut-out corner that holds the visit button is filled with it. */
  ground?: string;
  /** Optional scroll runway per card in svh units (default 82svh for balanced multi-card decks). */
  stepHeightSvh?: number;
  className?: string;
  children?: ReactNode;
};

export function ProjectDeck({
  projects = DEFAULT_PROJECTS,
  ground = "var(--bg-page)",
  stepHeightSvh = 82,
  className,
  children,
}: ProjectDeckProps) {
  const deck = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion() ?? false;
  const { tier } = usePerformanceTier();
  const isMobile = useMediaQuery("(max-width: 639px)");
  const isTablet = useMediaQuery("(max-width: 1023px)");
  const useBlurDepth = tier === "full";
  const count = projects.length;
  const [activeCardIdx, setActiveCardIdx] = useState(0);

  const effectiveStepSvh = isMobile
    ? Math.min(stepHeightSvh, 52)
    : isTablet
    ? Math.min(stepHeightSvh, 66)
    : stepHeightSvh;

  const { scrollYProgress } = useScroll({
    target: deck,
    offset: ["start start", "end end"],
  });
  // a light, critically damped smoothing: it follows the wheel closely and never overshoots
  const progress = useSpring(scrollYProgress, {
    stiffness: tier === "lite" ? 420 : 380,
    damping: tier === "lite" ? 52 : 48,
    mass: 0.32,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (count <= 1) return;
    const idx = Math.min(count - 1, Math.max(0, Math.round(latest * (count - 1))));
    setActiveCardIdx((prev) => (prev === idx ? prev : idx));
  });

  if (count === 0) {
    return children ? <>{children}</> : null;
  }

  return (
    <MotionConfig reducedMotion="user">
      {/* one screen of scroll per card; the stage stays pinned while they are dealt onto it */}
      <section
        ref={deck}
        className={cn("relative w-full", className)}
        style={{ height: `${Math.max(1, count) * effectiveStepSvh}svh` }}
        aria-label="Projects"
      >
        <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-3.5 [perspective:1800px] sm:px-8 lg:px-14">
          {/* Compact Card Index & Segmented Progress HUD */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[calc(env(safe-area-inset-top)+5.5rem)] sm:top-24 inset-x-4 sm:inset-x-10 z-30 flex items-center justify-between gap-3"
          >
            {/* Segmented Mini Card Bars */}
            <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1.5 backdrop-blur-md shadow-sm">
              {projects.map((proj, idx) => (
                <span
                  key={proj.name + idx}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    idx === activeCardIdx
                      ? "w-6 bg-[var(--accent-primary)]"
                      : idx < activeCardIdx
                      ? "w-2 bg-[var(--accent-secondary)]/70"
                      : "w-1.5 bg-[var(--border-strong)]"
                  )}
                />
              ))}
            </div>

            <div className="ml-auto inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--text-primary)] shadow-sm backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
              <span>
                {String(activeCardIdx + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
            </div>
          </div>

          {projects.map((p, i) => (
            <Card
              key={p.url + p.name}
              p={p}
              i={i}
              count={count}
              progress={progress}
              still={reduce}
              useBlurDepth={useBlurDepth}
              ground={ground}
            />
          ))}
        </div>
      </section>
      {children}
    </MotionConfig>
  );
}

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const ENTER = 0.72; // share of each card's screen spent arriving; the rest it rests in place

/** How far card `j` has arrived (0 below the window, 1 landed) at deck progress `v`. */
function arrived(j: number, v: number, count: number) {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOut(clamp01((v * span - (j - 1)) / ENTER));
}

function Card({
  p,
  i,
  count,
  progress,
  still,
  useBlurDepth,
  ground,
}: {
  p: Project;
  i: number;
  count: number;
  progress: MotionValue<number>;
  still: boolean;
  useBlurDepth: boolean;
  ground: string;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinnedInspect, setIsPinnedInspect] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const showWalkthrough = isHovered || isPinnedInspect;

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (showWalkthrough) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
      try {
        vid.currentTime = 0;
      } catch {}
    }
  }, [showWalkthrough]);

  // cards now lying on top of this one, counted smoothly
  const above = (v: number) => {
    let n = 0;
    for (let j = i + 1; j < count; j++) n += arrived(j, v, count);
    return Math.min(3, n);
  };
  const y = useTransform(progress, (v) => `${(1 - arrived(i, v, count)) * 108 - above(v) * 4.5}svh`);
  const rotateX = useTransform(progress, (v) => -(1 - arrived(i, v, count)) * (useBlurDepth ? 30 : 14) + above(v) * (useBlurDepth ? 5 : 2));
  const scale = useTransform(progress, (v) => 0.9 + 0.1 * arrived(i, v, count) - above(v) * 0.05);
  const filter = useTransform(
    progress,
    (v) => `blur(${((1 - arrived(i, v, count)) ** 2 * 10 + above(v) * 1.0).toFixed(2)}px)`
  );
  const dim = useTransform(progress, (v) => above(v) * 0.16);
  const imgZoom = useTransform(progress, (v) => {
    const a = arrived(i, v, count);
    return 1.035 - 0.035 * a;
  });
  const stillY = useTransform(progress, (v) => (arrived(i, v, count) >= 0.5 ? "0svh" : "110svh"));

  return (
    <motion.article
      aria-label={`${p.name}: ${p.summary}`}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setIsHovered(false);
      }}
      className={cn(
        "group/card col-start-1 row-start-1 mt-[5svh] sm:mt-[4svh] w-[min(100%,calc(80svh*16/9),1380px)] origin-[50%_25%] max-sm:w-full will-change-transform",
        useBlurDepth && "will-change-[transform,filter]"
      )}
      style={{
        zIndex: i + 1,
        ...(still
          ? { y: stillY }
          : useBlurDepth
          ? { y, rotateX, scale, filter }
          : { y, rotateX, scale }),
      }}
    >
      <div
        className="relative overflow-hidden rounded-[18px] sm:rounded-[24px] border border-[var(--border-strong)]/60 shadow-[0_32px_70px_-24px_rgba(10,12,20,0.48)] sm:shadow-[0_50px_90px_-35px_rgba(10,12,20,0.5)]"
        style={{ background: ground }}
      >
        {/* Base 16:9 HD Cover (all eager-loaded cleanly + subtle kinetic arrival settle) */}
        <motion.img
          src={p.image}
          alt={`The ${host(p.url)} homepage`}
          loading="eager"
          decoding="async"
          style={!still && useBlurDepth ? { scale: imgZoom } : undefined}
          className="block aspect-[4/3] sm:aspect-[16/9] w-full object-cover object-top will-change-transform"
        />

        {/* Hover / Tap Live HD Walkthrough Preview Video */}
        {p.video && (
          <video
            ref={videoRef}
            src={p.video}
            poster={p.image}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300",
              showWalkthrough ? "opacity-100" : "opacity-0"
            )}
          />
        )}

        {/* Rest State Interactive Prompt Badge (Bottom-Left) */}
        <button
          type="button"
          onClick={() => setIsPinnedInspect((prev) => !prev)}
          aria-expanded={showWalkthrough}
          aria-label={showWalkthrough ? `Hide feature breakdown for ${p.name}` : `Play preview video and view features of ${p.name}`}
          className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/75 px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-semibold text-white shadow-lg backdrop-blur-md transition-all hover:border-white/40 hover:bg-black/90 cursor-pointer"
        >
          <span
            className="flex h-5 w-5 items-center justify-center rounded-full text-white"
            style={{ backgroundColor: p.accent }}
          >
            {showWalkthrough ? <X size={11} strokeWidth={2.5} /> : <Play size={10} fill="currentColor" />}
          </span>
          <span className="hidden sm:inline">
            {showWalkthrough ? "Live Walkthrough & Features" : "Hover: Video & Features"}
          </span>
          <span className="sm:hidden">
            {showWalkthrough ? "Close Info" : "Video & Features"}
          </span>
        </button>

        {/* Full Website Feature Explainer HUD (slides in cleanly on hover/tap without covering video center or Visit cutout) */}
        <AnimatePresence>
          {showWalkthrough && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-3 bottom-14 sm:inset-auto sm:left-5 sm:bottom-16 z-20 max-w-[min(460px,calc(100%-24px))] rounded-2xl border border-white/15 bg-[#09090b]/88 p-3.5 sm:p-5 text-white shadow-2xl backdrop-blur-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white"
                  style={{ backgroundColor: `${p.accent}33`, border: `1px solid ${p.accent}80` }}
                >
                  <Sparkles size={10} />
                  <span>{p.category || "Live Project"}</span>
                </span>
                {p.video && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Playing Walkthrough
                  </span>
                )}
              </div>

              <h3 className="text-sm sm:text-base font-extrabold tracking-tight text-white">
                {p.name}
              </h3>
              <p className="mt-1 text-[11px] sm:text-xs text-white/75 line-clamp-2">
                {p.summary}
              </p>

              {p.features && p.features.length > 0 && (
                <ul className="mt-2.5 sm:mt-3 space-y-1.5 border-t border-white/10 pt-2.5">
                  {p.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2 text-[11px] sm:text-xs leading-snug text-white/90">
                      <CheckCircle2
                        size={13}
                        className="mt-0.5 shrink-0"
                        style={{ color: p.accent }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}

              {p.technologies && p.technologies.length > 0 && (
                <div className="mt-3 hidden sm:flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                  {p.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[10px] font-medium text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <Visit p={p} ground={ground} />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[#0A0C14]"
          style={{ opacity: still ? 0 : dim }}
        />
      </div>
    </motion.article>
  );
}

/** The visit button, set into a corner cut out of the card. */
function Visit({ p, ground }: { p: Project; ground: string }) {
  const R = 16;
  const corner = (
    <svg aria-hidden width={R} height={R} viewBox={`0 0 ${R} ${R}`} className="block">
      <path d={`M${R} 0 V${R} H0 A${R} ${R} 0 0 0 ${R} 0 Z`} fill={ground} />
    </svg>
  );
  return (
    <div className="absolute right-0 bottom-0 z-20 max-w-[calc(100%-12px)]">
      <div className="absolute right-0 bottom-full">{corner}</div>
      <div className="absolute right-full bottom-0">{corner}</div>
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${p.name} at ${host(p.url)} (opens in a new tab)`}
        className="group flex items-center gap-2.5 sm:gap-5 rounded-tl-[16px] sm:rounded-tl-[20px] py-2 pr-1.5 pl-3.5 sm:py-4 sm:pr-2.5 sm:pl-7 text-[var(--text-primary)] outline-none"
        style={{ background: ground }}
      >
        <span className="flex min-w-0 flex-col leading-tight">
          <span className="truncate text-[13px] font-semibold tracking-[-0.015em] sm:text-[18px]">
            {p.name}
          </span>
          <span className="truncate max-w-[160px] sm:max-w-[260px] text-[11px] text-[var(--text-muted)] underline-offset-4 group-hover:underline group-focus-visible:underline sm:text-[14px]">
            {p.display ?? host(p.url)}
          </span>
        </span>
        <span
          className="grid size-9 shrink-0 place-items-center rounded-full text-white transition-transform duration-200 ease-out group-hover:rotate-45 group-active:scale-90 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 sm:size-[52px]"
          style={{ background: p.accent, outlineColor: p.accent }}
        >
          <ArrowUpRight className="size-4 sm:size-6" strokeWidth={2.2} />
        </span>
      </a>
    </div>
  );
}

export default ProjectDeck;
