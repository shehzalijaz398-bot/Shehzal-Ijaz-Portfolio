"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Network } from "lucide-react";
import { skillCategories } from "@/data/portfolio";
import { getTechBrand } from "@/components/common/TechBrandIcons";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import type { SkillItem } from "@/types";

interface ConstellationNodeSpec {
  name: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  depth: 1 | 2 | 3; // 1 = background, 2 = midground, 3 = foreground
}

const NODE_LAYOUT: ConstellationNodeSpec[] = [
  // Frontend cluster (left / upper-left)
  { name: "HTML5", x: 14, y: 24, depth: 2 },
  { name: "CSS3", x: 25, y: 15, depth: 3 },
  { name: "Bootstrap", x: 13, y: 54, depth: 1 },
  { name: "JavaScript", x: 31, y: 44, depth: 3 },

  // CMS & E-commerce (lower-left / lower-center)
  { name: "Elementor", x: 20, y: 79, depth: 2 },
  { name: "WordPress", x: 37, y: 76, depth: 3 },
  { name: "Shopify", x: 51, y: 84, depth: 2 },

  // Backend core (center / upper-center)
  { name: "PHP", x: 48, y: 56, depth: 2 },
  { name: "Laravel", x: 52, y: 24, depth: 3 },
  { name: "Python", x: 64, y: 40, depth: 2 },

  // AI-Native Engineering (upper-right / center-right)
  { name: "AI Coding Tools", x: 75, y: 17, depth: 3 },
  { name: "Cursor", x: 87, y: 34, depth: 2 },
  { name: "Google Antigravity", x: 77, y: 57, depth: 3 },

  // Dev Tools backbone (lower-right / center-bottom)
  { name: "Git", x: 67, y: 75, depth: 1 },
  { name: "GitHub", x: 87, y: 74, depth: 2 },
];

const CONSTELLATION_EDGES: ReadonlyArray<readonly [string, string]> = [
  ["HTML5", "CSS3"],
  ["HTML5", "JavaScript"],
  ["CSS3", "Bootstrap"],
  ["JavaScript", "Bootstrap"],
  ["WordPress", "Elementor"],
  ["Elementor", "CSS3"],
  ["WordPress", "PHP"],
  ["Shopify", "HTML5"],
  ["Shopify", "JavaScript"],
  ["PHP", "Laravel"],
  ["Laravel", "JavaScript"],
  ["Laravel", "Git"],
  ["Python", "AI Coding Tools"],
  ["Python", "Git"],
  ["AI Coding Tools", "Cursor"],
  ["Cursor", "Google Antigravity"],
  ["Google Antigravity", "AI Coding Tools"],
  ["Git", "GitHub"],
  ["Cursor", "GitHub"],
  ["JavaScript", "GitHub"],
];

const DEPTH_PARALLAX: Record<1 | 2 | 3, number> = {
  1: 10,
  2: 20,
  3: 32,
};

export const TechEcosystemCloud: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [selectedName, setSelectedName] = useState<string>("Google Antigravity");

  const skillLookup = useMemo(() => {
    const map = new Map<string, SkillItem>();
    for (const cat of skillCategories) {
      for (const s of cat.skills) {
        map.set(s.name, s);
      }
    }
    return map;
  }, []);

  const nodeMap = useMemo(() => {
    const map = new Map<string, ConstellationNodeSpec>();
    for (const node of NODE_LAYOUT) {
      map.set(node.name, node);
    }
    return map;
  }, []);

  const connectedNames = useMemo(() => {
    const set = new Set<string>();
    for (const [a, b] of CONSTELLATION_EDGES) {
      if (a === selectedName) set.add(b);
      if (b === selectedName) set.add(a);
    }
    return set;
  }, [selectedName]);

  const activeSkill = skillLookup.get(selectedName) ?? skillCategories[0]?.skills[0];
  const activeBrand = getTechBrand(selectedName);
  const ActiveIcon = activeBrand.Icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFullMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(520px circle at ${50 + nx * 16}% ${50 + ny * 16}%, ${activeBrand.glow}, transparent 68%)`;
    }
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      setPointer({ x: nx, y: ny });
    });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  return (
    <div className="relative mt-20">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            <Network className="h-3.5 w-3.5" aria-hidden="true" />
            3D Technology Cloud
          </span>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Connected Engineering Constellation
          </h3>
        </div>
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          Move your cursor to explore depth parallax or hover any node to trace how the stack connects.
        </p>
      </div>

      {/* Main Constellation Container */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 p-5 sm:p-8 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_26px_72px_rgba(0,0,0,0.52)]"
      >
        {/* Multi-depth radial glow */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500"
          style={{
            background: `radial-gradient(520px circle at 50% 50%, ${activeBrand.glow}, transparent 68%)`,
          }}
        />

        {/* Subtle technical grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--text-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--text-primary) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* DESKTOP & TABLET 3D CONSTELLATION (md+) */}
        <div className="relative z-10 hidden md:block h-[470px] lg:h-[520px] w-full">
          {/* Connecting SVG lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {CONSTELLATION_EDGES.map(([fromName, toName]) => {
              const from = nodeMap.get(fromName);
              const to = nodeMap.get(toName);
              if (!from || !to) return null;

              const isHighlighted = fromName === selectedName || toName === selectedName;

              return (
                <line
                  key={`${fromName}-${toName}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isHighlighted ? activeBrand.color : "var(--border-strong)"}
                  strokeWidth={isHighlighted ? 0.42 : 0.18}
                  strokeDasharray={isHighlighted ? "none" : "0.7 0.7"}
                  strokeOpacity={isHighlighted ? 0.85 : 0.45}
                  className="transition-all duration-300"
                />
              );
            })}
          </svg>

          {/* Parallax Nodes */}
          {NODE_LAYOUT.map((node, idx) => {
            const brand = getTechBrand(node.name);
            const BrandIcon = brand.Icon;
            const isSelected = node.name === selectedName;
            const isConnected = connectedNames.has(node.name);
            const isDimmed = !isSelected && !isConnected;
            const parallaxAmount = DEPTH_PARALLAX[node.depth];
            const dx = prefersReducedMotion ? 0 : pointer.x * parallaxAmount;
            const dy = prefersReducedMotion ? 0 : pointer.y * parallaxAmount;

            const scaleClass =
              node.depth === 3
                ? "px-4 py-2.5 scale-105 z-30"
                : node.depth === 2
                ? "px-3.5 py-2 z-20"
                : "px-3 py-1.5 scale-95 z-10";

            return (
              <div
                key={node.name}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: `translate(-50%, -50%) translate3d(${dx}px, ${dy}px, 0)`,
                  transition: "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="absolute"
              >
                <motion.button
                  type="button"
                  onMouseEnter={() => setSelectedName(node.name)}
                  onFocus={() => setSelectedName(node.name)}
                  onClick={() => setSelectedName(node.name)}
                  aria-pressed={isSelected}
                  animate={
                    isFullMotion
                      ? {
                          y: [0, idx % 2 === 0 ? -6 : 6, 0],
                        }
                      : undefined
                  }
                  transition={
                    isFullMotion
                      ? {
                          duration: 4.2 + (idx % 4) * 0.6,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: idx * 0.18,
                        }
                      : undefined
                  }
                  className={`group flex items-center gap-2.5 rounded-2xl border backdrop-blur-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${scaleClass} ${
                    isSelected
                      ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-xl scale-110"
                      : isConnected
                      ? "border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 opacity-100"
                      : isDimmed
                      ? "border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 opacity-55 hover:opacity-100"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/90"
                  }`}
                  style={{
                    boxShadow: isSelected
                      ? `0 12px 32px -6px ${brand.glow}, inset 0 0 0 1px ${brand.color}65`
                      : undefined,
                  }}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface)]/90">
                    <BrandIcon size={18} />
                  </span>
                  <span className="whitespace-nowrap text-xs font-semibold tracking-tight text-[var(--text-primary)]">
                    {node.name}
                  </span>
                </motion.button>
              </div>
            );
          })}
        </div>

        {/* MOBILE RESPONSIVE GRID (< md) */}
        <div className="relative z-10 grid grid-cols-2 gap-2.5 md:hidden">
          {NODE_LAYOUT.map((node) => {
            const brand = getTechBrand(node.name);
            const BrandIcon = brand.Icon;
            const isSelected = node.name === selectedName;

            return (
              <button
                key={node.name}
                type="button"
                onClick={() => setSelectedName(node.name)}
                aria-pressed={isSelected}
                className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                  isSelected
                    ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-md"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/85"
                }`}
                style={{
                  boxShadow: isSelected ? `inset 0 0 0 1px ${brand.color}55` : undefined,
                }}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface)]">
                  <BrandIcon size={17} />
                </span>
                <span className="truncate text-xs font-semibold text-[var(--text-primary)]">
                  {node.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Node Inspector Bar */}
        {activeSkill && (
          <div className="relative z-20 mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 p-5 backdrop-blur-md sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                style={{
                  boxShadow: `0 8px 24px -6px ${activeBrand.glow}, inset 0 0 0 1px ${activeBrand.color}45`,
                }}
              >
                <ActiveIcon size={26} />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-base font-bold text-[var(--text-primary)]">
                    {activeSkill.name}
                  </h4>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {activeSkill.category}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">
                  {activeSkill.description}
                </p>
              </div>
            </div>

            {/* Connected stack chips */}
            <div className="flex flex-col gap-1.5 sm:items-end">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
                <Sparkles className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
                Connected Technologies
              </span>
              <div className="flex flex-wrap gap-1.5 sm:justify-end">
                {Array.from(connectedNames).map((conn) => (
                  <button
                    key={conn}
                    type="button"
                    onClick={() => setSelectedName(conn)}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
                  >
                    {conn}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
