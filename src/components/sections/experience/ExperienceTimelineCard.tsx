"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Compass,
  Cpu,
  GitBranch,
  Layers,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { ExperienceItem } from "@/types";
import { getTechBrand } from "@/components/common/TechBrandIcons";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { SILK_EASE } from "@/components/common/MotionPrimitives";

interface ExperienceTimelineCardProps {
  experience: ExperienceItem;
}

type ExplorerTabId = "overview" | "responsibilities" | "technologies" | "leadership";

interface ExplorerTab {
  id: ExplorerTabId;
  label: string;
}

const EXPLORER_TABS: ExplorerTab[] = [
  { id: "overview", label: "Experience Overview" },
  { id: "responsibilities", label: "Responsibilities" },
  { id: "technologies", label: "Technologies" },
  { id: "leadership", label: "Leadership" },
];

const LEADERSHIP_PILLARS = [
  {
    title: "Team Coordination",
    detail: "Leading development activities, aligning engineering workflows, and keeping project milestones coordinated.",
    Icon: Users,
  },
  {
    title: "Mentoring & Code Quality",
    detail: "Supporting fellow developers, guiding engineering standards, and maintaining clean, maintainable codebases.",
    Icon: ShieldCheck,
  },
  {
    title: "Technical Decision-Making",
    detail: "Evaluating frontend/backend approaches, guiding architecture choices, and resolving technical blockers.",
    Icon: Compass,
  },
  {
    title: "End-to-End Delivery",
    detail: "Overseeing implementation from architecture and API integration through deployment and optimization.",
    Icon: GitBranch,
  },
];

export const ExperienceTimelineCard: React.FC<ExperienceTimelineCardProps> = ({
  experience,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const cardRef = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });
  const [activeTab, setActiveTab] = useState<ExplorerTabId>("overview");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const update = () => setCanTilt(mq.matches && !prefersReducedMotion);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 7,
      rotateY: (px - 0.5) * 7,
      spotX: Math.round(px * 100),
      spotY: Math.round(py * 100),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (currentIdx + 1) % EXPLORER_TABS.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (currentIdx - 1 + EXPLORER_TABS.length) % EXPLORER_TABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = EXPLORER_TABS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const target = EXPLORER_TABS[nextIdx];
      setActiveTab(target.id);
      document.getElementById(`exp-tab-${target.id}`)?.focus();
    }
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: canTilt
          ? `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
          : "none",
        transition:
          isHovered && canTilt
            ? "transform 110ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="exp-card-reveal group relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6 sm:p-9 lg:p-10 backdrop-blur-2xl shadow-[0_22px_65px_-20px_rgba(23,20,18,0.18)] dark:shadow-[0_28px_80px_rgba(0,0,0,0.58)] will-change-transform"
    >
      {/* Dynamic pointer-follow spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(460px circle at ${tilt.spotX}% ${tilt.spotY}%, rgba(232,93,42,0.14), transparent 72%)`,
        }}
      />

      {/* Animated gradient border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-45 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          boxShadow:
            "inset 0 0 0 1px rgba(242, 139, 66, 0.28), 0 0 38px -12px rgba(242, 139, 66, 0.25)",
        }}
      />

      {/* Top shimmer accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-70"
      />

      {/* Header: Official DORLD Company Brand + Role Title + Metadata Pills */}
      <div className="relative z-10 flex flex-col gap-5 border-b border-[var(--border-subtle)] pb-7">
        {/* Top Row: Official DORLD Brand Plate + Metadata Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {experience.logo ? (
            <div className="relative flex h-20 w-full max-w-[205px] sm:h-22 sm:w-64 sm:max-w-none shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-sky-400/25 bg-gradient-to-br from-[#070B14] via-[#0B1220] to-[#0E182B] px-2 py-1 shadow-[0_14px_34px_-12px_rgba(14,165,233,0.38)] transition-transform duration-300 group-hover:scale-[1.02]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_50%,rgba(56,189,248,0.18),transparent_68%)]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={experience.logo}
                alt={`${experience.company} official logo`}
                width={567}
                height={440}
                className="relative z-10 h-full w-full object-contain scale-115 sm:scale-[1.38] drop-shadow-[0_2px_10px_rgba(56,189,248,0.28)]"
              />
            </div>
          ) : (
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-gradient-to-br from-[var(--accent-primary)]/18 to-[var(--accent-secondary)]/12 shadow-inner">
              <Layers size={24} className="text-[var(--accent-primary)]" />
            </div>
          )}

          {/* Period, Location & Employment Type */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-semibold text-[var(--text-primary)]">
              <Calendar size={13} className="text-[var(--accent-primary)]" aria-hidden="true" />
              {experience.period}
            </span>
            {experience.location && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[var(--text-muted)]">
                <MapPin size={13} className="text-[var(--accent-secondary)]" aria-hidden="true" />
                {experience.location}
              </span>
            )}
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              {experience.type}
            </span>
          </div>
        </div>

        {/* Full-Width Role & Company Identity Row */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 px-3 py-1 font-mono text-xs font-bold tracking-wider text-[var(--accent-primary)]">
              {experience.company}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Active Role
            </span>
          </div>

          <h3 className="text-2xl font-black tracking-tight text-[var(--text-primary)] sm:text-3xl leading-snug">
            {experience.role}
          </h3>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-sky-600 dark:text-sky-400">
            DORLD — The Digital World · End-to-End Engineering &amp; Team Lead
          </p>
        </div>
      </div>

      {/* Interactive Experience Explorer Tabs */}
      <div className="relative z-10 mt-6">
        <div
          role="tablist"
          aria-label="Explore professional experience details"
          className="flex flex-wrap gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 p-1.5"
        >
          {EXPLORER_TABS.map((tab, idx) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`exp-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="exp-explorer-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                  isSelected
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="experience-explorer-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Explorer Content Area */}
        <div id="exp-explorer-panel" role="tabpanel" aria-labelledby={`exp-tab-${activeTab}`} className="mt-6">
          <AnimatePresence mode="wait">
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="space-y-6"
              >
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  Working as a{" "}
                  <strong className="font-semibold text-[var(--text-primary)]">
                    Senior Full Stack Web Developer and Team Lead
                  </strong>{" "}
                  at{" "}
                  <strong className="font-semibold text-[var(--text-primary)]">
                    DORLD (Private) Limited
                  </strong>{" "}
                  (2025 – Present), driving end-to-end product development across frontend and
                  backend architecture, API integration, database optimization, deployment
                  workflows, AI-assisted development, and team leadership.
                </p>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-[var(--accent-primary)]">
                      <Layers size={14} aria-hidden="true" />
                      Product Delivery
                    </div>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      End-to-end full-stack architecture, responsive interfaces, APIs, and database optimization.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-[var(--accent-secondary)]">
                      <Cpu size={14} aria-hidden="true" />
                      AI-Native Speed
                    </div>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      Applying modern AI coding tools to accelerate delivery, automate repetitive work, and debug cleanly.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-[var(--accent-primary)]">
                      <Users size={14} aria-hidden="true" />
                      Engineering Lead
                    </div>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      Coordinating team collaboration, mentoring developers, and upholding consistent code quality.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "responsibilities" && (
              <motion.div
                key="responsibilities"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="grid grid-cols-1 gap-3 md:grid-cols-2"
              >
                {experience.description.map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: prefersReducedMotion ? 0 : idx * 0.03 }}
                    className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 px-4 py-3 text-xs sm:text-sm text-[var(--text-primary)]/90 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === "technologies" && (
              <motion.div
                key="technologies"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--text-muted)]">
                  <span>Hover or focus any icon to inspect technology details</span>
                  {hoveredTech && (
                    <span className="rounded-full border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 px-3 py-0.5 font-semibold text-[var(--accent-primary)]">
                      Active: {hoveredTech}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {experience.technologies.map((tech, idx) => {
                    const brand = getTechBrand(tech);
                    const BrandIcon = brand.Icon;
                    const isActive = hoveredTech === tech;

                    return (
                      <motion.div
                        key={tech}
                        tabIndex={0}
                        onMouseEnter={() => setHoveredTech(tech)}
                        onMouseLeave={() => setHoveredTech(null)}
                        onFocus={() => setHoveredTech(tech)}
                        onBlur={() => setHoveredTech(null)}
                        animate={
                          isFullMotion
                            ? { y: [0, idx % 2 === 0 ? -3 : 3, 0] }
                            : undefined
                        }
                        transition={
                          isFullMotion
                            ? {
                                duration: 3.6 + (idx % 3) * 0.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: idx * 0.14,
                              }
                            : { duration: 0.25, ease: SILK_EASE }
                        }
                        whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
                        className="group/tech relative flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 px-3.5 py-3 transition-all duration-300 hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                        style={{
                          boxShadow: isActive
                            ? `0 10px 26px -8px ${brand.glow}, inset 0 0 0 1px ${brand.color}50`
                            : undefined,
                        }}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] transition-transform duration-300 group-hover/tech:scale-110 group-hover/tech:rotate-6">
                          <BrandIcon size={19} />
                        </span>
                        <span className="truncate text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                          {tech}
                        </span>

                        {/* Tooltip popover on hover/focus */}
                        <span
                          role="tooltip"
                          className={`pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--text-primary)] shadow-lg transition-opacity duration-200 ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        >
                          {tech}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === "leadership" && (
              <motion.div
                key="leadership"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="grid grid-cols-1 gap-4 md:grid-cols-2"
              >
                {LEADERSHIP_PILLARS.map((pillar) => {
                  const Icon = pillar.Icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 p-5 transition-colors hover:border-[var(--border-strong)]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                          <Icon size={17} />
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                          {pillar.title}
                        </h4>
                      </div>
                      <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                        {pillar.detail}
                      </p>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Persistent Confirmed Stack Strip + CTA Footer */}
      <div className="relative z-10 mt-8 flex flex-col gap-5 border-t border-[var(--border-subtle)] pt-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {experience.technologies.map((tech) => {
            const brand = getTechBrand(tech);
            const BrandIcon = brand.Icon;
            return (
              <span
                key={tech}
                title={tech}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 px-3 py-1 text-[11px] font-medium text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
              >
                <BrandIcon size={14} />
                <span>{tech}</span>
              </span>
            );
          })}
        </div>

        <Link
          href="#contact"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] lg:self-auto"
        >
          <span>Discuss Collaboration</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
};
