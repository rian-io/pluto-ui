import type { ImgHTMLAttributes } from "react";
import { cn } from "../utils/cn";
import type { EditorialImageRenderer } from "./imageTypes";

export interface DetailLogoProps {
  src: string | null | undefined;
  alt: string;
  className?: string;
  imageClassName?: string;
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"];
  decoding?: ImgHTMLAttributes<HTMLImageElement>["decoding"];
  fetchPriority?: ImgHTMLAttributes<HTMLImageElement>["fetchPriority"];
  /** Custom image renderer for apps with their own image optimizer (e.g. SmartImage). */
  renderImage?: EditorialImageRenderer;
}

export const DetailLogo = ({
  src,
  alt,
  className,
  imageClassName,
  loading = "eager",
  decoding = "sync",
  fetchPriority = "high",
  renderImage,
}: DetailLogoProps) => {
  if (!src) return null;

  const imgClass = cn(
    "max-h-full max-w-full rounded-lg object-contain",
    imageClassName,
  );

  return (
    <div
      className={cn(
        "relative mx-auto flex h-48 w-full max-w-72 items-center justify-center",
        className,
      )}
    >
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
    </div>
  );
};

export default DetailLogo;
