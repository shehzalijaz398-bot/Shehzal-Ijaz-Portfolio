"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Image as ImageIcon,
  RotateCcw,
  Send,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { SILK_EASE } from "@/components/common/MotionPrimitives";
import { cn } from "@/lib/utils";

export type ButtonPurpose =
  | "view"
  | "download"
  | "open"
  | "send"
  | "email"
  | "whatsapp"
  | "zoom-in"
  | "zoom-out"
  | "reset"
  | "close"
  | "reader"
  | "pdf";

interface PurposeGlyphProps {
  purpose: ButtonPurpose;
  isHovered: boolean;
  size?: number;
  className?: string;
}

/**
 * Animated semantic icon that physically expresses the button's action on hover
 * (e.g., blinking eye for View, dropping arrow for Download, taking flight for Send,
 * envelope flap opening for Email, counter-rotating arrow for Reset, etc.).
 */
export const PurposeGlyph: React.FC<PurposeGlyphProps> = ({
  purpose,
  isHovered,
  size = 17,
  className,
}) => {
  const { prefersReducedMotion } = usePerformanceTier();
  const active = isHovered && !prefersReducedMotion;

  switch (purpose) {
    case "view":
      return (
        <span
          aria-hidden="true"
          className={cn("relative inline-flex items-center justify-center shrink-0", className)}
          style={{ width: size, height: size }}
        >
          <motion.svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Outer Eye Contour */}
            <motion.path
              d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"
              animate={active ? { scaleY: [1, 0.22, 1] } : { scaleY: 1 }}
              transition={{ duration: 0.45, ease: SILK_EASE }}
              style={{ transformOrigin: "12px 12px" }}
            />
            {/* Focus Iris */}
            <motion.circle
              cx="12"
              cy="12"
              r="3"
              animate={
                active
                  ? { scale: [1, 0.3, 1.2, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 0.5, ease: SILK_EASE }}
              style={{ transformOrigin: "12px 12px" }}
            />
          </motion.svg>
        </span>
      );

    case "download":
      return (
        <span
          aria-hidden="true"
          className={cn("relative inline-flex items-center justify-center shrink-0", className)}
          style={{ width: size, height: size }}
        >
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Tray Base */}
            <motion.path
              d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
              animate={active ? { y: [0, 1, 0] } : { y: 0 }}
              transition={{ duration: 0.5, ease: SILK_EASE }}
            />
            {/* Dropping Arrow */}
            <motion.g
              animate={
                active
                  ? { y: [0, 3.2, -0.5, 2.2, 0] }
                  : { y: 0 }
              }
              transition={{
                duration: 0.85,
                ease: SILK_EASE,
                repeat: active ? Infinity : 0,
                repeatDelay: 0.35,
              }}
            >
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </motion.g>
          </svg>
        </span>
      );

    case "open":
      return (
        <span
          aria-hidden="true"
          className={cn("relative inline-flex items-center justify-center shrink-0", className)}
          style={{ width: size, height: size }}
        >
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <motion.g
              animate={active ? { x: 2.5, y: -2.5 } : { x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
            >
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </motion.g>
          </svg>
        </span>
      );

    case "email":
      return (
        <span
          aria-hidden="true"
          className={cn("relative inline-flex items-center justify-center shrink-0", className)}
          style={{ width: size, height: size }}
        >
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <motion.path
              d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
              animate={active ? { y: -1.5, scaleY: 0.72 } : { y: 0, scaleY: 1 }}
              transition={{ duration: 0.35, ease: SILK_EASE }}
              style={{ transformOrigin: "12px 7px" }}
            />
          </svg>
        </span>
      );

    case "send":
      return (
        <motion.span
          aria-hidden="true"
          animate={active ? { x: 3.5, y: -3, rotate: -8 } : { x: 0, y: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className={cn("inline-flex items-center justify-center shrink-0", className)}
        >
          <Send size={size} />
        </motion.span>
      );

    case "zoom-in":
      return (
        <motion.span
          aria-hidden="true"
          animate={active ? { scale: 1.2, rotate: -8 } : { scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 340, damping: 18 }}
          className={cn("inline-flex items-center justify-center shrink-0", className)}
        >
          <ZoomIn size={size} />
        </motion.span>
      );

    case "zoom-out":
      return (
        <motion.span
          aria-hidden="true"
          animate={active ? { scale: 0.85 } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 340, damping: 18 }}
          className={cn("inline-flex items-center justify-center shrink-0", className)}
        >
          <ZoomOut size={size} />
        </motion.span>
      );

    case "reset":
      return (
        <motion.span
          aria-hidden="true"
          animate={active ? { rotate: -360 } : { rotate: 0 }}
          transition={{ duration: 0.55, ease: SILK_EASE }}
          className={cn("inline-flex items-center justify-center shrink-0", className)}
        >
          <RotateCcw size={size} />
        </motion.span>
      );

    case "close":
      return (
        <motion.span
          aria-hidden="true"
          animate={active ? { rotate: 90, scale: 1.1 } : { rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
          className={cn("inline-flex items-center justify-center shrink-0", className)}
        >
          <X size={size} />
        </motion.span>
      );

    case "reader":
      return (
        <motion.span
          aria-hidden="true"
          animate={active ? { scale: 1.15, rotate: -4 } : { scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
          className={cn("inline-flex items-center justify-center shrink-0", className)}
        >
          <ImageIcon size={size} />
        </motion.span>
      );

    case "pdf":
      return (
        <motion.span
          aria-hidden="true"
          animate={active ? { y: -1.5, scale: 1.1 } : { y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
          className={cn("inline-flex items-center justify-center shrink-0", className)}
        >
          <FileText size={size} />
        </motion.span>
      );

    default:
      return null;
  }
};

interface SpecularSheenProps {
  className?: string;
}

/**
 * Hardware-composited diagonal light sweep overlay placed inside `group overflow-hidden relative` CTAs.
 */
export const SpecularSheen: React.FC<SpecularSheenProps> = ({ className }) => (
  <span
    aria-hidden="true"
    className={cn(
      "pointer-events-none absolute inset-0 -translate-x-[130%] skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/28 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[230%]",
      className
    )}
  />
);

/**
 * Helper hook for clean hover state tracking on purpose buttons.
 */
export function useButtonHover() {
  const [isHovered, setIsHovered] = useState(false);
  return {
    isHovered,
    hoverProps: {
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false),
      onFocus: () => setIsHovered(true),
      onBlur: () => setIsHovered(false),
    },
  };
}

interface PurposeIconTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  purpose: ButtonPurpose;
  iconSize?: number;
  children?: React.ReactNode;
}

/**
 * Compact interactive button for toolbars & headers with built-in purpose glyph hover animation.
 */
export const PurposeIconTrigger: React.FC<PurposeIconTriggerProps> = ({
  purpose,
  iconSize = 15,
  className,
  children,
  ...rest
}) => {
  const { isHovered, hoverProps } = useButtonHover();
  return (
    <button
      {...rest}
      {...hoverProps}
      className={cn(
        "group relative overflow-hidden transition-all duration-200 hover:-translate-y-0.5 active:scale-95 disabled:hover:translate-y-0",
        className
      )}
    >
      <SpecularSheen className="opacity-65" />
      <PurposeGlyph
        purpose={purpose}
        isHovered={isHovered && !rest.disabled}
        size={iconSize}
        className="relative z-10"
      />
      {children && <span className="relative z-10">{children}</span>}
    </button>
  );
};

interface PurposeAnchorProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  purpose: ButtonPurpose;
  iconSize?: number;
  sheen?: boolean;
  children?: React.ReactNode;
}

/**
 * Interactive anchor CTA with semantic hover animation and glossy specular sheen.
 */
export const PurposeAnchor: React.FC<PurposeAnchorProps> = ({
  purpose,
  iconSize = 16,
  sheen = true,
  className,
  children,
  ...rest
}) => {
  const { isHovered, hoverProps } = useButtonHover();
  return (
    <a
      {...rest}
      {...hoverProps}
      className={cn(
        "group relative overflow-hidden transition-all duration-300",
        className
      )}
    >
      {sheen && <SpecularSheen />}
      <PurposeGlyph
        purpose={purpose}
        isHovered={isHovered}
        size={iconSize}
        className="relative z-10"
      />
      {children && <span className="relative z-10">{children}</span>}
    </a>
  );
};
