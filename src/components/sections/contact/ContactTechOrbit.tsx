"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { getTechBrand } from "@/components/common/TechBrandIcons";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

const COLLAB_TECH_LIST = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "WordPress",
  "Elementor",
  "Shopify",
  "Python",
  "PHP",
  "Laravel",
  "Bootstrap",
  "Git",
  "GitHub",
  "Cursor",
  "Google Antigravity",
] as const;

interface OrbitNode {
  name: string;
  angleDeg: number;
  ring: "inner" | "outer";
}

// 14 deterministic nodes distributed cleanly around 2 orbital rings (6 inner, 8 outer)
const ORBIT_NODES: OrbitNode[] = [
  // Inner orbit (6 nodes @ 60deg step)
  { name: "HTML5", angleDeg: 0, ring: "inner" },
  { name: "CSS3", angleDeg: 60, ring: "inner" },
  { name: "JavaScript", angleDeg: 120, ring: "inner" },
  { name: "Laravel", angleDeg: 180, ring: "inner" },
  { name: "PHP", angleDeg: 240, ring: "inner" },
  { name: "Python", angleDeg: 300, ring: "inner" },
  // Outer orbit (8 nodes @ 45deg step, offset 22.5deg)
  { name: "WordPress", angleDeg: 22.5, ring: "outer" },
  { name: "Elementor", angleDeg: 67.5, ring: "outer" },
  { name: "Shopify", angleDeg: 112.5, ring: "outer" },
  { name: "Bootstrap", angleDeg: 157.5, ring: "outer" },
  { name: "Git", angleDeg: 202.5, ring: "outer" },
  { name: "GitHub", angleDeg: 247.5, ring: "outer" },
  { name: "Cursor", angleDeg: 292.5, ring: "outer" },
  { name: "Google Antigravity", angleDeg: 337.5, ring: "outer" },
];

export const ContactTechOrbit: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [hoveredTech, setHoveredTech] = useState<string>("Google Antigravity");

  const activeBrand = getTechBrand(hoveredTech);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
    setPointer({ x: nx, y: ny });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-6 sm:p-8 backdrop-blur-xl shadow-[0_18px_50px_-20px_rgba(23,20,18,0.16)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.5)]"
    >
      {/* Dynamic center brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 transition-all duration-700"
        style={{
          background: `radial-gradient(420px circle at 50% 52%, ${activeBrand.glow}, transparent 70%)`,
        }}
      />

      {/* Section Title Strip */}
      <div className="relative z-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
            <Sparkles size={13} aria-hidden="true" />
            Technology Collaboration Ecosystem
          </span>
          <h3 className="mt-1 text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)]">
            Ready to Ship With Proven Engineering Tools
          </h3>
        </div>
        <span className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs font-semibold text-[var(--text-primary)] sm:self-auto">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: activeBrand.color, boxShadow: `0 0 10px ${activeBrand.color}` }}
          />
          {hoveredTech}
        </span>
      </div>

      {/* Desktop/Tablet Orbital Constellation (md+) */}
      <div className="relative z-10 mt-6 hidden md:flex h-[390px] w-full items-center justify-center">
        {/* Orbital rings & connecting lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="pointer-events-none absolute h-[380px] w-[380px] opacity-65"
        >
          <circle
            cx="200"
            cy="200"
            r="96"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="200"
            cy="200"
            r="168"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          {ORBIT_NODES.map((node) => {
            const rad = (node.angleDeg * Math.PI) / 180;
            const r = node.ring === "inner" ? 96 : 168;
            const x = Number((200 + Math.cos(rad) * r).toFixed(2));
            const y = Number((200 + Math.sin(rad) * r).toFixed(2));
            const isHighlighted = node.name === hoveredTech;
            return (
              <line
                key={node.name}
                x1="200"
                y1="200"
                x2={x}
                y2={y}
                stroke={isHighlighted ? activeBrand.color : "var(--border-subtle)"}
                strokeWidth={isHighlighted ? 1.8 : 0.7}
                strokeOpacity={isHighlighted ? 0.9 : 0.45}
              />
            );
          })}
        </svg>

        {/* Central Hub */}
        <div
          style={{
            transform: prefersReducedMotion
              ? undefined
              : `translate3d(${pointer.x * 0.25}px, ${pointer.y * 0.25}px, 0)`,
            transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="relative z-20 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 text-center shadow-xl"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-primary)]">
            Full Stack
          </span>
          <span className="mt-0.5 text-xs font-extrabold text-[var(--text-primary)]">
            &amp; AI-Native
          </span>
        </div>

        {/* Slowly rotating orbital container */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 75, repeat: Infinity, ease: "linear" }
          }
          style={{
            width: 380,
            height: 380,
          }}
          className="absolute z-20 flex items-center justify-center pointer-events-none"
        >
          {ORBIT_NODES.map((node) => {
            const rad = (node.angleDeg * Math.PI) / 180;
            const radiusPx = node.ring === "inner" ? 92 : 162;
            const x = Number((Math.cos(rad) * radiusPx).toFixed(2));
            const y = Number((Math.sin(rad) * radiusPx).toFixed(2));
            const brand = getTechBrand(node.name);
            const BrandIcon = brand.Icon;
            const isSelected = node.name === hoveredTech;

            return (
              <div
                key={node.name}
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                }}
                className="absolute pointer-events-auto"
              >
                {/* Counter-rotate so icons remain upright */}
                <motion.button
                  type="button"
                  title={node.name}
                  aria-label={node.name}
                  onMouseEnter={() => setHoveredTech(node.name)}
                  onFocus={() => setHoveredTech(node.name)}
                  onClick={() => setHoveredTech(node.name)}
                  animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 75, repeat: Infinity, ease: "linear" }
                  }
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl border backdrop-blur-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                    isSelected
                      ? "scale-120 border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-xl"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 hover:scale-110"
                  }`}
                  style={{
                    boxShadow: isSelected
                      ? `0 10px 26px -6px ${brand.glow}, inset 0 0 0 1px ${brand.color}65`
                      : undefined,
                  }}
                >
                  <BrandIcon size={20} />
                </motion.button>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Compact Mobile Grid (< md) */}
      <div className="relative z-10 mt-5 grid grid-cols-2 min-[380px]:grid-cols-3 gap-2.5 sm:grid-cols-4 md:hidden">
        {COLLAB_TECH_LIST.map((name) => {
          const brand = getTechBrand(name);
          const BrandIcon = brand.Icon;
          const isSelected = hoveredTech === name;
          return (
            <button
              key={name}
              type="button"
              onClick={() => setHoveredTech(name)}
              className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border p-2.5 text-center transition-all ${
                isSelected
                  ? "border-[var(--border-strong)] bg-[var(--bg-elevated)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/90"
              }`}
              style={{
                boxShadow: isSelected ? `inset 0 0 0 1px ${brand.color}55` : undefined,
              }}
            >
              <BrandIcon size={18} />
              <span className="w-full truncate text-[10px] font-semibold text-[var(--text-primary)]">
                {name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
