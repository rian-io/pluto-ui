import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { ExternalLink, Moon, Sun } from "lucide-react";
import { Button } from "@rian-io/pluto-ui";

const NAV_ITEMS = [
  { href: "#install", label: "Install" },
  { href: "#tokens", label: "Tokens" },
  { href: "#primitives", label: "Primitives" },
  { href: "#editorial", label: "Editorial" },
];

export function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-foreground transition-opacity hover:opacity-85"
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground shadow-sm"
          >
            P
          </span>
          <span className="text-lg font-bold tracking-tight">Pluto UI</span>
          <span className="hidden rounded-full bg-sakura px-2 py-0.5 text-[11px] font-semibold text-deep-wine sm:inline-block">
            v0.5.0
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setTheme(isDark ? "light" : "dark")}
          >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          <Button asChild variant="outline" size="sm">
            <a
              href="https://github.com/rian-io/pluto-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="gap-1.5"
            >
              GitHub
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
