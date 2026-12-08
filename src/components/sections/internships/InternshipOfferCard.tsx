"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Clock,
  Code2,
  Expand,
  FileCheck2,
  FileText,
  Globe,
  Layers,
  MapPin,
} from "lucide-react";
import type { InternshipOfferItem } from "@/types";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { SILK_EASE } from "@/components/common/MotionPrimitives";
import {
  PurposeAnchor,
  PurposeIconTrigger,
} from "@/components/ui/purpose-button";

interface InternshipOfferCardProps {
  offer: InternshipOfferItem;
  index: number;
  onViewOffer: (offer: InternshipOfferItem) => void;
}

const CompanyBrandEmblem: React.FC<{ brand: InternshipOfferItem["brandEmblem"] }> = ({
  brand,
}) => {
  if (brand === "logicveda") {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-500/30 bg-[#0B1528] shadow-[0_8px_22px_-8px_rgba(37,99,235,0.45)]">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M4 25L12.5 8L19 25H4Z"
            stroke="#60A5FA"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 11L21 24L27.5 11H15.5Z"
            stroke="#2563EB"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (brand === "codealpha") {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-400/30 bg-[#081526] shadow-[0_8px_22px_-8px_rgba(2,132,199,0.45)]">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="2 2.2" />
          <ellipse cx="16" cy="16" rx="5.5" ry="10.5" stroke="#0284C7" strokeWidth="1.6" />
          <path d="M5.5 16H26.5" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2.2" fill="#7DD3FC" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[#141210] shadow-inner">
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" fill="#E85D2A" />
        <rect x="11" y="4" width="4" height="4" fill="#F5F2EC" />
        <rect x="4" y="11" width="4" height="4" fill="#F5F2EC" />
        <rect x="17" y="17" width="7" height="7" fill="#F5F2EC" />
        <rect x="13" y="17" width="4" height="4" fill="#E85D2A" />
        <rect x="17" y="13" width="4" height="4" fill="#E85D2A" />
      </svg>
    </div>
  );
};

export const InternshipOfferCard: React.FC<InternshipOfferCardProps> = ({
  offer,
  index,
  onViewOffer,
}) => {
  const { tier, prefersReducedMotion } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const cardRef = useRef<HTMLElement>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });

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
      rotateX: (0.5 - py) * 8,
      rotateY: (px - 0.5) * 8,
      spotX: Math.round(px * 100),
      spotY: Math.round(py * 100),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });
  };

  const DomainIcon = offer.domain.toLowerCase().includes("full stack") ? Layers : Code2;

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: isFullMotion ? 26 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: isFullMotion ? 0.55 : 0.36,
        delay: isFullMotion ? index * 0.1 : index * 0.04,
        ease: SILK_EASE,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: canTilt
          ? `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${
              isHovered ? 1.015 : 1
            })`
          : isHovered && !prefersReducedMotion
          ? "translateY(-4px)"
          : "none",
        transition:
          isHovered && canTilt
            ? "transform 95ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/88 p-5 sm:p-6 backdrop-blur-md sm:backdrop-blur-xl shadow-[0_18px_52px_-20px_rgba(23,20,18,0.16)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.52)] will-change-transform"
    >
      {/* Dynamic cursor-follow ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(360px circle at ${tilt.spotX}% ${tilt.spotY}%, ${offer.accentColor}22, transparent 72%)`,
        }}
      />

      {/* Animated perimeter glow border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-35 transition-opacity duration-400 group-hover:opacity-100"
        style={{
          boxShadow: `inset 0 0 0 1px ${offer.accentColor}50, 0 0 34px -12px ${offer.accentColor}40`,
        }}
      />

      {/* Top illuminated accent bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full opacity-75 transition-all duration-400 group-hover:inset-x-4 group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${offer.accentColor}, transparent)`,
        }}
      />

      {/* Top Content Section */}
      <div className="relative z-10 space-y-5">
        {/* Company Brand Header */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <CompanyBrandEmblem brand={offer.brandEmblem} />
            <span
              className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: `${offer.accentColor}16`,
                color: offer.accentColor,
                border: `1px solid ${offer.accentColor}40`,
              }}
            >
              <FileCheck2 size={11} />
              <span>Offer Letter</span>
            </span>
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-black tracking-tight text-[var(--text-primary)] leading-tight">
              {offer.company}
            </h3>
            {offer.companyTagline && (
              <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                {offer.companyTagline}
              </p>
            )}
          </div>
        </div>

        {/* Role & Domain Callout */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-4 space-y-2.5">
          <div className="flex items-start gap-2.5">
            <Briefcase
              size={15}
              className="mt-0.5 shrink-0"
              style={{ color: offer.accentColor }}
              aria-hidden="true"
            />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Offered Position
              </div>
              <div className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                {offer.position}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)]">
              <DomainIcon size={12} style={{ color: offer.accentColor }} aria-hidden="true" />
              <span>{offer.domain}</span>
            </span>

            {offer.workMode && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                <Globe size={11} className="text-[var(--accent-secondary)]" aria-hidden="true" />
                <span>{offer.workMode}</span>
              </span>
            )}
          </div>
        </div>

        {/* Original Document Thumbnail Preview (Click to Open Viewer) */}
        <button
          type="button"
          onClick={() => onViewOffer(offer)}
          aria-label={`Open full preview of ${offer.company} ${offer.position} offer letter`}
          className="group/thumb relative block w-full overflow-hidden rounded-2xl border border-[var(--border-strong)]/70 bg-white text-left shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={offer.previewImageUrl}
              alt={`${offer.company} Internship Offer Letter preview`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/thumb:scale-[1.03]"
            />

            {/* Bottom Scrim + Interactive Prompt */}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 py-2.5 text-[11px] font-mono text-white">
              <span className="inline-flex items-center gap-1.5">
                <FileText size={12} className="text-[var(--accent-primary)]" />
                <span>Original {offer.documentType.toUpperCase()}</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                <Expand size={10} />
                <span>Inspect</span>
              </span>
            </div>
          </div>
        </button>

        {/* Extracted Exact Metadata Grid */}
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)]/70 pb-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[var(--text-muted)]">
              <Calendar size={12} style={{ color: offer.accentColor }} aria-hidden="true" />
              Issue Date
            </span>
            <span className="font-semibold text-[var(--text-primary)]">{offer.issueDate}</span>
          </div>

          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)]/70 pb-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[var(--text-muted)]">
              <Clock size={12} style={{ color: offer.accentColor }} aria-hidden="true" />
              Duration
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              {offer.period ? `${offer.duration} (${offer.period})` : offer.duration}
            </span>
          </div>

          {offer.location && (
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)]/70 pb-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[var(--text-muted)]">
                <MapPin size={12} className="text-[var(--accent-secondary)]" aria-hidden="true" />
                Location
              </span>
              <span className="font-medium text-[var(--text-secondary)]">{offer.location}</span>
            </div>
          )}

          {offer.referenceId && (
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[var(--text-muted)]">
                {offer.referenceLabel || "Ref ID"}
              </span>
              <span className="font-mono font-semibold text-[var(--text-secondary)]">
                {offer.referenceId}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions: View Offer Letter + Download Original */}
      <div className="relative z-10 mt-6 flex items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4">
        <PurposeIconTrigger
          type="button"
          purpose="view"
          iconSize={15}
          onClick={() => onViewOffer(offer)}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_10px_26px_-8px_rgba(232,93,42,0.4)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.015] hover:bg-[var(--accent-secondary)] hover:shadow-[0_14px_32px_-8px_rgba(232,93,42,0.55)] active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
        >
          <span>View Offer Letter</span>
        </PurposeIconTrigger>

        <PurposeAnchor
          purpose="download"
          iconSize={15}
          href={offer.documentUrl}
          download={offer.downloadFilename}
          aria-label={`Download ${offer.company} offer letter`}
          title={`Download ${offer.downloadFilename}`}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
        />
      </div>
    </motion.article>
  );
};

export default InternshipOfferCard;
