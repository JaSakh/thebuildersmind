import type { Metadata } from "next";
import Link from "next/link";
import Newsletter from "@/components/Newsletter";
import PageHead from "@/components/PageHead";
import { guides } from "@/lib/guides";
import { breadcrumbList, serializeJsonLd, WEBSITE_ID } from "@/lib/jsonld";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/guides/",
  "European Tech & AI Comparison Guides",
  "First-hand comparison guides and playbooks from European startups tested live on screen — AI app builders, AI agents, and bootstrapped SaaS.",
);

export default function GuidesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Guides", path: "/guides/" },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${site.url}/guides/#webpage`,
        name: `European Tech & AI Comparison Guides · ${site.name}`,
        description:
          "First-hand comparison guides and playbooks from European startups tested live on screen.",
        url: `${site.url}/guides/`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: guides.length,
          itemListElement: guides.map((g, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: g.title,
            url: `${site.url}/guides/${g.slug}/`,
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
        eyebrow="Field Guides & Comparisons"
        title="Tested live on screen, distilled into guides."
      >
        Every product in these guides has been demoed live by its founder on {site.name}. Compare
        European AI app builders, AI agent startups, and bootstrapped SaaS playbooks side by side.
      </PageHead>

      <div className="grid gap-6 md:grid-cols-3">
        {guides.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}/`}
            className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition hover:border-brand/50 hover:shadow-xs"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">
              {g.eyebrow}
            </p>
            <h2 className="mt-2 font-editorial text-xl font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-brand">
              {g.title}
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{g.description}</p>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs text-mute">
              <span>{g.readTime}</span>
              <span className="font-semibold text-brand">Read guide →</span>
            </div>
          </Link>
        ))}
      </div>

      <Newsletter />
    </div>
  );
}
