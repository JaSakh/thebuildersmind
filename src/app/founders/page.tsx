import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { categorySlug, companies, slugOf, thumb } from "@/lib/episodes";
import { serializeJsonLd } from "@/lib/jsonld";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/founders/",
  "Featured founders & products",
  "Every European startup that has demoed its product live on The Builder's Mind, with permanent founder profiles and demo videos.",
);

export default function FoundersPage() {
  const list = companies();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Featured founders & products · ${site.name}`,
    url: `${site.url}/founders/`,
    description: "Every European startup that has demoed its product on The Builder's Mind.",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: list.length,
      itemListElement: list.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        url: `${site.url}/startups/${c.slug}/`,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <PageHead eyebrow="Founders" title="Products demoed on the show.">
        A growing directory of {list.length} European startups. Each one shows its product live, so you can see it
        work before you try it.
      </PageHead>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => {
          const main = c.episodes.find((e) => e.kind === "episode") ?? c.episodes[0];
          const profileHref = `/startups/${c.slug}/`;
          return (
            <div
              key={c.name}
              className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition hover:border-[#cfcec9] hover:shadow-xs"
            >
              <Link
                href={profileHref}
                className="relative block aspect-video overflow-hidden border-b border-line bg-panel"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumb(main.id)}
                  alt={`${c.name} live product demo on ${site.name}`}
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em]">
                  <Link href={`/topics/${categorySlug(c.category)}/`} className="text-brand hover:underline">
                    {c.category}
                  </Link>
                  {c.country && (
                    <>
                      <span className="text-line">·</span>
                      <span className="text-mute">{c.country}</span>
                    </>
                  )}
                </div>
                <h2 className="mt-1 text-lg font-bold tracking-tight text-ink">
                  <Link href={profileHref} className="transition-colors hover:text-brand">
                    {c.name}
                  </Link>
                </h2>
                {c.tagline && (
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-mute">{c.tagline}</p>
                )}
                {c.people.length > 0 && (
                  <div className="mt-2.5 space-y-0.5 text-sm">
                    {c.people.map((p) => (
                      <p key={p.name}>
                        <span className="font-medium text-ink">{p.name}</span>
                        {p.role && <span className="text-mute"> · {p.role}</span>}
                      </p>
                    ))}
                  </div>
                )}
                <div className="mt-4 space-y-2 border-t border-line pt-4">
                  {c.episodes.map((e) => (
                    <Link
                      key={e.id}
                      href={`/episodes/${slugOf(e)}/`}
                      className="block text-sm leading-snug text-ink transition-colors hover:text-brand"
                    >
                      <span className="mr-1.5 text-brand">▶</span>
                      <span className="font-medium text-mute">{e.kind === "tutorial" ? "Tutorial" : "Episode"}:</span>{" "}
                      {e.title}
                    </Link>
                  ))}
                </div>
                <div className="mt-auto pt-4">
                  <Link href={profileHref} className="text-xs font-semibold text-brand hover:underline">
                    View startup profile →
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
