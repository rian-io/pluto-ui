import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@rian-io/pluto-ui";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@rian-io/pluto-ui";

const INSTALL_SNIPPET = `bun add github:rian-io/pluto-ui#v0.5.0`;

const CSS_SNIPPET = `@import "tailwindcss";
@import "@rian-io/pluto-ui/tokens";`;

const USAGE_SNIPPET = `import { Button, Card, DetailHero } from "@rian-io/pluto-ui";
import { Calendar } from "@rian-io/pluto-ui/calendar";
import { ChartContainer } from "@rian-io/pluto-ui/chart";`;

const PEER_DEPS = [
  { pkg: "react, react-dom", version: "^19.0.0", usedBy: "Everything" },
  { pkg: "tailwindcss", version: "^4.0.0", usedBy: "Tokens and styles" },
  { pkg: "react-hook-form", version: "^7.94.0", usedBy: "Form primitive" },
  { pkg: "next-themes", version: "^0.4.6", usedBy: "Sonner & theme toggle" },
];

function CodeBlock({
  label,
  code,
}: {
  label: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success(`${label} copied to clipboard`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.info("Clipboard unavailable in this browser context");
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-7 gap-1.5 px-2 text-xs"
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-primary" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              Copy
            </>
          )}
        </Button>
      </div>
      <pre className="pluto-code-block overflow-x-auto rounded-lg border border-border bg-muted/60 p-3.5 text-xs leading-relaxed text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function InstallSection() {
  return (
    <section id="install" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Getting Started
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Install &amp; import in minutes
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Import the CSS-first token layer once in your Tailwind CSS v4
          stylesheet, then pull primitives from the package root or heavy
          subpath entry points.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="min-w-0 lg:col-span-7">
          <CardHeader>
            <CardTitle className="text-lg">Quick setup</CardTitle>
            <CardDescription>
              Zero tailwind.config.js required — all theme variables live in CSS.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <CodeBlock label="1. Install package" code={INSTALL_SNIPPET} />
            <CodeBlock label="2. Load tokens (CSS)" code={CSS_SNIPPET} />
            <CodeBlock label="3. Use components" code={USAGE_SNIPPET} />
          </CardContent>
        </Card>

        <Card className="min-w-0 lg:col-span-5">
          <CardHeader>
            <CardTitle className="text-lg">Peer dependencies</CardTitle>
            <CardDescription>
              Provided by your host application so versions stay unified.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                    <th scope="col" className="pb-2.5 pr-3 font-semibold">
                      Package
                    </th>
                    <th scope="col" className="pb-2.5 pr-3 font-semibold">
                      Version
                    </th>
                    <th scope="col" className="pb-2.5 font-semibold">
                      Used by
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {PEER_DEPS.map((row) => (
                    <tr key={row.pkg}>
                      <td className="pluto-code-block py-3 pr-3 text-xs font-medium text-foreground">
                        {row.pkg}
                      </td>
                      <td className="pluto-code-block py-3 pr-3 text-xs text-muted-foreground">
                        {row.version}
                      </td>
                      <td className="py-3 text-xs text-muted-foreground">
                        {row.usedBy}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 rounded-md border border-border bg-muted/50 p-3 text-xs leading-relaxed text-muted-foreground">
              Heavy entry points available:{" "}
              <code className="pluto-code-block text-foreground">
                /calendar
              </code>
              ,{" "}
              <code className="pluto-code-block text-foreground">
                /carousel
              </code>
              ,{" "}
              <code className="pluto-code-block text-foreground">/chart</code>,{" "}
              <code className="pluto-code-block text-foreground">/command</code>
              ,{" "}
              <code className="pluto-code-block text-foreground">/sidebar</code>
              , and{" "}
              <code className="pluto-code-block text-foreground">/table</code>.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
