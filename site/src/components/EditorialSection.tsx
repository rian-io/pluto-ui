import { useState } from "react";
import { BookOpen, Layers, Users } from "lucide-react";
import { toast } from "sonner";
import {
  DetailBackLink,
  DetailChip,
  DetailChipList,
  DetailHero,
  DetailInlineMeta,
  DetailMetaGrid,
  DetailMetaItem,
  DetailPoster,
  DetailSection,
  DetailSocialLinks,
  DetailSurface,
  DetailTabs,
  DetailTitle,
  RelatedEntityCard,
  RelatedEntityGrid,
  detailPanelId,
  detailTabId,
  getDetailSocialLinks,
} from "@rian-io/pluto-ui";
import { Badge } from "@rian-io/pluto-ui";

function makeCoverSvg(
  title: string,
  subtitle: string,
  from: string,
  to: string,
): string {
  const esc = (v: string) => v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${from}"/>
        <stop offset="100%" stop-color="${to}"/>
      </linearGradient>
    </defs>
    <rect width="400" height="560" fill="url(#bg)"/>
    <circle cx="290" cy="150" r="95" fill="#ffffff" fill-opacity="0.16"/>
    <circle cx="110" cy="410" r="130" fill="#ffffff" fill-opacity="0.12"/>
    <rect x="36" y="40" width="328" height="480" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
    <text x="58" y="102" fill="#ffffff" fill-opacity="0.88" font-family="sans-serif" font-size="15" font-weight="600" letter-spacing="2">ALDER &amp; LOOM</text>
    <text x="58" y="395" fill="#ffffff" font-family="sans-serif" font-size="30" font-weight="700">${esc(title)}</text>
    <text x="58" y="432" fill="#ffffff" fill-opacity="0.85" font-family="sans-serif" font-size="17">${esc(subtitle)}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const MAIN_POSTER = makeCoverSvg(
  "Paper Lanterns",
  "Essays on Twilight Craft",
  "#c93b6b",
  "#6d498c",
);

const RELATED_ITEMS = [
  {
    title: "Quiet Courtyards",
    subtitle: "Monograph · 2025",
    image: makeCoverSvg("Quiet Courtyards", "2025 Edition", "#a84a7c", "#4d3866"),
  },
  {
    title: "Cedar & Rain",
    subtitle: "Photo Essay · 2024",
    image: makeCoverSvg("Cedar & Rain", "2024 Edition", "#5d6f9e", "#3d4663"),
  },
  {
    title: "Glasshouse Notes",
    subtitle: "Field Journal · 2024",
    image: makeCoverSvg("Glasshouse Notes", "2024 Edition", "#3f7d65", "#294d42"),
  },
  {
    title: "Amber Meridian",
    subtitle: "Anthology · 2023",
    image: makeCoverSvg("Amber Meridian", "2023 Edition", "#b37b36", "#6b4728"),
  },
];

type EditorialTabId = "overview" | "chapters" | "credits";

export function EditorialSection() {
  const [activeTab, setActiveTab] = useState<EditorialTabId>("overview");

  const socialLinks = getDetailSocialLinks({
    website: "https://github.com/rian-io/pluto-ui",
    instagram: "https://instagram.com/alderandloom",
    youtube: "https://youtube.com/@alderandloom",
  });

  return (
    <section
      id="editorial"
      className="border-t border-border/70 bg-muted/30 py-16"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Editorial Layout Kit
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Ready-made detail pages, completely decoupled
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Composed exclusively from{" "}
            <code className="pluto-code-block text-foreground">
              src/editorial/
            </code>{" "}
            with fictional sample data. Bring your own router and image
            optimizer via optional render props.
          </p>
        </div>

        <div className="space-y-4">
          <DetailBackLink
            label="Back to catalogue"
            onClick={() => toast.info("Router-agnostic back link clicked")}
          />

          <DetailSurface className="space-y-8">
            <DetailHero
              media={
                <DetailPoster
                  src={MAIN_POSTER}
                  alt="Paper Lanterns at Dusk cover illustration"
                  overlay={
                    <Badge className="shadow-sm">
                      New Release
                    </Badge>
                  }
                />
              }
            >
              <div className="space-y-3">
                <DetailTitle
                  title="Paper Lanterns at Dusk"
                  subtitle="Monograph No. 14 · Hana Mori"
                />
                <DetailInlineMeta
                  items={["2026", "248 pages", "Clothbound & Digital"]}
                />
              </div>

              <DetailChipList label="Topics">
                <DetailChip>Architecture</DetailChip>
                <DetailChip>Typography</DetailChip>
                <DetailChip>Visual Essay</DetailChip>
                <DetailChip>Printmaking</DetailChip>
              </DetailChipList>

              <DetailMetaGrid>
                <DetailMetaItem label="Publisher">
                  Alder &amp; Loom Press
                </DetailMetaItem>
                <DetailMetaItem label="Language">
                  English &amp; Japanese
                </DetailMetaItem>
                <DetailMetaItem label="Edition">First Printing</DetailMetaItem>
                <DetailMetaItem label="ISBN">978-0-00-000014-2</DetailMetaItem>
              </DetailMetaGrid>

              <DetailSocialLinks
                links={socialLinks}
                entityName="Paper Lanterns at Dusk"
              />
            </DetailHero>

            <div className="space-y-6">
              <DetailTabs<EditorialTabId>
                idPrefix="showcase-editorial"
                activeTab={activeTab}
                onTabChange={setActiveTab}
                tabs={[
                  { id: "overview", label: "Overview", icon: BookOpen },
                  { id: "chapters", label: "Chapters", icon: Layers, count: 4 },
                  { id: "credits", label: "Credits", icon: Users, count: 3 },
                ]}
              />

              {activeTab === "overview" ? (
                <div
                  role="tabpanel"
                  id={detailPanelId("showcase-editorial", "overview")}
                  aria-labelledby={detailTabId("showcase-editorial", "overview")}
                  className="space-y-6"
                >
                  <DetailSection title="Synopsis" titleVariant="editorial">
                    <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                      A quiet photographic and typographic study of handmade
                      paper workshops, evening facades, and small neighborhood
                      presses. Designed to demonstrate how Pluto&apos;s
                      editorial surfaces balance generous whitespace with clear
                      metadata hierarchy.
                    </p>
                  </DetailSection>

                  <DetailSection
                    title="Related editions"
                    titleVariant="editorial"
                  >
                    <RelatedEntityGrid className="lg:grid-cols-4">
                      {RELATED_ITEMS.map((item) => (
                        <RelatedEntityCard
                          key={item.title}
                          title={item.title}
                          subtitle={item.subtitle}
                          imageUrl={item.image}
                          imageAlt={`${item.title} fictional cover`}
                          href="#editorial"
                        />
                      ))}
                    </RelatedEntityGrid>
                  </DetailSection>
                </div>
              ) : null}

              {activeTab === "chapters" ? (
                <div
                  role="tabpanel"
                  id={detailPanelId("showcase-editorial", "chapters")}
                  aria-labelledby={detailTabId("showcase-editorial", "chapters")}
                >
                  <DetailSection
                    title="Table of contents"
                    titleVariant="editorial"
                  >
                    <ol className="divide-y divide-border rounded-lg border border-border bg-background/60">
                      {[
                        "01 · Fibers, Light & Warm Neutrals",
                        "02 · Grids Built for Long-Form Reading",
                        "03 · Dusk Palettes & Dark-Surface Legibility",
                        "04 · Notes on Self-Hosted Letterforms",
                      ].map((chapter) => (
                        <li
                          key={chapter}
                          className="px-4 py-3 text-sm text-foreground"
                        >
                          {chapter}
                        </li>
                      ))}
                    </ol>
                  </DetailSection>
                </div>
              ) : null}

              {activeTab === "credits" ? (
                <div
                  role="tabpanel"
                  id={detailPanelId("showcase-editorial", "credits")}
                  aria-labelledby={detailTabId("showcase-editorial", "credits")}
                >
                  <DetailSection
                    title="Editorial team"
                    titleVariant="editorial"
                  >
                    <DetailMetaGrid className="md:grid-cols-3">
                      <DetailMetaItem label="Author & Photography">
                        Hana Mori
                      </DetailMetaItem>
                      <DetailMetaItem label="Art Direction">
                        Sora Takahashi
                      </DetailMetaItem>
                      <DetailMetaItem label="Type & Binding">
                        Alder &amp; Loom Studio
                      </DetailMetaItem>
                    </DetailMetaGrid>
                  </DetailSection>
                </div>
              ) : null}
            </div>
          </DetailSurface>
        </div>
      </div>
    </section>
  );
}
