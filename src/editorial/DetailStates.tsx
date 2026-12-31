import type { ReactNode } from "react";
import { cn } from "../utils/cn";

const centered =
  "min-h-screen bg-background flex items-center justify-center px-4";

export interface DetailLoadingStateProps {
  /** Accessible loading label. Defaults to `"Loading..."`. */
  label?: string;
  className?: string;
}

/** Full page loading placeholder for a detail route. */
export const DetailLoadingState = ({
  label = "Loading...",
  className,
}: DetailLoadingStateProps) => (
  <div className={cn(centered, className)} role="status" aria-live="polite">
    <div className="animate-pulse text-muted-foreground">{label}</div>
  </div>
);

export interface DetailMessageStateProps {
  title: string;
  description?: ReactNode;
  /** Optional recovery action (back home, retry, ...). */
  action?: ReactNode;
  className?: string;
}

/** Full page state used when the entity does not exist / has no data. */
export const DetailEmptyState = ({
  title,
  description,
  action,
  className,
}: DetailMessageStateProps) => (
  <div className={cn(centered, className)}>
    <div className="text-center space-y-2">
      <p className="text-lg font-medium text-foreground">{title}</p>
      {description ? (
        <p className="text-sm text-muted-foreground">{description}</p>
      ) : null}
      {action ? <div className="pt-2">{action}</div> : null}
    </div>
  </div>
);

/** Full page state used when loading the entity failed. */
export const DetailErrorState = ({
  title,
  description,
  action,
  className,
}: DetailMessageStateProps) => (
  <div className={cn(centered, className)} role="alert">
    <div className="text-center space-y-2">
      <p className="text-lg font-medium text-destructive">{title}</p>
      {description ? (
        <p className="text-sm text-muted-foreground">{description}</p>
      ) : null}
      {action ? <div className="pt-2">{action}</div> : null}
    </div>
  </div>
);

export interface DetailSectionFallbackProps {
  message: string;
  className?: string;
}

/** Inline placeholder for a section without content. */
export const DetailSectionFallback = ({
  message,
  className,
}: DetailSectionFallbackProps) => (
  <p className={cn("text-sm text-muted-foreground", className)}>{message}</p>
);
