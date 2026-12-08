"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Image as ImageIcon } from "lucide-react";
import type { InternshipOfferItem } from "@/types";
import { usePerformanceTier } from "@/hooks/use-performance-tier";
import { SILK_EASE } from "@/components/common/MotionPrimitives";
import {
  PurposeAnchor,
  PurposeIconTrigger,
} from "@/components/ui/purpose-button";

interface OfferDocumentModalProps {
  offer: InternshipOfferItem | null;
  onClose: () => void;
}

const MIN_ZOOM = 50;
const MAX_ZOOM = 250;
const ZOOM_STEP = 25;

export const OfferDocumentModal: React.FC<OfferDocumentModalProps> = ({
  offer,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {offer && <OfferModalContent key={offer.id} offer={offer} onClose={onClose} />}
    </AnimatePresence>
  );
};

const OfferModalContent: React.FC<{
  offer: InternshipOfferItem;
  onClose: () => void;
}> = ({ offer, onClose }) => {
  const { prefersReducedMotion } = usePerformanceTier();
  const [zoom, setZoom] = useState<number>(100);
  const [pdfViewMode, setPdfViewMode] = useState<"reader" | "native">("reader");

  // Escape key & body scroll lock
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP));
      if (e.key === "-") setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP));
      if (e.key === "0") setZoom(100);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      key="offer-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      className="fixed inset-0 z-[10020] flex items-center justify-center bg-black/82 p-2 sm:p-5 lg:p-8 backdrop-blur-sm sm:backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-modal-title"
    >
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, scale: 0.96, y: 16 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.96, y: 10 }
        }
        transition={{ duration: 0.26, ease: SILK_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
      >
            {/* Top Modal Header + Controls */}
            <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: `${offer.accentColor}1a`,
                        color: offer.accentColor,
                        border: `1px solid ${offer.accentColor}45`,
                      }}
                    >
                      {offer.documentType === "pdf" ? (
                        <FileText size={11} />
                      ) : (
                        <ImageIcon size={11} />
                      )}
                      Original {offer.documentType.toUpperCase()} Offer Letter
                    </span>
                    {offer.referenceId && (
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {offer.referenceLabel}: {offer.referenceId}
                      </span>
                    )}
                  </div>

                  <h3
                    id="offer-modal-title"
                    className="truncate text-base sm:text-lg font-extrabold tracking-tight text-[var(--text-primary)]"
                  >
                    {offer.company} — {offer.position}
                  </h3>
                </div>

                <PurposeIconTrigger
                  type="button"
                  purpose="close"
                  iconSize={17}
                  onClick={onClose}
                  aria-label="Close offer letter viewer"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
                />
              </div>

              {/* Interactive Toolbar: Zoom + View Mode + Download + Open External */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Zoom Controls (active in Page Reader & Image view) */}
                  {(offer.documentType === "image" || pdfViewMode === "reader") && (
                    <div
                      role="group"
                      aria-label="Document zoom controls"
                      className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1"
                    >
                      <PurposeIconTrigger
                        type="button"
                        purpose="zoom-out"
                        iconSize={14}
                        onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP))}
                        disabled={zoom <= MIN_ZOOM}
                        aria-label="Zoom out"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-surface)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                      />
                      <span className="min-w-[46px] text-center font-mono text-xs font-semibold text-[var(--text-primary)]">
                        {zoom}%
                      </span>
                      <PurposeIconTrigger
                        type="button"
                        purpose="zoom-in"
                        iconSize={14}
                        onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP))}
                        disabled={zoom >= MAX_ZOOM}
                        aria-label="Zoom in"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-surface)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                      />
                      <PurposeIconTrigger
                        type="button"
                        purpose="reset"
                        iconSize={13}
                        onClick={() => setZoom(100)}
                        disabled={zoom === 100}
                        aria-label="Reset zoom to 100%"
                        title="Reset zoom"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                      />
                    </div>
                  )}

                  {/* PDF Reader Mode Switcher */}
                  {offer.documentType === "pdf" && (
                    <div
                      role="group"
                      aria-label="PDF display mode"
                      className="inline-flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 text-xs font-semibold"
                    >
                      <button
                        type="button"
                        onClick={() => setPdfViewMode("reader")}
                        className={`rounded-lg px-2.5 py-1 transition-colors cursor-pointer ${
                          pdfViewMode === "reader"
                            ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
                            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        Zoom Reader
                      </button>
                      <button
                        type="button"
                        onClick={() => setPdfViewMode("native")}
                        className={`rounded-lg px-2.5 py-1 transition-colors cursor-pointer ${
                          pdfViewMode === "native"
                            ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
                            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        PDF Embed
                      </button>
                    </div>
                  )}
                </div>

                {/* Action Buttons: Open Tab & Download Original */}
                <div className="flex flex-wrap items-center gap-2">
                  <PurposeAnchor
                    purpose="open"
                    iconSize={13}
                    href={offer.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
                  >
                    <span className="hidden sm:inline">Open Original</span>
                  </PurposeAnchor>

                  <PurposeAnchor
                    purpose="download"
                    iconSize={13}
                    href={offer.documentUrl}
                    download={offer.downloadFilename}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:-translate-y-0.5 hover:bg-[var(--accent-secondary)] hover:shadow-md"
                  >
                    <span>Download</span>
                  </PurposeAnchor>
                </div>
              </div>
            </div>

            {/* Scrollable & Zoomable Original Document Viewport */}
            <div className="relative flex-1 overflow-auto bg-[#121316] p-3 sm:p-6">
              {offer.documentType === "pdf" && pdfViewMode === "native" ? (
                <iframe
                  src={`${offer.documentUrl}#view=FitH`}
                  title={`${offer.company} ${offer.position} Original Offer Letter PDF`}
                  className="mx-auto h-full min-h-[60svh] w-full max-w-4xl rounded-xl border border-white/10 bg-white shadow-2xl"
                />
              ) : (
                <div className="flex min-h-full items-start justify-center">
                  <div
                    className="transition-[width] duration-200 ease-out"
                    style={{
                      width: `${Math.round((zoom / 100) * 760)}px`,
                      maxWidth: zoom <= 100 ? "100%" : "none",
                      minWidth: zoom < 100 ? "auto" : undefined,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={offer.previewImageUrl}
                      alt={`${offer.company} - ${offer.position} original internship offer letter`}
                      className="block h-auto w-full rounded-xl border border-white/15 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Verification Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-4 py-2.5 text-[11px] font-mono text-[var(--text-muted)] sm:px-6">
              <span>Issued: {offer.issueDate}</span>
              <span>
                {offer.duration}
                {offer.workMode ? ` · ${offer.workMode}` : ""}
              </span>
              {offer.signatory && <span className="truncate">{offer.signatory}</span>}
            </div>
      </motion.div>
    </motion.div>
  );
};

export default OfferDocumentModal;
