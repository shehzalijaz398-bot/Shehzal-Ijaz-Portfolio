"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  FolderGit2,
  Layers,
  LayoutGrid,
  ListTree,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { experiences, projects, skillCategories } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { getTechBrand } from "@/components/common/TechBrandIcons";
import { SILK_EASE } from "@/components/common/MotionPrimitives";
import { TechCard3D } from "@/components/sections/skills/TechCard3D";
import { TechHorizontalShowcase } from "@/components/sections/skills/TechHorizontalShowcase";
import { TechEcosystemCloud } from "@/components/sections/skills/TechEcosystemCloud";
import type { SkillItem } from "@/types";

type ExplorerTabId =
  | "ALL"
  | "Frontend Development"
  | "CMS & E-commerce"
  | "Programming & Backend"
  | "AI-Native Engineering"
  | "Development Tools";

type StackViewMode = "grid" | "matrix";

interface ExplorerTab {
  id: ExplorerTabId;
  label: string;
}

const EXPLORER_TABS: ExplorerTab[] = [
  { id: "ALL", label: "All" },
  { id: "Frontend Development", label: "Frontend" },
  { id: "CMS & E-commerce", label: "CMS & Store" },
  { id: "Programming & Backend", label: "Backend" },
  { id: "AI-Native Engineering", label: "AI-Native" },
  { id: "Development Tools", label: "Dev Tools" },
];

const HEADING_WORDS = ["Skills", "&", "Technologies"];

const AMBIENT_PARTICLES = [
  { id: 0, left: "8%", top: "12%", size: 4, duration: 7.5, delay: 0.2 },
  { id: 1, left: "18%", top: "36%", size: 3, duration: 9.0, delay: 1.1 },
  { id: 2, left: "29%", top: "18%", size: 5, duration: 8.2, delay: 0.5 },
  { id: 3, left: "44%", top: "8%", size: 3, duration: 10.4, delay: 1.8 },
  { id: 4, left: "58%", top: "24%", size: 4, duration: 7.8, delay: 0.9 },
  { id: 5, left: "72%", top: "14%", size: 5, duration: 8.8, delay: 1.4 },
  { id: 6, left: "86%", top: "28%", size: 3, duration: 9.6, delay: 0.4 },
  { id: 7, left: "92%", top: "54%", size: 4, duration: 8.1, delay: 1.9 },
  { id: 8, left: "12%", top: "74%", size: 4, duration: 9.2, delay: 0.7 },
  { id: 9, left: "34%", top: "84%", size: 3, duration: 8.5, delay: 1.5 },
];

export const Skills: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<ExplorerTabId>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [coreOnly, setCoreOnly] = useState(false);
  const [viewMode, setViewMode] = useState<StackViewMode>("grid");
  const [selectedSkillName, setSelectedSkillName] = useState<string | null>("JavaScript");

  const allSkills = useMemo<SkillItem[]>(() => {
    return skillCategories.flatMap((cat) => cat.skills);
  }, []);

  const coreSkillsCount = useMemo(() => {
    return allSkills.filter((s) => s.isPrimary).length;
  }, [allSkills]);

  // Map each skill name -> matching live projects from verified portfolio data
  const projectsBySkill = useMemo(() => {
    const map = new Map<string, typeof projects>();
    for (const skill of allSkills) {
      const matched = projects.filter((proj) =>
        proj.technologies.some((t) => t.toLowerCase() === skill.name.toLowerCase())
      );
      map.set(skill.name, matched);
    }
    return map;
  }, [allSkills]);

  const dorldSkillsSet = useMemo(() => {
    const set = new Set<string>();
    for (const exp of experiences) {
      for (const tech of exp.technologies) {
        set.add(tech.toLowerCase());
      }
    }
    return set;
  }, []);

  const filteredSkills = useMemo<SkillItem[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    return allSkills.filter((skill) => {
      if (activeTab !== "ALL" && skill.category !== activeTab) return false;
      if (coreOnly && !skill.isPrimary) return false;
      if (!q) return true;
      return (
        skill.name.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q) ||
        (skill.description?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [activeTab, allSkills, coreOnly, searchQuery]);

  const activeCategoryMeta = useMemo(() => {
    if (activeTab === "ALL") return null;
    return skillCategories.find((cat) => cat.title === activeTab) ?? null;
  }, [activeTab]);

  const inspectedSkill = useMemo(() => {
    if (!selectedSkillName) return null;
    return allSkills.find((s) => s.name === selectedSkillName) ?? null;
  }, [allSkills, selectedSkillName]);

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: allSkills.length };
    for (const cat of skillCategories) {
      counts[cat.title] = cat.skills.length;
    }
    return counts;
  }, [allSkills]);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const chars = introRef.current?.querySelectorAll(".skill-heading-char");
      const subtitle = introRef.current?.querySelector(".skill-subtitle-reveal");
      const badge = introRef.current?.querySelector(".skill-badge-reveal");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: introRef.current,
          start: "top 82%",
          once: true,
        },
      });

      if (badge) {
        tl.fromTo(badge, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.48, ease: "power3.out" });
      }

      if (chars && chars.length > 0) {
        tl.fromTo(
          chars,
          { opacity: 0, y: 34, rotateX: -55 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.62,
            stagger: 0.022,
            ease: "back.out(1.4)",
          },
          "-=0.25"
        );
      }

      if (underlineRef.current) {
        tl.fromTo(
          underlineRef.current,
          { scaleX: 0, opacity: 0.3 },
          { scaleX: 1, opacity: 1, duration: 0.72, ease: "power3.out" },
          "-=0.35"
        );
      }

      if (subtitle) {
        tl.fromTo(subtitle, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.45");
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (currentIdx + 1) % EXPLORER_TABS.length;
    else if (e.key === "ArrowLeft") nextIdx = (currentIdx - 1 + EXPLORER_TABS.length) % EXPLORER_TABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = EXPLORER_TABS.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      const targetTab = EXPLORER_TABS[nextIdx];
      setActiveTab(targetTab.id);
      document.getElementById(`skills-tab-${targetTab.id}`)?.focus();
    }
  };

  const resetFilters = () => {
    setActiveTab("ALL");
    setSearchQuery("");
    setCoreOnly(false);
  };

  const handleSelectSkill = (skill: SkillItem) => {
    setSelectedSkillName((prev) => (prev === skill.name ? null : skill.name));
  };

  const inspectedBrand = inspectedSkill ? getTechBrand(inspectedSkill.name) : null;
  const InspectedIcon = inspectedBrand?.Icon;
  const inspectedProjects = inspectedSkill ? projectsBySkill.get(inspectedSkill.name) ?? [] : [];
  const usedAtDorld = inspectedSkill ? dorldSkillsSet.has(inspectedSkill.name.toLowerCase()) : false;

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 sm:py-24 lg:py-32"
    >
      {/* Desktop atmospheric lighting */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-[var(--accent-primary)]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute bottom-20 right-1/5 h-[420px] w-[420px] rounded-full bg-[var(--accent-secondary)]/10 blur-[140px]"
      />

      {/* Ambient floating particles (full desktop tier only) */}
      {isFullMotion && (
        <div aria-hidden="true" className="hidden lg:block pointer-events-none absolute inset-0 overflow-hidden">
          {AMBIENT_PARTICLES.map((particle) => (
            <motion.span
              key={particle.id}
              animate={{
                y: [0, -18, 0],
                opacity: [0.16, 0.45, 0.16],
              }}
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
              className="absolute rounded-full bg-[var(--accent-primary)]/40"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* 1. CINEMATIC INTRODUCTION + STACK TELEMETRY STRIP */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div ref={introRef} className="max-w-3xl">
            <div className="skill-badge-reveal inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3.5 py-1.5 backdrop-blur-md">
              <Code2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                02 · Engineering Command Center
              </span>
            </div>

            <h2
              aria-label="Skills & Technologies"
              className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-4xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl perspective-1000"
            >
              {HEADING_WORDS.map((word, wordIdx) => (
                <span
                  key={word}
                  className={`inline-flex overflow-hidden ${
                    word === "Technologies"
                      ? "bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] bg-clip-text text-transparent"
                      : ""
                  }`}
                >
                  {word.split("").map((char, charIdx) => (
                    <span
                      key={`${wordIdx}-${charIdx}`}
                      aria-hidden="true"
                      className="skill-heading-char inline-block will-change-transform"
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </h2>

            <div className="mt-4 h-1 w-44 overflow-hidden rounded-full bg-[var(--border-subtle)] sm:w-64">
              <div
                ref={underlineRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-transparent"
              />
            </div>

            <p className="skill-subtitle-reveal mt-5 text-base font-medium tracking-wide text-[var(--text-secondary)] sm:text-lg">
              Interactive stack explorer uniting frontend systems, CMS storefronts, backend architecture, and AI-native velocity.
            </p>
          </div>

          {/* Stack Overview Telemetry Cards */}
          <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 sm:gap-3 shrink-0 w-full lg:w-auto">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-3.5 py-3 backdrop-blur-md">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Stack Total
              </div>
              <div className="mt-1 text-xl sm:text-2xl font-black text-[var(--text-primary)]">
                {allSkills.length}
              </div>
              <div className="text-[10px] text-[var(--accent-primary)] font-mono">Verified</div>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-3.5 py-3 backdrop-blur-md">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Domains
              </div>
              <div className="mt-1 text-xl sm:text-2xl font-black text-[var(--text-primary)]">
                {skillCategories.length}
              </div>
              <div className="text-[10px] text-[var(--accent-secondary)] font-mono">Pillars</div>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-3.5 py-3 backdrop-blur-md">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Core Tech
              </div>
              <div className="mt-1 text-xl sm:text-2xl font-black text-[var(--text-primary)]">
                {coreSkillsCount}
              </div>
              <div className="text-[10px] text-emerald-500 font-mono">Primary</div>
            </div>
          </div>
        </div>

        {/* 2. INTERACTIVE TECHNOLOGY COMMAND BAR & EXPLORER */}
        <div className="mt-12 sm:mt-14 space-y-5">
          {/* Top Command Controls: Search + Core Filter + View Mode */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-3 sm:p-4 backdrop-blur-md sm:backdrop-blur-xl shadow-sm">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills (e.g. Laravel, Shopify, Antigravity)..."
                aria-label="Search technologies"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 py-2.5 pl-10 pr-9 text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/20 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {/* Right Controls: Core Stack Toggle + View Mode + Counter */}
            <div className="flex flex-wrap items-center gap-2.5 justify-between sm:justify-end">
              <button
                type="button"
                onClick={() => setCoreOnly((prev) => !prev)}
                aria-pressed={coreOnly}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  coreOnly
                    ? "border-[var(--accent-primary)]/60 bg-[var(--accent-primary)]/12 text-[var(--accent-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Sparkles size={13} />
                <span>Core Stack ({coreSkillsCount})</span>
              </button>

              {/* View Switcher */}
              <div
                role="group"
                aria-label="Skills display layout"
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 p-1"
              >
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-pressed={viewMode === "grid"}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <LayoutGrid size={13} />
                  <span>Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("matrix")}
                  aria-pressed={viewMode === "matrix"}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === "matrix"
                      ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <ListTree size={13} />
                  <span>Matrix</span>
                </button>
              </div>

              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] px-1">
                {filteredSkills.length}/{allSkills.length}
              </span>
            </div>
          </div>

          {/* Domain Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-2 backdrop-blur-md"
          >
            {EXPLORER_TABS.map((tab, idx) => {
              const isSelected = activeTab === tab.id;
              const count = tabCounts[tab.id] ?? 0;

              return (
                <button
                  key={tab.id}
                  id={`skills-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="skills-explorer-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer ${
                    isSelected
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] font-mono ${
                      isSelected
                        ? "bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]"
                        : "bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Meta Banner */}
          <AnimatePresence mode="wait">
            {activeCategoryMeta && (
              <motion.div
                key={activeCategoryMeta.title}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: SILK_EASE }}
                className="flex flex-col gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-5 py-3.5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm font-bold text-[var(--text-primary)]">
                  {activeCategoryMeta.title}
                </span>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {activeCategoryMeta.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Interactive Selected Technology Deep-Dive Panel */}
          <AnimatePresence mode="wait">
            {inspectedSkill && inspectedBrand && InspectedIcon && (
              <motion.div
                key={inspectedSkill.name}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: SILK_EASE }}
                className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/92 p-5 sm:p-6 backdrop-blur-md shadow-lg"
                style={{
                  boxShadow: `0 16px 40px -16px ${inspectedBrand.glow}`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${inspectedBrand.color}, transparent)`,
                  }}
                />
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-inner"
                      style={{
                        boxShadow: `0 8px 24px -6px ${inspectedBrand.glow}`,
                      }}
                    >
                      <InspectedIcon size={28} />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-primary)] font-semibold">
                          Skill Deep Dive
                        </span>
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                          {inspectedSkill.category}
                        </span>
                        {usedAtDorld && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-600 dark:text-sky-400">
                            <Cpu size={10} />
                            Used at DORLD
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-black tracking-tight text-[var(--text-primary)]">
                        {inspectedSkill.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
                        {inspectedSkill.description}
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Live Builds Using This Tech + Close */}
                  <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
                    {inspectedProjects.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mr-1">
                          <FolderGit2 size={11} className="text-[var(--accent-primary)]" />
                          Applied in:
                        </span>
                        {inspectedProjects.slice(0, 3).map((proj) => (
                          <Link
                            key={proj.id}
                            href="#projects"
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                          >
                            <span>{proj.title.split(" — ")[0]}</span>
                            <ArrowUpRight size={10} />
                          </Link>
                        ))}
                        {inspectedProjects.length > 3 && (
                          <Link
                            href="#projects"
                            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
                          >
                            +{inspectedProjects.length - 3} more
                          </Link>
                        )}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedSkillName(null)}
                      aria-label="Close skill inspector"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Grid or Grouped Architecture Matrix View */}
          <div id="skills-explorer-panel" role="tabpanel" aria-labelledby={`skills-tab-${activeTab}`}>
            {filteredSkills.length === 0 ? (
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 p-10 text-center">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  No technologies match your current filter.
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Try clearing your search or switching back to all domains.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {filteredSkills.map((skill, idx) => (
                    <TechCard3D
                      key={skill.name}
                      skill={skill}
                      index={idx}
                      showCategoryLabel={activeTab === "ALL"}
                      isSelected={selectedSkillName === skill.name}
                      linkedProjectCount={projectsBySkill.get(skill.name)?.length ?? 0}
                      onSelect={handleSelectSkill}
                    />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              /* Grouped Architecture Matrix View */
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {skillCategories
                  .filter((cat) => activeTab === "ALL" || cat.title === activeTab)
                  .map((cat) => {
                    const catSkills = filteredSkills.filter((s) => s.category === cat.title);
                    if (catSkills.length === 0) return null;
                    return (
                      <div
                        key={cat.title}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-5 backdrop-blur-md"
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                          <div className="flex items-center gap-2">
                            <Layers size={15} className="text-[var(--accent-primary)]" />
                            <h3 className="text-sm font-bold text-[var(--text-primary)]">
                              {cat.title}
                            </h3>
                          </div>
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">
                            {catSkills.length} tools
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs text-[var(--text-secondary)]">
                          {cat.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {catSkills.map((skill) => {
                            const b = getTechBrand(skill.name);
                            const BIcon = b.Icon;
                            const active = selectedSkillName === skill.name;
                            return (
                              <button
                                key={skill.name}
                                type="button"
                                onClick={() => handleSelectSkill(skill)}
                                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                                  active
                                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 text-[var(--text-primary)] shadow-sm"
                                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                                }`}
                              >
                                <BIcon size={16} />
                                <span>{skill.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </div>

        {/* 3. GSAP HORIZONTAL TECHNOLOGY SHOWCASE */}
        <TechHorizontalShowcase />

        {/* 4. CONNECTED ENGINEERING CONSTELLATION */}
        <TechEcosystemCloud />
      </div>
    </section>
  );
};

export default Skills;
