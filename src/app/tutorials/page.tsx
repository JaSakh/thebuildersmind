import type { Metadata } from "next";
import Link from "next/link";
import EpisodeCard from "@/components/EpisodeCard";
import Newsletter from "@/components/Newsletter";
import PageHead from "@/components/PageHead";
import { categories, categorySlug, episodes, slugOf } from "@/lib/episodes";
import { breadcrumbList, serializeJsonLd, WEBSITE_ID } from "@/lib/jsonld";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/tutorials/",
  "AI Product Tutorials & Live Walkthroughs",
  "Step-by-step hands-on tutorials building apps, AI agents, UGC ads, and cloud workflows with European founder tools.",
);

export default function TutorialsPage() {
  const tutorials = episodes.filter((e) => e.kind === "tutorial");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Tutorials", path: "/tutorials/" },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${site.url}/tutorials/#webpage`,
        name: `AI Product Tutorials & Live Walkthroughs · ${site.name}`,
        description:
          "Step-by-step hands-on tutorials building apps, AI agents, UGC ads, and cloud workflows with European founder tools.",
        url: `${site.url}/tutorials/`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: tutorials.length,
          itemListElement: tutorials.map((e, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: e.title,
            url: `${site.url}/episodes/${slugOf(e)}/`,
          })),
        },
      },
    ],
  };

  return (
    <div className="space-y-12 pb-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <PageHead
        eyebrow={`Tutorials · ${tutorials.length} walkthroughs`}
        title="Hands-on AI product tutorials."
      >
        Short, practical walkthroughs showing how to build real apps, automate workflows, and ship
        faster using tools featured on {site.name}.
      </PageHead>

      <section aria-labelledby="tutorials-grid-heading" className="space-y-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="tutorials-grid-heading" className="text-xl font-bold tracking-tight text-ink">
            All tutorials ({tutorials.length})
          </h2>
          <Link href="/episodes/" className="text-sm font-medium text-mute hover:text-ink">
            Full founder episodes →
          </Link>
        </div>
        <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {tutorials.map((ep) => (
            <EpisodeCard key={ep.id} ep={ep} />
          ))}
        </div>
      </section>

      <section aria-labelledby="tutorial-topics-heading" className="space-y-4 border-t border-line pt-10">
        <h2 id="tutorial-topics-heading" className="text-lg font-bold tracking-tight text-ink">
          Browse by topic
        </h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c}
              href={`/topics/${categorySlug(c)}/`}
              className="rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-mute transition hover:border-ink hover:text-ink"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
