import type { ComponentType } from "react";
import { Globe, Music2 } from "lucide-react";
import { sanitizeExternalUrl } from "../utils/url";

type IconProps = {
  className?: string;
  size?: number;
  "aria-hidden"?: boolean | "true";
};
type IconComponent = ComponentType<IconProps>;

export interface DetailSocialLink {
  id: string;
  label: string;
  url: string;
  icon: IconComponent;
}

/** Inline brand glyphs (lucide no longer ships brand icons). */
const brandIcon = (path: string): IconComponent =>
  function BrandIcon({ className, size }: IconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
        width={size}
        height={size}
      >
        <path d={path} />
      </svg>
    );
  };

const InstagramIcon = brandIcon(
  "M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.8.1-1.1.1-1.4.2-1.7.3-.4.2-.7.3-1 .7-.3.3-.5.6-.7 1-.1.3-.3.6-.3 1.7-.1 1.3-.1 1.7-.1 4.8s0 3.5.1 4.8c.1 1.1.2 1.4.3 1.7.2.4.3.7.7 1 .3.3.6.5 1 .7.3.1.6.3 1.7.3 1.3.1 1.7.1 4.8.1s3.5 0 4.8-.1c1.1-.1 1.4-.2 1.7-.3.4-.2.7-.3 1-.7.3-.3.5-.6.7-1 .1-.3.3-.6.3-1.7.1-1.3.1-1.7.1-4.8s0-3.5-.1-4.8c-.1-1.1-.2-1.4-.3-1.7-.2-.4-.3-.7-.7-1-.3-.3-.6-.5-1-.7-.3-.1-.6-.3-1.7-.3-1.3-.1-1.7-.1-4.8-.1Zm0 3.1a5 5 0 1 1 0 9.9 5 5 0 0 1 0-9.9Zm0 8.1a3.2 3.2 0 1 0 0-6.3 3.2 3.2 0 0 0 0 6.3Zm6.3-8.3a1.2 1.2 0 1 1-2.3 0 1.2 1.2 0 0 1 2.3 0Z",
);
const XIcon = brandIcon(
  "M18.9 1.2h3.7l-8.1 9.2L24 22.8h-7.5l-5.8-7.6-6.7 7.6H.3l8.6-9.9L0 1.2h7.7l5.3 7 6-7Zm-1.3 19.4h2L6.6 3.3H4.4l13.2 17.3Z",
);
const YoutubeIcon = brandIcon(
  "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z",
);
const FacebookIcon = brandIcon(
  "M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 1-2 2v2.4h3.4l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12Z",
);
const SpotifyIcon = brandIcon(
  "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0Zm5.5 17.3c-.2.4-.7.5-1.1.3-2.9-1.8-6.5-2.2-10.7-1.2-.4.1-.8-.1-.9-.5-.1-.4.1-.8.5-.9 4.7-1.1 8.7-.6 12 1.4.3.2.4.7.2 1Zm1.4-3c-.2.5-.8.7-1.3.4-3.3-2-8.3-2.6-12.1-1.4-.5.2-1.1-.1-1.2-.6-.2-.5.1-1.1.6-1.2 4.4-1.3 9.9-.7 13.6 1.6.5.2.7.8.4 1.2Zm.1-3.1c-4-2.4-10.5-2.7-14.3-1.5-.6.2-1.3-.1-1.5-.8-.2-.6.1-1.3.8-1.5 4.4-1.3 11.6-1 16.2 1.7.6.3.7 1.1.4 1.7-.4.5-1.1.7-1.6.4Z",
);
export const AppleMusicIcon = brandIcon(
  "M17.05 12.54c.03 3.17 2.78 4.22 2.81 4.24-.02.07-.44 1.51-1.45 3-.88 1.28-1.79 2.55-3.23 2.58-1.41.03-1.86-.84-3.47-.84-1.6 0-2.11.81-3.44.87-1.39.05-2.45-1.39-3.34-2.66-1.81-2.6-3.19-7.36-1.33-10.58A5.18 5.18 0 0 1 8 6.5c1.36-.03 2.63.92 3.46.92.83 0 2.39-1.14 4.02-.97.68.03 2.6.27 3.83 2.07-.1.06-2.28 1.33-2.26 4.02ZM14.4 4.71c.74-.9 1.25-2.14 1.11-3.39-1.07.04-2.36.71-3.13 1.61-.69.8-1.29 2.08-1.13 3.3 1.2.09 2.42-.61 3.15-1.52Z",
);
export { SpotifyIcon, YoutubeIcon };

const NETWORKS: {
  id: string;
  keys: readonly string[];
  label: string;
  icon: IconComponent;
}[] = [
  {
    id: "instagram",
    keys: ["instagram"],
    label: "Instagram",
    icon: InstagramIcon,
  },
  { id: "x", keys: ["x", "xTwitter"], label: "X", icon: XIcon },
  { id: "tiktok", keys: ["tiktok"], label: "TikTok", icon: Music2 },
  { id: "youtube", keys: ["youtube"], label: "YouTube", icon: YoutubeIcon },
  { id: "facebook", keys: ["facebook"], label: "Facebook", icon: FacebookIcon },
  { id: "spotify", keys: ["spotify"], label: "Spotify", icon: SpotifyIcon },
  {
    id: "apple_music",
    keys: ["apple_music"],
    label: "Apple Music",
    icon: AppleMusicIcon,
  },
  { id: "website", keys: ["website"], label: "Website", icon: Globe },
];
const KNOWN_KEYS = new Set(NETWORKS.flatMap((network) => network.keys));

/** Safe social links in a stable order, retaining unknown networks with a generic icon. */
export const getDetailSocialLinks = (
  links: Record<string, string | null | undefined>,
): DetailSocialLink[] => {
  const known = NETWORKS.flatMap(({ id, keys, label, icon }) => {
    for (const key of keys) {
      const url = sanitizeExternalUrl(links[key]);
      if (url) return [{ id, label, url, icon }];
    }
    return [];
  });
  const others = Object.entries(links).flatMap(([id, value]) => {
    if (KNOWN_KEYS.has(id)) return [];
    const url = sanitizeExternalUrl(value);
    return url ? [{ id, label: id, url, icon: Globe }] : [];
  });
  return [...known, ...others];
};
