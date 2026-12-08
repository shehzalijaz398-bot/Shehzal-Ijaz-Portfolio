"use client";

import React from "react";
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { cn } from "@/lib/utils";

/** Shared editorial cubic-bezier easing curve (fast launch, silky settle) */
export const SILK_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Global Framer Motion configuration respecting OS reduced-motion preferences
 * and supplying fast GPU-first default spring/bezier curves.
 */
export const GlobalMotionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.45, ease: SILK_EASE }}
    >
      {children}
    </MotionConfig>
  );
};

/**
 * Fixed 2.5px GPU-composited reading progress indicator (`transform: scaleX`)
 * pinned at the very top of the viewport — zero layout reflow or repaint cost.
 */
export const ScrollProgressBar: React.FC = () => {
  const { tier } = usePerformanceTier();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: tier === "full" ? 260 : 340,
    damping: 36,
    restDelta: 0.001,
  });

  if (tier === "reduced") return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[10000] h-[2.5px] origin-left pointer-events-none will-change-transform bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)]"
      style={{ scaleX }}
    />
  );
};

interface RevealBlockProps extends HTMLMotionProps<"div"> {
  delay?: number;
  yOffset?: number;
  children: React.ReactNode;
}

/**
 * High-level entrance reveal strictly animates GPU transform + opacity (`translate3d` + `opacity`)
 * with responsive timing that adapts cleanly on low-end devices.
 */
export const RevealBlock: React.FC<RevealBlockProps> = ({
  delay = 0,
  yOffset = 22,
  className,
  children,
  ...rest
}) => {
  const { tier } = usePerformanceTier();

  if (tier === "reduced") {
    return <div className={className}>{children}</div>;
  }

  const distance = tier === "lite" ? Math.min(14, yOffset) : yOffset;
  const duration = tier === "lite" ? 0.38 : 0.56;

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration, delay: tier === "lite" ? Math.min(delay, 0.12) : delay, ease: SILK_EASE }}
      className={cn("will-change-transform", className)}
      {...rest}
    >
      {children}
    </motion.div>
  );
};
