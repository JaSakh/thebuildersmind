import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EpisodeCard from "@/components/EpisodeCard";
import EpisodePlayer from "@/components/EpisodePlayer";
import Newsletter from "@/components/Newsletter";
import { episodes, getEpisode, related, slugOf, thumb, watchUrl } from "@/lib/episodes";
import { episodeGraphJsonLd, serializeJsonLd } from "@/lib/jsonld";
import { site } from "@/lib/site";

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
  return {
    title: ep.title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "video.episode",
      url: `${site.url}${canonical}`,
      title: ep.title,
      description,
      images: [{ url: thumb(ep.id), alt: ep.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: ep.title,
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

  const jsonLd = episodeGraphJsonLd(ep);
  const published = ep.published
    ? new Date(`${ep.published}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : null;

  const facts: Array<[string, string]> = [
    ...(ep.guest ? [["Guest", ep.guest] as [string, string]] : []),
    ...(ep.role ? [["Role", ep.role] as [string, string]] : []),
    ...(ep.company ? [["Product", ep.company] as [string, string]] : []),
    ["Topic", ep.category],
    ["Format", ep.kind === "tutorial" ? "Product tutorial" : "Founder demo & interview"],
    ...(ep.duration ? [["Duration", ep.duration] as [string, string]] : []),
    ...(published ? [["Published", published] as [string, string]] : []),
  ];

  return (
    <article className="pt-8 md:pt-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Link href="/episodes/" className="inline-flex items-center gap-1.5 text-sm font-medium text-mute transition-colors hover:text-ink">
        ← All episodes
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <EpisodePlayer id={ep.id} title={ep.title} chapters={ep.chapters}>
            <div className="space-y-2.5 border-b border-line pb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                {[ep.category, ep.kind === "tutorial" ? "Tutorial" : "Founder episode", ep.duration, published]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-ink md:text-4xl md:leading-[1.12]">{ep.title}</h1>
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
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-line bg-panel/60 p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.1em] text-mute">Episode quick facts</h2>
            <dl className="mt-3 space-y-2 text-sm">
              {facts.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-line/80 pb-2 last:border-b-0 last:pb-0">
                  <dt className="text-mute">{label}</dt>
                  <dd className="text-right font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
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
            <Link href="/episodes/" className="text-sm font-medium text-mute hover:text-ink">All episodes →</Link>
          </div>
          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((e) => <EpisodeCard key={e.id} ep={e} />)}
          </div>
        </section>
      )}
    </article>
  );
}
