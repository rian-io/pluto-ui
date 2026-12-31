import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export interface DetailMetaGridProps {
  children: ReactNode;
  className?: string;
}

/** Responsive grid of labelled metadata entries. */
export const DetailMetaGrid = ({
  children,
  className,
}: DetailMetaGridProps) => (
  <dl
    className={cn(
      "grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 empty:hidden",
      className,
    )}
  >
    {children}
  </dl>
);

export interface DetailMetaItemProps {
  label: ReactNode;
  /**
   * Renders nothing when empty, so callers do not need conditionals —
   * unless `fallback` is provided, in which case it is shown muted.
   */
  children: ReactNode;
  /** Placeholder rendered (muted) when the value is absent, e.g. "—". */
  fallback?: ReactNode;
  className?: string;
}

export const DetailMetaItem = ({
  label,
  children,
  fallback,
  className,
}: DetailMetaItemProps) => {
  const isEmpty =
    children === null ||
    children === undefined ||
    children === false ||
    children === "";
  if (isEmpty && fallback === undefined) return null;
  return (
    <div className={cn("min-w-0 space-y-1", className)}>
      <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </dt>
      <dd
        className={cn(
          "text-sm font-medium wrap-break-word",
          isEmpty ? "text-muted-foreground" : "text-foreground",
        )}
      >
        {isEmpty ? fallback : children}
      </dd>
    </div>
  );
};
