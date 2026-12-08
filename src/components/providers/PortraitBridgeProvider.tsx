"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { motion, MotionValue, useMotionValue } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";

interface PortraitBridgeContextValue {
  registerHeroAnchor: (el: HTMLElement | null) => void;
  registerAboutAnchor: (el: HTMLElement | null) => void;
  introStarted: boolean;
  setIntroStarted: (started: boolean) => void;
  travelProgress: MotionValue<number>;
}

const PortraitBridgeContext = createContext<PortraitBridgeContextValue | null>(null);

const emptySubscribe = () => () => {};

function clamp(v: number, min: number, max: number) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export const PortraitBridgeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const heroAnchorRef = useRef<HTMLElement | null>(null);
  const aboutAnchorRef = useRef<HTMLElement | null>(null);
  const [introStarted, setIntroStarted] = useState(false);
  const travelProgress = useMotionValue(0);

  const registerHeroAnchor = useCallback((el: HTMLElement | null) => {
    heroAnchorRef.current = el;
  }, []);

  const registerAboutAnchor = useCallback((el: HTMLElement | null) => {
    aboutAnchorRef.current = el;
  }, []);

  return (
    <PortraitBridgeContext.Provider
      value={{
        registerHeroAnchor,
        registerAboutAnchor,
        introStarted,
        setIntroStarted,
        travelProgress,
      }}
    >
      {children}
      <PortraitTraveler
        heroAnchorRef={heroAnchorRef}
        aboutAnchorRef={aboutAnchorRef}
        introStarted={introStarted}
        travelProgress={travelProgress}
      />
    </PortraitBridgeContext.Provider>
  );
};

export function usePortraitBridge() {
  const ctx = useContext(PortraitBridgeContext);
  if (!ctx) {
    throw new Error("usePortraitBridge must be used inside PortraitBridgeProvider");
  }
  return ctx;
}

interface PortraitTravelerProps {
  heroAnchorRef: React.MutableRefObject<HTMLElement | null>;
  aboutAnchorRef: React.MutableRefObject<HTMLElement | null>;
  introStarted: boolean;
  travelProgress: MotionValue<number>;
}

/**
 * Single continuously rendered profile image that seamlessly travels from the Hero
 * portrait slot directly into the About Me card destination on scroll.
 */
const PortraitTraveler: React.FC<PortraitTravelerProps> = ({
  heroAnchorRef,
  aboutAnchorRef,
  introStarted,
  travelProgress,
}) => {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isLite = tier === "lite";
  const wrapperRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMounted) return;

    let raf = 0;
    let activeUntil = performance.now() + 900;
    let currentT = 0;

    const wake = (durationMs = 650) => {
      activeUntil = Math.max(activeUntil, performance.now() + durationMs);
      if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      raf = 0;
      const heroEl = heroAnchorRef.current;
      const aboutEl = aboutAnchorRef.current;
      const wrapper = wrapperRef.current;
      const frame = frameRef.current;
      const glow = glowRef.current;

      if (!heroEl || !wrapper || !frame) {
        if (now < activeUntil) raf = requestAnimationFrame(tick);
        return;
      }

      const heroRect = heroEl.getBoundingClientRect();
      if (heroRect.width < 10 || heroRect.height < 10) {
        if (now < activeUntil) raf = requestAnimationFrame(tick);
        return;
      }

      const scrollY = window.scrollY;
      const vh = window.innerHeight || 800;

      let targetT = 0;
      let aboutRect: DOMRect | null = null;

      if (aboutEl) {
        aboutRect = aboutEl.getBoundingClientRect();
        const aboutDocTop = aboutRect.top + scrollY;
        const startScrollY = 10;
        const endScrollY = Math.max(startScrollY + 180, aboutDocTop - vh * 0.36);
        targetT = clamp((scrollY - startScrollY) / (endScrollY - startScrollY), 0, 1);
      }

      if (prefersReducedMotion) {
        currentT = targetT > 0.5 ? 1 : 0;
      } else {
        const diff = targetT - currentT;
        if (Math.abs(diff) < 0.0008) {
          currentT = targetT;
        } else {
          currentT += diff * 0.18;
          activeUntil = Math.max(activeUntil, now + 220);
        }
      }

      travelProgress.set(currentT);

      const easedT = prefersReducedMotion ? currentT : easeInOutCubic(currentT);

      const destRect = aboutRect && aboutRect.width > 10 ? aboutRect : heroRect;
      const left = lerp(heroRect.left, destRect.left, easedT);
      const top = lerp(heroRect.top, destRect.top, easedT);
      const width = lerp(heroRect.width, destRect.width, easedT);
      const height = lerp(heroRect.height, destRect.height, easedT);

      // Morph smoothly from circular Hero frame (width * 0.5) to About card rounded-2xl (20px)
      const heroRadius = heroRect.width * 0.5;
      const aboutRadius = 20;
      const borderRadius = lerp(heroRadius, aboutRadius, easedT);

      // Mid-flight 3D depth arc (returns smoothly to 0 at both endpoints)
      const arc = prefersReducedMotion ? 0 : Math.sin(easedT * Math.PI);
      const arcX = arc * (window.innerWidth >= 1024 ? -24 : 0);
      const scale = 1 + arc * 0.08;
      const rotY = arc * (window.innerWidth >= 1024 ? 14 : 6);
      const rotZ = arc * -4;

      const isOffscreen = top + height < -40 || top > vh + 40;
      wrapper.style.opacity = isOffscreen ? "0" : "1";
      wrapper.style.transform = `translate3d(${left + arcX}px, ${top}px, 0)`;
      wrapper.style.width = `${width}px`;
      wrapper.style.height = `${height}px`;

      frame.style.borderRadius = `${borderRadius}px`;
      frame.style.transform =
        prefersReducedMotion || isLite
          ? scale === 1
            ? "none"
            : `scale(${scale})`
          : `perspective(1000px) scale(${scale}) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`;

      if (!isLite) {
        const borderAlpha = lerp(0.18, 0.55, Math.max(arc, easedT * 0.85));
        frame.style.boxShadow = `0 ${Math.round(lerp(18, 28, arc))}px ${Math.round(
          lerp(45, 65, arc)
        )}px -15px rgba(0, 0, 0, 0.45), 0 0 ${Math.round(
          lerp(18, 38, Math.max(arc, easedT))
        )}px rgba(242, 139, 66, ${borderAlpha.toFixed(2)})`;
      }

      if (glow) {
        glow.style.borderRadius = `${borderRadius}px`;
        glow.style.opacity = String(0.25 + arc * 0.55 + easedT * 0.2);
      }

      if (now < activeUntil) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => wake(350);
    const onResize = () => wake(450);
    const onPointerMove = () => {
      if (currentT < 0.08 || currentT > 0.92) wake(600);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const ro = new ResizeObserver(() => wake(450));
    if (heroAnchorRef.current) ro.observe(heroAnchorRef.current);
    if (aboutAnchorRef.current) ro.observe(aboutAnchorRef.current);

    wake(1200);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [isMounted, prefersReducedMotion, isLite, heroAnchorRef, aboutAnchorRef, travelProgress, introStarted]);

  if (!isMounted) return null;

  return (
    <div
      ref={wrapperRef}
      className="fixed top-0 left-0 z-[40] pointer-events-none will-change-transform"
      style={{ opacity: 0 }}
    >
      {/* Frame owns scroll FLIP transform + borderRadius cleanly without Framer Motion conflict */}
      <div
        ref={frameRef}
        className="relative w-full h-full overflow-hidden bg-[#101010] border border-[var(--accent-primary)]/40"
      >
        {/* Entrance reveal mask controlled by Framer Motion */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { clipPath: "circle(75% at 50% 50%)", scale: 1 }
              : { clipPath: "circle(0% at 50% 50%)", scale: 1.06 }
          }
          animate={
            introStarted || prefersReducedMotion
              ? { clipPath: "circle(75% at 50% 50%)", scale: 1 }
              : undefined
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 1.15, delay: 0.25, ease: [0.16, 1, 0.3, 1] }
          }
          className="w-full h-full"
        >
          {/* Single continuously rendered portrait image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/shehzal-ijaz.jpg"
            alt="Shehzal Ijaz - Senior Full Stack Web Developer & AI-Native Engineer"
            width={1024}
            height={1024}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        <div
          ref={glowRef}
          className="absolute inset-0 ring-1 ring-inset ring-white/20 pointer-events-none"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
