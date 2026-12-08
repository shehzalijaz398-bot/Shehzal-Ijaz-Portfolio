"use client";

import { useEffect, useState } from "react";

export interface ScrollPosition {
  scrollY: number;
  scrollX: number;
  isScrolled: boolean;
  direction: "up" | "down" | null;
}

export function useScrollPosition(threshold = 50): ScrollPosition {
  const [scrollPosition, setScrollPosition] = useState<ScrollPosition>({
    scrollY: 0,
    scrollX: 0,
    isScrolled: false,
    direction: null,
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const currentScrollX = window.scrollX;
      const isScrolled = currentScrollY > threshold;
      const direction = currentScrollY > lastScrollY ? "down" : currentScrollY < lastScrollY ? "up" : null;

      lastScrollY = currentScrollY;

      setScrollPosition({
        scrollY: currentScrollY,
        scrollX: currentScrollX,
        isScrolled,
        direction,
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [threshold]);

  return scrollPosition;
}
