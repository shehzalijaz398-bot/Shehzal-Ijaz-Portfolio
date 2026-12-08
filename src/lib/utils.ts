import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges class names with tailwind-merge and clsx for conditional and conflict-free classes.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Format a number with leading zero if single digit
 */
export function formatIndex(index: number): string {
  return index < 10 ? `0${index}` : `${index}`;
}
