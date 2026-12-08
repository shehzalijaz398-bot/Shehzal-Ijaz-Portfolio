"use client";

import React, { useMemo } from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlight?: boolean;
}

const ScrubWord: React.FC<WordProps> = ({ word, progress, range, highlight }) => {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const y = useTransform(progress, range, [4, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block mr-[0.28em] transition-colors ${
        highlight ? "text-[var(--accent-primary)] font-medium" : ""
      }`}
    >
      {word}
    </motion.span>
  );
};

interface ScrubbedStoryTextProps {
  paragraphs: string[];
  progress: MotionValue<number>;
}

const HIGHLIGHT_KEYWORDS = new Set([
  "Full",
  "Stack",
  "AI-Native",
  "Engineer",
  "scalable,",
  "high-performance",
  "DORLD",
  "(Private)",
  "Limited,",
  "Team",
  "Lead",
  "AI-powered",
]);

/**
 * Renders multi-paragraph copy whose words illuminate smoothly word-by-word
 * as the visitor scrolls through the About section.
 */
export const ScrubbedStoryText: React.FC<ScrubbedStoryTextProps> = ({
  paragraphs,
  progress,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const indexedParagraphs = useMemo(() => {
    const split = paragraphs.map((p) => p.split(/\s+/).filter(Boolean));
    const totalWords = Math.max(
      1,
      split.reduce((acc, arr) => acc + arr.length, 0)
    );

    const offsets = split.reduce<number[]>((acc, arr, i) => {
      acc.push(i === 0 ? 0 : acc[i - 1] + split[i - 1].length);
      return acc;
    }, []);

    return split.map((words, pIdx) =>
      words.map((word, wIdx) => {
        const globalIdx = offsets[pIdx] + wIdx;
        const start = 0.04 + (globalIdx / totalWords) * 0.56;
        const end = Math.min(0.85, start + 0.055);
        return {
          word,
          range: [start, end] as [number, number],
          highlight: HIGHLIGHT_KEYWORDS.has(word),
        };
      })
    );
  }, [paragraphs]);

  if (prefersReducedMotion) {
    return (
      <div className="space-y-5 text-[var(--text-secondary)] leading-relaxed text-base sm:text-lg">
        {paragraphs.map((p, idx) => (
          <p key={idx} className={idx === 0 ? "text-[var(--text-primary)] font-normal" : "font-light"}>
            {p}
          </p>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5 leading-relaxed text-base sm:text-lg">
      {indexedParagraphs.map((words, pIdx) => (
        <p
          key={pIdx}
          className={
            pIdx === 0
              ? "text-[var(--text-primary)] font-normal"
              : "text-[var(--text-secondary)] font-light"
          }
        >
          {words.map((item, wIdx) => (
            <ScrubWord
              key={`${pIdx}-${wIdx}`}
              word={item.word}
              progress={progress}
              range={item.range}
              highlight={item.highlight}
            />
          ))}
        </p>
      ))}
    </div>
  );
};

export default ScrubbedStoryText;
