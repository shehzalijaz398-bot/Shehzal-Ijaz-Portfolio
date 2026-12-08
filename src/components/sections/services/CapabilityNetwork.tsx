"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Network, ArrowUpRight, Layers, ShoppingBag, Cpu, Sparkles, GitBranch, Users } from "lucide-react";
import type { ServiceItem } from "@/types";
import { getTechBrand } from "@/components/common/TechBrandIcons";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

interface CapabilityNetworkProps {
  services: ServiceItem[];
  onInspectCapability: (id: string) => void;
}

interface NetworkNodePos {
  id: string;
  x: number; // % in 0..100 SVG/canvas space
  y: number; // % in 0..100 SVG/canvas space
  shortTitle: string;
}

const NODE_POSITIONS: NetworkNodePos[] = [
  { id: "full-stack-web-development", x: 50, y: 20, shortTitle: "Full-Stack Web" },
  { id: "ui-ux-interactive-experiences", x: 18, y: 40, shortTitle: "UI/UX & Interactive" },
  { id: "cms-ecommerce-solutions", x: 24, y: 80, shortTitle: "CMS & E-commerce" },
  { id: "software-engineering", x: 50, y: 58, shortTitle: "Software Engineering" },
  { id: "ai-native-development", x: 82, y: 40, shortTitle: "AI-Native Dev" },
  { id: "technical-leadership-collaboration", x: 76, y: 80, shortTitle: "Technical Leadership" },
];

const NETWORK_EDGES: ReadonlyArray<readonly [string, string, string]> = [
  ["full-stack-web-development", "ui-ux-interactive-experiences", "Frontend connects to UI/UX"],
  ["full-stack-web-development", "software-engineering", "Backend connects to software engineering"],
  ["cms-ecommerce-solutions", "ui-ux-interactive-experiences", "CMS storefronts rely on responsive UI"],
  ["cms-ecommerce-solutions", "full-stack-web-development", "CMS connects to web & e-commerce"],
  ["ai-native-development", "software-engineering", "AI-native dev accelerates problem-solving"],
  ["ai-native-development", "full-stack-web-development", "AI workflows power product shipping"],
  ["technical-leadership-collaboration", "software-engineering", "Leadership aligns code & architecture"],
  ["technical-leadership-collaboration", "ai-native-development", "Modern team workflows adopt AI speed"],
];

const CONCEPT_ICONS: Record<string, React.FC<{ className?: string; size?: number }>> = {
  Layers,
  ShoppingBag,
  Cpu,
  Sparkles,
  GitBranch,
  Users,
};

export const CapabilityNetwork: React.FC<CapabilityNetworkProps> = ({
  services,
  onInspectCapability,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState<string>("full-stack-web-development");

  const serviceMap = useMemo(() => {
    const map = new Map<string, ServiceItem>();
    for (const s of services) map.set(s.id, s);
    return map;
  }, [services]);

  const posMap = useMemo(() => {
    const map = new Map<string, NetworkNodePos>();
    for (const n of NODE_POSITIONS) map.set(n.id, n);
    return map;
  }, []);

  const connectedIds = useMemo(() => {
    const set = new Set<string>();
    for (const [a, b] of NETWORK_EDGES) {
      if (a === activeId) set.add(b);
      if (b === activeId) set.add(a);
    }
    return set;
  }, [activeId]);

  const activeService = serviceMap.get(activeId) ?? services[0];
  const activeAccent = activeService?.accentColor ?? "#E85D2A";

  const activeConnections = useMemo(() => {
    return NETWORK_EDGES.filter(([a, b]) => a === activeId || b === activeId).map(
      ([a, b, label]) => ({
        targetId: a === activeId ? b : a,
        label,
      })
    );
  }, [activeId]);

  return (
    <div className="relative mt-20">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            <Network className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive Capability Network
          </span>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            How Engineering Disciplines Interconnect
          </h3>
        </div>
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          Hover or focus any node to highlight linked capabilities and the technologies uniting them.
        </p>
      </div>

      {/* Interactive Network Canvas */}
      <div className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 p-5 sm:p-8 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_26px_72px_rgba(0,0,0,0.5)]">
        {/* Ambient radial highlight for active capability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45 transition-all duration-700"
          style={{
            background: `radial-gradient(560px circle at 50% 45%, ${activeAccent}22, transparent 70%)`,
          }}
        />

        {/* Desktop & Tablet SVG + Node Graph (md+) */}
        <div className="relative z-10 hidden md:block h-[420px] lg:h-[460px] w-full">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {NETWORK_EDGES.map(([fromId, toId]) => {
              const from = posMap.get(fromId);
              const to = posMap.get(toId);
              if (!from || !to) return null;
              const isLit = fromId === activeId || toId === activeId;

              return (
                <line
                  key={`${fromId}-${toId}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isLit ? activeAccent : "var(--border-strong)"}
                  strokeWidth={isLit ? 0.5 : 0.2}
                  strokeDasharray={isLit ? "none" : "0.8 0.8"}
                  strokeOpacity={isLit ? 0.9 : 0.45}
                  className="transition-all duration-300"
                />
              );
            })}
          </svg>

          {NODE_POSITIONS.map((pos, idx) => {
            const service = serviceMap.get(pos.id);
            if (!service) return null;
            const isSelected = service.id === activeId;
            const isRelated = connectedIds.has(service.id);
            const nodeAccent = service.accentColor ?? "#E85D2A";
            const ConceptIcon = CONCEPT_ICONS[service.conceptIcon ?? "Layers"] ?? Layers;

            return (
              <div
                key={service.id}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <motion.button
                  type="button"
                  onMouseEnter={() => setActiveId(service.id)}
                  onFocus={() => setActiveId(service.id)}
                  onClick={() => {
                    setActiveId(service.id);
                    onInspectCapability(service.id);
                  }}
                  aria-pressed={isSelected}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, idx % 2 === 0 ? -4 : 4, 0] }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 4 + idx * 0.35,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left backdrop-blur-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                    isSelected
                      ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] scale-110 shadow-2xl"
                      : isRelated
                      ? "border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 opacity-100"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 opacity-55 hover:opacity-100"
                  }`}
                  style={{
                    boxShadow: isSelected
                      ? `0 14px 34px -8px ${nodeAccent}55, inset 0 0 0 1px ${nodeAccent}65`
                      : undefined,
                  }}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                    style={{ color: nodeAccent }}
                  >
                    <ConceptIcon size={17} />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-wider" style={{ color: nodeAccent }}>
                      {service.number}
                    </div>
                    <div className="whitespace-nowrap text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                      {pos.shortTitle}
                    </div>
                  </div>
                </motion.button>
              </div>
            );
          })}
        </div>

        {/* Mobile Touch Grid (< md) */}
        <div className="relative z-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:hidden">
          {services.map((service) => {
            const isSelected = service.id === activeId;
            const nodeAccent = service.accentColor ?? "#E85D2A";
            const ConceptIcon = CONCEPT_ICONS[service.conceptIcon ?? "Layers"] ?? Layers;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveId(service.id)}
                aria-pressed={isSelected}
                className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-md"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/85"
                }`}
                style={{
                  boxShadow: isSelected ? `inset 0 0 0 1px ${nodeAccent}55` : undefined,
                }}
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                  style={{ color: nodeAccent }}
                >
                  <ConceptIcon size={16} />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] font-bold" style={{ color: nodeAccent }}>
                    {service.number}
                  </div>
                  <div className="truncate text-xs font-bold text-[var(--text-primary)]">
                    {service.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Connected Inspector Footer */}
        {activeService && (
          <div className="relative z-20 mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 p-5 backdrop-blur-md">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold"
                    style={{
                      backgroundColor: `${activeAccent}20`,
                      color: activeAccent,
                    }}
                  >
                    {activeService.number} · Active Node
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {activeService.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {activeService.shortDescription}
                </p>

                {/* Related capabilities tags */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {activeConnections.map(({ targetId, label }) => {
                    const rel = serviceMap.get(targetId);
                    if (!rel) return null;
                    return (
                      <button
                        key={targetId}
                        type="button"
                        title={label}
                        onClick={() => setActiveId(targetId)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
                      >
                        <span className="font-mono font-bold" style={{ color: rel.accentColor }}>
                          {rel.number}
                        </span>
                        <span>{rel.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stack Icons + Deep Dive Trigger */}
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <div className="flex flex-wrap gap-1.5 lg:justify-end">
                  {activeService.techStack.map((tech) => {
                    const brand = getTechBrand(tech);
                    const BrandIcon = brand.Icon;
                    return (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]"
                      >
                        <BrandIcon size={14} />
                        <span>{tech}</span>
                      </span>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onInspectCapability(activeService.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                >
                  <span>Expand Full Capability</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
