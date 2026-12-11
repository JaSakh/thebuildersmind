import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Newsletter from "@/components/Newsletter";
import { categorySlug, companySlug, episodes, slugOf } from "@/lib/episodes";
import { getGuide, guides } from "@/lib/guides";
import { guideGraphJsonLd, serializeJsonLd } from "@/lib/jsonld";
import { pageMetadata, site } from "@/lib/site";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    ...pageMetadata(`/guides/${guide.slug}/`, guide.seoTitle, guide.description),
    openGraph: {
      type: "article",
      url: `${site.url}/guides/${guide.slug}/`,
      siteName: site.name,
      title: `${guide.seoTitle} · ${site.name}`,
      description: guide.description,
      publishedTime: `${guide.published}T00:00:00Z`,
      modifiedTime: `${guide.updated}T00:00:00Z`,
      authors: [site.host],
      images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: guide.title }],
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const jsonLd = guideGraphJsonLd(guide);
  const otherGuides = guides.filter((g) => g.slug !== guide.slug);
  const episodeById = new Map(episodes.map((e) => [e.id, e]));
  const updatedLabel = new Date(`${guide.updated}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="mx-auto max-w-4xl space-y-12 pb-6 pt-8 md:pt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="text-xs font-medium text-mute">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-ink">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/guides/" className="hover:text-ink">Guides</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="truncate text-ink">{guide.title}</li>
        </ol>
      </nav>

      <header className="space-y-4 border-b border-line pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
          {guide.eyebrow}
        </p>
        <h1 className="font-editorial text-3xl font-bold tracking-tight text-ink md:text-5xl md:leading-[1.08]">
          {guide.title}
        </h1>
        <p className="text-base leading-relaxed text-mute md:text-lg">{guide.description}</p>
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-mute">
          <span>
            By <strong className="font-semibold text-ink">{site.host}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>Updated {updatedLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{guide.readTime}</span>
          <span aria-hidden="true">·</span>
          <Link
            href={`/topics/${categorySlug(guide.category)}/`}
            className="font-medium text-brand hover:underline"
          >
            {guide.category} hub →
          </Link>
        </div>
      </header>

      {/* Answer-first TL;DR box for readers & AI answer engines */}
      <section
        aria-labelledby="guide-tldr-heading"
        className="rounded-2xl border border-blush-line bg-blush p-6 md:p-7"
      >
        <h2
          id="guide-tldr-heading"
          className="text-xs font-semibold uppercase tracking-[0.12em] text-brand"
        >
          Quick Verdict (TL;DR)
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-ink md:text-base">{guide.tldr}</p>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section aria-labelledby="comparison-table-heading" className="space-y-4">
        <h2
          id="comparison-table-heading"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          At-a-Glance Comparison
        </h2>
        <div className="overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-panel/70">
                {guide.tableHeaders.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-ink"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {guide.tableRows.map((row) => (
                <tr key={row.name} className="hover:bg-panel/40">
                  <th scope="row" className="px-4 py-3.5 font-semibold text-ink">
                    {row.company ? (
                      <Link
                        href={`/startups/${companySlug(row.company)}/`}
                        className="underline decoration-line underline-offset-4 hover:text-brand"
                      >
                        {row.name}
                      </Link>
                    ) : (
                      row.name
                    )}
                  </th>
                  {row.cells.map((cell, idx) => (
                    <td key={idx} className="px-4 py-3.5 text-mute">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed First-Hand Breakdowns */}
      <section aria-labelledby="deep-dives-heading" className="space-y-6">
        <h2 id="deep-dives-heading" className="text-2xl font-bold tracking-tight text-ink">
          Live Demo Breakdowns
        </h2>
        <div className="space-y-6">
          {guide.entries.map((entry, idx) => {
            const ep = episodeById.get(entry.episodeId);
            const epHref = ep ? `/episodes/${slugOf(ep)}/` : undefined;
            const startupHref = entry.company ? `/startups/${companySlug(entry.company)}/` : undefined;
            return (
              <div
                key={entry.name}
                className="rounded-2xl border border-line bg-white p-6 md:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.1em]">
                  <span className="text-brand">
                    {String(idx + 1).padStart(2, "0")} · {entry.origin}
                  </span>
                  <span className="font-normal normal-case tracking-normal text-mute">
                    Best for: <strong className="font-medium text-ink">{entry.bestFor}</strong>
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-bold tracking-tight text-ink">{entry.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute md:text-[15px]">
                  {entry.summary}
                </p>

                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-mute">
                  {entry.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2.5 border-t border-line pt-4">
                  {epHref && (
                    <Link href={epHref} className="btn btn-primary">
                      ▶ Watch live demo
                    </Link>
                  )}
                  {startupHref && entry.company && (
                    <Link href={startupHref} className="btn btn-ghost">
                      {entry.company} profile →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cross-Cutting Founder Takeaways */}
      <section
        aria-labelledby="key-takeaways-heading"
        className="rounded-2xl border border-line bg-panel/60 p-6 md:p-8"
      >
        <h2 id="key-takeaways-heading" className="text-xl font-bold tracking-tight text-ink">
          Key Takeaways Across Every Live Demo
        </h2>
        <ul className="mt-4 space-y-3">
          {guide.takeaways.map((t) => (
            <li key={t} className="flex gap-3 text-sm leading-relaxed text-mute md:text-[15px]">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Guide FAQs */}
      {guide.faqs.length > 0 && (
        <section aria-labelledby="guide-faq-heading" className="space-y-4">
          <h2 id="guide-faq-heading" className="text-2xl font-bold tracking-tight text-ink">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-line rounded-xl border border-line bg-white">
            {guide.faqs.map((item) => (
              <details key={item.q} open className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  {item.q}
                  <span className="text-xl leading-none text-brand transition duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-mute md:text-[15px]">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Related Guides */}
      {otherGuides.length > 0 && (
        <section aria-labelledby="more-guides-heading" className="space-y-4 border-t border-line pt-10">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="more-guides-heading" className="text-xl font-bold tracking-tight text-ink">
              More European Builder Guides
            </h2>
            <Link href="/guides/" className="text-sm font-medium text-mute hover:text-ink">
              All guides →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {otherGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}/`}
                className="group rounded-xl border border-line bg-white p-5 transition hover:border-brand/50"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand">
                  {g.eyebrow}
                </p>
                <h3 className="mt-1.5 font-editorial text-lg font-bold leading-snug text-ink group-hover:text-brand">
                  {g.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-mute">{g.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Newsletter />
    </article>
  );
}
