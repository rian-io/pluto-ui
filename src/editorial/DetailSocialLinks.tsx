import { cn } from "../utils/cn";
import type { DetailSocialLink } from "./socialLinkOptions";

export interface DetailSocialLinksProps {
  links: DetailSocialLink[];
  entityName: string;
  /** Accessible label for the `<nav>` container. Defaults to "Social links". */
  label?: string;
  /** Optional formatter for each icon link's `aria-label`. */
  formatAriaLabel?: (networkLabel: string, entityName: string) => string;
  className?: string;
}

const defaultFormatAriaLabel = (networkLabel: string, entityName: string) =>
  `${networkLabel} — ${entityName}`;

export const DetailSocialLinks = ({
  links,
  entityName,
  label = "Social links",
  formatAriaLabel = defaultFormatAriaLabel,
  className,
}: DetailSocialLinksProps) => {
  if (!links.length) return null;
  return (
    <nav
      aria-label={label}
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      {links.map(({ id, label: networkLabel, url, icon: Icon }) => (
        <a
          key={id}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={formatAriaLabel(networkLabel, entityName)}
          className="flex size-[38px] items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground transition hover:text-primary hover:border-primary"
        >
          <Icon size={16} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
};

export default DetailSocialLinks;
