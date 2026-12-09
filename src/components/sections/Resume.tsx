"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Eye,
  FileText,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { resumeDocument } from "@/data/portfolio";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { SILK_EASE } from "@/components/common/MotionPrimitives";
import {
  PurposeAnchor,
  PurposeIconTrigger,
} from "@/components/ui/purpose-button";
import { ResumeViewerModal } from "@/components/sections/resume/ResumeViewerModal";

export const Resume: React.FC = () => {
  const { tier, prefersReducedMotion } = usePerformanceTier();
  const isFullMotion = tier === "full" && !prefersReducedMotion;
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });
  const orbLeftY = useTransform(smoothScroll, [0, 1], [-38, 46]);
  const orbRightY = useTransform(smoothScroll, [0, 1], [46, -38]);
  const previewParallaxY = useTransform(smoothScroll, [0, 0.5, 1], [22, 0, -18]);

  // Subtle 3D tilt for the original PDF document frame on desktop
  const previewCardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 180,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFullMotion || e.pointerType !== "mouse" || !previewCardRef.current) return;
    const rect = previewCardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="resume"
      aria-labelledby="resume-heading"
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 sm:py-24 lg:py-32 transition-colors duration-300"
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

      {/* Ambient Atmospheric Orbs (desktop only for clean low-device FPS) */}
      <motion.div
        aria-hidden="true"
        style={isFullMotion ? { y: orbLeftY } : undefined}
        className="hidden md:block pointer-events-none absolute top-16 left-1/5 h-[420px] w-[420px] rounded-full bg-[var(--accent-primary)]/9 blur-[140px] -z-10"
      />
      <motion.div
        aria-hidden="true"
        style={isFullMotion ? { y: orbRightY } : undefined}
        className="hidden md:block pointer-events-none absolute bottom-12 right-1/5 h-[380px] w-[380px] rounded-full bg-[var(--accent-secondary)]/10 blur-[140px] -z-10"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: isFullMotion ? 22 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: isFullMotion ? 0.58 : 0.36, ease: SILK_EASE }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12 sm:mb-14"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary)]/25 bg-[var(--accent-primary)]/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              <FileText size={13} aria-hidden="true" />
              <span>{"// "}Curriculum Vitae</span>
            </span>

            <h2
              id="resume-heading"
              className="mt-5 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl leading-[1.05]"
            >
              My{" "}
              <span className="bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] bg-clip-text text-transparent">
                Resume
              </span>
            </h2>

            <p className="mt-4 text-base sm:text-lg font-medium text-[var(--text-secondary)]">
              Explore my professional journey, technical expertise, and experience.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/85 backdrop-blur-md px-4 py-2.5 text-xs font-mono text-[var(--text-secondary)] shadow-sm">
              <Sparkles size={14} className="text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Original PDF · {resumeDocument.fileSizeLabel}</span>
            </div>
          </div>
        </motion.div>

        {/* Main Asymmetric Glassmorphism Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Structured CV Snapshot & Primary CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: isFullMotion ? 0.55 : 0.35, ease: SILK_EASE }}
            className="lg:col-span-7 relative rounded-3xl p-[1px] bg-gradient-to-br from-[var(--accent-primary)]/35 via-[var(--border-subtle)] to-[var(--accent-secondary)]/30 shadow-[0_22px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.45)]"
          >
            <div className="h-full flex flex-col justify-between rounded-[calc(1.5rem-1px)] bg-[var(--bg-card)]/92 dark:bg-[#11100F]/90 backdrop-blur-xl p-6 sm:p-8 lg:p-10">
              <div className="space-y-6">
                {/* Identity Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)] tracking-tight">
                      {resumeDocument.fullName}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-[var(--accent-primary)]">
                      {resumeDocument.headline}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/25 bg-[var(--accent-primary)]/10 px-3 py-1 text-[11px] font-mono font-semibold text-[var(--accent-primary)]">
                    <FileText size={12} />
                    {resumeDocument.downloadFilename}
                  </span>
                </div>

                {/* About Me Verbatim */}
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-muted)] mb-2">
                    About Me
                  </p>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {resumeDocument.aboutMe}
                  </p>
                </div>

                {/* Experience & Education Two-Column Snapshot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="group/sub rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/40 hover:shadow-md">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[var(--accent-primary)] mb-2">
                      <Briefcase size={14} className="transition-transform duration-300 group-hover/sub:scale-110" />
                      <span>Experience</span>
                    </div>
                    <p className="text-xs font-mono text-[var(--text-muted)]">
                      {resumeDocument.experience.period}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                      {resumeDocument.experience.role}
                    </p>
                    <p className="text-xs font-semibold text-[var(--text-secondary)] mt-0.5">
                      {resumeDocument.experience.company}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] line-clamp-3">
                      {resumeDocument.experience.description}
                    </p>
                  </div>

                  <div className="group/sub rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/40 hover:shadow-md">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[var(--accent-primary)] mb-2">
                        <GraduationCap size={14} className="transition-transform duration-300 group-hover/sub:scale-110" />
                        <span>Education</span>
                      </div>
                      <p className="text-xs font-mono text-[var(--text-muted)]">
                        {resumeDocument.education.period}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[var(--text-primary)] leading-snug">
                        {resumeDocument.education.institution}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[var(--text-secondary)]">
                        {resumeDocument.education.degree} · Score:{" "}
                        <span className="text-[var(--accent-primary)]">
                          {resumeDocument.education.score}
                        </span>
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        <Languages size={13} className="text-[var(--accent-primary)]" />
                        Languages
                      </span>
                      <span className="font-semibold">
                        {resumeDocument.languages.join(" · ")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* CV Skills Chips */}
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-muted)] mb-2.5">
                    Core CV Skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {resumeDocument.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/45 hover:bg-[var(--accent-primary)]/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5 pt-2 text-xs text-[var(--text-secondary)]">
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/40">
                    <Phone size={13} className="text-[var(--accent-primary)] shrink-0" />
                    <span className="truncate">{resumeDocument.contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/40">
                    <Mail size={13} className="text-[var(--accent-primary)] shrink-0" />
                    <span className="truncate">{resumeDocument.contact.email}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/40">
                    <MapPin size={13} className="text-[var(--accent-primary)] shrink-0" />
                    <span className="truncate">{resumeDocument.contact.location}</span>
                  </div>
                </div>
              </div>

              {/* Action CTA Row */}
              <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <PurposeIconTrigger
                  type="button"
                  purpose="view"
                  iconSize={18}
                  onClick={() => setIsViewerOpen(true)}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-page)] px-7 py-3.5 text-sm font-bold shadow-[0_12px_30px_rgba(0,0,0,0.16)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_18px_40px_rgba(200,155,60,0.28)] active:scale-95 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <span>View My CV</span>
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </PurposeIconTrigger>

                <PurposeAnchor
                  purpose="download"
                  iconSize={17}
                  href={resumeDocument.pdfUrl}
                  download={resumeDocument.downloadFilename}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/12 hover:bg-gradient-to-r hover:from-[#C89B3C] hover:to-[#E5BE67] text-[var(--text-primary)] hover:text-[#171412] hover:border-[#E5BE67] px-7 py-3.5 text-sm font-bold transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_16px_38px_rgba(200,155,60,0.34)] active:scale-95"
                >
                  <span>Download CV</span>
                </PurposeAnchor>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Original CV Preview Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: isFullMotion ? 0.62 : 0.36,
              delay: isFullMotion ? 0.1 : 0,
              ease: SILK_EASE,
            }}
            className="lg:col-span-5 flex"
            style={
              isFullMotion
                ? { perspective: 1000, y: previewParallaxY }
                : undefined
            }
          >
            <motion.div
              ref={previewCardRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={isFullMotion ? { rotateX, rotateY } : undefined}
              className="group relative w-full rounded-3xl p-[1.5px] bg-gradient-to-br from-[#C89B3C]/65 via-white/20 to-[#E5BE67]/50 shadow-[0_24px_70px_rgba(0,0,0,0.14)] dark:shadow-[0_32px_90px_rgba(0,0,0,0.6)] transition-shadow duration-300"
            >
              <div className="relative h-full flex flex-col justify-between rounded-[calc(1.5rem-1.5px)] bg-[#141311] p-4 sm:p-5 overflow-hidden">
                {/* Ambient glow border sweep on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-[#C89B3C]/20 blur-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div className="relative flex items-center justify-between gap-2 mb-3.5 px-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#E5BE67]">
                    <FileText size={13} />
                    Official PDF Preview
                  </span>
                  <span className="rounded-full bg-white/8 border border-white/12 px-2.5 py-0.5 text-[10px] font-mono text-white/75">
                    Page 1 / {resumeDocument.pageCount}
                  </span>
                </div>

                {/* Clickable Uncropped Document Thumbnail */}
                <button
                  type="button"
                  onClick={() => setIsViewerOpen(true)}
                  aria-label="Open interactive CV viewer modal"
                  className="relative w-full flex-1 rounded-2xl overflow-hidden bg-white ring-1 ring-white/15 shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] cursor-pointer group/thumb text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resumeDocument.pages[0].imageUrl}
                    alt={`${resumeDocument.fullName} Original CV Document Preview`}
                    width={resumeDocument.pages[0].width}
                    height={resumeDocument.pages[0].height}
                    loading="lazy"
                    className="w-full h-auto max-h-[540px] object-contain object-top mx-auto block transition-transform duration-500 group-hover/thumb:scale-[1.018]"
                  />

                  {/* Hover Glass Overlay */}
                  <div className="
                    absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-[#080808]/25 to-transparent
                    opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-300
                    flex flex-col items-center justify-end p-5
                  ">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#C89B3C] px-4 py-2 text-xs font-bold text-[#171412] shadow-xl">
                      <Eye size={14} />
                      Click to View Full CV
                    </span>
                  </div>
                </button>

                <div className="mt-3.5 flex items-center justify-between gap-2 px-1 text-[11px] font-mono text-white/60">
                  <span>Shehzal-Ijaz-CV.pdf</span>
                  <button
                    type="button"
                    onClick={() => setIsViewerOpen(true)}
                    className="text-[#E5BE67] hover:underline cursor-pointer"
                  >
                    Zoom &amp; Inspect →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Interactive Multi-Page & Zoom CV Viewer Modal */}
      <ResumeViewerModal
        isOpen={isViewerOpen}
        resume={resumeDocument}
        onClose={() => setIsViewerOpen(false)}
      />
    </section>
  );
};
