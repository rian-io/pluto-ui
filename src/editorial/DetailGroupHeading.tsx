import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export interface DetailGroupHeadingProps {
  children: ReactNode;
  className?: string;
}

/**
 * Heading for a group of content inside a detail section
 * (e.g. role-based groups of related entities). Domain-agnostic.
 */
export const DetailGroupHeading = ({
  children,
  className,
}: DetailGroupHeadingProps) => (
  <h3
    className={cn(
      "text-[11px] font-bold uppercase tracking-[0.18em] text-foreground/80",
      className,
    )}
  >
    {children}
  </h3>
);
