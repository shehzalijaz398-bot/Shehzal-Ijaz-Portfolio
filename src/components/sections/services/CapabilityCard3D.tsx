"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  GitBranch,
  Layers,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";
import type { ServiceItem } from "@/types";
import { getTechBrand } from "@/components/common/TechBrandIcons";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

interface CapabilityCard3DProps {
  service: ServiceItem;
  index: number;
  isSelected: boolean;
  isActiveChapter: boolean;
  onSelect: (serviceId: string) => void;
}

const CONCEPT_ICONS: Record<string, React.FC<{ className?: string; size?: number }>> = {
  Layers,
  ShoppingBag,
  Cpu,
  Sparkles,
  GitBranch,
  Users,
};

export const CapabilityCard3D: React.FC<CapabilityCard3DProps> = ({
  service,
  index,
  isSelected,
  isActiveChapter,
  onSelect,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });

  const accent = service.accentColor ?? "#E85D2A";
  const ConceptIcon = CONCEPT_ICONS[service.conceptIcon ?? "Layers"] ?? Layers;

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
      rotateX: (0.5 - py) * 11,
      rotateY: (px - 0.5) * 11,
      spotX: Math.round(px * 100),
      spotY: Math.round(py * 100),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(service.id);
    }
  };

  const highlighted = isSelected || isActiveChapter;

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-expanded={isSelected}
      aria-label={`${service.number} ${service.title} — click to inspect details`}
      onClick={() => onSelect(service.id)}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: canTilt
          ? `perspective(1050px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${
              isHovered ? 1.02 : 1
            })`
          : isHovered && !prefersReducedMotion
          ? "translateY(-4px)"
          : "none",
        transition:
          isHovered && canTilt
            ? "transform 95ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`capability-stagger-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8 backdrop-blur-xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] will-change-transform ${
        highlighted
          ? "border-[var(--border-strong)] bg-[var(--bg-surface)]/95 shadow-[0_22px_60px_-18px_rgba(23,20,18,0.22)] dark:shadow-[0_28px_68px_rgba(0,0,0,0.62)]"
          : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 shadow-[0_14px_40px_-18px_rgba(23,20,18,0.12)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
      }`}
    >
      {/* Dynamic cursor-follow gradient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(340px circle at ${tilt.spotX}% ${tilt.spotY}%, ${accent}24, transparent 70%)`,
        }}
      />

      {/* Animated perimeter border glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300 ${
          isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
        style={{
          boxShadow: `inset 0 0 0 1px ${accent}66, 0 0 32px -10px ${accent}55`,
        }}
      />

      {/* Top illuminated accent bar */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full transition-all duration-500 ${
          highlighted ? "inset-x-4 opacity-100" : "opacity-35 group-hover:inset-x-4 group-hover:opacity-90"
        }`}
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />

      {/* Subtle animated decorative circuit SVG watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -right-4 -top-4 h-32 w-32 opacity-[0.06] transition-all duration-500 group-hover:opacity-[0.14] group-hover:rotate-6"
      >
        <path
          d="M15 35 H55 L70 20 H105 M15 65 H45 L62 82 H105 M45 65 V105"
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="70" cy="20" r="3.5" fill={accent} />
        <circle cx="62" cy="82" r="3.5" fill={accent} />
        <circle cx="45" cy="105" r="3" fill={accent} />
      </svg>

      {/* Top row: Large Number + Concept Badge */}
      <div className="relative z-10 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span
              className="font-mono text-3xl sm:text-4xl font-black tracking-tighter transition-transform duration-300 group-hover:scale-110"
              style={{
                color: accent,
                textShadow: isHovered || isSelected ? `0 0 24px ${accent}55` : "none",
              }}
            >
              {service.number}
            </span>
            <div className="h-7 w-px bg-[var(--border-subtle)]" />
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 text-[var(--text-primary)] transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105"
              style={{
                boxShadow: highlighted ? `0 8px 22px -6px ${accent}45` : undefined,
              }}
            >
              <ConceptIcon size={18} />
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[10px] font-mono uppercase tracking-[0.16em] transition-colors ${
              isSelected
                ? "border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
            }`}
          >
            {isSelected ? "Exploring" : "Inspect"}
            <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        {/* Title & Short Description */}
        <div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--accent-primary)]">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {service.shortDescription}
          </p>
        </div>

        {/* Core Capabilities Checklist */}
        <ul className="space-y-2 border-t border-[var(--border-subtle)]/70 pt-4">
          {service.deliverables.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]/90"
            >
              <CheckCircle2
                size={14}
                className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ color: accent }}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Row: Official Floating Brand Tech Icons */}
      <div className="relative z-10 mt-6 border-t border-[var(--border-subtle)]/70 pt-4">
        <div className="mb-2.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
          <span>Confirmed Stack</span>
          <span>{service.techStack.length} Tools</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {service.techStack.map((tech, techIdx) => {
            const brand = getTechBrand(tech);
            const BrandIcon = brand.Icon;

            return (
              <motion.div
                key={tech}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: [0, techIdx % 2 === 0 ? -3 : 3, 0],
                      }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: 3.4 + (techIdx % 3) * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: (index * 0.15 + techIdx * 0.2) % 1.4,
                      }
                }
                whileHover={prefersReducedMotion ? undefined : { scale: 1.08, rotate: -3 }}
                className="group/icon inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--border-strong)]"
                style={{
                  boxShadow: `0 0 0 0 ${brand.glow}`,
                }}
              >
                <span className="flex h-4 w-4 items-center justify-center transition-transform duration-300 group-hover/icon:scale-110">
                  <BrandIcon size={15} />
                </span>
                <span>{tech}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
