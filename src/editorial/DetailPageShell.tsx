import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export interface DetailPageShellProps {
  /** Optional slot rendered above the main surface (e.g. a back link). */
  toolbar?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Root layout of any detail page: page background, vertical rhythm and the
 * centered container. Domain agnostic — it knows nothing about the entity.
 */
export const DetailPageShell = ({
  toolbar,
  children,
  className,
}: DetailPageShellProps) => (
  <div
    className={cn(
      "min-h-screen bg-background pt-4 pb-6 md:pt-4 md:pb-10 px-4",
      className,
    )}
  >
    <div className="max-w-5xl mx-auto">
      {toolbar ? <div className="mb-4">{toolbar}</div> : null}
      {children}
    </div>
  </div>
);
