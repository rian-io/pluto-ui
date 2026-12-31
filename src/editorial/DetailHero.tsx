import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export interface DetailHeroProps {
  /** Main image slot. Omit for entities without a primary image. */
  media?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Identification area of a detail page: optional media column plus a free-form
 * content column composed by each entity (title, meta, actions, ...).
 */
export const DetailHero = ({ media, children, className }: DetailHeroProps) => (
  <section
    className={cn(
      "flex flex-col md:flex-row gap-8 lg:gap-12 w-full",
      className,
    )}
  >
    {media ? <div className="w-full md:w-72 shrink-0">{media}</div> : null}
    <div className="grow space-y-6 min-w-0">{children}</div>
  </section>
);
