"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Award, FileCheck2, Sparkles } from "lucide-react";
import { internshipOffers } from "@/data/portfolio";
import type { InternshipOfferItem } from "@/types";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { SILK_EASE } from "@/components/common/MotionPrimitives";
import { InternshipOfferCard } from "@/components/sections/internships/InternshipOfferCard";
import { OfferDocumentModal } from "@/components/sections/internships/OfferDocumentModal";

export const Internships: React.FC = () => {
  const { tier, prefersReducedMotion } = usePerformanceTier();
  const isFullMotion = tier === "full" && !prefersReducedMotion;
  const [activeOffer, setActiveOffer] = useState<InternshipOfferItem | null>(null);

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
  const orbLeftY = useTransform(smoothScroll, [0, 1], [-42, 48]);
  const orbRightY = useTransform(smoothScroll, [0, 1], [48, -42]);

  return (
    <section
      ref={sectionRef}
      id="internships"
      aria-labelledby="internships-heading"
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
        className="hidden md:block pointer-events-none absolute -top-24 left-1/4 h-[460px] w-[460px] rounded-full bg-[var(--accent-primary)]/9 blur-[140px] -z-10"
      />
      <motion.div
        aria-hidden="true"
        style={isFullMotion ? { y: orbRightY } : undefined}
        className="hidden md:block pointer-events-none absolute bottom-12 right-1/5 h-[420px] w-[420px] rounded-full bg-sky-500/8 blur-[140px] -z-10"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Section Heading & Introduction */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: isFullMotion ? 22 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: isFullMotion ? 0.58 : 0.36, ease: SILK_EASE }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12 sm:mb-14"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary)]/25 bg-[var(--accent-primary)]/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              <Award size={13} aria-hidden="true" />
              <span>{"// "}Verified Offer Letters</span>
            </span>

            <h2
              id="internships-heading"
              className="mt-5 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl leading-[1.05]"
            >
              Internships &amp;{" "}
              <span className="bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] bg-clip-text text-transparent">
                Professional Recognition
              </span>
            </h2>

            <p className="mt-4 text-base sm:text-lg font-medium text-[var(--text-secondary)]">
              Building real-world experience, strengthening engineering skills, and growing through professional opportunities.
            </p>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] max-w-2xl">
              Official internship offer letters issued across web development and full-stack engineering roles. Select any document below to inspect the original PDF or image in full resolution.
            </p>
          </div>

          {/* Summary Status Badge */}
          <div className="inline-flex items-center gap-3 self-start lg:self-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-4 py-3 backdrop-blur-md shadow-sm shrink-0">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-primary)]/25 bg-[var(--accent-primary)]/12 text-[var(--accent-primary)]">
              <FileCheck2 size={18} />
            </span>
            <div>
              <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
                {internshipOffers.length} Verified Offers
              </div>
              <div className="font-mono text-[11px] text-[var(--text-muted)]">
                Web &amp; Full Stack Roles
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3-Column Responsive Internship Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {internshipOffers.map((offer, idx) => (
            <InternshipOfferCard
              key={offer.id}
              offer={offer}
              index={idx}
              onViewOffer={setActiveOffer}
            />
          ))}
        </div>

        {/* Subtle Closing Statement */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: SILK_EASE }}
          className="mt-10 sm:mt-14 flex items-center justify-center"
        >
          <p className="inline-flex items-center gap-2.5 rounded-2xl sm:rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 sm:px-5 py-2.5 text-center font-mono text-xs sm:text-sm text-[var(--text-secondary)] backdrop-blur-md shadow-sm">
            <Sparkles size={14} className="shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Every opportunity is another step toward becoming a better engineer.</span>
          </p>
        </motion.div>
      </div>

      {/* Interactive Document Viewer Modal (PDF + Image with Zoom & Download) */}
      <OfferDocumentModal offer={activeOffer} onClose={() => setActiveOffer(null)} />
    </section>
  );
};

export default Internships;
