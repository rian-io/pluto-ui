import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export interface DetailTitleProps {
  title: string;
  /** Secondary name (native title, real name, legal name, ...). */
  subtitle?: ReactNode;
  /** Heading id, useful to label the surrounding region. */
  id?: string;
  className?: string;
}

/** Headline block of a detail page. Always renders the single page H1. */
export const DetailTitle = ({
  title,
  subtitle,
  id,
  className,
}: DetailTitleProps) => (
  <div className={cn("space-y-1", className)}>
    <h1
      id={id}
      className="text-2xl md:text-3xl font-bold text-foreground tracking-tight leading-tight"
    >
      {title}
    </h1>
    {subtitle ? (
      <p className="text-xl text-primary font-medium tracking-wide">
        {subtitle}
      </p>
    ) : null}
  </div>
);
