import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export interface DetailChipListProps {
  children: ReactNode;
  /** Accessible name for the list (e.g. "Genres"). */
  label?: string;
  className?: string;
}

/** Wrapper for a wrapping list of badges/chips. */
export const DetailChipList = ({
  children,
  label,
  className,
}: DetailChipListProps) => (
  <ul
    aria-label={label}
    className={cn("flex flex-wrap gap-2 list-none p-0 m-0", className)}
  >
    {children}
  </ul>
);

export interface DetailChipProps {
  children: ReactNode;
  className?: string;
}

export const DetailChip = ({ children, className }: DetailChipProps) => (
  <li
    className={cn(
      "px-3 py-1 bg-muted border border-border rounded-full text-xs text-foreground",
      className,
    )}
  >
    {children}
  </li>
);
