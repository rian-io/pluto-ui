import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@rian-io/pluto-ui";

const SEMANTIC_SWATCHES = [
  { name: "background", className: "bg-background border border-border" },
  { name: "card", className: "bg-card border border-border" },
  { name: "primary", className: "bg-primary" },
  { name: "secondary", className: "bg-secondary" },
  { name: "muted", className: "bg-muted border border-border" },
  { name: "accent", className: "bg-accent" },
  { name: "destructive", className: "bg-destructive" },
  { name: "sidebar", className: "bg-sidebar border border-sidebar-border" },
];

const IDENTITY_SWATCHES = [
  { name: "sakura", className: "bg-sakura" },
  { name: "lavender", className: "bg-lavender" },
  { name: "rose-glow", className: "bg-rose-glow" },
  { name: "deep-wine", className: "bg-deep-wine" },
  { name: "warm-cream", className: "bg-warm-cream border border-border" },
  { name: "star-gold", className: "bg-star-gold" },
];

const CHART_SWATCHES = [
  { name: "chart-1", className: "bg-chart-1" },
  { name: "chart-2", className: "bg-chart-2" },
  { name: "chart-3", className: "bg-chart-3" },
  { name: "chart-4", className: "bg-chart-4" },
  { name: "chart-5", className: "bg-chart-5" },
];

const STATUS_BADGES = [
  {
    label: "Success",
    style: {
      backgroundColor: "hsl(var(--status-success-bg))",
      color: "hsl(var(--status-success-text))",
      borderColor: "hsl(var(--status-success-border))",
    },
  },
  {
    label: "Info",
    style: {
      backgroundColor: "hsl(var(--status-info-bg))",
      color: "hsl(var(--status-info-text))",
      borderColor: "hsl(var(--status-info-border))",
    },
  },
  {
    label: "Neutral",
    style: {
      backgroundColor: "hsl(var(--status-neutral-bg))",
      color: "hsl(var(--status-neutral-text))",
      borderColor: "hsl(var(--status-neutral-border))",
    },
  },
  {
    label: "Warning",
    style: {
      backgroundColor: "hsl(var(--status-warning-bg))",
      color: "hsl(var(--status-warning-text))",
      borderColor: "hsl(var(--status-warning-border))",
    },
  },
  {
    label: "Danger",
    style: {
      backgroundColor: "hsl(var(--status-danger-bg))",
      color: "hsl(var(--status-danger-text))",
      borderColor: "hsl(var(--status-danger-border))",
    },
  },
];

function SwatchGrid({
  items,
}: {
  items: { name: string; className: string }[];
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.name} className="space-y-1.5">
          <div className={`h-12 w-full rounded-lg ${item.className}`} />
          <p className="pluto-code-block text-xs text-muted-foreground">
            --{item.name}
          </p>
        </div>
      ))}
    </div>
  );
}

export function TokensSection() {
  return (
    <section
      id="tokens"
      className="border-y border-border/70 bg-background py-16"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Design Tokens
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Color, typography &amp; elevation
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            All tokens are defined as semantic HSL custom properties in{" "}
            <code className="pluto-code-block text-foreground">
              src/tokens/
            </code>{" "}
            and respond immediately to light and dark mode.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Semantic surfaces</CardTitle>
              <CardDescription>
                Core background, card, action, and sidebar surfaces.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SwatchGrid items={SEMANTIC_SWATCHES} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Identity &amp; chart palette
              </CardTitle>
              <CardDescription>
                Editorial accents and 5-color data visualization scale.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <SwatchGrid items={IDENTITY_SWATCHES} />
              <div className="grid grid-cols-5 gap-2">
                {CHART_SWATCHES.map((swatch) => (
                  <div key={swatch.name} className="space-y-1">
                    <div className={`h-8 w-full rounded-md ${swatch.className}`} />
                    <p className="pluto-code-block text-[11px] text-muted-foreground">
                      {swatch.name}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Typography</CardTitle>
              <CardDescription>
                Self-hosted WOFF2 fonts with zero external stylesheet requests.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Primary · Outfit (300–800)
                </p>
                <p className="text-2xl font-bold tracking-tight text-foreground">
                  Editorial clarity in every line
                </p>
                <p className="text-sm font-normal text-muted-foreground">
                  Clean geometric proportions tailored for long-form metadata
                  and scannable interfaces.
                </p>
              </div>
              <div className="space-y-1 border-t border-border/70 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Accent · Zen Maru Gothic (400)
                </p>
                <p className="pluto-font-accent text-xl text-foreground">
                  Soft rounded terminals for notes, captions &amp; eyebrows.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Status, radius &amp; elevation
              </CardTitle>
              <CardDescription>
                Generalized status pills, token-bound radii, and soft card lift.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap gap-2">
                {STATUS_BADGES.map((status) => (
                  <span
                    key={status.label}
                    style={status.style}
                    className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold"
                  >
                    {status.label}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-border/70 pt-4">
                <div className="flex h-14 items-center justify-center rounded-sm border border-border bg-background text-xs text-muted-foreground">
                  rounded-sm
                </div>
                <div className="flex h-14 items-center justify-center rounded-md border border-border bg-background text-xs text-muted-foreground">
                  rounded-md
                </div>
                <div className="flex h-14 items-center justify-center rounded-lg border border-border bg-background text-xs text-muted-foreground">
                  rounded-lg
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
