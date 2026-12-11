import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EpisodeCard from "@/components/EpisodeCard";
import Newsletter from "@/components/Newsletter";
import PageHead from "@/components/PageHead";
import {
  categories,
  categoryMeta,
  categorySlug,
  companies,
  episodesByCategory,
  getCategoryBySlug,
} from "@/lib/episodes";
import { serializeJsonLd, topicGraphJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: categorySlug(c) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};
  const meta = categoryMeta[cat];
  return pageMetadata(`/topics/${slug}/`, meta.headline, meta.description);
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();

  const meta = categoryMeta[cat];
  const items = episodesByCategory(cat);
  const topicStartups = companies().filter((c) => c.category === cat);
  const otherTopics = categories.filter((c) => c !== cat);
  const jsonLd = topicGraphJsonLd(cat, items);

  return (
    <div className="space-y-12 pb-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div>
        <nav aria-label="Breadcrumb" className="pt-8 text-xs font-medium text-mute">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-ink">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/episodes/" className="hover:text-ink">Episodes</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">{cat}</li>
          </ol>
        </nav>

        <PageHead eyebrow={`Topic · ${items.length} videos`} title={meta.headline}>
          {meta.description}
        </PageHead>
      </div>

      {topicStartups.length > 0 && (
        <section aria-labelledby="topic-startups-heading" className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="topic-startups-heading" className="text-lg font-bold tracking-tight text-ink">
              Featured {cat} startups ({topicStartups.length})
            </h2>
            <Link href="/founders/" className="text-sm font-medium text-mute hover:text-ink">
              All startups →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {topicStartups.map((s) => (
              <Link
                key={s.slug}
                href={`/startups/${s.slug}/`}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink transition hover:border-brand/50 hover:text-brand"
              >
                <span>{s.name}</span>
                {s.country && <span className="text-xs font-normal text-mute">· {s.country}</span>}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="topic-episodes-heading" className="space-y-6">
        <h2 id="topic-episodes-heading" className="text-xl font-bold tracking-tight text-ink">
          Episodes &amp; demos in {cat}
        </h2>
        <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((ep) => (
            <EpisodeCard key={ep.id} ep={ep} />
          ))}
        </div>
      </section>

      <section aria-labelledby="other-topics-heading" className="space-y-4 border-t border-line pt-10">
        <h2 id="other-topics-heading" className="text-lg font-bold tracking-tight text-ink">
          Explore more topics
        </h2>
        <div className="flex flex-wrap gap-2">
          {otherTopics.map((c) => (
            <Link
              key={c}
              href={`/topics/${categorySlug(c)}/`}
              className="rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-mute transition hover:border-ink hover:text-ink"
            >
              {c}
            </Link>
          ))}
          <Link
            href="/tutorials/"
            className="rounded-full border border-line bg-panel px-4 py-2 text-xs font-medium text-ink transition hover:border-ink"
          >
            Product Tutorials →
          </Link>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
