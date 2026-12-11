import Link from "next/link";
import HomeEpisodeShelf from "@/components/HomeEpisodeShelf";
import Newsletter from "@/components/Newsletter";
import { categories, categorySlug, companies, episodes, slugOf, thumb } from "@/lib/episodes";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

const WAVEFORM = [6, 12, 9, 18, 14, 8, 16, 22, 13, 9, 19, 15, 7, 14, 20, 11, 8, 15, 10, 6, 12, 17, 9, 7];

export default function Home() {
  const latest = episodes[0];
  const founderEpisodes = episodes.filter((e) => e.kind === "episode").length;
  const startupCount = companies().length;
  const { founder } = site;

  return (
    <div className="space-y-10 pb-6 pt-7 md:pt-9">
      {/* Option 4: Soft Brand Blush Show Showcase */}
      <section
        aria-label="Latest episode showcase"
        className="overflow-hidden rounded-2xl border border-blush-line bg-blush p-5 text-ink sm:p-7 md:p-9 lg:p-10"
      >
        <div className="grid items-center gap-7 lg:grid-cols-[1.12fr_1fr] lg:gap-10">
          <div className="min-w-0 space-y-5">
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH}/logo.png`}
                alt=""
                width={30}
                height={30}
                className="h-[30px] w-[30px] shrink-0 rounded-full object-cover"
              />
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                Showcase · Hosted by {site.host}
              </p>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-editorial text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-[34px] md:text-[40px]">
                {site.name}: European Founders | Live Demos
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-mute md:text-[15px]">
                Every episode, a European founder shares their screen and demos their real product live — early prototypes, pivots, and scaling.
              </p>
            </div>

            {/* Crisp white inline Latest Episode Play Bar */}
            <Link
              href={`/episodes/${slugOf(latest)}/`}
              className="group flex min-w-0 items-center gap-3.5 rounded-xl border border-[#ebdcd8] bg-white px-4 py-3.5 shadow-[0_2px_10px_rgba(166,38,27,0.05)] transition hover:border-brand/40 hover:shadow-[0_4px_16px_rgba(166,38,27,0.09)]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-sm text-white shadow-xs transition group-hover:scale-105 group-hover:bg-brand-hover">
                ▶
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-brand">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
                  </svg>
                  <span>Latest{latest.duration ? ` · ${latest.duration}` : ""}</span>
                </span>
                <span className="mt-0.5 line-clamp-2 block text-xs font-semibold uppercase tracking-[0.03em] text-ink sm:text-[13px]">
                  {latest.title}
                </span>
              </span>
              <span aria-hidden="true" className="hidden shrink-0 items-center gap-[3px] sm:flex">
                {WAVEFORM.map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}px` }}
                    className={`w-[2px] rounded-full ${i < 10 ? "bg-brand" : "bg-[#d9d2ce]"}`}
                  />
                ))}
              </span>
            </Link>
          </div>

          {/* Crisp unobstructed 16:9 latest demo card */}
          <div className="min-w-0">
            <Link
              href={`/episodes/${slugOf(latest)}/`}
              className="group block overflow-hidden rounded-xl border border-[#ebdcd8] bg-white shadow-[0_4px_18px_rgba(28,27,26,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(28,27,26,0.1)]"
            >
              <div className="relative aspect-video overflow-hidden bg-[#181716]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumb(latest.id)}
                  alt={`${latest.title}${latest.guest ? ` with ${latest.guest}` : ""}`}
                  width={1280}
                  height={720}
                  fetchPriority="high"
                  className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 grid place-items-center bg-black/0 transition duration-200 group-hover:bg-black/20"
                >
                  <span className="grid h-12 w-12 scale-90 place-items-center rounded-full bg-white/95 text-base text-brand opacity-0 shadow-md transition duration-200 group-hover:scale-100 group-hover:opacity-100">
                    ▶
                  </span>
                </span>
              </div>
              {latest.guest && (
                <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs sm:text-[13px]">
                  <span className="truncate font-semibold text-ink">
                    {latest.guest}
                    {latest.company ? <span className="font-normal text-mute"> · {latest.company}</span> : null}
                  </span>
                  <span className="shrink-0 font-semibold text-brand transition-transform group-hover:translate-x-0.5">
                    Watch demo →
                  </span>
                </div>
              )}
            </Link>
          </div>
        </div>
      </section>

      {/* Platform Distribution Bar */}
      <section aria-label="Listen and follow platforms" className="flex flex-wrap items-center justify-center gap-2.5">
        <a
          href={site.links.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-line bg-panel px-4 py-2 text-sm font-medium text-ink transition hover:bg-panel-hover"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#E04F33" aria-hidden="true">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
          </svg>
          YouTube
        </a>
        <a
          href={site.links.spotify}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-line bg-panel px-4 py-2 text-sm font-medium text-ink transition hover:bg-panel-hover"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#1DB954" aria-hidden="true">
            <path d="M12 1.5A10.5 10.5 0 1 0 22.5 12 10.5 10.5 0 0 0 12 1.5zm4.8 15.1a.8.8 0 0 1-1.1.3c-3-1.8-6.7-2.2-11.1-1.2a.8.8 0 1 1-.3-1.5c4.8-1.1 9-.6 12.2 1.4.4.2.5.7.3 1zm1.3-2.9a1 1 0 0 1-1.4.3c-3.4-2.1-8.5-2.7-12.5-1.5a1 1 0 0 1-.6-1.9c4.6-1.4 10.3-.7 14.2 1.7.5.3.6.9.3 1.4zm.1-3c-4-2.4-10.7-2.6-14.6-1.4a1.2 1.2 0 1 1-.7-2.3c4.5-1.4 11.9-1.1 16.5 1.7a1.2 1.2 0 0 1-1.2 2z" />
          </svg>
          Spotify
        </a>
        <a
          href={site.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-line bg-panel px-4 py-2 text-sm font-medium text-ink transition hover:bg-panel-hover"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
            <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.5C0 23.2.8 24 1.8 24h20.4c1 0 1.8-.8 1.8-1.8V1.7C24 .8 23.2 0 22.2 0z" />
          </svg>
          LinkedIn
        </a>
        <a
          href={site.links.tiktok}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-line bg-panel px-4 py-2 text-sm font-medium text-ink transition hover:bg-panel-hover"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.7h-3.4v13.6a2.9 2.9 0 1 1-2-2.8V9.3a6.3 6.3 0 1 0 5.4 6.2V8.8a8.2 8.2 0 0 0 4.8 1.5V6.9c-.3 0-.7-.1-1-.2z" />
          </svg>
          TikTok
        </a>
        <Link
          href="/founders/"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-line bg-panel px-4 py-2 text-sm font-medium text-ink transition hover:bg-panel-hover"
        >
          <span className="font-mono text-xs font-semibold text-brand">{startupCount}</span>
          All Founders
        </Link>
      </section>

      {/* Interactive Episode Grid (Latest / Most watched / Tutorials + Search) */}
      <HomeEpisodeShelf />

      {/* Browse by Topic (indexable topic hub links) */}
      <section aria-labelledby="home-topics-heading" className="space-y-4 border-t border-line pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="home-topics-heading" className="text-lg font-bold tracking-tight text-ink">
            Explore by topic
          </h2>
          <Link href="/tutorials/" className="text-sm font-medium text-mute hover:text-ink">
            Hands-on tutorials →
          </Link>
        </div>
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

      {/* Editorial Comparison Guides Shelf */}
      <section aria-labelledby="home-guides-heading" className="space-y-5 border-t border-line pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Field Guides</p>
            <h2 id="home-guides-heading" className="mt-0.5 text-xl font-bold tracking-tight text-ink">
              European tools &amp; playbooks, tested live
            </h2>
          </div>
          <Link href="/guides/" className="text-sm font-medium text-mute hover:text-ink">
            All guides →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {guides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}/`}
              className="group flex flex-col rounded-xl border border-line bg-white p-5 transition hover:border-brand/50 hover:shadow-xs"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand">{g.eyebrow}</p>
              <h3 className="mt-1.5 font-editorial text-base font-bold leading-snug text-ink group-hover:text-brand">
                {g.title}
              </h3>
              <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-mute">{g.description}</p>
              <span className="mt-3 text-xs font-semibold text-brand">Read guide →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust & Host + Apply Band */}
      <section className="grid gap-8 border-t border-line pt-12 lg:grid-cols-[1fr_1.35fr] lg:items-start">
        <div className="space-y-5">
          <div className="flex items-center gap-3.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH}${founder.photo}`}
              alt={founder.name}
              width={56}
              height={56}
              className="h-14 w-14 rounded-full border border-line object-cover object-top"
            />
            <div>
              <p className="font-semibold text-ink">{founder.name}</p>
              <p className="text-sm text-mute">{founder.role} · {site.name}</p>
            </div>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold tracking-tight text-ink md:text-3xl">
              Show, don&apos;t pitch.
            </h2>
            <p className="text-sm leading-relaxed text-mute md:text-[15px]">
              Most startup podcasts talk in abstractions. On {site.name}, European founders share their screens, walk through real products, and unpack what actually worked — from first prototype to paying customers.
            </p>
            <p className="text-xs text-mute">
              Also founder of{" "}
              <a href={founder.ventures[0].url} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline decoration-line underline-offset-4 hover:text-brand">
                {founder.ventures[0].name}
              </a>{" "}
              &amp;{" "}
              <a href={founder.ventures[1].url} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline decoration-line underline-offset-4 hover:text-brand">
                {founder.ventures[1].name}
              </a>
              {" · "}
              <a href={founder.links.x} target="_blank" rel="noopener noreferrer" className="hover:text-ink">X</a>
              {" · "}
              <a href={founder.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">LinkedIn</a>
              {" · "}
              <a href={founder.links.substack} target="_blank" rel="noopener noreferrer" className="hover:text-ink">Substack</a>
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-4 border-t border-line pt-5">
            <div>
              <dt className="text-xl font-bold text-ink">{founderEpisodes}</dt>
              <dd className="text-xs text-mute">Founder demos</dd>
            </div>
            <div>
              <dt className="text-xl font-bold text-ink">{startupCount}</dt>
              <dd className="text-xs text-mute">European startups</dd>
            </div>
            <div>
              <dt className="text-xl font-bold text-ink">{categories.length}</dt>
              <dd className="text-xs text-mute">Tech topics</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-line bg-panel/60 p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">For founders</p>
              <h2 className="text-2xl font-bold tracking-tight text-ink">Building in Europe? Demo it live.</h2>
            </div>
            <Link href="/apply/" className="btn btn-primary">
              Apply to demo →
            </Link>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            Free to appear — no pitch decks, just a relaxed conversation and live screen share. We handle editing, tutorial cuts, and short clips across YouTube, LinkedIn, TikTok & Instagram.
          </p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ["01", "Apply", "Tell us what you're building and what you'll show live. Takes 3 minutes."],
              ["02", "Record", "A 45–60 min remote session: founder story first, then live product demo."],
              ["03", "Publish", "Full episode, tutorial cut, short clips, and a permanent founder profile."],
            ].map(([n, t, d]) => (
              <li key={n} className="rounded-xl border border-line bg-white p-4">
                <p className="font-mono text-xs font-semibold text-brand">{n}</p>
                <p className="mt-1.5 font-semibold text-ink">{t}</p>
                <p className="mt-1 text-xs leading-relaxed text-mute">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
