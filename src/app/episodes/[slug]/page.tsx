import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EpisodeCard from "@/components/EpisodeCard";
import EpisodePlayer from "@/components/EpisodePlayer";
import Newsletter from "@/components/Newsletter";
import { getEpisodeFaqs } from "@/lib/episode-faqs";
import {
  categorySlug,
  companyMeta,
  companySlug,
  episodes,
  formatTime,
  getEpisode,
  related,
  seoTitleOf,
  slugOf,
  thumb,
  watchUrl,
} from "@/lib/episodes";
import { episodeGraphJsonLd, serializeJsonLd } from "@/lib/jsonld";
import { site } from "@/lib/site";
import { getTranscript, transcriptPlainText } from "@/lib/transcripts";

const truncate = (s: string, n: number) =>
  s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,;:.!?-]+$/, "") + "…";

export function generateStaticParams() {
  return episodes.map((e) => ({ slug: slugOf(e) }));
}

export async function generateMetadata({ params }: PageProps<"/episodes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ep = getEpisode(slug);
  if (!ep) return {};
  const who = [ep.guest, ep.company].filter(Boolean).join(", ");
  const description = ep.notes
    ? truncate(ep.notes.replace(/\s+/g, " "), 158)
    : who
      ? `${who} on ${site.name}: ${ep.title}. Live product demo and founder story.`
      : `${ep.title}, on ${site.name}.`;
  const canonical = `/episodes/${slug}/`;
  const fullTitle = seoTitleOf(ep);
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical },
    openGraph: {
      type: "video.episode",
      url: `${site.url}${canonical}`,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [{ url: thumb(ep.id), width: 1280, height: 720, alt: ep.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [thumb(ep.id)],
    },
  };
}

export default async function EpisodePage({ params }: PageProps<"/episodes/[slug]">) {
  const { slug } = await params;
  const ep = getEpisode(slug);
  if (!ep) notFound();
  const more = related(ep, 4);
  const faqs = getEpisodeFaqs(ep.id);
  const transcript = getTranscript(ep.id);

  const jsonLd = episodeGraphJsonLd(ep, {
    transcript: transcriptPlainText(ep.id),
    faqs,
  });
  const published = ep.published
    ? new Date(`${ep.published}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : null;
  const meta = ep.company ? companyMeta[ep.company] : undefined;
  const startupHref = ep.company ? `/startups/${companySlug(ep.company)}/` : undefined;
  const topicHref = `/topics/${categorySlug(ep.category)}/`;
  const location = meta ? [meta.city, meta.country].filter(Boolean).join(", ") : "";

  const facts: Array<{ label: string; value: string; href?: string; external?: boolean }> = [
    ...(ep.guest ? [{ label: "Guest", value: ep.guest }] : []),
    ...(ep.role ? [{ label: "Role", value: ep.role }] : []),
    ...(ep.company ? [{ label: "Product", value: ep.company, href: startupHref }] : []),
    ...(location ? [{ label: "Origin", value: location }] : []),
    { label: "Topic", value: ep.category, href: topicHref },
    { label: "Format", value: ep.kind === "tutorial" ? "Product tutorial" : "Founder demo & interview" },
    ...(ep.duration ? [{ label: "Duration", value: ep.duration }] : []),
    ...(published ? [{ label: "Published", value: published }] : []),
    ...(meta?.website
      ? [
          {
            label: "Website",
            value: meta.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
            href: meta.website,
            external: true,
          },
        ]
      : []),
  ];

  return (
    <article className="pt-8 md:pt-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-mute">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-ink">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={ep.kind === "tutorial" ? "/tutorials/" : "/episodes/"} className="hover:text-ink">
              {ep.kind === "tutorial" ? "Tutorials" : "Episodes"}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={topicHref} className="hover:text-ink">{ep.category}</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="truncate text-ink">
            {ep.company ?? ep.title}
          </li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <EpisodePlayer id={ep.id} title={ep.title} chapters={ep.chapters}>
            <div className="space-y-2.5 border-b border-line pb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                <Link href={topicHref} className="hover:underline">{ep.category}</Link>
                {" · "}
                {[ep.kind === "tutorial" ? "Tutorial" : "Founder episode", ep.duration, published]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-ink md:text-4xl md:leading-[1.12]">{ep.title}</h1>
              {(ep.guest || ep.company) && (
                <p className="text-sm text-mute md:text-[15px]">
                  {ep.guest ? (
                    <>
                      Featuring <span className="font-semibold text-ink">{ep.guest}</span>
                      {ep.role ? `, ${ep.role}` : ""}
                      {ep.company && startupHref ? (
                        <>
                          {" "}at{" "}
                          <Link
                            href={startupHref}
                            className="font-semibold text-ink underline decoration-line underline-offset-4 hover:text-brand"
                          >
                            {ep.company}
                          </Link>
                        </>
                      ) : null}
                    </>
                  ) : ep.company && startupHref ? (
                    <>
                      Product walkthrough of{" "}
                      <Link
                        href={startupHref}
                        className="font-semibold text-ink underline decoration-line underline-offset-4 hover:text-brand"
                      >
                        {ep.company}
                      </Link>
                    </>
                  ) : null}
                </p>
              )}
            </div>

            {ep.notes?.split("\n\n").map((para, i) => (
              <p key={i} className="text-base leading-relaxed text-mute md:text-[17px]">{para}</p>
            ))}
          </EpisodePlayer>

          {ep.takeaways?.length ? (
            <div className="rounded-xl border border-line bg-panel/60 p-6">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.08em] text-ink">
                {ep.autoTakeaways ? "In this episode" : "Key takeaways"}
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-mute md:text-[15px]">
                {ep.takeaways.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          ) : null}

          {faqs.length > 0 && (
            <section aria-labelledby="episode-faq-heading" className="space-y-3">
              <h2 id="episode-faq-heading" className="text-lg font-bold tracking-tight text-ink">
                Key questions answered
              </h2>
              <div className="divide-y divide-line rounded-xl border border-line bg-white">
                {faqs.map((item) => (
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

          {transcript.length > 0 && (
            <section aria-labelledby="episode-transcript-heading">
              <details className="group rounded-xl border border-line bg-white p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <div>
                    <h2 id="episode-transcript-heading" className="text-sm font-semibold uppercase tracking-[0.08em] text-ink">
                      Full Episode Transcript
                    </h2>
                    <p className="mt-0.5 text-xs text-mute">
                      {transcript.length} timestamped sections — click any timestamp to jump in the video
                    </p>
                  </div>
                  <span className="text-xl leading-none text-brand transition duration-200 group-open:rotate-45">+</span>
                </summary>
                <div className="mt-5 space-y-4 border-t border-line pt-5">
                  {transcript.map((seg) => (
                    <div key={seg.start} className="flex gap-3 text-sm leading-relaxed text-mute">
                      <a
                        href={`?t=${seg.start}`}
                        className="mt-0.5 w-12 shrink-0 font-mono text-xs font-medium text-brand hover:underline"
                      >
                        {formatTime(seg.start)}
                      </a>
                      <p>{seg.text}</p>
                    </div>
                  ))}
                </div>
              </details>
            </section>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-line bg-panel/60 p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.1em] text-mute">Episode quick facts</h2>
            <dl className="mt-3 space-y-2 text-sm">
              {facts.map((item) => (
                <div key={item.label} className="flex justify-between gap-4 border-b border-line/80 pb-2 last:border-b-0 last:pb-0">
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
          {startupHref && ep.company && (
            <Link href={startupHref} className="btn btn-subtle w-full">
              {ep.company} startup profile →
            </Link>
          )}
          <a href={watchUrl(ep.id)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full">
            Watch on YouTube ↗
          </a>
          <a href={site.links.youtubeSubscribe} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
            Subscribe to the channel
          </a>
          <Newsletter compact />
        </aside>
      </div>

      {more.length > 0 && (
        <section className="mt-16 space-y-6 border-t border-line pt-10">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-bold tracking-tight text-ink">More like this</h2>
            <Link href={topicHref} className="text-sm font-medium text-mute hover:text-ink">
              More in {ep.category} →
            </Link>
          </div>
          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((e) => <EpisodeCard key={e.id} ep={e} />)}
          </div>
        </section>
      )}
    </article>
  );
}
