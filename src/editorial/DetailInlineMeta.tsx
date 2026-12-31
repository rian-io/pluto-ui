import { Fragment, type ReactNode } from "react";
import { cn } from "../utils/cn";

export interface DetailInlineMetaProps {
  /** Each entry is rendered separated by a bullet. Falsy entries are skipped. */
  items: ReactNode[];
  className?: string;
}

/** Secondary information rendered as an inline, bullet-separated line. */
export const DetailInlineMeta = ({
  items,
  className,
}: DetailInlineMetaProps) => {
  const visible = items.filter(Boolean);
  if (visible.length === 0) return null;
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {visible.map((item, index) => (
        <Fragment key={index}>
          {index > 0 ? (
            <span aria-hidden="true" className="text-muted-foreground/50">
              •
            </span>
          ) : null}
          <span className="text-muted-foreground text-sm font-medium">
            {item}
          </span>
        </Fragment>
      ))}
    </div>
  );
};
