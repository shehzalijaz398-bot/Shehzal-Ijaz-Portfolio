import React from "react";
import { SectionHeadingProps } from "@/types";
import { cn } from "@/lib/utils";

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  subtitle,
  alignment = "left",
  className,
}) => {
  const alignClass = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  }[alignment];

  return (
    <div className={cn("flex flex-col space-y-3 mb-12 sm:mb-16", alignClass, className)}>
      {label && (
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)] bg-[var(--accent-primary)]/10 px-3 py-1 rounded-full border border-[var(--accent-primary)]/20 w-fit">
          {"// "}{label}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl font-light">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
