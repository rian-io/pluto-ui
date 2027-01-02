import { useState } from "react";
import { ArrowRight, BookOpen, Check, Layers, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback } from "@rian-io/pluto-ui";
import { Badge } from "@rian-io/pluto-ui";
import { Button } from "@rian-io/pluto-ui";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@rian-io/pluto-ui";
import { Progress } from "@rian-io/pluto-ui";

export function HeroSection() {
  const [saved, setSaved] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-sakura/25 via-background to-background"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="pluto-tag inline-flex items-center gap-1.5">
              <Sparkles className="size-3.5" aria-hidden="true" />
              v0.5.0 · Showcase &amp; Landing Page
            </span>
            <Badge variant="outline">MIT License</Badge>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              A soft editorial{" "}
              <span className="text-primary">Design System</span> for calm
              interfaces.
            </h1>
            <p className="pluto-font-accent max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Built with React 19, TypeScript, Tailwind CSS v4, and Radix UI.
              Semantic HSL tokens, 45 accessible primitives, and a decoupled
              editorial layout kit ready for light and dark themes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button asChild size="lg">
              <a href="#primitives" className="gap-2">
                Explore Components
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#editorial" className="gap-2">
                <BookOpen className="size-4" aria-hidden="true" />
                Editorial Preview
              </a>
            </Button>
          </div>

          <dl className="grid grid-cols-3 gap-4 border-t border-border/70 pt-6 sm:max-w-md">
            <div>
              <dt className="text-xs font-medium text-muted-foreground">
                Primitives
              </dt>
              <dd className="text-2xl font-bold text-foreground">45</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">
                Editorial Kit
              </dt>
              <dd className="text-2xl font-bold text-foreground">16</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">
                Themes
              </dt>
              <dd className="text-2xl font-bold text-foreground">Light/Dark</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <Card className="border-border/90 shadow-lg">
            <CardHeader className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-9 border border-border">
                    <AvatarFallback className="bg-secondary text-xs font-semibold text-secondary-foreground">
                      AL
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Alder &amp; Loom Press
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Spring Catalogue · Issue 14
                    </p>
                  </div>
                </div>
                <span className="pluto-tag-accent">Featured</span>
              </div>
              <div>
                <CardTitle className="text-xl">
                  Calm hierarchy by default
                </CardTitle>
                <CardDescription className="mt-1">
                  Every surface, border, and focus ring adapts automatically
                  when you toggle the theme in the header.
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-muted-foreground">
                    Token coverage
                  </span>
                  <span className="font-semibold text-foreground">100%</span>
                </div>
                <Progress value={100} aria-label="Token coverage" />
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge>Tailwind v4</Badge>
                <Badge variant="secondary">Radix UI</Badge>
                <Badge variant="outline">
                  <Layers className="mr-1 size-3" aria-hidden="true" />
                  Tree-shakeable
                </Badge>
              </div>
            </CardContent>

            <CardFooter className="flex items-center justify-between gap-3 border-t border-border/70 pt-4">
              <span className="text-xs text-muted-foreground">
                Self-hosted Outfit &amp; Zen Maru Gothic
              </span>
              <Button
                type="button"
                size="sm"
                variant={saved ? "secondary" : "default"}
                onClick={() => setSaved((prev) => !prev)}
                className="gap-1.5"
              >
                {saved ? (
                  <>
                    <Check className="size-3.5" aria-hidden="true" />
                    Bookmarked
                  </>
                ) : (
                  "Try interaction"
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
