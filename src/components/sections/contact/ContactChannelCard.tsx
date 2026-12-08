"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

export interface ContactChannelItem {
  id: string;
  platform: string;
  handle: string;
  descriptor: string;
  href: string;
  external: boolean;
  accentColor: string;
  glowColor: string;
  ariaLabel: string;
  icon: React.ReactNode;
}

interface ContactChannelCardProps {
  channel: ContactChannelItem;
}

export const ContactChannelCard: React.FC<ContactChannelCardProps> = ({ channel }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLAnchorElement>(null);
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

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 12,
      rotateY: (px - 0.5) * 12,
      spotX: Math.round(px * 100),
      spotY: Math.round(py * 100),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });
  };

  return (
    <a
      ref={cardRef}
      href={channel.href}
      target={channel.external ? "_blank" : undefined}
      rel={channel.external ? "noopener noreferrer" : undefined}
      aria-label={channel.ariaLabel}
      title={`${channel.platform}: ${channel.handle}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: canTilt
          ? `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${
              isHovered ? 1.025 : 1
            })`
          : isHovered && !prefersReducedMotion
          ? "translateY(-3px)"
          : "none",
        transition:
          isHovered && canTilt
            ? "transform 95ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 400ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="contact-channel-card group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-4 sm:p-5 backdrop-blur-xl shadow-[0_12px_36px_-18px_rgba(23,20,18,0.16)] dark:shadow-[0_16px_44px_rgba(0,0,0,0.46)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] will-change-transform"
    >
      {/* Cursor radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(240px circle at ${tilt.spotX}% ${tilt.spotY}%, ${channel.glowColor}, transparent 72%)`,
        }}
      />

      {/* Glowing perimeter border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          boxShadow: `inset 0 0 0 1px ${channel.accentColor}66, 0 0 26px -8px ${channel.glowColor}`,
        }}
      />

      {/* Top accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] opacity-30 transition-all duration-400 group-hover:inset-x-3 group-hover:opacity-95"
        style={{
          background: `linear-gradient(90deg, transparent, ${channel.accentColor}, transparent)`,
        }}
      />

      <div className="relative z-10 flex min-w-0 items-center gap-3.5 sm:gap-4">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6"
          style={{
            color: channel.accentColor,
            boxShadow: isHovered ? `0 8px 20px -6px ${channel.glowColor}` : undefined,
          }}
        >
          {channel.icon}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
              {channel.platform}
            </span>
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {channel.descriptor}
            </span>
          </div>
          <div className="mt-0.5 truncate font-mono text-xs text-[var(--text-secondary)] transition-colors group-hover:text-[var(--text-primary)]">
            {channel.handle}
          </div>
        </div>
      </div>

      <span
        className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-muted)] transition-all duration-300 group-hover:border-[var(--border-strong)] group-hover:text-[var(--text-primary)]"
        aria-hidden="true"
      >
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  );
};
