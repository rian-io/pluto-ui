import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export interface DetailSurfaceProps {
  children: ReactNode;
  className?: string;
  /** Inner padding + spacing between composed blocks. */
  contentClassName?: string;
}

/** Main card surface holding the composed content of a detail page. */
export const DetailSurface = ({
  children,
  className,
  contentClassName,
}: DetailSurfaceProps) => (
  <div
    className={cn(
      "bg-card rounded-3xl border border-border shadow-xl",
      className,
    )}
  >
    <div className={cn("p-6 md:p-10 space-y-8", contentClassName)}>
      {children}
    </div>
  </div>
);
