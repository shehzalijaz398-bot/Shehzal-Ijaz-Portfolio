"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HalftoneWordmarkFooter } from "@/components/ui/halftone-wordmark-footer";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import {
  FacebookIcon,
  LinkedinIcon,
  GithubIcon,
  TikTokIcon,
  InstagramIcon,
  WhatsappIcon,
} from "@/components/common/Icons";
import { ArrowUpRight, Mail, MapPin, Phone, Sparkles, Terminal } from "lucide-react";

interface SocialItem {
  name: string;
  href: string;
  ariaLabel: string;
  external: boolean;
  hoverStyle: string;
  icon: React.ReactNode;
}

const QUICK_NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_ITEMS: SocialItem[] = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61577430121522",
    ariaLabel: "Visit Shehzal Ijaz on Facebook",
    external: true,
    hoverStyle:
      "hover:text-[#1877F2] hover:border-[#1877F2]/60 hover:bg-[#1877F2]/12 hover:shadow-[0_0_24px_rgba(24,119,242,0.35)]",
    icon: <FacebookIcon size={19} />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/shehzal-ijaz-developer-5ba432404/",
    ariaLabel: "Visit Shehzal Ijaz on LinkedIn",
    external: true,
    hoverStyle:
      "hover:text-[#0A66C2] hover:border-[#0A66C2]/60 hover:bg-[#0A66C2]/12 hover:shadow-[0_0_24px_rgba(10,102,194,0.35)]",
    icon: <LinkedinIcon size={19} />,
  },
  {
    name: "GitHub",
    href: "https://github.com/shehzalijaz398-bot",
    ariaLabel: "Visit Shehzal Ijaz on GitHub",
    external: true,
    hoverStyle:
      "hover:text-[#181717] dark:hover:text-white hover:border-[#181717]/40 dark:hover:border-white/60 hover:bg-[#181717]/10 dark:hover:bg-white/15 hover:shadow-[0_0_24px_rgba(255,255,255,0.22)]",
    icon: <GithubIcon size={19} />,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@shehzal_dev",
    ariaLabel: "Visit Shehzal Ijaz on TikTok",
    external: true,
    hoverStyle:
      "hover:text-[#FE2C55] hover:border-[#FE2C55]/60 hover:bg-[#FE2C55]/12 hover:shadow-[0_0_24px_rgba(254,44,85,0.35)]",
    icon: <TikTokIcon size={19} />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/alishah100707/",
    ariaLabel: "Visit Shehzal Ijaz on Instagram",
    external: true,
    hoverStyle:
      "hover:text-[#E4405F] hover:border-[#E4405F]/60 hover:bg-[#E4405F]/12 hover:shadow-[0_0_24px_rgba(228,64,95,0.35)]",
    icon: <InstagramIcon size={19} />,
  },
  {
    name: "Email",
    href: "mailto:shehzalijaz398@gmail.com",
    ariaLabel: "Send an email to shehzalijaz398@gmail.com",
    external: false,
    hoverStyle:
      "hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)]/60 hover:bg-[var(--accent-primary)]/12 hover:shadow-[0_0_24px_rgba(242,139,66,0.38)]",
    icon: <Mail size={19} strokeWidth={2} />,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/923292231430",
    ariaLabel: "Chat with Shehzal Ijaz on WhatsApp",
    external: true,
    hoverStyle:
      "hover:text-[#25D366] hover:border-[#25D366]/60 hover:bg-[#25D366]/12 hover:shadow-[0_0_24px_rgba(37,211,102,0.35)]",
    icon: <WhatsappIcon size={19} />,
  },
];

export const Footer: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { tier } = usePerformanceTier();
  const isMobile = useMediaQuery("(max-width: 639px)");
  const isFullMotion = tier === "full";
  const isReduced = tier === "reduced";

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href?: string) => {
    if (href && href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        const navOffset = 90;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: Math.max(0, elementPosition - navOffset),
          behavior: "smooth",
        });
        window.history.pushState(null, "", href);
      }
    }
  };

  return (
    <footer className="w-full bg-[var(--bg-page)] relative overflow-hidden transition-colors duration-300">
      {/* Glowing Top Separator */}
      <div
        className="w-full h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)]/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="w-2/3 mx-auto h-[2px] -mt-[1px] bg-gradient-to-r from-transparent via-[var(--accent-primary)]/50 to-transparent blur-sm pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle Animated Background Ambient Orbs (desktop full tier only) */}
      {isFullMotion && (
        <div className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <motion.div
            animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.06, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 left-1/4 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(232,93,42,0.09)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(242,139,66,0.08)_0%,transparent_70%)] blur-3xl"
          />
          <motion.div
            animate={{ opacity: [0.25, 0.5, 0.25], scale: [1.05, 1, 1.05] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-32 right-1/5 w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(182,120,58,0.08)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(214,174,120,0.06)_0%,transparent_70%)] blur-3xl"
          />
        </div>
      )}

      {/* ========================================================= */}
      {/* PRE-FOOTER CALL TO ACTION STRIP                           */}
      {/* ========================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-10 sm:pb-14 border-b border-[var(--border-subtle)] relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)] mb-3">
              <Sparkles size={14} />
              <span>COLLABORATION &amp; PARTNERSHIPS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[var(--text-primary)] leading-tight">
              LET&apos;S BUILD SOMETHING GREAT TOGETHER.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-3 font-light leading-relaxed">
              Have an idea or project in mind? Let&apos;s turn it into a scalable, high-performance digital product.
            </p>
          </div>

          <Link
            href="#contact"
            onClick={(e) => handleAnchorClick(e, "#contact")}
            className="group px-8 py-4 rounded-full font-semibold text-xs tracking-wider uppercase bg-[var(--accent-primary)] text-[var(--primary-foreground)] hover:bg-[var(--accent-secondary)] transition-all duration-300 shadow-[0_0_30px_rgba(232,93,42,0.28)] hover:shadow-[0_0_40px_rgba(232,93,42,0.45)] hover:scale-105 active:scale-95 flex items-center gap-2 shrink-0"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* ========================================================= */}
      {/* MULTI-SECTION PREMIUM FOOTER GRID                         */}
      {/* ========================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 border-b border-[var(--border-subtle)] relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* 1. Brand Section */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[var(--accent-primary)]/12 border border-[var(--accent-primary)]/30 flex items-center justify-center text-[var(--accent-primary)] shadow-sm">
                <Terminal size={18} />
              </div>
              <div>
                <h3 className="text-xl font-black tracking-tight text-[var(--text-primary)]">
                  Shehzal Ijaz
                </h3>
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] font-medium">
                  Senior Full Stack Web Developer
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--accent-secondary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
              <span>AI-Native Engineer &amp; Team Lead</span>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-muted)] font-light leading-relaxed max-w-md">
              Building modern digital experiences with code, creativity, and AI.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[var(--text-muted)] font-mono">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-[var(--accent-primary)]" />
                Baldia Town, Karachi, Pakistan
              </span>
              <a
                href="tel:+923292231430"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)] transition-colors"
              >
                <Phone size={13} className="text-[var(--accent-secondary)]" />
                +92 329 2231430
              </a>
            </div>
          </div>

          {/* 2. Quick Navigation */}
          <nav className="md:col-span-3 space-y-4" aria-label="Footer Quick Navigation">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Quick Navigation
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
              {QUICK_NAV.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className="group inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-200"
                  >
                    <span className="h-px w-0 bg-[var(--accent-primary)] group-hover:w-3 transition-all duration-300" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* 3. Connect With Me (All 7 Official Platforms) */}
          <div className="md:col-span-4 space-y-5">
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)] mb-2">
                Connect With Me
              </h4>
              <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">
                Follow my engineering journey or reach out directly for collaborations, leadership roles, and web solutions.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-3 pt-1"
              role="list"
              aria-label="Social Media and Contact Links"
            >
              {SOCIAL_ITEMS.map((item) => (
                <div key={item.name} className="relative group" role="listitem">
                  {/* Hover / Focus Tooltip */}
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200 px-2.5 py-1 rounded-md bg-[var(--text-primary)] text-[var(--bg-page)] text-[11px] font-mono font-semibold whitespace-nowrap shadow-lg z-20"
                  >
                    {item.name}
                    <span
                      className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 bg-[var(--text-primary)]"
                      aria-hidden="true"
                    />
                  </span>

                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    aria-label={item.ariaLabel}
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-page)] shadow-sm dark:shadow-none ${item.hoverStyle}`}
                  >
                    {item.icon}
                  </a>
                </div>
              ))}
            </div>

            <a
              href="mailto:shehzalijaz398@gmail.com"
              className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors pt-1"
            >
              <Mail size={13} className="text-[var(--accent-primary)]" />
              <span>shehzalijaz398@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* INTERACTIVE HALFTONE WORDMARK FOOTER CANVAS               */}
      {/* ========================================================= */}
      <HalftoneWordmarkFooter
        wordmark="Shehzal Developer"
        label="SHEHZAL IJAZ"
        meta="SENIOR FULL STACK WEB DEVELOPER · AI-NATIVE ENGINEER"
        columns={[]}
        credit="© 2026 Shehzal Ijaz. All Rights Reserved."
        preset={isDark ? "night" : "paper"}
        backToTop={true}
        interactive={!isReduced}
        dotGap={isFullMotion ? 6 : 8}
        radius={isFullMotion ? 90 : 70}
        grain={isFullMotion ? 0.35 : 0}
        crop={0.2}
        height={isMobile ? "340px" : "480px"}
        palette={
          isDark
            ? {
                background: "#080808",
                ink: "#F1E9DD",
                warm: "#F28B42",
              }
            : {
                background: "#EFE9DF",
                ink: "#171412",
                warm: "#E85D2A",
              }
        }
      />

      {/* ========================================================= */}
      {/* COPYRIGHT & ATTRIBUTION BAR                               */}
      {/* ========================================================= */}
      <div className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[var(--text-muted)]">
          <p>© 2026 Shehzal Ijaz. All Rights Reserved.</p>
          <p className="text-center sm:text-right">
            Designed &amp; Developed with passion by{" "}
            <span className="text-[var(--accent-primary)] font-semibold">Shehzal Ijaz</span>.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
