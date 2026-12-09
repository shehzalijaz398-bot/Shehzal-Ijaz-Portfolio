import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Internships } from "@/components/sections/Internships";
import { Education } from "@/components/sections/Education";
import { Resume } from "@/components/sections/Resume";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { CustomCursor } from "@/components/common/CustomCursor";
import { PortraitBridgeProvider } from "@/components/providers/PortraitBridgeProvider";
import { StructuredData } from "@/components/seo/StructuredData";
import {
  FloatingSectionRail,
  GlobalScrollSync,
  VelocityMarqueeBanner,
} from "@/components/common/ScrollChoreography";

const ENGINEERING_TICKER = [
  "Senior Full Stack Developer",
  "AI-Native Workflows",
  "DORLD Team Lead",
  "Interactive Scroll Physics",
  "Shopify & WordPress Architecture",
  "Laravel & PHP Systems",
] as const;

const CAPABILITIES_TICKER = [
  "13 Production Builds",
  "3D Interactive Showcases",
  "End-to-End Delivery",
  "Clean Modular Code",
  "Performance-First UI",
  "Built for Every Screen",
] as const;

export default function Home() {
  return (
    <PortraitBridgeProvider>
      <StructuredData />
      <GlobalScrollSync />
      <FloatingSectionRail />
      <div className="relative min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] flex flex-col selection:bg-[var(--accent-primary)] selection:text-[var(--primary-foreground)] overflow-x-clip transition-colors duration-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10001] focus:rounded-full focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Interactive Custom Cursor */}
        <CustomCursor />

        {/* 1. Global Navigation Header with Anime Mascot & Theme Switcher */}
        <Navbar />

        {/* Main Content Sections */}
        <main id="main-content" className="flex-1 flex flex-col w-full">
          {/* 2. Hero Section */}
          <Hero />

          {/* Kinetic Scroll-Velocity Divider */}
          <VelocityMarqueeBanner items={ENGINEERING_TICKER} baseVelocity={-16} />

          {/* 3. About Section */}
          <About />

          {/* 4. Skills Section */}
          <Skills />

          {/* 5. Services Section */}
          <Services />

          {/* Reverse Kinetic Scroll-Velocity Divider */}
          <VelocityMarqueeBanner items={CAPABILITIES_TICKER} baseVelocity={-15} reverse />

          {/* 6. Projects Section */}
          <Projects />

          {/* 7. Experience Section */}
          <Experience />

          {/* 8. Internships & Professional Recognition */}
          <Internships />

          {/* 9. Education Section */}
          <Education />

          {/* 10. My Resume Section */}
          <Resume />

          {/* 11. Client Testimonials (Draft gated in production) */}
          <Testimonials />

          {/* 12. Contact Section */}
          <Contact />
        </main>

        {/* 10. Interactive Halftone Wordmark Footer */}
        <Footer />
      </div>
    </PortraitBridgeProvider>
  );
}
