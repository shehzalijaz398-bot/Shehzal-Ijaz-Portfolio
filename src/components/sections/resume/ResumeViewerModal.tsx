"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Download,
  ExternalLink,
  FileText,
  Loader2,
} from "lucide-react";
import type { ResumeDocumentData } from "@/data/portfolio";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { SILK_EASE } from "@/components/common/MotionPrimitives";
import {
  PurposeAnchor,
  PurposeIconTrigger,
} from "@/components/ui/purpose-button";

interface ResumeViewerModalProps {
  isOpen: boolean;
  resume: ResumeDocumentData;
  onClose: () => void;
}

const MIN_ZOOM = 50;
const MAX_ZOOM = 250;
const ZOOM_STEP = 25;

export const ResumeViewerModal: React.FC<ResumeViewerModalProps> = ({
  isOpen,
  resume,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <ResumeModalContent key="resume-viewer-open" resume={resume} onClose={onClose} />
      )}
    </AnimatePresence>
  );
};

const ResumeModalContent: React.FC<{
  resume: ResumeDocumentData;
  onClose: () => void;
}> = ({ resume, onClose }) => {
  const { prefersReducedMotion } = usePerformanceTier();
  const [zoom, setZoom] = useState<number>(100);
  const [viewMode, setViewMode] = useState<"reader" | "native">("reader");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if ((event.key === "+" || event.key === "=") && viewMode === "reader") {
        event.preventDefault();
        setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP));
      } else if (event.key === "-" && viewMode === "reader") {
        event.preventDefault();
        setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP));
      } else if (event.key === "0" && viewMode === "reader") {
        event.preventDefault();
        setZoom(100);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, viewMode]);

  // Safety timeout for browsers whose native PDF <iframe /> doesn't reliably emit onLoad
  useEffect(() => {
    if (!isLoading) return;
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [isLoading, viewMode]);

  const handleModeChange = (nextMode: "reader" | "native") => {
    if (nextMode === viewMode) return;
    setHasError(false);
    setIsLoading(true);
    setViewMode(nextMode);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.12 : 0.25 }}
      className="fixed inset-0 z-[10000] flex items-center justify-center p-2.5 sm:p-5 bg-[#080808]/88 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={
          prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 18 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: prefersReducedMotion ? 0.12 : 0.34, ease: SILK_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col w-full max-w-5xl h-[92svh] sm:h-[90vh] rounded-2xl sm:rounded-3xl bg-[#11100F] border border-white/12 shadow-[0_32px_90px_rgba(0,0,0,0.75)] overflow-hidden text-[#ECE8E3]"
      >
        {/* Subtle Gold Accent Hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-[#C89B3C] via-[#E5BE67] to-[#D4A753]"
        />

        {/* Modal Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 border-b border-white/10 bg-[#141311]/95">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C89B3C]/15 border border-[#C89B3C]/35 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#E5BE67]">
                <FileText size={11} />
                Original PDF · {resume.pageCount}{" "}
                {resume.pageCount === 1 ? "Page" : "Pages"}
              </span>
              <span className="text-[11px] font-mono text-white/55 hidden sm:inline">
                {resume.fileSizeLabel} · {resume.downloadFilename}
              </span>
            </div>
            <h3
              id="resume-modal-title"
              className="text-base sm:text-lg font-display font-bold text-white truncate"
            >
              {resume.fullName} — {resume.headline} CV
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <PurposeAnchor
              purpose="download"
              iconSize={14}
              href={resume.pdfUrl}
              download={resume.downloadFilename}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#C89B3C] via-[#DFB75C] to-[#C89B3C] px-3.5 py-2 text-xs font-semibold text-[#171412] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(200,155,60,0.4)] active:scale-95"
            >
              <span className="hidden sm:inline">Download CV</span>
              <span className="sm:hidden">Save</span>
            </PurposeAnchor>

            <PurposeAnchor
              purpose="open"
              iconSize={14}
              href={resume.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/8 hover:bg-white/14 border border-white/12 px-3 py-2 text-xs font-medium text-white/90 hover:-translate-y-0.5"
              title="Open Original PDF in New Tab"
            >
              <span className="hidden md:inline">Open PDF</span>
            </PurposeAnchor>

            <PurposeIconTrigger
              type="button"
              purpose="close"
              iconSize={17}
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/8 hover:bg-rose-500/20 hover:border-rose-400/40 border border-white/12 text-white/80 hover:text-white cursor-pointer"
            />
          </div>
        </div>

        {/* Viewer Controls Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6 bg-[#181614] border-b border-white/8">
          <div className="flex items-center gap-1.5">
            <PurposeIconTrigger
              type="button"
              purpose="reader"
              iconSize={13}
              onClick={() => handleModeChange("reader")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                viewMode === "reader"
                  ? "bg-white text-[#171412] shadow-sm"
                  : "bg-white/6 text-white/75 hover:bg-white/12"
              }`}
            >
              Zoom Reader
            </PurposeIconTrigger>
            <PurposeIconTrigger
              type="button"
              purpose="pdf"
              iconSize={13}
              onClick={() => handleModeChange("native")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                viewMode === "native"
                  ? "bg-white text-[#171412] shadow-sm"
                  : "bg-white/6 text-white/75 hover:bg-white/12"
              }`}
            >
              Native PDF Embed
            </PurposeIconTrigger>
          </div>

          {viewMode === "reader" ? (
            <div className="flex items-center gap-1 sm:gap-1.5">
              <PurposeIconTrigger
                type="button"
                purpose="zoom-out"
                iconSize={15}
                onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP))}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Zoom out"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/8 hover:bg-white/14 disabled:opacity-35 text-white cursor-pointer"
              />
              <span
                aria-live="polite"
                className="min-w-[3.4rem] text-center text-xs font-mono font-semibold text-white/90"
              >
                {zoom}%
              </span>
              <PurposeIconTrigger
                type="button"
                purpose="zoom-in"
                iconSize={15}
                onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP))}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Zoom in"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/8 hover:bg-white/14 disabled:opacity-35 text-white cursor-pointer"
              />
              <PurposeIconTrigger
                type="button"
                purpose="reset"
                iconSize={13}
                onClick={() => setZoom(100)}
                aria-label="Reset zoom to 100%"
                title="Reset zoom (100%)"
                className="inline-flex items-center gap-1 rounded-lg bg-white/6 hover:bg-white/12 px-2.5 h-8 text-xs font-mono text-white/80 ml-1 cursor-pointer"
              >
                <span className="hidden sm:inline">Reset</span>
              </PurposeIconTrigger>
            </div>
          ) : (
            <span className="text-[11px] font-mono text-white/55">
              Native Browser PDF Viewer
            </span>
          )}
        </div>

        {/* Scrollable Document Canvas */}
        <div className="relative flex-1 overflow-auto bg-[#0B0A09] p-3 sm:p-6">
          {/* Loading Overlay */}
          {isLoading && !hasError && (
            <div
              aria-live="polite"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#0B0A09]/85 backdrop-blur-sm"
            >
              <Loader2 size={28} className="animate-spin text-[#C89B3C]" />
              <p className="text-xs sm:text-sm font-mono text-white/75 tracking-wide">
                Loading CV document...
              </p>
            </div>
          )}

          {/* Error Recovery Fallback */}
          {hasError ? (
            <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center px-6 py-10 rounded-2xl border border-white/10 bg-[#141311]">
              <div className="w-12 h-12 rounded-2xl bg-[#C89B3C]/15 border border-[#C89B3C]/30 flex items-center justify-center text-[#E5BE67] mb-4">
                <AlertCircle size={24} />
              </div>
              <h4 className="text-base sm:text-lg font-display font-semibold text-white mb-2">
                Inline PDF Preview Unavailable Here
              </h4>
              <p className="text-sm text-white/65 max-w-md mb-6">
                Your browser or current viewport could not load the inline preview. You can still download or open the original PDF directly.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={resume.pdfUrl}
                  download={resume.downloadFilename}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C89B3C] hover:bg-[#D7AB4E] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#171412] transition-colors"
                >
                  <Download size={15} />
                  Download {resume.downloadFilename}
                </a>
                <a
                  href={resume.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/16 border border-white/15 px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
                >
                  <ExternalLink size={15} />
                  Open PDF in New Tab
                </a>
              </div>
            </div>
          ) : viewMode === "native" ? (
            <div className="w-full h-full min-h-[68vh] rounded-xl overflow-hidden border border-white/10 bg-white shadow-2xl">
              <iframe
                src={`${resume.pdfUrl}#view=FitH`}
                title={`${resume.fullName} Resume PDF`}
                onLoad={() => setIsLoading(false)}
                onError={() => {
                  setIsLoading(false);
                  setHasError(true);
                }}
                className="w-full h-full min-h-[68vh]"
              />
            </div>
          ) : (
            <div className="min-h-full flex flex-col items-center gap-6">
              {resume.pages.map((page) => (
                <div
                  key={page.pageNumber}
                  style={{ width: `${zoom}%`, maxWidth: zoom <= 100 ? "820px" : "none" }}
                  className="transition-[width] duration-200 ease-out"
                >
                  <div className="rounded-xl overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.65)] ring-1 ring-white/12 bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={page.imageUrl}
                      alt={`${resume.fullName} CV — Page ${page.pageNumber}`}
                      width={page.width}
                      height={page.height}
                      onLoad={() => setIsLoading(false)}
                      onError={() => {
                        setIsLoading(false);
                        setHasError(true);
                      }}
                      className="w-full h-auto block select-none"
                    />
                  </div>
                  {resume.pageCount > 1 && (
                    <p className="mt-2 text-center text-[11px] font-mono text-white/45">
                      Page {page.pageNumber} of {resume.pageCount}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Details Footer Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6 border-t border-white/10 bg-[#141311] text-[11px] text-white/65">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              Name: <strong className="text-white/90 font-medium">{resume.fullName}</strong>
            </span>
            <span>
              Role: <strong className="text-white/90 font-medium">{resume.headline}</strong>
            </span>
            <span className="hidden sm:inline">
              Location:{" "}
              <strong className="text-white/90 font-medium">
                {resume.contact.location}
              </strong>
            </span>
          </div>
          <span className="font-mono text-white/45 hidden md:inline">
            Shortcuts: + / - to zoom · 0 reset · Esc close
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};
