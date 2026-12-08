"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FolderGit2,
  X,
  Wrench,
} from "lucide-react";
import type { ServiceItem } from "@/types";
import { experiences, projects } from "@/data/portfolio";
import { getTechBrand } from "@/components/common/TechBrandIcons";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

interface CapabilityExplorerPanelProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectService: (id: string) => void;
  allServices: ServiceItem[];
}

export const CapabilityExplorerPanel: React.FC<CapabilityExplorerPanelProps> = ({
  service,
  onClose,
  onSelectService,
  allServices,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [service, onClose]);

  const matchingProjects = service
    ? projects.filter((proj) =>
        proj.technologies.some((tech) =>
          service.techStack.some(
            (stackTech) => stackTech.toLowerCase() === tech.toLowerCase()
          )
        )
      )
    : [];

  const currentRole = experiences[0];
  const accent = service?.accentColor ?? "var(--accent-primary)";

  return (
    <AnimatePresence mode="wait">
      {service && (
        <motion.div
          key={service.id}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.985 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-8 overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 p-6 sm:p-9 backdrop-blur-2xl shadow-[0_26px_70px_-20px_rgba(23,20,18,0.22)] dark:shadow-[0_32px_84px_rgba(0,0,0,0.65)]"
        >
          {/* Accent top border beam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px]"
            style={{
              background: `linear-gradient(90deg, transparent, ${accent}, var(--accent-secondary), transparent)`,
            }}
          />

          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full blur-[95px] opacity-25"
            style={{ backgroundColor: accent }}
          />

          {/* Header Bar */}
          <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs font-bold tracking-wider"
                  style={{ color: accent }}
                >
                  CAPABILITY {service.number}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Interactive Capability Explorer
                </span>
              </div>
              <h3 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-[var(--text-primary)]">
                {service.title}
              </h3>
              <p className="mt-2.5 max-w-3xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {service.fullDescription}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close capability details"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Grid */}
          <div className="relative z-10 mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Practical Applications + Deliverables */}
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
                <Wrench size={14} style={{ color: accent }} />
                <span>Practical Applications</span>
              </div>
              <ul className="space-y-2.5">
                {(service.applications ?? service.deliverables).map((app) => (
                  <li
                    key={app}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-primary)]"
                  >
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0" style={{ color: accent }} />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Confirmed Technologies */}
            <div className="space-y-4 lg:col-span-4">
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Related Technologies
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {service.techStack.map((tech) => {
                  const brand = getTechBrand(tech);
                  const BrandIcon = brand.Icon;
                  return (
                    <div
                      key={tech}
                      className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 px-3.5 py-2.5 transition-colors hover:border-[var(--border-strong)]"
                    >
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface)]"
                        style={{ boxShadow: `inset 0 0 0 1px ${brand.color}35` }}
                      >
                        <BrandIcon size={18} />
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {tech}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Portfolio Context & Action */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-5 lg:col-span-3">
              {matchingProjects.length > 0 ? (
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    <FolderGit2 size={14} style={{ color: accent }} />
                    <span>Portfolio Projects</span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {matchingProjects.map((project) => (
                      <li key={project.id}>
                        <Link
                          href="#projects"
                          className="block rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]/40 hover:text-[var(--accent-primary)]"
                        >
                          {project.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    <Briefcase size={14} style={{ color: accent }} />
                    <span>Applied Experience</span>
                  </div>
                  {currentRole && (
                    <div className="mt-3 space-y-1.5">
                      <div className="text-sm font-bold text-[var(--text-primary)]">
                        {currentRole.role}
                      </div>
                      <div className="text-xs font-mono text-[var(--accent-primary)]">
                        {currentRole.company} · {currentRole.period}
                      </div>
                      <p className="pt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        Applied daily in real-world full-stack development, CMS delivery, and team coordination.
                      </p>
                    </div>
                  )}
                  <Link
                    href="#projects"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
                  >
                    <FolderGit2 size={13} />
                    <span>View Selected Works Section</span>
                  </Link>
                </div>
              )}

              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              >
                <span>Inquire About This</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Quick Switcher Footer */}
          <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
            <span className="mr-2 text-[11px] font-mono uppercase tracking-[0.15em] text-[var(--text-muted)]">
              Switch Capability:
            </span>
            {allServices.map((item) => {
              const active = item.id === service.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectService(item.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-mono transition-all ${
                    active
                      ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] font-bold text-[var(--accent-primary)]"
                      : "border-[var(--border-subtle)] bg-transparent text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.number}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
