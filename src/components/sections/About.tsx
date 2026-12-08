"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { personalInfo, skillCategories } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { MagneticButton } from "@/components/common/MagneticButton";
import { AboutCube3D } from "@/components/sections/about/AboutCube3D";
import { ScrubbedStoryText } from "@/components/sections/about/ScrubbedStoryText";
import { AnimatedStatCard } from "@/components/sections/about/AnimatedStatCard";
import { AboutStoryStage } from "@/components/sections/about/AboutStoryStage";
import {
  MapPin,
  Mail,
  Phone,
  Languages,
  ArrowDown,
  ArrowRight,
  GraduationCap,
  Cpu,
  Layers,
  Globe,
  Sparkles,
} from "lucide-react";

const TITLE_WORDS = ["ABOUT", "ME"];

// Deterministic particle field outside render to preserve React 19 purity
const AMBIENT_PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${((i * 37 + 13) % 92) + 4}%`,
  top: `${((i * 53 + 19) % 86) + 7}%`,
  size: (i % 3) + 2,
  duration: 6 + (i % 5),
  delay: (i % 4) * 0.6,
}));

export const About: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ["start 82%", "end 38%"],
  });

  const smoothSectionProgress = useSpring(sectionProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // Multi-depth background parallax layers
  const bgOrbY = useTransform(smoothSectionProgress, [0, 1], [-80, 120]);
  const bgGridY = useTransform(smoothSectionProgress, [0, 1], [-40, 80]);

  const totalSkillsCount = skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0);
  const totalCategoriesCount = skillCategories.length;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-16 sm:py-24 lg:py-32 border-t border-[var(--border-subtle)] relative overflow-x-clip bg-[var(--bg-page)] transition-colors duration-300"
    >
      {/* ========================================================= */}
      {/* MULTI-LAYER PARALLAX BACKGROUND & FLOATING PARTICLES      */}
      {/* ========================================================= */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden -z-10"
        aria-hidden="true"
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { y: bgGridY }}
          className="absolute inset-[-10%] opacity-[0.035] dark:opacity-[0.045]"
        >
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(var(--text-primary) 1px, transparent 1px), linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </motion.div>

        <motion.div
          style={prefersReducedMotion ? undefined : { y: bgOrbY }}
          className="absolute -top-24 right-1/4 w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(232,93,42,0.10)_0%,rgba(182,120,58,0.03)_55%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(242,139,66,0.09)_0%,rgba(214,174,120,0.03)_55%,transparent_75%)] blur-3xl"
        />

        <div className="hidden lg:block">
          {isFullMotion &&
            AMBIENT_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                animate={{
                  y: [-10, 10, -10],
                  opacity: [0.15, 0.55, 0.15],
                }}
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: p.delay,
                }}
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                }}
                className="absolute rounded-full bg-[var(--accent-primary)]/50"
              />
            ))}
        </div>
      </div>

      {/* ========================================================= */}
      {/* ACT I: CINEMATIC HEADER + SCRUBBED BIO + 3D ARTIFACT      */}
      {/* ========================================================= */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 relative z-10">
        {/* Dramatic Character-by-Character Masked Heading */}
        <div className="mb-12 sm:mb-20">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[var(--accent-primary)] bg-[var(--accent-primary)]/10 px-3 sm:px-3.5 py-1.5 rounded-full border border-[var(--accent-primary)]/25 mb-5"
          >
            <Sparkles size={13} />
            <span>{"// "}Identity &amp; Engineering Craft</span>
          </motion.div>

          <h2
            aria-label="ABOUT ME"
            className="text-[clamp(2.4rem,9vw,6rem)] font-black tracking-tighter text-[var(--text-primary)] leading-[0.95] flex flex-wrap gap-x-4 sm:gap-x-5"
          >
            {TITLE_WORDS.map((word, wIdx) => (
              <span key={word} aria-hidden="true" className="inline-flex overflow-hidden py-1">
                {[...word].map((char, cIdx) => (
                  <motion.span
                    key={`${wIdx}-${cIdx}`}
                    initial={prefersReducedMotion ? false : { y: "110%", opacity: 0 }}
                    whileInView={{ y: "0%", opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.75,
                      delay: wIdx * 0.16 + cIdx * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`inline-block ${
                      wIdx === 1
                        ? "text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
                        : ""
                    }`}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </h2>

          {/* Pen-stroke animated separator line */}
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="h-[2px] w-32 sm:w-48 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] origin-left mt-5 mb-5"
          />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-xl text-[var(--text-muted)] max-w-2xl font-light"
          >
            Senior Full Stack Web Developer, AI-Native Engineer &amp; Team Lead at DORLD (Private) Limited.
          </motion.p>
        </div>

        {/* Main Interactive Bio + 3D Cube Grid */}
        <div
          ref={introRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center"
        >
          {/* Left: Scroll-scrubbed Word-by-Word Story + Verified Metadata + Magnetic CTAs */}
          <div className="lg:col-span-7 space-y-8">
            <ScrubbedStoryText paragraphs={personalInfo.bio} progress={introProgress} />

            {/* Verified Quick Info Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/40 transition-all duration-300 shadow-sm dark:shadow-none group">
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-primary)] group-hover:scale-110 transition-transform shrink-0">
                  <MapPin size={18} />
                </div>
                <div className="text-xs min-w-0">
                  <div className="text-[var(--text-muted)] uppercase font-mono tracking-wider">Location</div>
                  <div className="text-[var(--text-primary)] font-medium text-sm mt-0.5 truncate">
                    {personalInfo.location}
                  </div>
                </div>
              </div>

              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-secondary)]/40 transition-all duration-300 shadow-sm dark:shadow-none group"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-secondary)] group-hover:scale-110 transition-transform shrink-0">
                  <Mail size={18} />
                </div>
                <div className="text-xs min-w-0">
                  <div className="text-[var(--text-muted)] uppercase font-mono tracking-wider">Email</div>
                  <div className="text-[var(--text-primary)] font-medium text-sm mt-0.5 truncate">
                    {personalInfo.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/40 transition-all duration-300 shadow-sm dark:shadow-none group"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-primary)] group-hover:scale-110 transition-transform shrink-0">
                  <Phone size={18} />
                </div>
                <div className="text-xs min-w-0">
                  <div className="text-[var(--text-muted)] uppercase font-mono tracking-wider">Phone</div>
                  <div className="text-[var(--text-primary)] font-medium text-sm mt-0.5">
                    {personalInfo.phone}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-secondary)]/40 transition-all duration-300 shadow-sm dark:shadow-none group">
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-secondary)] group-hover:scale-110 transition-transform shrink-0">
                  <Languages size={18} />
                </div>
                <div className="text-xs min-w-0">
                  <div className="text-[var(--text-muted)] uppercase font-mono tracking-wider">Languages</div>
                  <div className="text-[var(--text-primary)] font-medium text-sm mt-0.5">
                    {personalInfo.languages.join(" · ")}
                  </div>
                </div>
              </div>
            </div>

            {/* Magnetic Micro-Interaction CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                href="#experience"
                ariaLabel="Explore Experience section"
                className="group px-7 py-3.5 rounded-full font-semibold text-xs uppercase tracking-wider bg-[var(--accent-primary)] text-[var(--primary-foreground)] hover:bg-[var(--accent-secondary)] transition-colors shadow-[0_0_28px_rgba(232,93,42,0.28)] gap-2"
              >
                <span>Explore Experience</span>
                <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                ariaLabel="Go to Contact section"
                className="group px-7 py-3.5 rounded-full font-semibold text-xs uppercase tracking-wider bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors gap-2"
              >
                <span>Start a Conversation</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </MagneticButton>
            </div>
          </div>

          {/* Right: Interactive 3D Coding Artifact */}
          <div className="lg:col-span-5">
            <AboutCube3D scrollProgress={smoothSectionProgress} />
          </div>
        </div>

        {/* ========================================================= */}
        {/* VERIFIED ANIMATED STATS COUNTERS                          */}
        {/* ========================================================= */}
        <div className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatedStatCard
            value={75}
            suffix="%"
            label="Matric Academic Marks"
            sublabel="Ameer Chishty Public High School (2022–2024)"
            delay={0}
            icon={<GraduationCap size={19} />}
          />
          <AnimatedStatCard
            value={totalSkillsCount}
            label="Confirmed Technologies"
            sublabel="Frontend, CMS, Backend, AI & Dev Tools"
            delay={0.08}
            icon={<Cpu size={19} />}
          />
          <AnimatedStatCard
            value={totalCategoriesCount}
            label="Engineering Domains"
            sublabel="Frontend, CMS, Backend, AI & Dev Tools"
            delay={0.16}
            icon={<Layers size={19} />}
          />
          <AnimatedStatCard
            value={personalInfo.languages.length}
            label="Spoken Languages"
            sublabel="Fluent in Urdu & English"
            delay={0.24}
            icon={<Globe size={19} />}
          />
        </div>
      </div>

      {/* ========================================================= */}
      {/* ACT II: PINNED HORIZONTAL INTERACTIVE STORY STAGE         */}
      {/* ========================================================= */}
      <AboutStoryStage />
    </section>
  );
};

export default About;
