"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { SkillItem } from "@/types";
import { getTechBrand } from "@/components/common/TechBrandIcons";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { SILK_EASE } from "@/components/common/MotionPrimitives";

interface TechCard3DProps {
  skill: SkillItem;
  index: number;
  showCategoryLabel?: boolean;
  isSelected?: boolean;
  linkedProjectCount?: number;
  onSelect?: (skill: SkillItem) => void;
  className?: string;
}

export const TechCard3D: React.FC<TechCard3DProps> = ({
  skill,
  index,
  showCategoryLabel = true,
  isSelected = false,
  linkedProjectCount = 0,
  onSelect,
  className = "",
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const cardRef = useRef<HTMLElement>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });

  const brand = getTechBrand(skill.name);
  const BrandIcon = brand.Icon;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const update = () => setCanTilt(mq.matches && !prefersReducedMotion);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 14,
      rotateY: (px - 0.5) * 14,
      spotX: Math.round(px * 100),
      spotY: Math.round(py * 100),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (onSelect && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onSelect(skill);
    }
  };

  const floatDelay = (index % 5) * 0.35;
  const active = isSelected || isHovered;

  return (
    <motion.article
      ref={cardRef}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      aria-pressed={onSelect ? isSelected : undefined}
      aria-label={onSelect ? `Inspect ${skill.name} technology details` : undefined}
      onClick={onSelect ? () => onSelect(skill) : undefined}
      onKeyDown={onSelect ? handleKeyDown : undefined}
      layout={isFullMotion}
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, y: isFullMotion ? 22 : 12, scale: isFullMotion ? 0.96 : 0.98 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
      transition={{
        duration: prefersReducedMotion ? 0.15 : isFullMotion ? 0.42 : 0.28,
        delay: prefersReducedMotion ? 0 : isFullMotion ? Math.min(index * 0.035, 0.24) : Math.min(index * 0.02, 0.1),
        ease: SILK_EASE,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: canTilt
          ? `perspective(950px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${
              isHovered ? 1.025 : isSelected ? 1.01 : 1
            })`
          : active && !prefersReducedMotion
          ? "translateY(-3px)"
          : "none",
        transition:
          isHovered && canTilt
            ? "transform 90ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 400ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 sm:p-6 backdrop-blur-md sm:backdrop-blur-xl transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] will-change-transform ${
        onSelect ? "cursor-pointer" : ""
      } ${
        isSelected
          ? "border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 shadow-[0_18px_46px_-14px_rgba(232,93,42,0.28)]"
          : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_14px_38px_rgba(0,0,0,0.45)]"
      } ${className}`}
    >
      {/* Dynamic pointer-follow gradient spotlight */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: `radial-gradient(280px circle at ${tilt.spotX}% ${tilt.spotY}%, ${brand.glow}, transparent 72%)`,
        }}
      />

      {/* Brand border perimeter aura */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          boxShadow: `inset 0 0 0 1px ${brand.color}60, 0 0 28px -8px ${brand.glow}`,
        }}
      />

      {/* Top shimmer accent bar */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 h-[2px] transition-all duration-500 ${
          active ? "inset-x-3 opacity-100" : "inset-x-7 opacity-35"
        }`}
        style={{
          background: `linear-gradient(90deg, transparent, ${brand.color}, transparent)`,
        }}
      />

      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          {/* Brand Icon Medallion */}
          <motion.div
            animate={isFullMotion ? { y: [0, -4, 0] } : undefined}
            transition={
              isFullMotion
                ? {
                    duration: 3.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: floatDelay,
                  }
                : undefined
            }
            className="relative flex h-13 w-13 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 shadow-inner transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
            style={{
              boxShadow: active
                ? `0 10px 26px -6px ${brand.glow}, inset 0 0 0 1px ${brand.color}45`
                : undefined,
            }}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 rounded-xl blur-md transition-opacity duration-300 ${
                active ? "opacity-55" : "opacity-20"
              }`}
              style={{ background: brand.glow }}
            />
            <BrandIcon size={28} className="relative z-10 shrink-0" />
          </motion.div>

          <div className="flex flex-col items-end gap-1.5">
            {showCategoryLabel && (
              <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors duration-300 group-hover:border-[var(--border-strong)] group-hover:text-[var(--text-primary)]">
                {skill.category}
              </span>
            )}
            {linkedProjectCount > 0 && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--accent-secondary)]">
                <Sparkles size={10} />
                {linkedProjectCount} {linkedProjectCount === 1 ? "Build" : "Builds"}
              </span>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)] transition-colors duration-300">
              {skill.name}
            </h3>
            {onSelect && (
              <ArrowUpRight
                size={15}
                className={`shrink-0 transition-transform duration-300 ${
                  isSelected
                    ? "rotate-45 text-[var(--accent-primary)]"
                    : "text-[var(--text-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]"
                }`}
              />
            )}
          </div>
          {skill.description && (
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {skill.description}
            </p>
          )}
        </div>
      </div>

      {/* Footer Tier & Accent Meter */}
      <div className="relative z-10 mt-5 flex items-center justify-between border-t border-[var(--border-subtle)]/70 pt-3">
        <span className="inline-flex items-center gap-2 text-[11px] font-mono tracking-wider text-[var(--text-muted)]">
          <span
            className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{
              backgroundColor: brand.color,
              boxShadow: `0 0 10px ${brand.color}`,
            }}
          />
          {skill.isPrimary ? "Core Stack" : "Production Stack"}
        </span>
        <span
          className={`h-1 rounded-full transition-all duration-300 ${
            active ? "w-14 opacity-100" : "w-8 opacity-45"
          }`}
          style={{
            background: `linear-gradient(90deg, ${brand.color}, transparent)`,
          }}
        />
      </div>
    </motion.article>
  );
};
