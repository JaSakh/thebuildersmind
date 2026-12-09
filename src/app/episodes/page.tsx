import type { Metadata } from "next";
import EpisodeBrowser from "@/components/EpisodeBrowser";
import PageHead from "@/components/PageHead";
import { episodes, slugOf } from "@/lib/episodes";
import { serializeJsonLd } from "@/lib/jsonld";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/episodes/",
  "Episodes",
  "Every founder episode and tutorial: live product demos from European startups in AI, dev tools, fintech and more.",
);

export default function EpisodesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Episodes · ${site.name}`,
    url: `${site.url}/episodes/`,
    description: "Every founder episode and tutorial from The Builder's Mind.",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: episodes.length,
      itemListElement: episodes.map((e, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: e.title,
        url: `${site.url}/episodes/${slugOf(e)}/`,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <PageHead eyebrow="Episodes" title="Every demo, every founder story.">
        Search by founder, company or topic. Founder episodes are the full conversations; tutorials
        are short, hands-on walkthroughs of the products.
      </PageHead>
      <EpisodeBrowser />
    </>
  );
}
