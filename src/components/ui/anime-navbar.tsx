"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { LucideIcon, Moon, Sun } from "lucide-react";
import { PurposeAnchor, SpecularSheen } from "@/components/ui/purpose-button";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { useTheme } from "@/components/providers/ThemeProvider";

export interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

export interface NavBarProps {
  items: NavItem[];
  className?: string;
  defaultActive?: string;
}

const emptySubscribe = () => () => {};

export function AnimeNavBar({ items, className, defaultActive = "Home" }: NavBarProps) {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>(defaultActive);

  // Scroll spy to dynamically track and update the active section
  useEffect(() => {
    let isThrottled = false;

    const handleScroll = () => {
      if (isThrottled) return;
      isThrottled = true;

      requestAnimationFrame(() => {
        // If scrolled to the bottom of page, activate last item (Contact)
        const isAtBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 70;
        if (isAtBottom && items.length > 0) {
          setActiveTab(items[items.length - 1].name);
          isThrottled = false;
          return;
        }

        // If at top of the page, activate Home
        if (window.scrollY < 120 && items.length > 0) {
          setActiveTab(items[0].name);
          isThrottled = false;
          return;
        }

        const scrollPosition = window.scrollY + 220;

        for (let i = items.length - 1; i >= 0; i--) {
          const item = items[i];
          if (item.url.startsWith("#")) {
            const sectionId = item.url.slice(1);
            const element = document.getElementById(sectionId);
            if (element) {
              const top = element.offsetTop;
              const height = element.offsetHeight;
              if (scrollPosition >= top && scrollPosition <= top + height) {
                setActiveTab(item.name);
                break;
              }
            }
          }
        }

        isThrottled = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    if (item.url.startsWith("#")) {
      e.preventDefault();
      setActiveTab(item.name);

      const targetId = item.url.slice(1);
      const element = document.getElementById(targetId);

      if (element) {
        const navOffset = 90;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - navOffset;

        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });

        window.history.pushState(null, "", item.url);
      }
    }
  };

  if (!isMounted) {
    return (
      <div className={cn("fixed top-[max(2.15rem,calc(env(safe-area-inset-top)+1.65rem))] sm:top-9 left-0 right-0 z-[9999] flex justify-center px-1.5 sm:px-4", className)}>
        <div className="flex items-center gap-0.5 sm:gap-2 bg-white/90 dark:bg-[#080808]/90 border border-[#171412]/10 dark:border-white/10 backdrop-blur-md py-1 px-2 sm:py-1.5 sm:px-4 rounded-full shadow-xl max-w-[calc(100vw-0.75rem)] overflow-hidden">
          {items.map((item) => (
            <span key={item.name} className="px-1.5 sm:px-3 py-1 text-[11px] sm:text-sm font-semibold text-[#171412]/70 dark:text-white/70 truncate">
              {item.name}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "fixed top-[max(2.15rem,calc(env(safe-area-inset-top)+1.65rem))] sm:top-9 left-0 right-0 z-[9999] pointer-events-none flex justify-center px-1.5 sm:px-4",
        className
      )}
      role="region"
      aria-label="Navigation Header"
    >
      <motion.div
        className={cn(
          "pointer-events-auto flex items-center gap-0.5 sm:gap-1.5 backdrop-blur-md sm:backdrop-blur-xl py-1 px-1.5 min-[375px]:px-2 sm:py-1.5 sm:px-3.5 rounded-full relative transition-colors duration-300 max-w-[calc(100vw-0.75rem)]",
          "bg-white/88 border border-[#171412]/10 shadow-[0_10px_32px_-8px_rgba(232,93,42,0.20)]",
          "dark:bg-[#080808]/92 dark:border-white/10 dark:shadow-[0_0_32px_-8px_rgba(242,139,66,0.26)]"
        )}
        initial={prefersReducedMotion ? false : { y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 280,
          damping: 22,
        }}
      >
        <nav className="flex items-center gap-0 sm:gap-1" role="navigation" aria-label="Main Navigation">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            const isHovered = hoveredTab === item.name;

            return (
              <Link
                key={item.name}
                href={item.url}
                onClick={(e) => handleNavClick(e, item)}
                onMouseEnter={() => setHoveredTab(item.name)}
                onMouseLeave={() => setHoveredTab(null)}
                aria-label={item.name}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative cursor-pointer text-xs sm:text-sm font-semibold px-1.5 min-[420px]:px-2 sm:px-3 md:px-2.5 lg:px-3.5 py-1.5 sm:py-2 rounded-full transition-all duration-300 group",
                  "text-[#171412]/70 hover:text-[#171412] dark:text-white/70 dark:hover:text-white",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-page)]",
                  isActive && "text-[#171412] dark:text-white"
                )}
              >
                {/* Lightweight single-layer Active Tab Glow (zero multi-blur compositor stalls) */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full -z-10 overflow-hidden bg-[radial-gradient(circle_at_center,rgba(232,93,42,0.22),transparent_72%)] dark:bg-[radial-gradient(circle_at_center,rgba(242,139,66,0.28),transparent_72%)]"
                    initial={false}
                    animate={
                      isFullMotion
                        ? {
                            opacity: [0.65, 1, 0.65],
                          }
                        : { opacity: 0.9 }
                    }
                    transition={
                      isFullMotion
                        ? {
                            duration: 2.6,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                        : { duration: 0.2 }
                    }
                  />
                )}

                {/* Desktop: Display Text & Icon */}
                <span className="hidden md:flex items-center gap-1.5 lg:gap-2 relative z-10 font-medium">
                  <Icon
                    size={15}
                    strokeWidth={2.2}
                    className={cn(
                      "hidden lg:inline transition-colors duration-200",
                      isActive
                        ? "text-[#E85D2A] dark:text-[#F28B42]"
                        : "text-[#171412]/70 group-hover:text-[#171412] dark:text-white/70 dark:group-hover:text-white"
                    )}
                  />
                  <span>{item.name}</span>
                </span>

                {/* Mobile: Display Icon with accessible label */}
                <motion.span
                  className="md:hidden relative z-10 flex items-center justify-center p-0.5 sm:p-1"
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon
                    size={16}
                    strokeWidth={2.2}
                    className={cn(
                      "min-[375px]:w-[17px] min-[375px]:h-[17px] transition-colors duration-200",
                      isActive ? "text-[#E85D2A] dark:text-[#F28B42]" : "text-[#171412]/70 dark:text-white/70"
                    )}
                  />
                  <span className="sr-only">{item.name}</span>
                </motion.span>

                {/* Hover Pill Background */}
                <AnimatePresence>
                  {isHovered && !isActive && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      className="absolute inset-0 bg-[#171412]/8 dark:bg-white/10 rounded-full -z-10 backdrop-blur-sm"
                    />
                  )}
                </AnimatePresence>

                {/* Animated Mascot above active navigation item */}
                {isActive && (
                  <motion.div
                    layoutId="anime-mascot"
                    className="absolute -top-8 sm:-top-9 md:-top-10 left-1/2 -translate-x-1/2 pointer-events-none scale-[0.72] sm:scale-[0.84] md:scale-95"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 26,
                    }}
                  >
                    <div className="relative w-12 h-12">
                      <motion.div
                        className="absolute w-10 h-10 bg-white rounded-full left-1/2 -translate-x-1/2 shadow-[0_6px_18px_rgba(23,20,18,0.20)] border border-[#171412]/10 dark:border-transparent"
                        animate={
                          hoveredTab && !prefersReducedMotion
                            ? {
                                scale: [1, 1.12, 1],
                                rotate: [0, -6, 6, 0],
                                transition: {
                                  duration: 0.45,
                                  ease: "easeInOut",
                                } as const,
                              }
                            : !isFullMotion
                            ? undefined
                            : {
                                y: [0, -4, 0],
                                transition: {
                                  duration: 2.2,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                } as const,
                              }
                        }
                      >
                        {/* Eyes */}
                        <motion.div
                          className="absolute w-2 h-2 bg-black rounded-full"
                          animate={
                            hoveredTab
                              ? {
                                  scaleY: [1, 0.15, 1],
                                  transition: {
                                    duration: 0.2,
                                    times: [0, 0.5, 1],
                                  } as const,
                                }
                              : {}
                          }
                          style={{ left: "25%", top: "40%" }}
                        />
                        <motion.div
                          className="absolute w-2 h-2 bg-black rounded-full"
                          animate={
                            hoveredTab
                              ? {
                                  scaleY: [1, 0.15, 1],
                                  transition: {
                                    duration: 0.2,
                                    times: [0, 0.5, 1],
                                  } as const,
                                }
                              : {}
                          }
                          style={{ right: "25%", top: "40%" }}
                        />

                        {/* Cheeks */}
                        <motion.div
                          className="absolute w-2.5 h-1.5 bg-pink-300 rounded-full"
                          animate={{
                            opacity: hoveredTab ? 0.9 : 0.65,
                          }}
                          style={{ left: "15%", top: "55%" }}
                        />
                        <motion.div
                          className="absolute w-2.5 h-1.5 bg-pink-300 rounded-full"
                          animate={{
                            opacity: hoveredTab ? 0.9 : 0.65,
                          }}
                          style={{ right: "15%", top: "55%" }}
                        />

                        {/* Smiling Lip Curve */}
                        <motion.div
                          className="absolute w-4 h-2 border-b-2 border-black rounded-full"
                          animate={
                            hoveredTab
                              ? {
                                  scaleY: 1.6,
                                  y: -1,
                                }
                              : {
                                  scaleY: 1,
                                  y: 0,
                                }
                          }
                          style={{ left: "30%", top: "60%" }}
                        />

                        {/* Sparkles on Hover */}
                        <AnimatePresence>
                          {hoveredTab && (
                            <>
                              <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0 }}
                                className="absolute -top-1 -right-1 w-2.5 h-2.5 text-yellow-400 font-bold text-xs"
                              >
                                ✨
                              </motion.div>
                              <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0 }}
                                transition={{ delay: 0.1 }}
                                className="absolute -top-2 left-0 w-2.5 h-2.5 text-yellow-400 font-bold text-xs"
                              >
                                ✨
                              </motion.div>
                            </>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      {/* Rotating Diamond Collar / Chin Pointer */}
                      <motion.div
                        className="absolute -bottom-1 left-1/2 w-4 h-4 -translate-x-1/2"
                        animate={
                          hoveredTab
                            ? {
                                y: [0, -3, 0],
                                transition: {
                                  duration: 0.3,
                                  repeat: Infinity,
                                  repeatType: "reverse",
                                } as const,
                              }
                            : prefersReducedMotion
                            ? {}
                            : {
                                y: [0, 2, 0],
                                transition: {
                                  duration: 1.2,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                  delay: 0.4,
                                } as const,
                              }
                        }
                      >
                        <div className="w-full h-full bg-white rotate-45 transform origin-center shadow-md border-r border-b border-[#171412]/10 dark:border-transparent" />
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Subtle Hairline Divider */}
        <span className="h-4 sm:h-5 w-px bg-[#171412]/12 dark:bg-white/15 mx-0.5 sm:mx-1 shrink-0" aria-hidden="true" />

        {/* Responsive Download CV Button */}
        <PurposeAnchor
          purpose="download"
          iconSize={13}
          href="/documents/Shehzal-Ijaz-CV.pdf"
          download="Shehzal-Ijaz-CV.pdf"
          aria-label="Download CV"
          title="Download CV (PDF)"
          className={cn(
            "flex items-center gap-1.5 p-1.5 sm:px-3 sm:py-2 rounded-full text-xs font-semibold cursor-pointer",
            "bg-gradient-to-r from-[#C89B3C] via-[#DFB75C] to-[#C89B3C] text-[#171412] border border-[#E5BE67]/50",
            "hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_10px_24px_rgba(200,155,60,0.42)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-page)]",
            "active:scale-95 shrink-0"
          )}
        >
          <span className="hidden lg:inline whitespace-nowrap tracking-wide">
            Download CV
          </span>
        </PurposeAnchor>

        {/* Dark / Light Theme Toggle Button */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className={cn(
            "group relative overflow-hidden flex items-center gap-1.5 p-1.5 sm:px-3 sm:py-2 rounded-full text-xs font-semibold cursor-pointer transition-all duration-300 shrink-0",
            "bg-[#EFE9DF]/90 text-[#171412] border border-[#171412]/12 hover:bg-[#E85D2A] hover:text-white hover:border-[#E85D2A] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(232,93,42,0.3)]",
            "dark:bg-white/[0.06] dark:text-[#F5F2EC] dark:border-white/15 dark:hover:bg-[#F28B42] dark:hover:text-[#080808] dark:hover:border-[#F28B42]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-page)]",
            "active:scale-95"
          )}
        >
          <SpecularSheen className="opacity-50" />
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.span
                key="sun"
                initial={prefersReducedMotion ? false : { rotate: -90, scale: 0.6, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { rotate: 90, scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                <Sun size={15} strokeWidth={2.2} className="text-[#F28B42] group-hover:text-current" />
              </motion.span>
            ) : (
              <motion.span
                key="moon"
                initial={prefersReducedMotion ? false : { rotate: 90, scale: 0.6, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { rotate: -90, scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                <Moon size={15} strokeWidth={2.2} className="text-[#E85D2A] group-hover:text-current" />
              </motion.span>
            )}
          </AnimatePresence>
          <span className="hidden lg:inline tracking-wide">{isDark ? "Light" : "Dark"}</span>
        </button>
      </motion.div>
    </div>
  );
}

export default AnimeNavBar;
