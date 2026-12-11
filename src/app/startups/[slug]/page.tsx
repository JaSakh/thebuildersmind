import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EpisodeCard from "@/components/EpisodeCard";
import Newsletter from "@/components/Newsletter";
import {
  categorySlug,
  companies,
  getCompanyBySlug,
  relatedCompanies,
  slugOf,
  thumb,
  watchUrl,
} from "@/lib/episodes";
import { serializeJsonLd, startupGraphJsonLd } from "@/lib/jsonld";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return companies().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) return {};

  const main = company.episodes.find((e) => e.kind === "episode") ?? company.episodes[0];
  const foundersLabel = company.people.map((p) => p.name).join(", ");
  const title = `${company.name} Live Demo & Founder Story`;
  const description = company.tagline
    ? `${company.name}${company.country ? ` (${company.country})` : ""}: ${company.tagline} Watch the live product demo${foundersLabel ? ` with ${foundersLabel}` : ""} on ${site.name}.`
    : `Watch ${company.name} demoed live on ${site.name}${foundersLabel ? ` with ${foundersLabel}` : ""}.`;
  const canonical = `/startups/${company.slug}/`;
  const image = main ? thumb(main.id) : `${site.url}/og.png`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "profile",
      url: `${site.url}${canonical}`,
      siteName: site.name,
      title: `${title} · ${site.name}`,
      description,
      images: [{ url: image, width: 1280, height: 720, alt: `${company.name} live demo on ${site.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${site.name}`,
      description,
      images: [image],
    },
  };
}

export default async function StartupProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) notFound();

  const main = company.episodes.find((e) => e.kind === "episode") ?? company.episodes[0];
  const moreStartups = relatedCompanies(company, 3);
  const jsonLd = startupGraphJsonLd(company);
  const location = [company.city, company.country].filter(Boolean).join(", ");

  const facts: Array<{ label: string; value: string; href?: string; external?: boolean }> = [
    { label: "Category", value: company.category, href: `/topics/${categorySlug(company.category)}/` },
    ...(location ? [{ label: "Location", value: location }] : []),
    ...(company.people.length > 0
      ? [
          {
            label: company.people.length === 1 ? "Founder" : "Founders",
            value: company.people.map((p) => (p.role ? `${p.name} (${p.role})` : p.name)).join(", "),
          },
        ]
      : []),
    {
      label: "Appearances",
      value: `${company.episodes.length} ${company.episodes.length === 1 ? "video" : "videos"}`,
    },
    ...(company.website
      ? [
          {
            label: "Website",
            value: company.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
            href: company.website,
            external: true,
          },
        ]
      : []),
  ];

  return (
    <article className="space-y-12 pb-6 pt-8 md:pt-10">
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
            <Link href="/founders/" className="hover:text-ink">Founders</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">{company.name}</li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          <header className="space-y-3 border-b border-line pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
              <Link
                href={`/topics/${categorySlug(company.category)}/`}
                className="text-brand hover:underline"
              >
                {company.category}
              </Link>
              {location && (
                <>
                  <span className="text-line">·</span>
                  <span className="text-mute">{location}</span>
                </>
              )}
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-ink md:text-5xl md:leading-[1.08]">
              {company.name}
            </h1>
            {company.tagline && (
              <p className="max-w-2xl text-base leading-relaxed text-mute md:text-lg">
                {company.tagline}
              </p>
            )}
            {company.people.length > 0 && (
              <p className="text-sm text-ink">
                Featured{" "}
                {company.people.map((p, idx) => (
                  <span key={p.name}>
                    {idx > 0 ? ", " : ""}
                    <span className="font-semibold">{p.name}</span>
                    {p.role ? <span className="text-mute"> ({p.role})</span> : null}
                  </span>
                ))}
              </p>
            )}
          </header>

          {main && (
            <section aria-labelledby="featured-demo-heading" className="space-y-4">
              <h2 id="featured-demo-heading" className="text-xl font-bold tracking-tight text-ink">
                Live demo on {site.name}
              </h2>
              <Link
                href={`/episodes/${slugOf(main)}/`}
                className="group block overflow-hidden rounded-2xl border border-line bg-white transition hover:border-[#cfcec9] hover:shadow-xs"
              >
                <div className="relative aspect-video overflow-hidden bg-panel">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumb(main.id)}
                    alt={`${company.name} live product demo — ${main.title}`}
                    width={1280}
                    height={720}
                    fetchPriority="high"
                    className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-black/20 transition group-hover:bg-black/10">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-xl text-brand shadow-lg transition group-hover:scale-105">
                      ▶
                    </span>
                  </span>
                  {main.duration && (
                    <span className="absolute bottom-3 right-3 rounded bg-black/80 px-2 py-0.5 font-mono text-xs font-medium text-white">
                      {main.duration}
                    </span>
                  )}
                </div>
                <div className="space-y-2 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand">
                    {main.kind === "tutorial" ? "Product tutorial" : "Full founder demo & interview"}
                  </p>
                  <p className="text-lg font-bold leading-snug text-ink group-hover:text-brand">
                    {main.title}
                  </p>
                  {main.notes && (
                    <p className="text-sm leading-relaxed text-mute">{main.notes}</p>
                  )}
                </div>
              </Link>
            </section>
          )}

          {main?.takeaways?.length ? (
            <section className="rounded-xl border border-line bg-panel/60 p-6">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.08em] text-ink">
                What you&apos;ll learn from {company.name}
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-mute md:text-[15px]">
                {main.takeaways.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {company.episodes.length > 1 && (
            <section aria-labelledby="all-appearances-heading" className="space-y-4">
              <h2 id="all-appearances-heading" className="text-xl font-bold tracking-tight text-ink">
                All {company.name} episodes &amp; tutorials
              </h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {company.episodes.map((ep) => (
                  <EpisodeCard key={ep.id} ep={ep} />
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-line bg-panel/60 p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.1em] text-mute">
              Startup snapshot
            </h2>
            <dl className="mt-3 space-y-2.5 text-sm">
              {facts.map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between gap-4 border-b border-line/80 pb-2.5 last:border-b-0 last:pb-0"
                >
                  <dt className="shrink-0 text-mute">{item.label}</dt>
                  <dd className="text-right font-medium text-ink">
                    {item.href ? (
                      item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-line underline-offset-4 hover:text-brand"
                        >
                          {item.value} ↗
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="underline decoration-line underline-offset-4 hover:text-brand"
                        >
                          {item.value}
                        </Link>
                      )
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {company.website && (
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full"
            >
              Visit {company.name} ↗
            </a>
          )}

          {main && (
            <Link href={`/episodes/${slugOf(main)}/`} className="btn btn-ghost w-full">
              Watch full episode →
            </Link>
          )}

          {main && (
            <a
              href={watchUrl(main.id)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-subtle w-full"
            >
              Open on YouTube ↗
            </a>
          )}

          <Newsletter compact />
        </aside>
      </div>

      {moreStartups.length > 0 && (
        <section className="space-y-5 border-t border-line pt-10">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-bold tracking-tight text-ink">
              More European startups on the show
            </h2>
            <Link href="/founders/" className="text-sm font-medium text-mute hover:text-ink">
              All {companies().length} startups →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {moreStartups.map((s) => (
              <Link
                key={s.slug}
                href={`/startups/${s.slug}/`}
                className="group rounded-xl border border-line bg-white p-5 transition hover:border-brand/50 hover:shadow-xs"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand">
                  {s.category}
                  {s.country ? ` · ${s.country}` : ""}
                </p>
                <h3 className="mt-1 text-base font-bold text-ink group-hover:text-brand">{s.name}</h3>
                {s.tagline && (
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-mute">{s.tagline}</p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
