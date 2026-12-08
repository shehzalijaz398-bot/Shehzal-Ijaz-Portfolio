"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

interface AnimatedStatCardProps {
  value: number;
  suffix?: string;
  label: string;
  sublabel: string;
  delay?: number;
  icon: React.ReactNode;
}

/**
 * Animated numeric stat card triggered smoothly when scrolled into view.
 */
export const AnimatedStatCard: React.FC<AnimatedStatCardProps> = ({
  value,
  suffix = "",
  label,
  sublabel,
  delay = 0,
  icon,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;
    const controls = animate(0, value, {
      duration: 1.4,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, delay, prefersReducedMotion]);

  const shown = prefersReducedMotion ? value : displayValue;

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.02 }}
      className="relative p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/45 transition-all duration-300 shadow-[0_14px_40px_-18px_rgba(23,20,18,0.12)] dark:shadow-xl overflow-hidden group"
    >
      <div
        className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[var(--accent-primary)]/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        aria-hidden="true"
      />

      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-primary)] group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-secondary)] px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          Verified
        </span>
      </div>

      <div className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--text-primary)] tabular-nums">
        {shown}
        <span className="text-[var(--accent-primary)]">{suffix}</span>
      </div>
      <div className="text-sm font-semibold text-[var(--text-primary)] mt-1">{label}</div>
      <div className="text-xs font-mono text-[var(--text-muted)] mt-1">{sublabel}</div>
    </motion.div>
  );
};

export default AnimatedStatCard;
