import { ExternalLink } from "lucide-react";
import { EditorialSection } from "./components/EditorialSection";
import { HeroSection } from "./components/HeroSection";
import { InstallSection } from "./components/InstallSection";
import { PrimitivesSection } from "./components/PrimitivesSection";
import { SiteHeader } from "./components/SiteHeader";
import { TokensSection } from "./components/TokensSection";

export function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main>
        <HeroSection />
        <InstallSection />
        <TokensSection />
        <PrimitivesSection />
        <EditorialSection />
      </main>

      <footer className="border-t border-border bg-background py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-6">
          <div className="space-y-1">
            <p className="font-semibold text-foreground">
              Pluto UI · v0.5.0
            </p>
            <p className="text-xs">
              Next milestones: v0.6.0 Full-page heavy examples · v0.7.0 Theme
              variants.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span>MIT License</span>
            <a
              href="https://github.com/rian-io/pluto-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-primary"
            >
              rian-io/pluto-ui
              <ExternalLink className="size-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
