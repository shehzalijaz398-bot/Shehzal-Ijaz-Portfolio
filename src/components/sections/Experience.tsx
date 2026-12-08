"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Briefcase, Calendar, Compass, Cpu, MapPin } from "lucide-react";
import { experiences } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { ExperienceTimelineCard } from "@/components/sections/experience/ExperienceTimelineCard";
import { LeadershipShowcase } from "@/components/sections/experience/LeadershipShowcase";
import { SILK_EASE } from "@/components/common/MotionPrimitives";

const HEADING_WORDS = ["Professional", "Experience", "&", "Leadership"];
const SUBTITLE_WORDS = [
  "Building",
  "products,",
  "solving",
  "problems,",
  "and",
  "growing",
  "through",
  "engineering.",
];

const VERIFIED_HIGHLIGHTS = [
  {
    label: "Active Tenure",
    value: "2025 – Present",
    caption: "DORLD (Private) Limited",
    Icon: Calendar,
  },
  {
    label: "Role & Mandate",
    value: "Senior Full Stack & Team Lead",
    caption: "End-to-End Product Engineering",
    Icon: Briefcase,
  },
  {
    label: "Workflow Approach",
    value: "AI-Native Engineering",
    caption: "Accelerated Coding & Automation",
    Icon: Cpu,
  },
  {
    label: "Location & Mode",
    value: "Karachi, Pakistan",
    caption: "Full-Time · Team Collaboration",
    Icon: MapPin,
  },
];

const TIMELINE_FOCUS_CHAPTERS = [
  {
    code: "01",
    title: "Full-Stack Architecture",
    note: "Frontend, backend systems, API integrations, and database optimization.",
  },
  {
    code: "02",
    title: "AI-Accelerated Delivery",
    note: "Leveraging modern AI coding tools to streamline workflows and solve technical problems.",
  },
  {
    code: "03",
    title: "Team Leadership & Quality",
    note: "Coordinating engineering workflows, mentoring developers, and driving timely releases.",
  },
];

// Deterministic floating technical particles (pure module constant for React 19 ESLint)
const FLOATING_TECH_PARTICLES = [
  { id: 0, left: "7%", top: "14%", size: 4, duration: 8.1, delay: 0.3 },
  { id: 1, left: "22%", top: "28%", size: 3, duration: 9.4, delay: 1.0 },
  { id: 2, left: "41%", top: "11%", size: 5, duration: 8.6, delay: 0.6 },
  { id: 3, left: "64%", top: "19%", size: 3, duration: 10.2, delay: 1.5 },
  { id: 4, left: "84%", top: "15%", size: 4, duration: 7.9, delay: 0.4 },
  { id: 5, left: "91%", top: "48%", size: 4, duration: 8.8, delay: 1.2 },
  { id: 6, left: "11%", top: "71%", size: 3, duration: 9.1, delay: 0.8 },
  { id: 7, left: "78%", top: "82%", size: 5, duration: 8.3, delay: 1.7 },
];

export const Experience: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const timelineFillRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const [activePhase, setActivePhase] = useState(0);
  const activePhaseRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const headingWords = introRef.current?.querySelectorAll(".exp-heading-word");
      const subWords = introRef.current?.querySelectorAll(".exp-subtitle-word");
      const badge = introRef.current?.querySelector(".exp-badge-reveal");

      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: introRef.current,
          start: "top 82%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      if (badge) {
        introTl.fromTo(
          badge,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
        );
      }

      if (headingWords && headingWords.length > 0) {
        introTl.fromTo(
          headingWords,
          { opacity: 0, y: 40, rotateX: -32 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "back.out(1.25)",
          },
          "-=0.2"
        );
      }

      if (underlineRef.current) {
        introTl.fromTo(
          underlineRef.current,
          { scaleX: 0, opacity: 0.25 },
          { scaleX: 1, opacity: 1, duration: 0.75, ease: "power3.out" },
          "-=0.35"
        );
      }

      if (subWords && subWords.length > 0) {
        introTl.fromTo(
          subWords,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.045,
            ease: "power2.out",
          },
          "-=0.4"
        );
      }

      // Reversible central timeline progressive line fill
      if (timelineWrapRef.current && timelineFillRef.current) {
        gsap.fromTo(
          timelineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineWrapRef.current,
              start: "top 72%",
              end: "bottom 48%",
              scrub: true,
              onUpdate: (self) => {
                const nextPhase = Math.min(
                  TIMELINE_FOCUS_CHAPTERS.length - 1,
                  Math.max(0, Math.round(self.progress * (TIMELINE_FOCUS_CHAPTERS.length - 1)))
                );
                if (nextPhase !== activePhaseRef.current) {
                  activePhaseRef.current = nextPhase;
                  setActivePhase(nextPhase);
                }
              },
            },
          }
        );
      }
    }, sectionRef);

    // Desktop reversible card 3D entrance & parallax background
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = sectionRef.current?.querySelectorAll(".exp-card-reveal");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 42, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: timelineWrapRef.current,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (bgLayerRef.current) {
        gsap.to(bgLayerRef.current, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      const timer = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 300);

      return () => window.clearTimeout(timer);
    });

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 sm:py-24 lg:py-32 transition-colors duration-300"
    >
      {/* Background Architecture Grid, Parallax Lighting & Floating Particles */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-16 inset-x-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.055]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--text-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--text-primary) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        <div className="hidden md:block absolute top-20 right-1/5 h-[480px] w-[480px] rounded-full bg-[var(--accent-primary)]/10 blur-[150px]" />
        <div className="hidden md:block absolute bottom-28 left-1/5 h-[440px] w-[440px] rounded-full bg-[var(--accent-secondary)]/10 blur-[150px]" />

        {isFullMotion &&
          FLOATING_TECH_PARTICLES.map((particle) => (
            <motion.span
              key={particle.id}
              animate={{ y: [0, -16, 0], opacity: [0.16, 0.42, 0.16] }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: particle.delay,
              }}
              style={{
                left: particle.left,
                top: particle.top,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
              }}
              className="hidden lg:block absolute rounded-full bg-[var(--accent-secondary)]/45"
            />
          ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* 1. CINEMATIC SECTION INTRODUCTION */}
        <div ref={introRef} className="max-w-4xl">
          <div className="exp-badge-reveal inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3.5 py-1.5 backdrop-blur-md">
            <Compass className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              04 · Career Documentary
            </span>
          </div>

          <h2
            aria-label="Professional Experience & Leadership"
            className="mt-5 flex flex-wrap gap-x-3.5 gap-y-1 text-4xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl perspective-1000"
          >
            {HEADING_WORDS.map((word) => (
              <span
                key={word}
                className={`exp-heading-word inline-block will-change-transform ${
                  word === "Leadership"
                    ? "bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] bg-clip-text text-transparent"
                    : ""
                }`}
              >
                {word}
              </span>
            ))}
          </h2>

          {/* Animated gradient underline */}
          <div className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-[var(--border-subtle)] sm:w-72">
            <div
              ref={underlineRef}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-transparent"
            />
          </div>

          {/* Word-by-word animated subtitle */}
          <p className="mt-5 flex flex-wrap gap-x-1.5 text-base font-medium tracking-wide text-[var(--text-secondary)] sm:text-lg">
            {SUBTITLE_WORDS.map((word, idx) => (
              <span key={`${word}-${idx}`} className="exp-subtitle-word inline-block">
                {word}
              </span>
            ))}
          </p>
        </div>

        {/* 2. VERIFIED DESCRIPTIVE HIGHLIGHTS STRIP */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_HIGHLIGHTS.map((highlight, idx) => {
            const Icon = highlight.Icon;
            return (
              <motion.div
                key={highlight.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: isFullMotion ? 0.48 : 0.32,
                  delay: isFullMotion ? idx * 0.06 : idx * 0.03,
                  ease: SILK_EASE,
                }}
                whileHover={isFullMotion ? { y: -3 } : undefined}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-5 backdrop-blur-md sm:backdrop-blur-xl transition-colors duration-300 hover:border-[var(--accent-primary)]/45 shadow-sm will-change-transform"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--accent-primary)]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  <span>{highlight.label}</span>
                  <Icon size={14} className="text-[var(--accent-primary)]" aria-hidden="true" />
                </div>
                <div className="mt-2.5 text-base sm:text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
                  {highlight.value}
                </div>
                <div className="mt-1 text-xs text-[var(--text-secondary)]">
                  {highlight.caption}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 3. PREMIUM INTERACTIVE CAREER TIMELINE */}
        <div ref={timelineWrapRef} className="relative mt-14 sm:mt-16 grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12">
          {/* Left Column (Desktop Sticky Brand Crest + Year & Interactive Milestone Rail) */}
          <div className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-5 sm:p-6 backdrop-blur-md sm:backdrop-blur-xl shadow-[0_18px_50px_-22px_rgba(0,0,0,0.22)]">
                {/* Branded Company Banner with DORLD Official Logo */}
                <div className="mb-5 relative overflow-hidden rounded-2xl border border-sky-400/20 bg-gradient-to-br from-[#070B14] via-[#0B1220] to-[#0E182B] p-2.5 shadow-inner">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.20),transparent_70%)]"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/dorld-logo.png"
                    alt="DORLD (Private) Limited — The Digital World"
                    width={567}
                    height={440}
                    className="relative z-10 mx-auto h-24 w-auto object-contain scale-[1.45] drop-shadow-[0_2px_12px_rgba(56,189,248,0.32)]"
                  />
                </div>

                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                  Timeline Milestone
                </span>
                <div className="mt-2 font-mono text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[var(--text-primary)]">
                  2025 – Present
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                  Serving as Senior Full Stack Web Developer &amp; Team Lead at DORLD (Private) Limited in Karachi, Pakistan.
                </p>

                {/* Scroll-linked & Click-Interactive Focus Chapters */}
                <div className="mt-6 space-y-2 border-t border-[var(--border-subtle)] pt-5">
                  {TIMELINE_FOCUS_CHAPTERS.map((chapter, idx) => {
                    const isActive = activePhase === idx;
                    return (
                      <button
                        key={chapter.code}
                        type="button"
                        onClick={() => setActivePhase(idx)}
                        className={`relative w-full text-left rounded-xl border p-3 transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "border-[var(--accent-primary)]/50 bg-[var(--bg-elevated)] shadow-sm"
                            : "border-transparent bg-transparent opacity-70 hover:opacity-100 hover:bg-[var(--bg-elevated)]/40"
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full bg-[var(--accent-primary)]"
                          />
                        )}
                        <div className="flex items-center gap-2 pl-1.5">
                          <span className="font-mono text-[11px] font-bold text-[var(--accent-primary)]">
                            {chapter.code}
                          </span>
                          <span className="text-xs font-bold text-[var(--text-primary)]">
                            {chapter.title}
                          </span>
                        </div>
                        <p className="mt-1 pl-1.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                          {chapter.note}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Animated Timeline Spine + 3D Experience Card(s) */}
          <div className="relative pl-7 sm:pl-12 lg:col-span-8">
            {/* Background static spine */}
            <div
              aria-hidden="true"
              className="absolute left-2.5 sm:left-4 top-4 bottom-4 w-[2px] rounded-full bg-[var(--border-subtle)]"
            />
            {/* Progressive GSAP scroll-filled glow spine */}
            <div
              ref={timelineFillRef}
              aria-hidden="true"
              className="absolute left-2.5 sm:left-4 top-4 bottom-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] shadow-[0_0_16px_rgba(232,93,42,0.45)]"
              style={{ transform: prefersReducedMotion ? "scaleY(1)" : "scaleY(0)" }}
            />

            <div className="space-y-10">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative">
                  {/* Glowing Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[39px] top-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-page)] shadow-[0_0_20px_rgba(232,93,42,0.55)]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                  </span>

                  <ExperienceTimelineCard experience={exp} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. LEADERSHIP & COLLABORATION SHOWCASE */}
        <LeadershipShowcase />
      </div>
    </section>
  );
};

export default Experience;
