"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers, ArrowRight } from "lucide-react";
import { skillCategories } from "@/data/portfolio";
import { getTechBrand } from "@/components/common/TechBrandIcons";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";

const DOMAIN_ACCENTS = [
  "#E34F26", // Frontend
  "#96BF48", // CMS & E-commerce
  "#3776AB", // Programming & Backend
  "#4285F4", // AI-Native Engineering
  "#F05032", // Development Tools
];

export const TechHorizontalShowcase: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const bgLayer = bgLayerRef.current;

    if (!wrapper || !stage || !viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const getScrollDistance = () => {
        const overflow = track.scrollWidth - viewport.clientWidth;
        return Math.max(overflow, 0);
      };

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          pin: true,
          scrub: 0.9,
          start: "top 72px",
          end: () => `+=${Math.max(getScrollDistance(), 600)}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressFillRef.current) {
              progressFillRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const total = skillCategories.length;
            const nextIndex = Math.min(
              total - 1,
              Math.max(0, Math.round(self.progress * (total - 1)))
            );
            if (nextIndex !== activeIndexRef.current) {
              activeIndexRef.current = nextIndex;
              setActiveIndex(nextIndex);
            }
          },
        },
      });

      if (bgLayer) {
        gsap.to(bgLayer, {
          xPercent: -16,
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top 72px",
            end: () => `+=${Math.max(getScrollDistance(), 600)}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }

      const timer = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 260);

      return () => {
        window.clearTimeout(timer);
        tween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [prefersReducedMotion]);

  const activeAccent = DOMAIN_ACCENTS[activeIndex] ?? "var(--accent-primary)";

  return (
    <div ref={wrapperRef} className="relative mt-20">
      {/* Section sub-header */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent-primary)]">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Horizontal Stack Reel
          </span>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Five Pillars of Engineering
          </h3>
        </div>
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          Scroll to glide through each domain showcase — seamlessly reversible and hardware accelerated.
        </p>
      </div>

      {/* Desktop pinned GSAP horizontal stage + mobile/reduced responsive grid */}
      <div
        ref={stageRef}
        className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 p-5 backdrop-blur-xl sm:p-7 lg:p-9 shadow-[0_20px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
      >
        {/* Parallax ambient layer */}
        <div
          ref={bgLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-10 left-0 w-[140%] opacity-40 transition-colors duration-700"
          style={{
            background: `radial-gradient(620px circle at 22% 35%, ${activeAccent}24, transparent 60%), radial-gradient(540px circle at 76% 70%, rgba(214,174,120,0.16), transparent 62%)`,
          }}
        />

        {/* Top status strip (desktop progress + active indicator) */}
        <div className="relative z-10 mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent-primary)]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(skillCategories.length).padStart(2, "0")}
            </span>
            <span className="h-3 w-px bg-[var(--border-strong)]" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)]">
              {skillCategories[activeIndex]?.title}
            </span>
          </div>

          {/* Interactive Pillar Dots (Jump on desktop / filter highlight) */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" role="group" aria-label="Engineering pillars">
              {skillCategories.map((cat, idx) => (
                <button
                  key={cat.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Highlight ${cat.title}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? "w-6 bg-[var(--accent-primary)]"
                      : "w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]"
                  }`}
                />
              ))}
            </div>
            <div className="hidden lg:flex items-center gap-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Scroll Progress
              </span>
              <div className="h-1.5 w-32 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                <div
                  ref={progressFillRef}
                  className="h-full w-full origin-left rounded-full transition-colors duration-500"
                  style={{
                    transform: "scaleX(0)",
                    background: `linear-gradient(90deg, var(--accent-primary), ${activeAccent})`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Viewport & Track */}
        <div ref={viewportRef} className="relative z-10 overflow-visible lg:overflow-hidden">
          <div
            ref={trackRef}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:flex lg:w-max lg:flex-nowrap lg:gap-7 will-change-transform"
          >
            {skillCategories.map((category, idx) => {
              const isActive = idx === activeIndex;
              const accent = DOMAIN_ACCENTS[idx] ?? "#F28B42";

              return (
                <article
                  key={category.title}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group relative flex flex-col justify-between rounded-2xl border p-6 transition-all duration-500 lg:w-[440px] lg:shrink-0 xl:w-[480px] ${
                    isActive
                      ? "border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 shadow-[0_18px_48px_rgba(0,0,0,0.12)] dark:shadow-[0_22px_54px_rgba(0,0,0,0.55)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 hover:border-[var(--border-strong)]"
                  }`}
                  style={{
                    transform: !isFullMotion
                      ? "none"
                      : isActive
                      ? "perspective(1100px) translateZ(0px)"
                      : "perspective(1100px) scale(0.985)",
                  }}
                >
                  {/* Top domain accent bar */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-5 top-0 h-[2px] rounded-full opacity-75"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
                    }}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-xs font-bold"
                        style={{ color: accent }}
                      >
                        0{idx + 1}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1 text-[11px] font-mono text-[var(--text-muted)]">
                        {category.skills.length}{" "}
                        {category.skills.length === 1 ? "Technology" : "Technologies"}
                      </span>
                    </div>

                    <h4 className="mt-4 text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      {category.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {category.description}
                    </p>
                  </div>

                  {/* Brand stack chips inside showcase panel */}
                  <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {category.skills.map((skill) => {
                      const brand = getTechBrand(skill.name);
                      const BrandIcon = brand.Icon;

                      return (
                        <div
                          key={skill.name}
                          className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-3.5 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                        >
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-elevated)]"
                            style={{
                              boxShadow: `inset 0 0 0 1px ${brand.color}30`,
                            }}
                          >
                            <BrandIcon size={18} />
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold text-[var(--text-primary)]">
                              {skill.name}
                            </div>
                            <div className="truncate text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                              Verified
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]/70 text-[11px] font-mono uppercase tracking-[0.15em] text-[var(--text-muted)]">
                    <span>Domain 0{idx + 1}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-primary)] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
