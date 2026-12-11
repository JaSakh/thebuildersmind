import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { serializeJsonLd } from "@/lib/jsonld";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/about/",
  "About & FAQ",
  `What ${site.name} is, who hosts it, and how founders can demo on the show.`,
);

const faq = [
  ["What is The Builder's Mind?", `A video show where European tech founders demo their live products and tell the real story behind them. ${site.cadence}.`],
  ["Who hosts it?", `${site.name} is founded and hosted by ${site.founder.name}, founder of Maybe Labs and ShowMeYourSaaS.`],
  ["Where can I watch?", "On YouTube, with clips on LinkedIn, Instagram and TikTok. Audio versions are on Spotify."],
  ["Can I demo my product?", "Yes, if you're building in Europe and have a live product. Apply through the form on our Apply page."],
  ["Does it cost anything to be on the show?", "No. Founder episodes are free. Sponsorships are separate and always labelled."],
  ["What makes it different from other startup podcasts?", "Most shows talk about products. Here the founder shares their screen and shows the product working."],
];

const expect = [
  "Interviews with founders, often from early-stage tech and SaaS startups.",
  "A focus on the process of building businesses from the ground up.",
  "New ideas, products and innovative approaches from the startup world.",
  "Practical advice on overcoming obstacles, competition, and developing a resilient builder's mentality.",
  "Actionable takeaways from genuine startup experiences.",
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const { founder } = site;
  const founderLinks = [
    ["X", founder.links.x],
    ["LinkedIn", founder.links.linkedin],
    ["Substack", founder.links.substack],
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <PageHead eyebrow="About" title="Show, don't pitch.">
        {/* TODO: write 2–3 sentences in your own words about why you started the show */}
        Europe builds great products but rarely shows them off. {site.name} gives founders a stage to
        demo what they&apos;ve built, and gives builders a place to discover the tools and lessons
        behind them.
      </PageHead>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-panel/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Our mission</p>
          <p className="mt-3 text-sm leading-relaxed text-mute md:text-[15px]">
            To spotlight innovative startups and let their creators share practical lessons, challenges
            and successes. We focus on the process of building businesses from the ground up, especially
            in tech and SaaS.
          </p>
        </div>
        <div className="rounded-xl border border-line bg-panel/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Our vision</p>
          <p className="mt-3 text-sm leading-relaxed text-mute md:text-[15px]">
            To be a key resource for aspiring entrepreneurs, founders and innovators: real-world insights
            and a community dedicated to building, learning and overcoming obstacles.
          </p>
        </div>
      </section>

      <section className="mt-14 grid gap-10 md:grid-cols-[1.25fr_1fr]">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-ink">What to expect</h2>
          <ul className="space-y-3">
            {expect.map((t) => (
              <li key={t} className="flex gap-3 text-sm leading-relaxed text-mute md:text-[15px]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-ink">Founder &amp; Host</h2>
          <div className="rounded-xl border border-line bg-white p-5">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH}${founder.photo}`}
                alt={founder.name}
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-full border border-line object-cover object-top"
              />
              <div>
                <p className="text-base font-bold text-ink">{founder.name}</p>
                <p className="text-sm text-mute">{founder.role}</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-mute">
              Founder of{" "}
              <a
                href={founder.ventures[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
              >
                {founder.ventures[0].name}
              </a>{" "}
              and{" "}
              <a
                href={founder.ventures[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
              >
                {founder.ventures[1].name}
              </a>
              .
            </p>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
              {founderLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-panel px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-panel-hover hover:text-brand"
                >
                  {label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14 max-w-3xl space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-ink">Frequently asked questions</h2>
        <div className="divide-y divide-line rounded-xl border border-line bg-white">
          {faq.map(([q, a]) => (
            <details key={q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                {q}
                <span className="text-xl leading-none text-brand transition duration-200 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-mute md:text-[15px]">{a}</p>
            </details>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-4">
          <Link href="/apply/" className="btn btn-primary">Apply to demo</Link>
          <a href={`mailto:${site.email}`} className="btn btn-ghost">Contact us</a>
        </div>
      </section>
    </>
  );
}
