"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "@/components/common/SectionHeading";
import { educationList } from "@/data/portfolio";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { SILK_EASE } from "@/components/common/MotionPrimitives";
import {
  Award,
  BookOpen,
  Calendar,
  Compass,
  Cpu,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";

const FOUNDATIONAL_PILLARS = [
  {
    code: "01",
    title: "Analytical Foundations",
    note: "Structured mathematics, logical problem decomposition, and systematic study habits.",
    Icon: Compass,
  },
  {
    code: "02",
    title: "Self-Driven Engineering",
    note: "Applying classroom discipline directly into modern full-stack web & CMS production work.",
    Icon: BookOpen,
  },
  {
    code: "03",
    title: "AI-Native Evolution",
    note: "Continuously adopting Cursor, Antigravity, and intelligent coding workflows to ship faster.",
    Icon: Cpu,
  },
] as const;

export const Education: React.FC = () => {
  const { tier, prefersReducedMotion } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const isLite = tier === "lite";
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const cardScale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.45, 0.9, 1]);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-8 lg:px-12 border-t border-[var(--border-subtle)] bg-[var(--bg-page)] relative overflow-hidden transition-colors duration-300"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--text-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--text-primary) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div
        className="hidden md:block absolute top-1/3 left-1/4 w-[440px] h-[440px] bg-[radial-gradient(circle,rgba(232,93,42,0.07)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(242,139,66,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: isLite ? 16 : 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: isLite ? 0.38 : 0.65, ease: SILK_EASE }}
          className="will-change-transform"
        >
          <SectionHeading
            label="05 · Education"
            title="Academic Background"
            subtitle="Foundational education supporting analytical thinking and continuous software engineering growth."
          />
        </motion.div>

        {/* Scroll-linked Academic Milestone Showcase Card */}
        <motion.div
          style={isFullMotion ? { scale: cardScale, opacity: cardOpacity } : undefined}
          className="grid grid-cols-1 gap-6 will-change-transform"
        >
          {educationList.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={isFullMotion ? { y: -3 } : undefined}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: isLite ? 0.35 : 0.55, delay: index * 0.08, ease: SILK_EASE }}
              className="relative overflow-hidden rounded-3xl bg-[var(--bg-surface)]/92 border border-[var(--border-subtle)] hover:border-[var(--accent-secondary)]/45 transition-colors duration-300 p-6 sm:p-10 shadow-[0_18px_50px_-20px_rgba(23,20,18,0.12)] dark:shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 group backdrop-blur-md sm:backdrop-blur-xl"
            >
              {/* Top illuminated hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[var(--accent-secondary)]/70 to-transparent opacity-45 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="flex items-start gap-4 sm:gap-5">
                <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-2xl bg-gradient-to-br from-[var(--accent-primary)]/16 to-[var(--accent-secondary)]/10 border border-[var(--accent-primary)]/25 flex items-center justify-center text-[var(--accent-primary)] shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-inner">
                  <GraduationCap size={26} />
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-secondary)] font-semibold">
                      {edu.qualification}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                      <Sparkles size={10} className="text-[var(--accent-primary)]" />
                      Completed
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
                    {edu.institution}
                  </h3>
                  {edu.location && (
                    <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] pt-0.5">
                      <MapPin size={13} className="text-[var(--accent-primary)]" />
                      <span>{edu.location}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 md:justify-end">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-primary)]/12 border border-[var(--accent-primary)]/30 text-xs font-mono font-semibold text-[var(--accent-primary)]">
                  <Award size={14} />
                  <span>Marks: {edu.marks}</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]">
                  <Calendar size={14} className="text-[var(--accent-secondary)]" />
                  <span>{edu.duration}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Foundational Engineering Growth Strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {FOUNDATIONAL_PILLARS.map((pillar, idx) => {
            const Icon = pillar.Icon;
            return (
              <motion.div
                key={pillar.code}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={isFullMotion ? { y: -4 } : undefined}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: isLite ? 0.34 : 0.48,
                  delay: isLite ? idx * 0.04 : idx * 0.07,
                  ease: SILK_EASE,
                }}
                className="group/pillar relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-5 backdrop-blur-md transition-all duration-300 hover:border-[var(--accent-primary)]/45 hover:shadow-[0_14px_34px_-16px_rgba(232,93,42,0.28)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-[130%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-700 ease-out group-hover/pillar:translate-x-[230%]"
                />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-[var(--accent-primary)]">
                    {pillar.code}
                  </span>
                  <Icon
                    size={16}
                    className="text-[var(--accent-secondary)] transition-transform duration-300 group-hover/pillar:scale-110 group-hover/pillar:rotate-6"
                    aria-hidden="true"
                  />
                </div>
                <h4 className="relative z-10 mt-2.5 text-sm sm:text-base font-bold text-[var(--text-primary)]">
                  {pillar.title}
                </h4>
                <p className="relative z-10 mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {pillar.note}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
