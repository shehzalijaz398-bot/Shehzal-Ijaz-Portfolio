"use client";

import React, { useRef } from "react";
import { motion, MotionValue, useMotionValue, useSpring, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { usePortraitBridge } from "@/components/providers/PortraitBridgeProvider";
import { Code2, Cpu, GitBranch, Terminal } from "lucide-react";

interface AboutCube3DProps {
  scrollProgress: MotionValue<number>;
}

const FLOATING_NODES = [
  { label: "<HTML5 />", x: "-top-2 left-1 sm:-left-6", delay: 0, icon: Code2 },
  { label: "AI.native()", x: "top-6 right-1 sm:-right-8", delay: 0.7, icon: Cpu },
  { label: "{ ES6+ }", x: "-bottom-2 left-2 sm:-left-4", delay: 1.2, icon: Terminal },
  { label: "git push", x: "bottom-8 right-1 sm:-right-6", delay: 1.7, icon: GitBranch },
];

/**
 * Interactive 3D perspective About Me showcase card containing the exact
 * destination container (`data-portrait-anchor="about"`) that catches the
 * traveling Hero profile image on scroll with arrival glow, scale, and 3D depth.
 */
export const AboutCube3D: React.FC<AboutCube3DProps> = ({ scrollProgress }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const { registerAboutAnchor, travelProgress } = usePortraitBridge();
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springCfg = { stiffness: 180, damping: 22, mass: 0.4 };
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), springCfg);
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), springCfg);

  const layerShiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springCfg);
  const layerShiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-10, 10]), springCfg);

  // Card reacts smoothly to the incoming profile image
  const arrivalScale = useTransform(travelProgress, [0, 0.7, 1], [0.95, 0.99, 1]);
  const arrivalGlowOpacity = useTransform(travelProgress, [0.4, 0.9, 1], [0.15, 0.75, 1]);
  const bgRotate = useTransform(scrollProgress, [0, 1], [-10, 14]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFullMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full max-w-[440px] mx-auto aspect-square flex items-center justify-center perspective-1000 select-none"
    >
      {/* Multi-layer ambient glow aura synchronized with image arrival */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: arrivalGlowOpacity }}
        className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(232,93,42,0.24)_0%,rgba(182,120,58,0.10)_50%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(242,139,66,0.26)_0%,rgba(214,174,120,0.10)_50%,transparent_75%)] blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Outer Orbiting Tech Ring */}
      <motion.div
        animate={isFullMotion ? { rotate: 360 } : undefined}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        className="absolute inset-2 rounded-full border border-dashed border-[var(--accent-primary)]/30 pointer-events-none"
        aria-hidden="true"
      >
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[var(--accent-primary)] shadow-[0_0_12px_var(--accent-primary)]" />
      </motion.div>

      {/* Counter-rotating Inner Ring */}
      <motion.div
        animate={isFullMotion ? { rotate: -360 } : undefined}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute inset-10 rounded-full border border-[var(--accent-secondary)]/25 pointer-events-none"
        aria-hidden="true"
      >
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--accent-secondary)]" />
      </motion.div>

      {/* Tilted 3D Depth Backplate */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: tiltX,
                rotateY: tiltY,
                rotateZ: bgRotate,
                transformStyle: "preserve-3d",
              }
        }
        aria-hidden="true"
        className="absolute w-[260px] h-[300px] sm:w-[290px] sm:h-[330px] rounded-[2rem] bg-gradient-to-br from-[var(--accent-primary)]/18 to-[var(--accent-secondary)]/10 border border-[var(--border-subtle)] backdrop-blur-md pointer-events-none"
      />

      {/* Main Destination Profile Card */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                scale: arrivalScale,
                x: layerShiftX,
                y: layerShiftY,
              }
        }
        className="relative w-[250px] sm:w-[285px] rounded-[2rem] bg-[var(--bg-surface)]/95 border border-[var(--border-strong)] shadow-[0_28px_65px_-18px_rgba(0,0,0,0.42)] backdrop-blur-xl p-5 sm:p-6 flex flex-col justify-between gap-4 overflow-hidden z-10"
      >
        {/* Arrival Border Sheen */}
        <motion.div
          style={prefersReducedMotion ? undefined : { opacity: arrivalGlowOpacity }}
          className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-[var(--accent-primary)]/45 pointer-events-none"
          aria-hidden="true"
        />

        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-primary)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-secondary)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
            DORLD · LEAD
          </span>
        </div>

        {/* Exact Destination Container for Traveling Hero Profile Image */}
        <div className="relative flex flex-col items-center">
          <div
            ref={registerAboutAnchor}
            data-portrait-anchor="about"
            aria-hidden="true"
            className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-[20px] border border-dashed border-[var(--accent-primary)]/35 bg-[var(--bg-elevated)]/60 shadow-inner"
          />

          <div className="text-center mt-3.5 space-y-0.5">
            <div className="text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
              Shehzal Ijaz
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-secondary)] font-medium">
              Senior Full Stack · AI-Native
            </div>
          </div>
        </div>

        {/* Bottom Metadata Strip */}
        <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
          <span>KARACHI · PK</span>
          <span className="text-[var(--accent-primary)] font-semibold">2025 – PRESENT</span>
        </div>
      </motion.div>

      {/* Floating 3D Syntax Badges */}
      {FLOATING_NODES.map((node) => {
        const Icon = node.icon;
        return (
          <motion.div
            key={node.label}
            animate={
              isFullMotion
                ? {
                    y: [-6, 6, -6],
                  }
                : undefined
            }
            transition={{
              duration: 4.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: node.delay,
            }}
            className={`absolute ${node.x} z-20 glass-panel px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full border border-[var(--border-subtle)] shadow-lg flex items-center gap-1.5 sm:gap-2`}
          >
            <Icon size={13} className="text-[var(--accent-primary)] shrink-0" />
            <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
              {node.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};

export default AboutCube3D;
