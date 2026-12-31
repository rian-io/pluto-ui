import { useId, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { detailEditorialTitleClassName } from "./detailPresentation";
import { cn } from "../utils/cn";

export interface DetailSectionProps {
  title?: string;
  /** Optional lucide-style icon rendered before the title. */
  icon?: LucideIcon;
  /** Overrides the heading classes (e.g. eyebrow-style sections). */
  titleClassName?: string;
  titleVariant?: "default" | "editorial";
  description?: ReactNode;
  /** Rendered at the end of the header row (counters, links, ...). */
  headerAside?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Titled content block of a detail page. Knows nothing about the content. */
export const DetailSection = ({
  title,
  icon: Icon,
  titleClassName,
  titleVariant = "default",
  description,
  headerAside,
  children,
  className,
}: DetailSectionProps) => {
  const headingId = useId();
  return (
    <section
      aria-labelledby={title ? headingId : undefined}
      className={cn("space-y-4", className)}
    >
      {(title || headerAside) && (
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-1">
            {title ? (
              <h2
                id={headingId}
                className={cn(
                  "flex items-center gap-2",
                  titleVariant === "editorial"
                    ? detailEditorialTitleClassName
                    : "text-lg font-semibold text-foreground",
                  titleClassName,
                )}
              >
                {Icon ? (
                  <Icon
                    size={18}
                    className="text-muted-foreground"
                    aria-hidden
                  />
                ) : null}
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="text-sm text-muted-foreground">{description}</p>
            ) : null}
          </div>
          {headerAside}
        </div>
      )}
      {children}
    </section>
  );
};
