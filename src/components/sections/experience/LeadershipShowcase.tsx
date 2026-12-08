"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Compass,
  GitPullRequest,
  Lightbulb,
  MessageSquareCode,
  Rocket,
  ShieldCheck,
  Users,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

interface WorkflowStage {
  step: string;
  title: string;
  summary: string;
  Icon: React.FC<{ className?: string; size?: number }>;
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: "01",
    title: "Planning & Technical Decisions",
    summary:
      "Evaluating architecture requirements, structuring implementation plans, and aligning product deliverables before code begins.",
    Icon: Compass,
  },
  {
    step: "02",
    title: "Collaborative Development",
    summary:
      "Coordinating frontend and backend tasks across the team while applying AI-assisted coding tools for rapid execution.",
    Icon: Users,
  },
  {
    step: "03",
    title: "Code Review & Problem-Solving",
    summary:
      "Reviewing Git and GitHub workflows, maintaining clean code standards, debugging bottlenecks, and mentoring developers.",
    Icon: GitPullRequest,
  },
  {
    step: "04",
    title: "Deployment & Delivery",
    summary:
      "Validating database performance, handling deployment workflows, and ensuring reliable on-schedule releases.",
    Icon: CheckCircle2,
  },
];

interface LeadershipTheme {
  id: string;
  title: string;
  detail: string;
  stageIndex: number;
  Icon: React.FC<{ className?: string; size?: number }>;
}

const LEADERSHIP_THEMES: LeadershipTheme[] = [
  {
    id: "team-collaboration",
    title: "Team Collaboration",
    detail: "Partnering closely with fellow developers to keep tasks moving smoothly toward shared goals.",
    stageIndex: 1,
    Icon: Users,
  },
  {
    id: "development-coordination",
    title: "Development Coordination",
    detail: "Organizing engineering activities and branching workflows so parallel work integrates cleanly.",
    stageIndex: 0,
    Icon: MessageSquareCode,
  },
  {
    id: "technical-decision-making",
    title: "Technical Decision-Making",
    detail: "Choosing practical frontend, backend, API, and database structures aligned with product needs.",
    stageIndex: 0,
    Icon: Compass,
  },
  {
    id: "problem-solving",
    title: "Problem-Solving",
    detail: "Tackling complex technical challenges systematically with hands-on debugging and AI tooling.",
    stageIndex: 2,
    Icon: Lightbulb,
  },
  {
    id: "code-quality",
    title: "Code Quality",
    detail: "Encouraging clean coding practices, thoughtful structure, and reliable pull-request reviews.",
    stageIndex: 2,
    Icon: ShieldCheck,
  },
  {
    id: "knowledge-sharing",
    title: "Knowledge Sharing",
    detail: "Mentoring developers, sharing practical workflows, and elevating collective capability across projects.",
    stageIndex: 3,
    Icon: Rocket,
  },
];

export const LeadershipShowcase: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeThemeId, setActiveThemeId] = useState<string>("team-collaboration");

  const activeTheme =
    LEADERSHIP_THEMES.find((t) => t.id === activeThemeId) ?? LEADERSHIP_THEMES[0];

  return (
    <div className="relative mt-14 sm:mt-20">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            Leadership & Collaboration Showcase
          </span>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            From Planning & Reviews to Reliable Delivery
          </h3>
        </div>
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          Hover or select a leadership theme to see how coordination, code quality, and mentorship connect across the delivery cycle.
        </p>
      </div>

      {/* Interactive Layered Workflow + Leadership Network Card */}
      <div className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-5 sm:p-8 lg:p-9 backdrop-blur-md sm:backdrop-blur-xl shadow-[0_22px_60px_-20px_rgba(23,20,18,0.16)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.52)]">
        {/* Subtle ambient accent */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-[var(--accent-primary)]/12 blur-[120px]"
        />

        {/* 4-Stage Layered Delivery Pipeline */}
        <div className="relative z-10">
          <div className="mb-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-muted)]">
            <span>Engineering Delivery Cycle</span>
            <span className="text-[var(--accent-primary)]">
              Focus: Stage {WORKFLOW_STAGES[activeTheme.stageIndex]?.step}
            </span>
          </div>

          <div className="relative grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Desktop horizontal SVG connection bar behind cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-1/2 hidden -translate-y-1/2 lg:block"
            >
              <div className="h-[2px] w-full bg-gradient-to-r from-[var(--accent-primary)]/20 via-[var(--accent-secondary)]/55 to-[var(--accent-primary)]/20" />
            </div>

            {WORKFLOW_STAGES.map((stage, idx) => {
              const Icon = stage.Icon;
              const isHighlighted = idx === activeTheme.stageIndex;

              return (
                <motion.div
                  key={stage.step}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: isHighlighted ? -4 : 0 }
                  }
                  transition={{ duration: 0.3 }}
                  className={`relative z-10 rounded-2xl border p-5 transition-all duration-300 ${
                    isHighlighted
                      ? "border-[var(--accent-primary)]/60 bg-[var(--bg-elevated)] shadow-[0_14px_34px_-10px_rgba(232,93,42,0.28)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-wider text-[var(--accent-primary)]">
                      STAGE {stage.step}
                    </span>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl border ${
                        isHighlighted
                          ? "border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]"
                      }`}
                    >
                      <Icon size={16} />
                    </span>
                  </div>

                  <h4 className="mt-3 text-sm sm:text-base font-bold text-[var(--text-primary)]">
                    {stage.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {stage.summary}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Leadership Nodes Grid */}
        <div className="relative z-10 mt-8 border-t border-[var(--border-subtle)] pt-7">
          <div className="mb-4 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-muted)]">
            Interactive Leadership Themes
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_THEMES.map((theme) => {
              const Icon = theme.Icon;
              const isSelected = theme.id === activeThemeId;

              return (
                <button
                  key={theme.id}
                  type="button"
                  onMouseEnter={() => setActiveThemeId(theme.id)}
                  onFocus={() => setActiveThemeId(theme.id)}
                  onClick={() => setActiveThemeId(theme.id)}
                  aria-pressed={isSelected}
                  className={`group flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                    isSelected
                      ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-md"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                          isSelected
                            ? "border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                        }`}
                      >
                        <Icon size={15} />
                      </span>
                      <span className="text-sm font-bold text-[var(--text-primary)]">
                        {theme.title}
                      </span>
                    </div>

                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      0{theme.stageIndex + 1}
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {theme.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
