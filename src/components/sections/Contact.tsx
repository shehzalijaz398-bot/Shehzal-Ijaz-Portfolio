"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, Globe, Mail, MapPin, Sparkles } from "lucide-react";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TikTokIcon,
  WhatsappIcon,
} from "@/components/common/Icons";
import { contactInfo } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import {
  ContactChannelCard,
  type ContactChannelItem,
} from "@/components/sections/contact/ContactChannelCard";
import { ProjectInquiryForm } from "@/components/sections/contact/ProjectInquiryForm";
import { ContactTechOrbit } from "@/components/sections/contact/ContactTechOrbit";
import { PurposeGlyph, SpecularSheen } from "@/components/ui/purpose-button";

const HEADING_WORDS = ["Let's", "Build", "Something", "Exceptional"];

// Deterministic background nodes & particles (React 19 ESLint pure constants)
const BG_TECH_MOTIFS = [
  { id: 0, text: "</>", left: "7%", top: "14%", duration: 8.4, delay: 0.2 },
  { id: 1, text: "API", left: "90%", top: "16%", duration: 9.2, delay: 0.7 },
  { id: 2, text: "{ }", left: "5%", top: "55%", duration: 7.9, delay: 1.3 },
  { id: 3, text: "AI", left: "93%", top: "62%", duration: 8.8, delay: 0.5 },
  { id: 4, text: "git", left: "12%", top: "86%", duration: 9.5, delay: 1.1 },
];

const CONTACT_CHANNELS: ContactChannelItem[] = [
  {
    id: "email",
    platform: "Email",
    handle: "shehzalijaz398@gmail.com",
    descriptor: "Direct Mail",
    href: "mailto:shehzalijaz398@gmail.com",
    external: false,
    accentColor: "#E85D2A",
    glowColor: "rgba(232, 93, 42, 0.26)",
    ariaLabel: "Send an email to shehzalijaz398@gmail.com",
    icon: <Mail size={20} strokeWidth={2} />,
  },
  {
    id: "whatsapp",
    platform: "WhatsApp",
    handle: "+923292231430",
    descriptor: "Fast Chat",
    href: "https://wa.me/923292231430",
    external: true,
    accentColor: "#25D366",
    glowColor: "rgba(37, 211, 102, 0.28)",
    ariaLabel: "Chat with Shehzal Ijaz on WhatsApp",
    icon: <WhatsappIcon size={21} />,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: "shehzal-ijaz-developer",
    descriptor: "Professional",
    href: "https://www.linkedin.com/in/shehzal-ijaz-developer-5ba432404/",
    external: true,
    accentColor: "#0A66C2",
    glowColor: "rgba(10, 102, 194, 0.28)",
    ariaLabel: "Visit Shehzal Ijaz on LinkedIn",
    icon: <LinkedinIcon size={20} />,
  },
  {
    id: "github",
    platform: "GitHub",
    handle: "shehzalijaz398-bot",
    descriptor: "Code & Repos",
    href: "https://github.com/shehzalijaz398-bot",
    external: true,
    accentColor: "#8B949E",
    glowColor: "rgba(139, 148, 158, 0.26)",
    ariaLabel: "Visit Shehzal Ijaz on GitHub",
    icon: <GithubIcon size={20} />,
  },
  {
    id: "instagram",
    platform: "Instagram",
    handle: "@alishah100707",
    descriptor: "Visual Updates",
    href: "https://www.instagram.com/alishah100707/",
    external: true,
    accentColor: "#E4405F",
    glowColor: "rgba(228, 64, 95, 0.28)",
    ariaLabel: "Visit Shehzal Ijaz on Instagram",
    icon: <InstagramIcon size={20} />,
  },
  {
    id: "facebook",
    platform: "Facebook",
    handle: "Shehzal Ijaz",
    descriptor: "Community",
    href: "https://www.facebook.com/profile.php?id=61577430121522",
    external: true,
    accentColor: "#1877F2",
    glowColor: "rgba(24, 119, 242, 0.28)",
    ariaLabel: "Visit Shehzal Ijaz on Facebook",
    icon: <FacebookIcon size={20} />,
  },
  {
    id: "tiktok",
    platform: "TikTok",
    handle: "@shehzal_dev",
    descriptor: "Dev Shorts",
    href: "https://www.tiktok.com/@shehzal_dev",
    external: true,
    accentColor: "#FE2C55",
    glowColor: "rgba(254, 44, 85, 0.28)",
    ariaLabel: "Visit Shehzal Ijaz on TikTok",
    icon: <TikTokIcon size={20} />,
  },
];

interface MagneticAnchorProps {
  href: string;
  external?: boolean;
  className?: string;
  onHoverChange?: (hovered: boolean) => void;
  children: React.ReactNode;
}

const MagneticAnchor: React.FC<MagneticAnchorProps> = ({
  href,
  external = false,
  className,
  onHoverChange,
  children,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setOffset({ x: dx, y: dy });
  };

  return (
    <a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setOffset({ x: 0, y: 0 });
        onHoverChange?.(false);
      }}
      onFocus={() => onHoverChange?.(true)}
      onBlur={() => onHoverChange?.(false)}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 350ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 80ms linear",
      }}
      className={className}
    >
      {children}
    </a>
  );
};

export const Contact: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const [emailBtnHovered, setEmailBtnHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const heroIntroRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const cardsWrapRef = useRef<HTMLDivElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const words = heroIntroRef.current?.querySelectorAll(".contact-heading-word");
      const supportText = heroIntroRef.current?.querySelector(".contact-support-reveal");
      const statusBadge = heroIntroRef.current?.querySelector(".contact-status-reveal");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroIntroRef.current,
          start: "top 82%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      if (statusBadge) {
        tl.fromTo(
          statusBadge,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
        );
      }

      if (words && words.length > 0) {
        tl.fromTo(
          words,
          { opacity: 0, y: 46, rotateX: -36 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "back.out(1.3)",
          },
          "-=0.2"
        );
      }

      if (underlineRef.current) {
        tl.fromTo(
          underlineRef.current,
          { scaleX: 0, opacity: 0.2 },
          { scaleX: 1, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.4"
        );
      }

      if (supportText) {
        tl.fromTo(
          supportText,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
          "-=0.45"
        );
      }

      if (ctaWrapRef.current) {
        gsap.fromTo(
          ctaWrapRef.current,
          { opacity: 0, y: 24, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ctaWrapRef.current,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      const cards = cardsWrapRef.current?.querySelectorAll(".contact-channel-card");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 26, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsWrapRef.current,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      if (bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      const timer = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 320);

      return () => window.clearTimeout(timer);
    });

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isFullMotion || !sectionRef.current || !spotlightRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    spotlightRef.current.style.background = `radial-gradient(620px circle at ${x}% ${y}%, rgba(232,93,42,0.10), transparent 68%)`;
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      onMouseMove={handleMouseMove}
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] bg-[var(--bg-page)] pt-16 pb-14 sm:pt-28 sm:pb-18 lg:pt-32 lg:pb-20 transition-colors duration-300"
    >
      {/* 2. ADVANCED ANIMATED ENGINEERING BACKGROUND */}
      <div
        ref={bgParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-16 inset-x-0 overflow-hidden"
      >
        {/* Subtle fine architectural grid */}
        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.055]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--text-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--text-primary) 1px, transparent 1px)",
            backgroundSize: "54px 54px",
          }}
        />

        {/* Mouse-responsive soft radial spotlight (desktop direct DOM update, zero re-render) */}
        <div
          ref={spotlightRef}
          className="hidden md:block absolute inset-0 opacity-70 transition-opacity duration-500"
          style={{
            background: "radial-gradient(620px circle at 50% 35%, rgba(232,93,42,0.10), transparent 68%)",
          }}
        />

        {/* Ambient gradient orbs (desktop only) */}
        <div className="hidden md:block absolute -top-20 left-1/5 h-[480px] w-[480px] rounded-full bg-[var(--accent-primary)]/12 blur-[150px]" />
        <div className="hidden md:block absolute bottom-16 right-1/6 h-[460px] w-[460px] rounded-full bg-[var(--accent-secondary)]/10 blur-[150px]" />

        {/* Subtle SVG connecting constellation nodes */}
        <svg
          viewBox="0 0 1200 700"
          className="hidden sm:block absolute inset-0 h-full w-full opacity-[0.08] dark:opacity-[0.12]"
          preserveAspectRatio="none"
        >
          <path
            d="M80 140 L340 220 L620 120 L920 250 L1120 140 M200 540 L480 430 L760 560 L1040 420"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <circle cx="340" cy="220" r="4" fill="var(--accent-primary)" />
          <circle cx="620" cy="120" r="5" fill="var(--accent-secondary)" />
          <circle cx="920" cy="250" r="4" fill="var(--accent-primary)" />
          <circle cx="480" cy="430" r="4.5" fill="var(--accent-secondary)" />
          <circle cx="760" cy="560" r="4" fill="var(--accent-primary)" />
        </svg>

        {/* Deterministic floating tech motifs (full tier only) */}
        {isFullMotion &&
          BG_TECH_MOTIFS.map((item) => (
            <motion.span
              key={item.id}
              animate={{ y: [0, -15, 0], opacity: [0.16, 0.36, 0.16] }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay,
              }}
              style={{ left: item.left, top: item.top }}
              className="hidden lg:inline-block absolute rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] backdrop-blur-sm"
            >
              {item.text}
            </motion.span>
          ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* 1. CINEMATIC HERO-STYLE INTRODUCTION */}
        <div ref={heroIntroRef} className="mx-auto max-w-4xl text-center">
          {/* 7. TRUTHFUL AVAILABILITY & COLLABORATION STATUS */}
          <div className="contact-status-reveal inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-4 py-2 backdrop-blur-xl shadow-sm">
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              {!prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-primary)] opacity-50" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
            </span>
            <span className="text-xs font-medium text-[var(--text-primary)]">
              Open to meaningful collaborations and exciting development opportunities.
            </span>
          </div>

          <h2
            aria-label="Let's Build Something Exceptional"
            className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-4xl font-black tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl perspective-1000"
          >
            {HEADING_WORDS.map((word) => (
              <span
                key={word}
                className={`contact-heading-word inline-block will-change-transform ${
                  word === "Exceptional"
                    ? "bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] bg-clip-text text-transparent"
                    : ""
                }`}
              >
                {word}
              </span>
            ))}
          </h2>

          {/* Glowing animated underline */}
          <div className="mx-auto mt-5 h-1 w-56 overflow-hidden rounded-full bg-[var(--border-subtle)] sm:w-80">
            <div
              ref={underlineRef}
              className="h-full w-full origin-center rounded-full bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent"
            />
          </div>

          <p className="contact-support-reveal mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Have an idea, a project, or an opportunity? Let&apos;s turn it into something meaningful through technology, creativity, and intelligent engineering.
          </p>

          {/* Verified context pills */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-3 py-1">
              <MapPin size={12} className="text-[var(--accent-primary)]" aria-hidden="true" />
              {contactInfo.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-3 py-1">
              <Globe size={12} className="text-[var(--accent-secondary)]" aria-hidden="true" />
              Languages: {contactInfo.languages.join(" & ")}
            </span>
          </div>

          {/* 4. PRIMARY CALL-TO-ACTION BUTTONS */}
          <div
            ref={ctaWrapRef}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <MagneticAnchor
              href="https://wa.me/923292231430"
              external
              className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#25D366] via-[#20BD5A] to-[#25D366] px-8 py-4 text-sm font-bold tracking-wide text-zinc-950 shadow-[0_14px_38px_rgba(37,211,102,0.36)] transition-all duration-300 hover:scale-[1.03] hover:-translate-y-0.5 hover:shadow-[0_18px_46px_rgba(37,211,102,0.52)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
            >
              <SpecularSheen />
              <span className="relative flex items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-zinc-950/15 opacity-0 group-hover:animate-ping group-hover:opacity-60" aria-hidden="true" />
                <WhatsappIcon size={20} className="relative transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
              </span>
              <span className="relative z-10">Let&apos;s Talk About Your Project</span>
              <ArrowRight
                size={16}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </MagneticAnchor>

            <MagneticAnchor
              href="mailto:shehzalijaz398@gmail.com"
              onHoverChange={setEmailBtnHovered}
              className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-3 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-8 py-4 text-sm font-bold tracking-wide text-[var(--text-primary)] backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.12)] transition-all duration-300 hover:scale-[1.03] hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/60 hover:text-[var(--accent-primary)] hover:shadow-[0_16px_38px_rgba(232,93,42,0.2)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            >
              <SpecularSheen />
              <PurposeGlyph
                purpose="email"
                isHovered={emailBtnHovered}
                size={18}
                className="relative z-10 text-[var(--accent-primary)]"
              />
              <span className="relative z-10">Send Me an Email</span>
              <ArrowRight
                size={16}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </MagneticAnchor>
          </div>
        </div>

        {/* MAIN CONVERSION WORKSPACE: CHANNELS + FORM + TECH ORBIT */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: 3. Premium Contact Cards (All 7 Channels) */}
          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                <Sparkles size={13} aria-hidden="true" />
                <span>Direct Contact Channels</span>
              </div>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {CONTACT_CHANNELS.length} Platforms
              </span>
            </div>

            <div ref={cardsWrapRef} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {CONTACT_CHANNELS.map((channel) => (
                <ContactChannelCard key={channel.id} channel={channel} />
              ))}
            </div>
          </div>

          {/* Right Column: 5. Interactive Inquiry Form + 6. Tech Collaboration Visual */}
          <div className="space-y-8 lg:col-span-7">
            <ProjectInquiryForm />
            <ContactTechOrbit />
          </div>
        </div>

        {/* 9. PREMIUM FOOTER TRANSITION BRIDGE */}
        <div aria-hidden="true" className="relative mt-20 flex flex-col items-center justify-center pt-6">
          <div className="h-14 w-[2px] bg-gradient-to-b from-transparent via-[var(--accent-primary)]/70 to-[var(--accent-secondary)]" />
          <div className="relative flex h-4 w-4 items-center justify-center">
            <span className="absolute h-4 w-4 rounded-full bg-[var(--accent-primary)]/30 blur-sm" />
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
          </div>
          <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--text-muted)]">
            Continued Below
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
