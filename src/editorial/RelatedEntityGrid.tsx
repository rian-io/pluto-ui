import type { ImgHTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";
import type { EditorialImageRenderer } from "./imageTypes";

export interface RelatedEntityGridProps {
  children: ReactNode;
  className?: string;
}

/**
 * Responsive grid for related entities on detail pages.
 * Renders nothing when empty so callers can pair it with a fallback state.
 */
export const RelatedEntityGrid = ({
  children,
  className,
}: RelatedEntityGridProps) => (
  <div
    className={cn(
      "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4",
      className,
    )}
  >
    {children}
  </div>
);

export interface RelatedEntityLinkRenderProps {
  href: string;
  className: string;
  children: ReactNode;
}

export interface RelatedEntityCardProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  imageAlt?: string;
  /** Optional link target; renders as an anchor or via renderLink when provided. */
  href?: string;
  /** Custom link renderer for SPA routers (TanStack Router, Next.js, React Router). */
  renderLink?: (props: RelatedEntityLinkRenderProps) => ReactNode;
  /** Custom image renderer for apps with their own image optimizer (e.g. SmartImage). */
  renderImage?: EditorialImageRenderer;
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"];
  decoding?: ImgHTMLAttributes<HTMLImageElement>["decoding"];
  fetchPriority?: ImgHTMLAttributes<HTMLImageElement>["fetchPriority"];
  /** Aspect ratio utility class for the media frame. */
  mediaClassName?: string;
  className?: string;
}

/**
 * Card for a single related entity (person, couple, company, ...).
 * Shows the title as a textual placeholder when no image is available.
 * Contains no domain or router knowledge: callers decide what title/subtitle and links mean.
 */
export const RelatedEntityCard = ({
  title,
  subtitle,
  imageUrl,
  imageAlt,
  href,
  renderLink,
  renderImage,
  loading = "lazy",
  decoding = "async",
  fetchPriority,
  mediaClassName,
  className,
}: RelatedEntityCardProps) => {
  const imgAlt = imageAlt ?? title;
  const imgClass = "w-full h-full object-cover";

  const media = (
    <div
      className={cn(
        "w-full aspect-3/4 rounded-lg overflow-hidden border border-border bg-muted shadow-xs",
        mediaClassName,
      )}
    >
      {imageUrl ? (
        renderImage ? (
          renderImage({
            src: imageUrl,
            alt: imgAlt,
            className: imgClass,
            loading,
            decoding,
            fetchPriority,
          })
        ) : (
          <img
            src={imageUrl}
            alt={imgAlt}
            loading={loading}
            decoding={decoding}
            fetchPriority={fetchPriority}
            className={imgClass}
          />
        )
      ) : (
        <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs text-center px-2">
          {title}
        </div>
      )}
    </div>
  );

  const body = (
    <>
      {media}
      <p className="mt-2 text-sm font-semibold text-foreground line-clamp-2 leading-tight">
        {title}
      </p>
      {subtitle && (
        <p className="text-xs text-muted-foreground line-clamp-2 leading-tight mt-0.5">
          {subtitle}
        </p>
      )}
    </>
  );

  const baseClass = cn("flex flex-col items-center text-center", className);

  if (href) {
    const linkClass = cn(baseClass, "group transition-opacity hover:opacity-90");
    if (renderLink) {
      return <>{renderLink({ href, className: linkClass, children: body })}</>;
    }
    return (
      <a href={href} className={linkClass}>
        {body}
      </a>
    );
  }

  return <div className={baseClass}>{body}</div>;
};

export default RelatedEntityGrid;
