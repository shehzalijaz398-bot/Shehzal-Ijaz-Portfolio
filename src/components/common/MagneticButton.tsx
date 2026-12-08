"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  className?: string;
  strength?: number;
  ariaLabel?: string;
}

/**
 * Interactive magnetic button that gently tracks the cursor within its bounds
 * using spring physics, resetting smoothly on pointer leave.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  className,
  strength = 0.28,
  ariaLabel,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 18, stiffness: 220, mass: 0.25 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href && href.startsWith("#")) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        e.preventDefault();
        const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 90);
        window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
        window.history.pushState(null, "", href);
      }
    }
    onClick?.(e);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? undefined : { x: smoothX, y: smoothY }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={handleAnchorClick}
          aria-label={ariaLabel}
          className={cn("inline-flex items-center justify-center", className)}
        >
          {children}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          className={cn("inline-flex items-center justify-center cursor-pointer", className)}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
};

export default MagneticButton;
