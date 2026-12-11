import type { Category, Company, FullEpisode } from "./episodes";
import {
  categoryMeta,
  categorySlug,
  companyMeta,
  companySlug,
  slugOf,
  thumb,
  thumbFallback,
  watchUrl,
} from "./episodes";
import { site } from "./site";

/** Escapes `<` so JSON-LD script tags are safe from XSS injection. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Formats YYYY-MM-DD as full ISO-8601 with UTC timezone for VideoObject.uploadDate. */
export function isoUploadDate(published?: string): string | undefined {
  if (!published) return undefined;
  return /^\d{4}-\d{2}-\d{2}$/.test(published) ? `${published}T00:00:00Z` : published;
}

/** ISO-8601 duration for search engines, e.g. 2147 -> "PT35M47S". */
export function isoDuration(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `PT${h ? `${h}H` : ""}${m}M${s}S`;
}

export const ORG_ID = `${site.url}/#organization`;
export const SERIES_ID = `${site.url}/#podcast`;
export const HOST_ID = `${site.url}/#host`;
export const WEBSITE_ID = `${site.url}/#website`;

/** Site-wide entity graph for Search Engines and AI Answer Engines. */
export function rootGraphJsonLd() {
  const sameAs = [
    site.links.youtube,
    site.links.spotify,
    site.links.linkedin,
    site.links.instagram,
    site.links.tiktok,
  ];
  const { founder } = site;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: site.name,
        url: `${site.url}/`,
        logo: `${site.url}/logo.png`,
        description: site.description,
        sameAs,
        founder: { "@id": HOST_ID },
      },
      {
        "@type": "Person",
        "@id": HOST_ID,
        name: founder.name,
        jobTitle: founder.role,
        image: `${site.url}${founder.photo}`,
        url: founder.links.linkedin,
        sameAs: [founder.links.x, founder.links.linkedin, founder.links.substack],
        worksFor: { "@id": ORG_ID },
        affiliation: founder.ventures.map((v) => ({
          "@type": "Organization",
          name: v.name,
          url: v.url,
        })),
      },
      {
        "@type": "PodcastSeries",
        "@id": SERIES_ID,
        name: site.name,
        description: site.description,
        url: `${site.url}/`,
        image: `${site.url}/og.png`,
        webFeed: `${site.url}/feed.xml`,
        inLanguage: "en",
        author: { "@id": HOST_ID },
        publisher: { "@id": ORG_ID },
        sameAs: [site.links.youtube, site.links.spotify],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: site.name,
        description: site.description,
        url: `${site.url}/`,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${site.url}/episodes/?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
        creator: {
          "@type": "Person",
          name: site.builtBy.name,
          url: site.builtBy.url,
          sameAs: [site.builtBy.url],
        },
      },
    ],
  };
}

export function breadcrumbList(items: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

/** Connected VideoObject + PodcastEpisode + BreadcrumbList (+ optional FAQPage) JSON-LD for an episode page. */
export function episodeGraphJsonLd(
  ep: FullEpisode,
  options?: { transcript?: string; faqs?: Array<{ q: string; a: string }> },
) {
  const slug = slugOf(ep);
  const pageUrl = `${site.url}/episodes/${slug}/`;
  const ytUrl = watchUrl(ep.id);
  const uploadDate = isoUploadDate(ep.published);
  const duration = ep.lengthSeconds ? isoDuration(ep.lengthSeconds) : undefined;
  const description = ep.notes ?? `${ep.title} on ${site.name}.`;
  const meta = ep.company ? companyMeta[ep.company] : undefined;
  const startupUrl = ep.company ? `${site.url}/startups/${companySlug(ep.company)}/` : undefined;

  // Guard against YouTube description timestamps that exceed the actual video lengthSeconds.
  const validChapters = ep.chapters.filter((c) => !ep.lengthSeconds || c.start < ep.lengthSeconds);
  const clips = validChapters.flatMap((c, i) => {
    const nextStart = validChapters[i + 1]?.start ?? ep.lengthSeconds;
    if (nextStart !== undefined && nextStart <= c.start) return [];
    return [
      {
        "@type": "Clip",
        name: c.title,
        startOffset: c.start,
        ...(nextStart !== undefined && { endOffset: nextStart }),
        url: `${pageUrl}?t=${c.start}`,
      },
    ];
  });

  const startupEntity = ep.company
    ? {
        "@type": "Organization",
        "@id": `${startupUrl}#organization`,
        name: ep.company,
        url: meta?.website ?? startupUrl,
        ...(meta?.website && startupUrl && { sameAs: [meta.website] }),
        description: meta?.tagline ?? `${ep.category} startup featured on ${site.name}`,
        ...(meta?.country && {
          address: {
            "@type": "PostalAddress",
            ...(meta.city && { addressLocality: meta.city }),
            addressCountry: meta.country,
          },
        }),
      }
    : undefined;

  const graph: Record<string, unknown>[] = [
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Episodes", path: "/episodes/" },
      { name: ep.category, path: `/topics/${categorySlug(ep.category)}/` },
      { name: ep.title, path: `/episodes/${slug}/` },
    ]),
    {
      "@type": "VideoObject",
      "@id": `${pageUrl}#video`,
      name: ep.title,
      description,
      thumbnailUrl: [thumb(ep.id), thumbFallback(ep.id)],
      embedUrl: `https://www.youtube.com/embed/${ep.id}`,
      url: pageUrl,
      sameAs: ytUrl,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
      potentialAction: {
        "@type": "SeekToAction",
        target: `${pageUrl}?t={seek_to_second_number}`,
        "startOffset-input": "required name=seek_to_second_number",
      },
      ...(uploadDate && { uploadDate }),
      ...(duration && { duration }),
      ...(options?.transcript && { transcript: options.transcript }),
      ...(clips.length > 0 && { hasPart: clips }),
    },
  ];

  if (ep.kind === "episode") {
    const guestEntity = ep.guest
      ? {
          "@type": "Person",
          name: ep.guest,
          ...(ep.role && { jobTitle: ep.role }),
          ...(startupEntity && { worksFor: startupEntity }),
        }
      : undefined;

    graph.push({
      "@type": "PodcastEpisode",
      "@id": `${pageUrl}#episode`,
      name: ep.title,
      description,
      url: pageUrl,
      partOfSeries: { "@id": SERIES_ID },
      associatedMedia: { "@id": `${pageUrl}#video` },
      ...(uploadDate && { datePublished: uploadDate }),
      ...(duration && { timeRequired: duration }),
      ...(guestEntity && { actor: guestEntity }),
      ...(startupEntity && { about: startupEntity }),
    });
  } else {
    graph.push({
      "@type": "LearningResource",
      "@id": `${pageUrl}#tutorial`,
      name: ep.title,
      description,
      url: pageUrl,
      inLanguage: "en",
      learningResourceType: "Video Tutorial",
      author: { "@id": HOST_ID },
      publisher: { "@id": ORG_ID },
      associatedMedia: { "@id": `${pageUrl}#video` },
      ...(uploadDate && { datePublished: uploadDate }),
      ...(duration && { timeRequired: duration }),
      ...(startupEntity && { about: startupEntity }),
    });
  }

  if (options?.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: options.faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/** Article + BreadcrumbList + FAQPage JSON-LD for /guides/[slug]/ AEO comparison guides. */
export function guideGraphJsonLd(guide: {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  faqs: Array<{ q: string; a: string }>;
}) {
  const pageUrl = `${site.url}/guides/${guide.slug}/`;
  const graph: Record<string, unknown>[] = [
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides/" },
      { name: guide.title, path: `/guides/${guide.slug}/` },
    ]),
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: guide.title,
      description: guide.description,
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      inLanguage: "en",
      datePublished: isoUploadDate(guide.published),
      dateModified: isoUploadDate(guide.updated),
      image: `${site.url}/og.png`,
      author: { "@id": HOST_ID },
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": WEBSITE_ID },
    },
  ];

  if (guide.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: guide.faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/** CollectionPage + BreadcrumbList JSON-LD for topic hubs and /tutorials/. */
export function topicGraphJsonLd(category: Category, items: FullEpisode[]) {
  const slug = categorySlug(category);
  const meta = categoryMeta[category];
  const pageUrl = `${site.url}/topics/${slug}/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Episodes", path: "/episodes/" },
        { name: category, path: `/topics/${slug}/` },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        name: `${meta.headline} · ${site.name}`,
        description: meta.description,
        url: pageUrl,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map((e, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: e.title,
            url: `${site.url}/episodes/${slugOf(e)}/`,
          })),
        },
      },
    ],
  };
}

/** ProfilePage + Organization + Person + BreadcrumbList JSON-LD for /startups/[slug]/. */
export function startupGraphJsonLd(company: Company) {
  const pageUrl = `${site.url}/startups/${company.slug}/`;
  const main = company.episodes.find((e) => e.kind === "episode") ?? company.episodes[0];
  const description =
    company.tagline ??
    main?.notes ??
    `${company.name} live product demo and founder story on ${site.name}.`;

  const orgEntity: Record<string, unknown> = {
    "@type": "Organization",
    "@id": `${pageUrl}#organization`,
    name: company.name,
    description,
    url: company.website ?? pageUrl,
    ...(company.website && { sameAs: [company.website] }),
    ...(company.country && {
      address: {
        "@type": "PostalAddress",
        ...(company.city && { addressLocality: company.city }),
        addressCountry: company.country,
      },
    }),
    ...(company.people.length > 0 && {
      founder: company.people.map((p) => ({
        "@type": "Person",
        name: p.name,
        ...(p.role && { jobTitle: p.role }),
      })),
    }),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Founders", path: "/founders/" },
        { name: company.name, path: `/startups/${company.slug}/` },
      ]),
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#webpage`,
        name: `${company.name} — Live Demo & Founder Story · ${site.name}`,
        description,
        url: pageUrl,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": `${pageUrl}#organization` },
      },
      orgEntity,
    ],
  };
}
