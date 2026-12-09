"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  type MotionValue,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Clock3,
  MessageSquareQuote,
  Quote,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";
import { testimonials } from "@/data/portfolio";
import type { TestimonialItem } from "@/types";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { SILK_EASE } from "@/components/common/MotionPrimitives";
import { PurposeAnchor } from "@/components/ui/purpose-button";

export const Testimonials: React.FC = () => {
  const hideDrafts =
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PUBLIC_SHOW_DRAFT_TESTIMONIALS !== "true";

  const visibleTestimonials = testimonials.filter(
    (item) => item.status === "approved" || !hideDrafts
  );

  // Never expose unapproved/draft reviews publicly in production
  if (visibleTestimonials.length === 0) {
    return null;
  }

  return <TestimonialsStage visibleTestimonials={visibleTestimonials} />;
};

interface TestimonialsStageProps {
  visibleTestimonials: TestimonialItem[];
}

const TestimonialsStage: React.FC<TestimonialsStageProps> = ({
  visibleTestimonials,
}) => {
  const { tier, prefersReducedMotion } = usePerformanceTier();
  const isFullMotion = tier === "full" && !prefersReducedMotion;
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Smooth scroll-linked parallax transforms (desktop full-motion tier)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });
  const glowLeftY = useTransform(smoothProgress, [0, 1], [-45, 55]);
  const glowRightY = useTransform(smoothProgress, [0, 1], [55, -45]);
  const watermarkX = useTransform(smoothProgress, [0, 1], ["-6%", "6%"]);
  const colOuterY = useTransform(smoothProgress, [0, 0.5, 1], [22, 0, -18]);
  const colCenterY = useTransform(smoothProgress, [0, 0.5, 1], [-14, 0, 16]);
  const progressBarScaleX = useTransform(smoothProgress, [0.1, 0.85], [0, 1]);

  const isMultiCard = visibleTestimonials.length > 1;
  const isThreePlus = visibleTestimonials.length >= 3;

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonials-heading"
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

      {/* Scroll-Driven Parallax Kinetic Watermark (desktop full-motion only) */}
      {isFullMotion && (
        <div
          aria-hidden="true"
          className="hidden lg:flex pointer-events-none select-none absolute inset-x-0 top-14 overflow-hidden justify-center -z-10"
        >
          <motion.span
            style={{ x: watermarkX }}
            className="whitespace-nowrap font-black text-[10vw] tracking-tighter uppercase text-[var(--text-primary)]/[0.022]"
          >
            CLIENT VOICES · ENDORSEMENTS · TRUST
          </motion.span>
        </div>
      )}

      {/* Parallax Ambient Atmospheric Orbs (desktop only) */}
      <motion.div
        aria-hidden="true"
        style={isFullMotion ? { y: glowLeftY } : undefined}
        className="hidden md:block pointer-events-none absolute top-20 left-[12%] h-[420px] w-[420px] rounded-full bg-[var(--accent-primary)]/9 blur-[145px] -z-10"
      />
      <motion.div
        aria-hidden="true"
        style={isFullMotion ? { y: glowRightY } : undefined}
        className="hidden md:block pointer-events-none absolute bottom-16 right-[12%] h-[400px] w-[400px] rounded-full bg-[var(--accent-secondary)]/10 blur-[145px] -z-10"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Section Heading & Scroll Meter */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: isFullMotion ? 24 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: isFullMotion ? 0.6 : 0.36, ease: SILK_EASE }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12 sm:mb-14"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary)]/25 bg-[var(--accent-primary)]/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              <MessageSquareQuote size={13} aria-hidden="true" />
              <span>{"// "}Client Reviews</span>
            </span>

            <h2
              id="testimonials-heading"
              className="mt-5 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl leading-[1.04]"
            >
              Client{" "}
              <span className="bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] bg-clip-text text-transparent">
                Testimonials
              </span>
            </h2>

            <p className="mt-4 text-base sm:text-lg font-medium text-[var(--text-secondary)]">
              Feedback from real e-commerce, storefront, and web development collaborations.
            </p>
          </div>

          {/* Section Scroll Progress & Active Count Pill */}
          <div className="self-start lg:self-end flex flex-col gap-2 min-w-[210px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-md px-4 py-3 shadow-sm">
            <div className="flex items-center justify-between gap-4 font-mono text-[11px] text-[var(--text-muted)]">
              <span className="uppercase tracking-[0.15em]">Client Endorsements</span>
              <span className="font-bold text-[var(--accent-primary)]">
                0{visibleTestimonials.length}
              </span>
            </div>
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <motion.div
                style={
                  isFullMotion
                    ? { scaleX: progressBarScaleX, transformOrigin: "left center" }
                    : { scaleX: 1, transformOrigin: "left center" }
                }
                className="h-full w-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] via-[#E5BE67] to-[var(--accent-secondary)]"
              />
            </div>
          </div>
        </motion.div>

        {/* Testimonial Card Showcase Grid */}
        <div
          className={
            visibleTestimonials.length === 1
              ? "mx-auto max-w-4xl"
              : visibleTestimonials.length === 2
              ? "grid grid-cols-1 gap-6 lg:grid-cols-2"
              : "grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
          }
        >
          {visibleTestimonials.map((item, idx) => (
            <TestimonialShowcaseCard
              key={item.id}
              item={item}
              index={idx}
              isMultiCard={isMultiCard}
              isThreePlus={isThreePlus}
              isFullMotion={isFullMotion}
              prefersReducedMotion={prefersReducedMotion}
              scrollOffsetY={idx % 2 === 1 ? colCenterY : colOuterY}
              isDimmed={
                isFullMotion &&
                hoveredCardId !== null &&
                hoveredCardId !== item.id
              }
              onHoverChange={(hovered) =>
                setHoveredCardId(hovered ? item.id : null)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface TestimonialShowcaseCardProps {
  item: TestimonialItem;
  index: number;
  isMultiCard: boolean;
  isThreePlus: boolean;
  isFullMotion: boolean;
  prefersReducedMotion: boolean;
  scrollOffsetY: MotionValue<number>;
  isDimmed: boolean;
  onHoverChange: (hovered: boolean) => void;
}

const TestimonialShowcaseCard: React.FC<TestimonialShowcaseCardProps> = ({
  item,
  index,
  isMultiCard,
  isThreePlus,
  isFullMotion,
  prefersReducedMotion,
  scrollOffsetY,
  isDimmed,
  onHoverChange,
}) => {
  const cardRef = useRef<HTMLElement>(null);
  const [isCardHovered, setIsCardHovered] = useState(false);

  // Dynamic 3D perspective tilt + smooth cursor spotlight
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const pointerPxX = useMotionValue(180);
  const pointerPxY = useMotionValue(180);

  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 200,
    damping: 22,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(340px circle at ${pointerPxX}px ${pointerPxY}px, rgba(232, 93, 42, 0.14), rgba(200, 155, 60, 0.06) 45%, transparent 75%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isFullMotion || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerPxX.set(x);
    pointerPxY.set(y);
    normX.set(x / rect.width - 0.5);
    normY.set(y / rect.height - 0.5);
  };

  const handlePointerEnter = () => {
    setIsCardHovered(true);
    onHoverChange(true);
  };

  const handlePointerLeave = () => {
    setIsCardHovered(false);
    onHoverChange(false);
    normX.set(0);
    normY.set(0);
  };

  const isDraft = item.status === "draft";
  const isPendingRating = item.ratingStatus === "pending";

  return (
    <motion.div
      style={isFullMotion && isThreePlus ? { y: scrollOffsetY } : undefined}
      className="flex"
    >
      <motion.article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        initial={
          prefersReducedMotion ? false : { opacity: 0, y: isFullMotion ? 32 : 16 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{
          duration: isFullMotion ? 0.62 : 0.36,
          delay: isFullMotion ? index * 0.1 : 0,
          ease: SILK_EASE,
        }}
        style={
          isFullMotion
            ? {
                perspective: 1100,
                rotateX,
                rotateY,
              }
            : undefined
        }
        className={`group relative flex w-full rounded-3xl p-[1.5px] transition-all duration-500 ${
          isDimmed ? "xl:opacity-75 xl:scale-[0.985]" : "opacity-100 scale-100"
        } bg-gradient-to-br from-[var(--accent-primary)]/45 via-[var(--border-subtle)] to-[#C89B3C]/45 hover:from-[var(--accent-primary)]/80 hover:via-[#E5BE67]/50 hover:to-[var(--accent-secondary)]/80 shadow-[0_22px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.52)] hover:shadow-[0_28px_80px_rgba(232,93,42,0.18)]`}
      >
        <div className="relative flex w-full flex-col justify-between rounded-[calc(1.5rem-1.5px)] bg-[var(--bg-card)]/95 dark:bg-[#11100F]/94 backdrop-blur-xl p-6 sm:p-7 lg:p-8 overflow-hidden">
          {/* Top Animated Accent Hairline Gleam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500"
          />

          {/* Interactive Mouse-Following Radial Spotlight */}
          {isFullMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: spotlightBg }}
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          )}

          {/* Subtle Diagonal Specular Edge Sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-[130%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[230%]"
          />

          {/* Draft / Pending Client Approval Banner */}
          {isDraft && (
            <div className="relative z-10 mb-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-2 font-mono font-bold uppercase tracking-[0.13em] text-amber-500">
                <Clock3 size={13} className="shrink-0" aria-hidden="true" />
                Draft · Pending Client Approval
              </span>
              <span className="text-[10px] font-mono text-[var(--text-muted)]">
                Hidden in production
              </span>
            </div>
          )}

          <div
            className={`relative z-10 flex flex-1 flex-col ${
              isThreePlus
                ? "items-stretch"
                : isMultiCard
                ? "sm:flex-row lg:flex-col xl:flex-row items-start"
                : "md:flex-row items-start"
            } gap-6`}
          >
            {/* Left / Centered: Authentic Client Portrait with Metallic Frame */}
            <div
              className={`w-full shrink-0 ${
                isThreePlus
                  ? "max-w-[168px] mx-auto"
                  : isMultiCard
                  ? "max-w-[170px] mx-auto sm:mx-0 sm:w-40 lg:mx-auto xl:mx-0 xl:w-40"
                  : "max-w-[200px] sm:max-w-[220px] md:w-48 mx-auto md:mx-0"
              }`}
            >
              <div className="relative">
                {/* Pulsing Ambient Ring on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-[1.15rem] bg-gradient-to-br from-[#C89B3C]/45 via-[var(--accent-primary)]/35 to-[#E5BE67]/45 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-75"
                />

                <div className="relative rounded-2xl p-[2px] bg-gradient-to-br from-[#C89B3C]/70 via-white/20 to-[var(--accent-primary)]/50 shadow-xl">
                  <div className="overflow-hidden rounded-[calc(1rem-2px)] bg-[#141311] aspect-square">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.photoUrl}
                      alt={`${item.clientName} — ${item.storeName}`}
                      width={1024}
                      height={1024}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                  </div>
                </div>

                {/* Floating Sequence Badge */}
                <span className="absolute -bottom-2.5 -right-2 rounded-full border border-[var(--border-strong)] bg-[#141311]/95 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#E5BE67] shadow-md">
                  0{index + 1}
                </span>
              </div>
            </div>

            {/* Right: Feedback Copy, Animated Pending Stars & Client Meta */}
            <div className="flex-1 min-w-0 flex flex-col justify-between space-y-5">
              {/* Project Category & Interactive Five-Star Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-mono text-[var(--text-secondary)]">
                  <ShoppingBag
                    size={13}
                    className="text-[var(--accent-primary)] shrink-0"
                  />
                  <span>{item.projectType}</span>
                </div>

                <div
                  className={`inline-flex flex-wrap items-center gap-2 rounded-full border px-3 py-1.5 ${
                    isPendingRating
                      ? "border-amber-500/35 bg-amber-500/8"
                      : "border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10"
                  }`}
                  aria-label={
                    isPendingRating
                      ? `Proposed ${item.proposedRating} out of 5 stars, pending client confirmation`
                      : `${item.proposedRating} out of 5 stars`
                  }
                >
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <motion.span
                        key={starIdx}
                        animate={
                          isCardHovered && isFullMotion
                            ? { scale: [1, 1.28, 1], rotate: [0, -8, 0] }
                            : { scale: 1, rotate: 0 }
                        }
                        transition={{
                          duration: 0.38,
                          delay: isCardHovered ? starIdx * 0.055 : 0,
                          ease: SILK_EASE,
                        }}
                        className="inline-flex"
                      >
                        <Star
                          size={13}
                          className={
                            isPendingRating
                              ? starIdx < item.proposedRating
                                ? "text-amber-400 fill-amber-400/20 [stroke-dasharray:2_2]"
                                : "text-white/25"
                              : starIdx < item.proposedRating
                              ? "text-[#E5BE67] fill-[#E5BE67]"
                              : "text-white/25"
                          }
                        />
                      </motion.span>
                    ))}
                  </div>
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      isPendingRating ? "text-amber-400" : "text-[#E5BE67]"
                    }`}
                  >
                    {isPendingRating
                      ? `${item.proposedRating}/5 · Pending`
                      : `${item.proposedRating}.0 Verified`}
                  </span>
                </div>
              </div>

              {/* Quote Block */}
              <blockquote className="relative">
                <motion.span
                  animate={
                    isCardHovered && isFullMotion
                      ? { y: -3, scale: 1.08 }
                      : { y: 0, scale: 1 }
                  }
                  transition={{ duration: 0.3, ease: SILK_EASE }}
                  className="inline-block mb-2"
                  aria-hidden="true"
                >
                  <Quote
                    size={24}
                    className="text-[var(--accent-primary)]/45 group-hover:text-[var(--accent-primary)]/80 transition-colors duration-300"
                  />
                </motion.span>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-primary)]/90 font-normal">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </blockquote>

              {/* Footer: Client Name, Store & Interactive Website Link */}
              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-[var(--text-primary)] tracking-tight">
                    {item.clientName}
                  </h3>
                  <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="text-[var(--accent-primary)] font-semibold">
                      {item.storeName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.projectLabel}</span>
                  </p>
                </div>

                <PurposeAnchor
                  purpose="open"
                  iconSize={14}
                  href={item.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 hover:bg-[var(--accent-primary)] text-[var(--text-primary)] hover:text-white px-4 py-2 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(232,93,42,0.3)] active:scale-95 self-start sm:self-auto"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles size={12} className="opacity-80" aria-hidden="true" />
                    <span>Visit {item.storeName}</span>
                  </span>
                </PurposeAnchor>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};

export default Testimonials;
