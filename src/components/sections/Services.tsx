"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { services } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { CapabilityCard3D } from "@/components/sections/services/CapabilityCard3D";
import { CapabilityExplorerPanel } from "@/components/sections/services/CapabilityExplorerPanel";
import { CapabilityNetwork } from "@/components/sections/services/CapabilityNetwork";

const SUBTITLE_WORDS = ["From", "ideas", "to", "intelligent", "digital", "experiences."];

const FLOATING_CODE_NODES = [
  { id: 0, text: "</>", top: "10%", left: "6%", duration: 8.4, delay: 0.2 },
  { id: 1, text: "{ api }", top: "18%", left: "88%", duration: 9.2, delay: 0.8 },
  { id: 2, text: "git push", top: "48%", left: "4%", duration: 7.8, delay: 1.4 },
  { id: 3, text: "01..06", top: "62%", left: "91%", duration: 9.6, delay: 0.5 },
  { id: 4, text: "=>", top: "84%", left: "10%", duration: 8.6, delay: 1.1 },
];

export const Services: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);
  const explorerRef = useRef<HTMLDivElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const activeChapterRef = useRef<number>(0);

  const selectedService = useMemo(
    () => services.find((item) => item.id === selectedServiceId) ?? null,
    [selectedServiceId]
  );

  const handleSelectCapability = (serviceId: string) => {
    setSelectedServiceId((prev) => (prev === serviceId ? null : serviceId));
  };

  const handleInspectFromNetwork = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    if (explorerRef.current) {
      explorerRef.current.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
    }
  };

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    // Shared scroll intro + reversible card animations
    const ctx = gsap.context(() => {
      const headingWords = introRef.current?.querySelectorAll(".cap-heading-word");
      const subWords = introRef.current?.querySelectorAll(".cap-subtitle-word");
      const badge = introRef.current?.querySelector(".cap-badge");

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
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
        );
      }

      if (headingWords && headingWords.length > 0) {
        introTl.fromTo(
          headingWords,
          { opacity: 0, y: 42, rotateX: -35 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "back.out(1.25)",
          },
          "-=0.2"
        );
      }

      if (underlineRef.current) {
        introTl.fromTo(
          underlineRef.current,
          { scaleX: 0, opacity: 0.2 },
          { scaleX: 1, opacity: 1, duration: 0.75, ease: "power3.out" },
          "-=0.4"
        );
      }

      if (subWords && subWords.length > 0) {
        introTl.fromTo(
          subWords,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.055,
            ease: "power2.out",
          },
          "-=0.45"
        );
      }
    }, sectionRef);

    // Desktop reversible ScrollTrigger storytelling & parallax
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = cardsGridRef.current?.querySelectorAll(".capability-stagger-card");

      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          {
            opacity: 0,
            y: 44,
            rotateX: 10,
            scale: 0.96,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsGridRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Scroll-controlled chapter progression across the 6 capability cards
      if (cardsGridRef.current) {
        ScrollTrigger.create({
          trigger: cardsGridRef.current,
          start: "top 65%",
          end: "bottom 40%",
          scrub: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const nextIdx = Math.min(
              services.length - 1,
              Math.max(0, Math.round(self.progress * (services.length - 1)))
            );
            if (nextIdx !== activeChapterRef.current) {
              activeChapterRef.current = nextIdx;
              setActiveChapterIdx(nextIdx);
            }
          },
        });
      }

      if (bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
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
      }, 280);

      return () => {
        window.clearTimeout(timer);
      };
    });

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isFullMotion || !sectionRef.current || !bgParallaxRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * -9;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * -9;
    bgParallaxRef.current.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      onMouseMove={handleMouseMove}
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 sm:py-24 lg:py-32 transition-colors duration-300"
    >
      {/* Engineering Visual Background: Grid + Parallax Ambient Glows + Code Motifs */}
      <div
        ref={bgParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-16 inset-x-0 overflow-hidden will-change-transform"
        style={{
          transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Subtle technical grid */}
        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.055]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--text-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--text-primary) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* Ambient dynamic radial lights (desktop only for zero mobile overdraw) */}
        <div className="hidden md:block absolute top-16 left-1/5 h-[480px] w-[480px] rounded-full bg-[var(--accent-primary)]/10 blur-[150px]" />
        <div className="hidden md:block absolute bottom-24 right-1/6 h-[460px] w-[460px] rounded-full bg-[var(--accent-secondary)]/10 blur-[150px]" />

        {/* Subtle technical rings SVG */}
        <svg
          viewBox="0 0 800 800"
          className="hidden sm:block absolute left-1/2 top-1/4 h-[680px] w-[680px] -translate-x-1/2 opacity-[0.04] dark:opacity-[0.07]"
        >
          <circle cx="400" cy="400" r="240" fill="none" stroke="var(--text-primary)" strokeDasharray="6 10" />
          <circle cx="400" cy="400" r="340" fill="none" stroke="var(--accent-primary)" strokeDasharray="3 12" />
        </svg>

        {/* Deterministic floating code nodes (full tier only) */}
        {isFullMotion &&
          FLOATING_CODE_NODES.map((node) => (
            <motion.span
              key={node.id}
              animate={{
                y: [0, -14, 0],
                opacity: [0.16, 0.36, 0.16],
              }}
              transition={{
                duration: node.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: node.delay,
              }}
              style={{ left: node.left, top: node.top }}
              className="hidden lg:inline-block absolute rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] backdrop-blur-sm"
            >
              {node.text}
            </motion.span>
          ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* 1. PREMIUM CINEMATIC INTRODUCTION */}
        <div ref={introRef} className="max-w-3xl">
          <div className="cap-badge inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3.5 py-1.5 backdrop-blur-md">
            <Terminal className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              03 · Solutions & Architecture
            </span>
          </div>

          <h2
            aria-label="Engineering Capabilities"
            className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-4xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl perspective-1000"
          >
            <span className="cap-heading-word inline-block will-change-transform">
              Engineering
            </span>
            <span className="cap-heading-word inline-block bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] bg-clip-text text-transparent will-change-transform">
              Capabilities
            </span>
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
              <span key={`${word}-${idx}`} className="cap-subtitle-word inline-block">
                {word}
              </span>
            ))}
          </p>
        </div>

        {/* 2. SCROLL STORYTELLING PROGRESS TRACKER */}
        <div className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-4 backdrop-blur-xl lg:sticky lg:top-20 lg:z-30 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold tracking-[0.18em] text-[var(--accent-primary)]">
                {services[activeChapterIdx]?.number ?? "01"} / 0{services.length}
              </span>
              <span className="h-3.5 w-px bg-[var(--border-strong)]" />
              <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                {services[activeChapterIdx]?.title}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {services.map((item, idx) => {
                const isSelected = selectedServiceId === item.id;
                const isChapterActive = activeChapterIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectCapability(item.id)}
                    aria-label={`Select capability ${item.number}: ${item.title}`}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                      isSelected
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white font-bold"
                        : isChapterActive
                        ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] font-bold text-[var(--accent-primary)]"
                        : "border-[var(--border-subtle)] bg-transparent text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.number}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scroll-driven horizontal progress line */}
          <div className="mt-3 hidden lg:block h-1 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>

        {/* 3. SIX 3D INTERACTIVE CAPABILITY CARDS */}
        <div
          ref={cardsGridRef}
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, idx) => (
            <CapabilityCard3D
              key={service.id}
              service={service}
              index={idx}
              isSelected={selectedServiceId === service.id}
              isActiveChapter={activeChapterIdx === idx}
              onSelect={handleSelectCapability}
            />
          ))}
        </div>

        {/* 4. EXPANDABLE INTERACTIVE CAPABILITY EXPLORER */}
        <div ref={explorerRef} className="scroll-mt-28">
          <CapabilityExplorerPanel
            service={selectedService}
            onClose={() => setSelectedServiceId(null)}
            onSelectService={(id) => setSelectedServiceId(id)}
            allServices={services}
          />
        </div>

        {/* 5. SPECIAL INTERACTIVE CAPABILITY NETWORK */}
        <CapabilityNetwork
          services={services}
          onInspectCapability={handleInspectFromNetwork}
        />
      </div>
    </section>
  );
};

export default Services;
