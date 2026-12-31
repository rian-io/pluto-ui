import type { ImgHTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";
import type { EditorialImageRenderer } from "./imageTypes";

export interface DetailPosterProps {
  src: string | null | undefined;
  alt: string;
  /** Absolutely positioned content on top of the image (badges, ...). */
  overlay?: ReactNode;
  className?: string;
  /** Extra classes for the image itself (hover effects, ...). */
  imageClassName?: string;
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"];
  decoding?: ImgHTMLAttributes<HTMLImageElement>["decoding"];
  fetchPriority?: ImgHTMLAttributes<HTMLImageElement>["fetchPriority"];
  /** Custom image renderer for apps with their own image optimizer (e.g. SmartImage). */
  renderImage?: EditorialImageRenderer;
}

/** Primary image of a detail page. Renders nothing when there is no source. */
export const DetailPoster = ({
  src,
  alt,
  overlay,
  className,
  imageClassName,
  loading = "eager",
  decoding = "sync",
  fetchPriority = "high",
  renderImage,
}: DetailPosterProps) => {
  if (!src) return null;

  const imgClass = cn(
    "w-full object-cover rounded-lg shadow-2xl border border-border",
    imageClassName,
  );

  return (
    <div className={cn("relative", className)}>
      {renderImage ? (
        renderImage({
          src,
          alt,
          className: imgClass,
          loading,
          decoding,
          fetchPriority,
        })
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          className={imgClass}
        />
      )}
      {overlay ? <div className="absolute top-3 right-3">{overlay}</div> : null}
    </div>
  );
};

export default DetailPoster;
