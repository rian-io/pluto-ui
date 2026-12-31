import type { ReactNode } from "react";
import { Slot } from "@radix-ui/react-slot";
import { ArrowLeft } from "lucide-react";
import { cn } from "../utils/cn";

export interface DetailBackLinkProps {
  /** Text label displayed next to the back arrow (ignored when using asChild with custom children). */
  label?: string;
  /** Renders a native anchor element when provided. */
  href?: string;
  /** Click handler (renders a button when neither href nor asChild is set). */
  onClick?: () => void;
  /** Delegates rendering to the child element (e.g. a router Link component). */
  asChild?: boolean;
  /** Custom child element when using asChild, or custom inner content. */
  children?: ReactNode;
  className?: string;
}

const backLinkClassName =
  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/80 backdrop-blur-sm text-foreground text-sm font-medium hover:bg-card border border-border transition";

/** Return navigation control shared by detail pages. */
export const DetailBackLink = ({
  label,
  href,
  onClick,
  asChild = false,
  children,
  className,
}: DetailBackLinkProps) => {
  const classes = cn(backLinkClassName, className);

  if (asChild) {
    return (
      <Slot className={classes} onClick={onClick}>
        {children}
      </Slot>
    );
  }

  const content = (
    <>
      <ArrowLeft size={16} aria-hidden="true" />
      {children ?? label}
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  );
};

export default DetailBackLink;
