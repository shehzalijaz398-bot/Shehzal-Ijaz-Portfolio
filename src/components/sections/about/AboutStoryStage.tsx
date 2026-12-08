"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { STORY_CHAPTERS } from "@/components/sections/about/storyData";
import { ChapterVisual } from "@/components/sections/about/ChapterVisuals";
import { MagneticButton } from "@/components/common/MagneticButton";
import { ArrowDown, Sparkles } from "lucide-react";

const STORY_PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${((i * 41 + 9) % 90) + 5}%`,
  top: `${((i * 59 + 14) % 82) + 8}%`,
  size: (i % 3) + 2,
  duration: 5 + (i % 4),
  delay: (i % 5) * 0.4,
}));

export const AboutStoryStage: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const cursorLightRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const panels = gsap.utils.toArray<HTMLElement>("[data-chapter-panel]", stage);
        const total = panels.length;
        if (total <= 1) return;

        // Horizontal scroll tween pinned cleanly to viewport
        const scrollTween = gsap.to(track, {
          xPercent: -((total - 1) / total) * 100,
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => `+=${Math.max(2400, window.innerHeight * 4.2)}`,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressFillRef.current) {
                progressFillRef.current.style.transform = `scaleX(${self.progress})`;
              }
              const idx = Math.min(
                total - 1,
                Math.max(0, Math.round(self.progress * (total - 1)))
              );
              setActiveIndex((prev) => (prev === idx ? prev : idx));
            },
          },
        });

        triggerRef.current = scrollTween.scrollTrigger ?? null;

        // Subtle watermark horizontal parallax
        if (watermarkRef.current) {
          gsap.to(watermarkRef.current, {
            xPercent: -24,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () => `+=${Math.max(2400, window.innerHeight * 4.2)}`,
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
          });
        }

        // Per-chapter 3D number rotation + word-by-word reveal tied to horizontal progress
        panels.forEach((panel, index) => {
          const numEl = panel.querySelector<HTMLElement>("[data-chapter-3d-num]");
          const wordEls = panel.querySelectorAll<HTMLElement>("[data-story-word]");

          if (numEl) {
            gsap.fromTo(
              numEl,
              {
                rotateY: index === 0 ? 0 : 28,
                rotateX: index === 0 ? 0 : 12,
                scale: index === 0 ? 1 : 0.88,
                opacity: index === 0 ? 1 : 0.45,
              },
              {
                rotateY: -22,
                rotateX: -8,
                scale: 0.94,
                opacity: index === total - 1 ? 1 : 0.6,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: scrollTween,
                  start: index === 0 ? "left left" : "left 75%",
                  end: index === total - 1 ? "right right" : "right 20%",
                  scrub: true,
                },
              }
            );
          }

          if (wordEls.length > 0 && index > 0) {
            gsap.fromTo(
              wordEls,
              { opacity: 0.2, y: 10 },
              {
                opacity: 1,
                y: 0,
                stagger: 0.03,
                duration: 0.5,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: scrollTween,
                  start: "left 72%",
                  end: "left 25%",
                  scrub: true,
                },
              }
            );
          }
        });

        const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

        return () => {
          window.clearTimeout(refreshTimer);
          triggerRef.current = null;
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current || !cursorLightRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cursorLightRef.current.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`;
    cursorLightRef.current.style.opacity = "1";
  };

  const handlePointerLeave = () => {
    if (cursorLightRef.current) {
      cursorLightRef.current.style.opacity = "0";
    }
  };

  const scrollToChapter = (idx: number) => {
    const st = triggerRef.current;
    if (!st) return;
    const total = STORY_CHAPTERS.length;
    const targetY = st.start + (idx / Math.max(1, total - 1)) * (st.end - st.start);
    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const activeChapter = STORY_CHAPTERS[activeIndex] ?? STORY_CHAPTERS[0];

  return (
    <div className="mt-20 sm:mt-28">
      {/* ========================================================= */}
      {/* DESKTOP PINNED HORIZONTAL STORY EXPERIENCE (lg+)          */}
      {/* ========================================================= */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="hidden lg:flex relative h-screen w-full flex-col justify-between overflow-hidden border-t border-b border-[var(--border-subtle)] bg-[var(--bg-page)] pt-24 pb-8 transition-colors duration-500"
      >
        {/* Dynamic Changing Chapter Gradient Backdrop */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700 ease-out -z-10"
          style={{
            background: `radial-gradient(circle at 65% 48%, ${activeChapter.glowColor}, transparent 62%)`,
          }}
          aria-hidden="true"
        />

        {/* Cursor-Responsive Soft Ambient Light */}
        <div
          ref={cursorLightRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-[520px] h-[520px] rounded-full opacity-0 transition-opacity duration-300 -z-10 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(242, 139, 66, 0.14) 0%, rgba(214, 174, 120, 0.04) 45%, transparent 72%)",
          }}
        />

        {/* Subtle Animated Particles */}
        <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
          {STORY_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [-8, 8, -8], opacity: [0.15, 0.45, 0.15] }
              }
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: p.delay,
              }}
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              className="absolute rounded-full bg-[var(--accent-primary)]/45"
            />
          ))}
        </div>

        {/* Parallax Watermark Typography */}
        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-6 whitespace-nowrap font-black text-[12vw] tracking-tighter text-[var(--text-primary)]/[0.025] uppercase -z-10"
        >
          THE ENGINEERING NARRATIVE · SHEHZAL IJAZ
        </div>

        {/* Top Header + Interactive Connected Chapter Rail */}
        <div className="max-w-7xl mx-auto w-full px-8 lg:px-12 relative z-20 shrink-0">
          <div className="flex items-center justify-between gap-6 mb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)] font-semibold">
                <Sparkles size={13} />
                <span>The Engineering Narrative</span>
              </span>
              <span className="h-4 w-px bg-[var(--border-strong)]" aria-hidden="true" />
              <span className="font-mono text-xs text-[var(--text-muted)]">
                Chapter{" "}
                <strong className="text-[var(--text-primary)]">{activeChapter.num}</strong> / 0
                {STORY_CHAPTERS.length}
              </span>
            </div>

            <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-secondary)]">
              Scroll or select chapter
            </span>
          </div>

          {/* Interactive Chapter Navigation Rail with Animated Connecting Lines */}
          <nav
            aria-label="Engineering Narrative Chapters"
            className="flex items-center justify-between gap-1.5 w-full"
          >
            {STORY_CHAPTERS.map((chap, idx) => {
              const isActive = activeIndex === idx;
              const isPassed = idx < activeIndex;
              return (
                <React.Fragment key={chap.num}>
                  <button
                    type="button"
                    onClick={() => scrollToChapter(idx)}
                    aria-current={isActive ? "step" : undefined}
                    className={`group relative flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-xs uppercase tracking-wider border transition-all duration-300 cursor-pointer shrink-0 ${
                      isActive
                        ? "bg-[var(--accent-primary)] text-[var(--primary-foreground)] border-[var(--accent-primary)] shadow-[0_0_24px_rgba(242,139,66,0.35)] scale-105"
                        : isPassed
                        ? "bg-[var(--accent-primary)]/12 text-[var(--accent-primary)] border-[var(--accent-primary)]/35 hover:bg-[var(--accent-primary)]/20"
                        : "bg-[var(--bg-surface)]/80 text-[var(--text-muted)] border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span className="font-bold">{chap.num}</span>
                    <span className="hidden xl:inline">{chap.tag}</span>
                  </button>

                  {idx < STORY_CHAPTERS.length - 1 && (
                    <div
                      className="flex-1 h-[2px] bg-[var(--border-subtle)] rounded-full overflow-hidden relative"
                      aria-hidden="true"
                    >
                      <div
                        className="h-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] transition-transform duration-500 origin-left"
                        style={{
                          transform: `scaleX(${isPassed ? 1 : isActive ? 0.45 : 0})`,
                        }}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {/* Continuous Live Scroll Progress Hairline */}
          <div className="w-full h-[2px] bg-[var(--border-subtle)] rounded-full overflow-hidden mt-3">
            <div
              ref={progressFillRef}
              className="h-full bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] origin-left"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>

        {/* Horizontal Scrolling 6-Panel Track */}
        <div className="flex-1 flex items-center w-full overflow-hidden relative z-10">
          <div
            ref={trackRef}
            className="flex items-center h-full will-change-transform"
            style={{ width: `${STORY_CHAPTERS.length * 100}%` }}
          >
            {STORY_CHAPTERS.map((chap, idx) => {
              const isActive = activeIndex === idx;
              const words = chap.body.split(/\s+/).filter(Boolean);

              return (
                <div
                  key={chap.num}
                  data-chapter-panel
                  className="w-screen shrink-0 px-8 lg:px-12 flex items-center justify-center"
                >
                  <div
                    className={`max-w-7xl mx-auto w-full grid grid-cols-12 gap-10 items-center transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-65"
                    }`}
                  >
                    {/* Left Editorial Narrative */}
                    <div className="col-span-6 space-y-5 relative perspective-1000">
                      <div className="flex items-baseline gap-5">
                        <span
                          data-chapter-3d-num
                          className="inline-block font-black text-7xl xl:text-8xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)] select-none leading-none preserve-3d"
                        >
                          {chap.num}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-secondary)] px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                          Chapter {chap.num} · {chap.tag}
                        </span>
                      </div>

                      <h3 className="text-4xl xl:text-5xl font-black tracking-tight text-[var(--text-primary)] leading-[1.08]">
                        {chap.title}
                      </h3>

                      <p className="font-mono text-xs sm:text-sm text-[var(--accent-primary)] font-medium leading-relaxed">
                        {chap.subtitle}
                      </p>

                      <p className="text-base xl:text-lg text-[var(--text-secondary)] font-light leading-relaxed max-w-xl">
                        {words.map((word, wIdx) => (
                          <span
                            key={wIdx}
                            data-story-word
                            className="inline-block mr-[0.28em]"
                          >
                            {word}
                          </span>
                        ))}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {chap.highlights.map((item) => (
                          <span
                            key={item}
                            className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right Unique Chapter Interactive Visual Experience */}
                    <div className="col-span-6 flex items-center justify-center">
                      <div className="w-full max-w-[490px]">
                        <ChapterVisual chapterNum={chap.num} isActive={isActive} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Graceful Transition Indicator */}
        <div className="max-w-7xl mx-auto w-full px-8 lg:px-12 flex items-center justify-between text-xs font-mono text-[var(--text-muted)] relative z-20 shrink-0">
          <span>
            {activeIndex === STORY_CHAPTERS.length - 1
              ? "Story Complete · Continue Exploring"
              : `Next: ${STORY_CHAPTERS[activeIndex + 1]?.num} · ${
                  STORY_CHAPTERS[activeIndex + 1]?.tag
                }`}
          </span>

          <MagneticButton
            href="#skills"
            ariaLabel="Skip to Technical Skills section"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            <span>Technical Skills</span>
            <ArrowDown size={13} />
          </MagneticButton>
        </div>
      </div>

      {/* ========================================================= */}
      {/* TABLET & MOBILE VERTICAL STORYTELLING LAYOUT (< lg)       */}
      {/* ========================================================= */}
      <div className="lg:hidden max-w-7xl mx-auto w-full px-6 sm:px-8 space-y-10">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            <Sparkles size={13} />
            <span>The Engineering Narrative · 06 Chapters</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--text-primary)]">
            Interactive Engineering Story
          </h3>
        </div>

        <div className="relative pl-6 sm:pl-8 space-y-10 before:content-[''] before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-[var(--accent-primary)] before:via-[var(--accent-secondary)]/50 before:to-transparent">
          {STORY_CHAPTERS.map((chap, idx) => (
            <motion.article
              key={chap.num}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative space-y-5"
            >
              <span
                className="absolute -left-[22px] sm:-left-[26px] top-3 w-3.5 h-3.5 rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-page)]"
                aria-hidden="true"
              />

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-black text-3xl text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]">
                    {chap.num}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-secondary)] px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                    {chap.tag}
                  </span>
                </div>
                <h4 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight">
                  {chap.title}
                </h4>
                <p className="font-mono text-xs text-[var(--accent-primary)]">{chap.subtitle}</p>
                <p className="text-sm sm:text-base text-[var(--text-muted)] font-light leading-relaxed">
                  {chap.body}
                </p>
              </div>

              <ChapterVisual chapterNum={chap.num} isActive={true} />
            </motion.article>
          ))}
        </div>
      </div>

      {/* ========================================================= */}
      {/* SEAMLESS OUTRO BRIDGE INTO TECHNICAL SKILLS               */}
      {/* ========================================================= */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 pt-14 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs font-mono text-[var(--text-muted)]">
          <span className="w-8 h-px bg-[var(--accent-primary)]" aria-hidden="true" />
          <span>End of Engineering Narrative · Explore verified stack below</span>
        </div>

        <MagneticButton
          href="#skills"
          ariaLabel="Proceed to Technical Skills section"
          className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
        >
          <span>Continue to Skills</span>
          <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
        </MagneticButton>
      </div>
    </div>
  );
};

export default AboutStoryStage;
