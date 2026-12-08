"use client";

import React from "react";
import { Elias } from "@/components/ui/elias-author-hero";
import type { EliasBook, EliasLetter, EliasSocialLink } from "@/components/ui/elias-author-hero";
import { usePortraitBridge } from "@/components/providers/PortraitBridgeProvider";
import { personalInfo } from "@/data/portfolio";

const HERO_BOOKS: EliasBook[] = [
  {
    label: "Current Role",
    title: "DORLD (Pvt) Ltd",
    coverLines: ["Full Stack", "& Team Lead"],
    topics: ["DORLD", "2025 – Present"],
    art: "sunrise",
    colors: { cover: "#f8dccb", type: "#2b1b14", spine: "#E85D2A" },
    chapter: "01 · Leadership",
    chapterTitle: "DORLD (Private) Ltd",
    text: "Leading development teams, mentoring engineers, and driving end-to-end product architecture and timely delivery.",
  },
  {
    label: "Core Approach",
    title: "AI-Native Engineering",
    coverLines: ["AI-Native", "Engineering"],
    topics: ["AI Tools", "Automation"],
    art: "lamp",
    colors: { cover: "#d3e3d2", type: "#172419", spine: "#4f7c5b" },
    chapter: "02 · Velocity",
    chapterTitle: "Smart Automation",
    text: "Leveraging advanced AI coding tools to accelerate builds, automate repetitive workflows, and solve complex problems.",
  },
  {
    label: "Web Stack",
    title: "Frontend & CMS",
    coverLines: ["Frontend &", "WordPress"],
    topics: ["HTML5", "JS (ES6+)"],
    art: "path",
    colors: { cover: "#e2daf0", type: "#1f192b", spine: "#7f6bb0" },
    chapter: "03 · Interfaces",
    chapterTitle: "Responsive Web",
    text: "Building clean, responsive interfaces and scalable CMS solutions with HTML5, CSS3, Bootstrap, JavaScript, and WordPress.",
  },
  {
    label: "Workflow",
    title: "Git & Code Quality",
    coverLines: ["Git & Team", "Workflows"],
    topics: ["Git", "GitHub"],
    art: "days",
    colors: { cover: "#d3e6f1", type: "#13222b", spine: "#3f7ca1" },
    chapter: "04 · Discipline",
    chapterTitle: "API & Optimization",
    text: "API integration, database optimization, deployment improvements, and collaborative GitHub workflows.",
  },
];

const HERO_LETTER: EliasLetter = {
  eyebrow: "Engineering Manifesto",
  greeting: "Hello, world —",
  stamp: "VERIFIED",
  postmark: "KARACHI",
  seal: "SI",
  sealing: "Sealing note from Karachi",
  counter: "Note",
  messages: [
    "Senior Full Stack Web Developer & AI-Native Engineer focused on modern, scalable, and high-performance digital solutions.",
    "At DORLD (Private) Limited, I lead engineering workflows, mentor developers, and manage end-to-end product delivery.",
    "Combining HTML5, CSS3, JavaScript (ES6+), Bootstrap, WordPress, Git/GitHub, and AI-powered tooling to turn ideas into real products.",
  ],
};

const HERO_SOCIALS: EliasSocialLink[] = [
  { label: "Email", href: `mailto:${personalInfo.email}` },
  { label: "WhatsApp", href: personalInfo.whatsappUrl },
  { label: "Call", href: `tel:${personalInfo.phone.replace(/\s+/g, "")}` },
];

export const Hero: React.FC = () => {
  const { registerHeroAnchor, setIntroStarted } = usePortraitBridge();

  return (
    <section id="home" className="relative w-full overflow-x-clip">
      <Elias
        showHeader={false}
        portraitAnchorOnly={true}
        onHeroAnchor={registerHeroAnchor}
        onIntroStarted={setIntroStarted}
        name={{ first: "SHEHZAL", last: "IJAZ" }}
        intro={{
          roles: ["Senior Full Stack Web Developer", "AI-Native Engineer", "Team Lead"],
          headline: ["Senior Full Stack", "Web Developer &", "AI-Native Engineer"],
          description:
            "Leading end-to-end product development at DORLD (Private) Limited — building scalable web applications and AI-powered engineering workflows from Karachi, Pakistan.",
        }}
        actions={{
          primary: { label: "View My Work", href: "#projects" },
          secondary: { label: "Contact Me", href: "#contact" },
        }}
        portrait={{
          src: "/images/shehzal-ijaz.jpg",
          alt: "Shehzal Ijaz - Senior Full Stack Web Developer & AI-Native Engineer",
          width: 1024,
          height: 1024,
          framed: true,
        }}
        books={HERO_BOOKS}
        bookCard={{
          href: "#experience",
          open: "Open overview of",
          close: "Close and view next card in",
          folio: "01",
        }}
        letter={HERO_LETTER}
        socialLinks={HERO_SOCIALS}
        splash={{
          drawAt: 0.05,
          drawDuration: 0.55,
          floodAt: 0.5,
          floodDuration: 0.5,
          openAt: 1.05,
          openDuration: 0.7,
          fontTimeout: 1.0,
        }}
      />
    </section>
  );
};

export default Hero;
