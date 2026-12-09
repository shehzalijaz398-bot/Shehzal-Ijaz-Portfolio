"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Expand,
  ExternalLink,
  FolderGit2,
  Globe,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { getTechBrand } from "@/components/common/TechBrandIcons";
import { ProjectDeck, type Project as DeckProject } from "@/components/ui/scroll-stacking-cards";
import { personalInfo, projects } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { SILK_EASE } from "@/components/common/MotionPrimitives";
import type { ProjectItem } from "@/types";

type ProjectsViewMode = "deck" | "grid";

const PROJECT_ACCENTS: Record<string, string> = {
  "uk-creation-studio": "#E85D2A",
  "aura-roastery": "#C88A4B",
  "ws-fastfood": "#D49B35",
  "luna-lane": "#18181B",
  "uk-creations": "#3B82F6",
  "hcm-lite": "#4F46E5",
  winterwear: "#476A8A",
  taskflow: "#6366F1",
  connectly: "#8B5CF6",
  studyflow: "#2563EB",
  "daily-routine-tasks": "#7C3AED",
  finflow: "#4F46E5",
};

export const Projects: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { tier } = usePerformanceTier();
  const isFullMotion = tier === "full";
  const [viewMode, setViewMode] = useState<ProjectsViewMode>("deck");
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  const [modalMode, setModalMode] = useState<"video" | "image">("video");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tappedVideoId, setTappedVideoId] = useState<string | null>(null);

  const deckProjects = useMemo<DeckProject[]>(() => {
    return projects.map((project) => ({
      name: project.title.split(" — ")[0] || project.title,
      summary: project.tagline || project.description,
      url: project.liveUrl || "#contact",
      image: project.image,
      video: project.video,
      features: project.features,
      category: project.category,
      role: project.role,
      technologies: project.technologies,
      accent: PROJECT_ACCENTS[project.id] ?? "#E85D2A",
    }));
  }, []);

  const openModalPreview = (project: ProjectItem, initialMode: "video" | "image" = "video") => {
    setModalMode(project.video && initialMode === "video" ? "video" : "image");
    setPreviewProject(project);
  };

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewProject]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    const timer = window.setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 180);
    return () => window.clearTimeout(timer);
  }, [viewMode]);

  const isSingleFeatured = projects.length === 1;

  return (
    <section
      id="projects"
      className="pt-20 sm:pt-28 lg:pt-36 pb-16 sm:pb-24 lg:pb-28 border-t border-[var(--border-subtle)] bg-[var(--bg-page)] relative overflow-x-clip transition-colors duration-300"
    >
      {/* Background Section Atmosphere */}
      <div
        className="hidden md:block absolute top-1/4 left-1/4 -translate-y-1/2 w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(232,93,42,0.07)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(242,139,66,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Section Header + Mode Switcher */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            label="Projects"
            title="Selected Projects & Works"
            subtitle="Production web applications, storefront experiences, and full-stack digital systems."
            className="mb-0!"
          />

          {projects.length > 0 && (
            <div className="flex flex-col sm:items-end gap-2 shrink-0">
              <div
                role="tablist"
                aria-label="Projects view mode"
                className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-1.5 backdrop-blur-xl shadow-sm"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "deck"}
                  onClick={() => setViewMode("deck")}
                  className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-xl px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-tight transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                    viewMode === "deck"
                      ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-strong)] shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent"
                  }`}
                >
                  <Layers size={14} className={viewMode === "deck" ? "text-[var(--accent-primary)]" : ""} />
                  <span>3D Scroll Deck</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "grid"}
                  onClick={() => setViewMode("grid")}
                  className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-xl px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-tight transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                    viewMode === "grid"
                      ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-strong)] shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent"
                  }`}
                >
                  <LayoutGrid size={14} className={viewMode === "grid" ? "text-[var(--accent-primary)]" : ""} />
                  <span>Full Grid ({projects.length})</span>
                </button>
              </div>

              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {viewMode === "deck"
                  ? `Scroll down to deal all ${projects.length} projects through the 3D deck`
                  : "Hover previews or expand to inspect full captures"}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Showcase Content */}
      {projects.length > 0 ? (
        viewMode === "deck" ? (
          <motion.div
            key="projects-deck-view"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: SILK_EASE }}
            className="space-y-12"
          >
            <ProjectDeck projects={deckProjects} ground="var(--bg-page)" stepHeightSvh={76} />

            {/* Walkthrough Footer Strip below Deck */}
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-4 sm:px-6 py-4 sm:py-5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                    <FolderGit2 size={18} />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">
                      All {projects.length} Live Builds Featured Above
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Switch to Full Grid to inspect full-page screenshots or request a private walkthrough.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)] cursor-pointer"
                  >
                    <LayoutGrid size={13} />
                    <span>Open Full Grid</span>
                  </button>

                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    <span>Request Walkthrough</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="projects-grid-view"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: SILK_EASE }}
            className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-10"
          >
            <div
              className={
                isSingleFeatured
                  ? "grid grid-cols-1"
                  : projects.length === 2 || projects.length === 4
                  ? "grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8"
                  : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
              }
            >
              {projects.map((project, idx) => {
                const isHovered = hoveredId === project.id || tappedVideoId === project.id;
                const displayHost = project.liveUrl
                  ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                  : project.id;

                return (
                  <motion.article
                    key={project.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: tier === "lite" ? 14 : 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={isFullMotion ? { y: -4 } : undefined}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: tier === "lite" ? 0.36 : 0.52,
                      delay: tier === "lite" ? Math.min(idx * 0.03, 0.12) : Math.min(idx * 0.05, 0.22),
                      ease: SILK_EASE,
                    }}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setHoveredId(project.id);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === "mouse") setHoveredId(null);
                    }}
                    className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 backdrop-blur-md sm:backdrop-blur-xl transition-colors duration-300 hover:border-[var(--accent-primary)]/45 shadow-[0_18px_50px_-20px_rgba(23,20,18,0.14)] dark:shadow-[0_22px_60px_rgba(0,0,0,0.48)] will-change-transform ${
                      isSingleFeatured
                        ? "grid grid-cols-1 lg:grid-cols-12 items-stretch"
                        : "flex flex-col justify-between"
                    }`}
                  >
                    {/* Subtle perimeter glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    {/* Interactive Browser Preview Window */}
                    <div
                      className={`p-4 sm:p-6 ${
                        isSingleFeatured ? "lg:col-span-7 flex flex-col justify-center" : ""
                      }`}
                    >
                      <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)]/80 bg-[var(--bg-elevated)] shadow-lg">
                        {/* Browser Chrome Top Bar */}
                        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/75" />
                          </div>

                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)]/40 hover:text-[var(--text-primary)]"
                            >
                              <Globe size={11} className="shrink-0 text-[var(--accent-primary)]" />
                              <span className="truncate">{displayHost}</span>
                            </a>
                          ) : (
                            <span className="font-mono text-[11px] text-[var(--text-muted)]">
                              {displayHost}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => openModalPreview(project, "video")}
                            aria-label={`Expand preview of ${project.title}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
                          >
                            <Expand size={13} />
                          </button>
                        </div>

                        {/* HD Poster + Live Hover Walkthrough Video Viewport */}
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#12100E]">
                          <button
                            type="button"
                            onClick={() => openModalPreview(project, "video")}
                            aria-label={`Inspect preview for ${project.title}`}
                            className="relative block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-primary)] cursor-pointer"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={project.image}
                              alt={`${project.title} preview`}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-top"
                            />

                            {project.video && isHovered && (
                              <video
                                src={project.video}
                                poster={project.image}
                                muted
                                loop
                                playsInline
                                autoPlay
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                              />
                            )}
                          </button>

                          {/* Bottom Hover/Play Status Strip */}
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 py-2.5 text-[11px] font-mono text-white/95">
                            <span className="inline-flex items-center gap-1.5">
                              {isHovered && project.video ? (
                                <>
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                  <span className="text-emerald-300">Playing Video Walkthrough</span>
                                </>
                              ) : (
                                <>
                                  <Play size={11} className="text-[var(--accent-primary)]" fill="currentColor" />
                                  <span>Hover to play video</span>
                                </>
                              )}
                            </span>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setTappedVideoId((prev) => (prev === project.id ? null : project.id));
                              }}
                              className="pointer-events-auto sm:hidden rounded-full border border-white/25 bg-black/65 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white cursor-pointer"
                            >
                              {tappedVideoId === project.id ? "Stop" : "Play Video"}
                            </button>
                            <span className="hidden sm:inline-block rounded-full border border-white/25 bg-black/45 px-2.5 py-0.5 text-[10px] uppercase tracking-wider">
                              Theater View
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Project Details + Full Website Feature Breakdown Panel */}
                    <div
                      className={`flex flex-col justify-between p-5 sm:p-7 ${
                        isSingleFeatured
                          ? "lg:col-span-5 lg:border-l lg:border-[var(--border-subtle)]"
                          : "flex-1 pt-2"
                      }`}
                    >
                      <div>
                        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/25 bg-[var(--accent-primary)]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                            {project.featured && <Sparkles size={11} />}
                            {project.category}
                          </span>
                          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
                            {project.year}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                          {project.title}
                        </h3>

                        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                          Role: {project.role}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {project.description}
                        </p>

                        {/* Website Features Breakdown (highlighted smoothly on hover) */}
                        {project.features && project.features.length > 0 && (
                          <div
                            className={`mt-4 rounded-2xl border p-3.5 transition-all duration-300 ${
                              isHovered
                                ? "border-[var(--accent-primary)]/45 bg-[var(--accent-primary)]/[0.06] shadow-sm"
                                : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55"
                            }`}
                          >
                            <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                              <span>Website Features</span>
                              {isHovered && <span className="text-emerald-500 dark:text-emerald-400">Active Preview</span>}
                            </div>
                            <ul className="space-y-1.5">
                              {project.features.map((feat, fIdx) => (
                                <li
                                  key={fIdx}
                                  className="flex items-start gap-2 text-xs leading-snug text-[var(--text-secondary)]"
                                >
                                  <CheckCircle2
                                    size={13}
                                    className="mt-0.5 shrink-0 text-[var(--accent-primary)]"
                                  />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Confirmed Brand Tech Stack */}
                        <div className="mt-6">
                          <div className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                            Technology Stack
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => {
                              const brand = getTechBrand(tech);
                              const BrandIcon = brand.Icon;
                              return (
                                <span
                                  key={tech}
                                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                                >
                                  <BrandIcon size={15} />
                                  <span>{tech}</span>
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Primary Action Buttons */}
                      <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[0_10px_26px_rgba(232,93,42,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-secondary)]"
                          >
                            <span>Visit Live Site</span>
                            <ExternalLink size={14} />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => openModalPreview(project, "image")}
                          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)] cursor-pointer"
                        >
                          <Expand size={13} />
                          <span>Full Preview</span>
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                          >
                            <Code2 size={14} />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Secondary Walkthrough Strip */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-6 py-5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                  <FolderGit2 size={18} />
                </span>
                <div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    More Client Work &amp; Repositories
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Need to review additional full stack builds or DORLD (Private) Limited workflows? Request a walkthrough.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                >
                  <span>Request Walkthrough</span>
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </motion.div>
        )
      ) : (
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12">
          <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-10 sm:p-16 text-center flex flex-col items-center justify-center max-w-3xl mx-auto relative overflow-hidden shadow-[0_18px_50px_-20px_rgba(23,20,18,0.14)] dark:shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--accent-primary)]/15 to-[var(--accent-secondary)]/10 border border-[var(--accent-primary)]/25 flex items-center justify-center text-[var(--accent-primary)] mb-6 shadow-lg">
              <FolderGit2 size={30} />
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-3 tracking-tight">
              Project Showcase In Preparation
            </h3>

            <p className="text-sm sm:text-base text-[var(--text-muted)] font-light leading-relaxed max-w-lg mb-8">
              Currently leading full stack product delivery at DORLD (Private) Limited. Live project case studies and repositories will be published here directly — reach out anytime for a private walkthrough of recent work.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="#contact"
                className="px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--accent-primary)] text-[var(--primary-foreground)] hover:bg-[var(--accent-secondary)] transition-colors flex items-center gap-2 shadow-md"
              >
                <span>Request Project Walkthrough</span>
                <ArrowUpRight size={14} />
              </Link>
              <a
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--bg-elevated)] dark:bg-white/[0.04] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/50 transition-colors"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Full-Page Scrollable Screenshot Lightbox Modal */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/82 p-2.5 sm:p-6 md:p-8 backdrop-blur-sm sm:backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${previewProject.title} full screenshot preview`}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: SILK_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border-subtle)] px-4 py-3 sm:px-5 sm:py-4">
                <div>
                  <div className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                    {previewProject.title}
                  </div>
                  {previewProject.liveUrl && (
                    <a
                      href={previewProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-primary)] hover:underline"
                    >
                      <span>{previewProject.liveUrl}</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {previewProject.video && (
                    <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0.5 text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => setModalMode("video")}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors cursor-pointer ${
                          modalMode === "video"
                            ? "bg-[var(--accent-primary)] text-white"
                            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        <Play size={11} fill={modalMode === "video" ? "currentColor" : "none"} />
                        <span>Video</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalMode("image")}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors cursor-pointer ${
                          modalMode === "image"
                            ? "bg-[var(--accent-primary)] text-white"
                            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        <ImageIcon size={11} />
                        <span>Full Page</span>
                      </button>
                    </div>
                  )}

                  {previewProject.liveUrl && (
                    <a
                      href={previewProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-secondary)] transition-colors"
                    >
                      <span>Open Live Site</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setPreviewProject(null)}
                    aria-label="Close full preview"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>

              {/* Scrollable Video Theater / Full Page Capture */}
              <div className="flex-1 overflow-y-auto bg-[#0f0f0f] p-3 sm:p-6">
                {modalMode === "video" && previewProject.video ? (
                  <div className="mx-auto max-w-4xl space-y-4">
                    <video
                      src={previewProject.video}
                      poster={previewProject.image}
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full rounded-xl border border-white/10 shadow-2xl aspect-video bg-black"
                    />
                    {previewProject.features && previewProject.features.length > 0 && (
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 text-white">
                        <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                          Key Website Features &amp; Architecture
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {previewProject.features.map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-white/85">
                              <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[var(--accent-primary)]" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={previewProject.fullImage ?? previewProject.image}
                    alt={`${previewProject.title} full page view`}
                    className="mx-auto h-auto w-full max-w-4xl rounded-xl border border-white/10 shadow-2xl"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
