"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { MagneticButton } from "@/components/common/MagneticButton";
import {
  UserCheck,
  GraduationCap,
  Briefcase,
  Code2,
  Cpu,
  GitBranch,
  Terminal,
  Globe,
  Users,
  ShieldCheck,
  Workflow,
  Sparkles,
  ArrowRight,
  ArrowDown,
  MapPin,
  Languages,
} from "lucide-react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

const InteractiveTiltSurface: React.FC<TiltCardProps> = ({ children, className = "" }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 24 });
  const rotY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 24 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className="perspective-1000 w-full">
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: rotX,
                rotateY: rotY,
                transformStyle: "preserve-3d",
              }
        }
        className={`relative rounded-3xl bg-[var(--bg-surface)]/90 border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/45 backdrop-blur-xl p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(23,20,18,0.18)] dark:shadow-2xl transition-colors duration-300 overflow-hidden ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
};

/* ========================================================= */
/* 01 — IDENTITY: Personal Identity Emblem & Role Matrix     */
/* ========================================================= */
const IdentityVisual: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <InteractiveTiltSurface>
      <div className="flex items-center justify-between mb-6">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--accent-primary)]">
          <UserCheck size={14} />
          <span>Identity Dossier</span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-500">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Active Profile
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6 py-2">
        <motion.div
          animate={
            prefersReducedMotion || !isActive
              ? undefined
              : { scale: [1, 1.04, 1], rotate: [0, 2, -2, 0] }
          }
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)] p-[2px] shadow-[0_0_32px_rgba(242,139,66,0.28)] shrink-0"
        >
          <div className="w-full h-full rounded-[22px] bg-[var(--bg-page)] flex items-center justify-center">
            <span className="text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)]">
              SI
            </span>
          </div>
        </motion.div>

        <div className="space-y-2 text-center sm:text-left">
          <div className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
            Shehzal Ijaz
          </div>
          <div className="text-xs font-mono text-[var(--accent-secondary)] leading-relaxed">
            Senior Full Stack Web Developer · AI-Native Engineer · Team Lead
          </div>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1 text-[11px] font-mono text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <MapPin size={11} className="text-[var(--accent-primary)]" />
              Baldia Town, Karachi
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <Languages size={11} className="text-[var(--accent-secondary)]" />
              Urdu &amp; English
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] grid grid-cols-1 min-[350px]:grid-cols-3 gap-2 sm:gap-3 text-center">
        {["Frontend", "Backend", "AI-Native"].map((pillar) => (
          <div
            key={pillar}
            className="py-2 px-2 rounded-xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] font-mono text-[11px] font-semibold text-[var(--text-primary)]"
          >
            {pillar}
          </div>
        ))}
      </div>
    </InteractiveTiltSurface>
  );
};

/* ========================================================= */
/* 02 — JOURNEY: Animated Career & Academic Timeline         */
/* ========================================================= */
const JourneyVisual: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <InteractiveTiltSurface>
      <div className="flex items-center justify-between mb-6">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--accent-secondary)]">
          <GraduationCap size={14} />
          <span>Chronology &amp; Growth</span>
        </span>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">2022 → Present</span>
      </div>

      <div className="relative pl-7 space-y-6">
        {/* Animated SVG Vertical Connecting Track */}
        <svg
          className="absolute left-2.5 top-2 bottom-2 w-2 h-[calc(100%-16px)] overflow-visible"
          viewBox="0 0 8 140"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="4"
            y1="0"
            x2="4"
            y2="140"
            stroke="var(--border-strong)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <motion.line
            x1="4"
            y1="0"
            x2="4"
            y2="140"
            stroke="var(--accent-primary)"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={isActive || prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0.25 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>

        {/* Milestone 1: Matric */}
        <div className="relative p-4 rounded-2xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)]">
          <span
            className="absolute -left-[25px] top-5 w-3.5 h-3.5 rounded-full bg-[var(--accent-secondary)] ring-4 ring-[var(--bg-surface)]"
            aria-hidden="true"
          />
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
              2022 – 2024
            </span>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-[var(--accent-secondary)]/15 text-[var(--accent-secondary)] font-semibold">
              Matric · 75%
            </span>
          </div>
          <div className="text-sm font-bold text-[var(--text-primary)]">
            Ameer Chishty Public High School
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Built strong analytical foundations and passion for software craft.
          </p>
        </div>

        {/* Milestone 2: DORLD */}
        <div className="relative p-4 rounded-2xl bg-[var(--accent-primary)]/8 border border-[var(--accent-primary)]/35">
          <span
            className="absolute -left-[25px] top-5 w-3.5 h-3.5 rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-surface)] shadow-[0_0_14px_var(--accent-primary)]"
            aria-hidden="true"
          />
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-mono text-[11px] font-semibold text-[var(--accent-primary)] inline-flex items-center gap-1.5">
              <Briefcase size={12} />
              2025 – Present
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 font-semibold">
              Current Role
            </span>
          </div>
          <div className="text-sm font-bold text-[var(--text-primary)]">
            DORLD (Private) Limited
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Senior Full Stack Web Developer &amp; Team Lead managing end-to-end product delivery.
          </p>
        </div>
      </div>
    </InteractiveTiltSurface>
  );
};

/* ========================================================= */
/* 03 — CRAFT: Floating Tech Stack & Verified Skill Cards    */
/* ========================================================= */
const CRAFT_ITEMS = [
  { name: "HTML5", group: "Frontend", icon: Code2 },
  { name: "CSS3", group: "Styling", icon: LayersTag },
  { name: "JavaScript (ES6+)", group: "Logic", icon: Terminal },
  { name: "Bootstrap", group: "UI Grid", icon: Code2 },
  { name: "WordPress", group: "CMS", icon: Globe },
  { name: "Git & GitHub", group: "Version Control", icon: GitBranch },
];

function LayersTag({ size = 14, className = "" }: { size?: number; className?: string }) {
  return <Code2 size={size} className={className} />;
}

const CraftVisual: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <InteractiveTiltSurface>
      <div className="flex items-center justify-between mb-5">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--accent-primary)]">
          <Code2 size={14} />
          <span>Verified Engineering Stack</span>
        </span>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">Architecture &amp; CMS</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {CRAFT_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.name}
              animate={
                prefersReducedMotion || !isActive
                  ? undefined
                  : { y: idx % 2 === 0 ? [-3, 3, -3] : [3, -3, 3] }
              }
              transition={{
                duration: 3.6 + idx * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              className="p-3.5 rounded-2xl bg-[var(--bg-elevated)]/80 border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/50 transition-colors flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-xl bg-[var(--accent-primary)]/12 text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                <Icon size={15} />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                  {item.name}
                </div>
                <div className="font-mono text-[10px] text-[var(--text-muted)]">{item.group}</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-2 text-[11px] font-mono text-[var(--accent-secondary)]">
        <span className="px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          API Integration
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          Database Optimization
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          Deployment Tuning
        </span>
      </div>
    </InteractiveTiltSurface>
  );
};

/* ========================================================= */
/* 04 — MINDSET: AI-Native Problem-Solving Pipeline          */
/* ========================================================= */
const MINDSET_STEPS = [
  { step: "01", label: "Complex Problem Analysis", detail: "Deconstruct bottlenecks & system edge cases" },
  { step: "02", label: "AI-Assisted Development", detail: "Accelerate engineering with AI coding tools" },
  { step: "03", label: "Workflow Automation", detail: "Eliminate repetitive engineering tasks" },
  { step: "04", label: "High-Performance Delivery", detail: "Clean, scalable, production-grade code" },
];

const MindsetVisual: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <InteractiveTiltSurface>
      <div className="flex items-center justify-between mb-5">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--accent-primary)]">
          <Cpu size={14} />
          <span>AI-Native Workflow</span>
        </span>
        <span className="font-mono text-[11px] text-[var(--accent-secondary)]">Smart Execution</span>
      </div>

      <div className="space-y-3">
        {MINDSET_STEPS.map((node, idx) => (
          <motion.div
            key={node.step}
            initial={prefersReducedMotion ? false : { opacity: 0.75, x: -6 }}
            animate={
              isActive && !prefersReducedMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0.85, x: 0 }
            }
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="flex items-center gap-3.5 p-3 rounded-2xl bg-[var(--bg-elevated)]/75 border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/45 transition-colors"
          >
            <div className="w-8 h-8 rounded-xl bg-[var(--accent-primary)]/14 border border-[var(--accent-primary)]/30 text-[var(--accent-primary)] font-mono text-xs font-bold flex items-center justify-center shrink-0">
              {node.step}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                {node.label}
              </div>
              <div className="text-[11px] text-[var(--text-muted)] truncate">{node.detail}</div>
            </div>
            <Workflow size={14} className="text-[var(--accent-secondary)] shrink-0" />
          </motion.div>
        ))}
      </div>
    </InteractiveTiltSurface>
  );
};

/* ========================================================= */
/* 05 — LEADERSHIP: Interconnected Team Collaboration Graph  */
/* ========================================================= */
const LeadershipVisual: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const spokes = [
    { label: "Architecture", x: "18%", y: "22%", line: { x1: 160, y1: 105, x2: 56, y2: 44 } },
    { label: "Mentoring", x: "82%", y: "22%", line: { x1: 160, y1: 105, x2: 264, y2: 44 } },
    { label: "Code Quality", x: "18%", y: "80%", line: { x1: 160, y1: 105, x2: 56, y2: 166 } },
    { label: "Timely Delivery", x: "82%", y: "80%", line: { x1: 160, y1: 105, x2: 264, y2: 166 } },
  ];

  return (
    <InteractiveTiltSurface>
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-emerald-500">
          <Users size={14} />
          <span>Team Collaboration Network</span>
        </span>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">DORLD (Pvt) Ltd</span>
      </div>

      <div className="relative h-[210px] w-full rounded-2xl bg-[var(--bg-elevated)]/65 border border-[var(--border-subtle)] overflow-hidden">
        {/* Animated Connecting SVG Graph */}
        <svg viewBox="0 0 320 210" className="w-full h-full" aria-hidden="true">
          {spokes.map((s, idx) => (
            <g key={s.label}>
              <line
                x1={s.line.x1}
                y1={s.line.y1}
                x2={s.line.x2}
                y2={s.line.y2}
                stroke="var(--border-strong)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <motion.line
                x1={s.line.x1}
                y1={s.line.y1}
                x2={s.line.x2}
                y2={s.line.y2}
                stroke="var(--accent-primary)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={isActive || prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0.3 }}
                transition={{ duration: 0.9, delay: idx * 0.12 }}
              />
            </g>
          ))}
        </svg>

        {/* Center Team Lead Hub */}
        <motion.div
          animate={
            prefersReducedMotion || !isActive
              ? undefined
              : { scale: [1, 1.06, 1] }
          }
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-2.5 rounded-2xl bg-[var(--accent-primary)] text-[var(--primary-foreground)] font-mono text-xs font-bold shadow-[0_0_28px_rgba(242,139,66,0.45)] flex items-center gap-1.5"
        >
          <ShieldCheck size={14} />
          <span>TEAM LEAD</span>
        </motion.div>

        {/* Spoke Nodes */}
        {spokes.map((s) => (
          <div
            key={s.label}
            style={{ left: s.x, top: s.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-strong)] font-mono text-[10px] sm:text-[11px] font-semibold text-[var(--text-primary)] shadow-md whitespace-nowrap"
          >
            {s.label}
          </div>
        ))}
      </div>

      <p className="text-xs text-[var(--text-muted)] font-light mt-4 leading-relaxed">
        Coordinating development workflows, mentoring engineers, making technical decisions, and maintaining quality across every release.
      </p>
    </InteractiveTiltSurface>
  );
};

/* ========================================================= */
/* 06 — HORIZON: Future-Facing Finale + CTAs (No Rockets!)   */
/* ========================================================= */
const HorizonVisual: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <InteractiveTiltSurface className="border-[var(--accent-primary)]/40">
      {/* Horizon Arc Ambient Lighting */}
      <div
        className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[360px] h-[180px] rounded-full bg-[radial-gradient(circle,rgba(242,139,66,0.28)_0%,rgba(214,174,120,0.08)_55%,transparent_75%)] blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 space-y-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--accent-primary)]">
            <Sparkles size={14} />
            <span>Next Horizon</span>
          </span>
          <span className="font-mono text-[11px] text-[var(--accent-secondary)]">06 / 06</span>
        </div>

        <motion.div
          animate={
            prefersReducedMotion || !isActive
              ? undefined
              : { opacity: [0.9, 1, 0.9] }
          }
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="space-y-2"
        >
          <h4 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--text-primary)] leading-tight">
            Turning Ideas Into{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]">
              Real-World Products
            </span>
          </h4>
          <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">
            Ready to collaborate on scalable full stack platforms, smart AI-powered workflows, or technical leadership.
          </p>
        </motion.div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <MagneticButton
            href="#projects"
            ariaLabel="Explore Projects section"
            className="group px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--accent-primary)] text-[var(--primary-foreground)] hover:bg-[var(--accent-secondary)] transition-colors gap-2 shadow-[0_0_24px_rgba(242,139,66,0.3)]"
          >
            <span>Explore Projects</span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </MagneticButton>

          <MagneticButton
            href="#contact"
            ariaLabel="Contact Shehzal Ijaz"
            className="group px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors gap-2"
          >
            <span>Let&apos;s Collaborate</span>
            <ArrowDown size={13} className="group-hover:translate-y-0.5 transition-transform" />
          </MagneticButton>
        </div>
      </div>
    </InteractiveTiltSurface>
  );
};

export const ChapterVisual: React.FC<{ chapterNum: string; isActive: boolean }> = ({
  chapterNum,
  isActive,
}) => {
  switch (chapterNum) {
    case "01":
      return <IdentityVisual isActive={isActive} />;
    case "02":
      return <JourneyVisual isActive={isActive} />;
    case "03":
      return <CraftVisual isActive={isActive} />;
    case "04":
      return <MindsetVisual isActive={isActive} />;
    case "05":
      return <LeadershipVisual isActive={isActive} />;
    case "06":
    default:
      return <HorizonVisual isActive={isActive} />;
  }
};
