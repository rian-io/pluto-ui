import type { ImgHTMLAttributes, ReactNode } from "react";

export interface EditorialImageRenderProps {
  src: string;
  alt: string;
  className: string;
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"];
  decoding?: ImgHTMLAttributes<HTMLImageElement>["decoding"];
  fetchPriority?: ImgHTMLAttributes<HTMLImageElement>["fetchPriority"];
}

export type EditorialImageRenderer = (
  props: EditorialImageRenderProps,
) => ReactNode;
