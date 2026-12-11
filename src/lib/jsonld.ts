import type { FullEpisode } from "./episodes";
import { slugOf, thumb, watchUrl } from "./episodes";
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
        url: site.url,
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
        url: site.url,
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
        url: site.url,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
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

/** Connected VideoObject + PodcastEpisode + BreadcrumbList JSON-LD for an episode page. */
export function episodeGraphJsonLd(ep: FullEpisode) {
  const slug = slugOf(ep);
  const pageUrl = `${site.url}/episodes/${slug}/`;
  const ytUrl = watchUrl(ep.id);
  const uploadDate = isoUploadDate(ep.published);
  const duration = ep.lengthSeconds ? isoDuration(ep.lengthSeconds) : undefined;
  const description = ep.notes ?? `${ep.title} on ${site.name}.`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Episodes", item: `${site.url}/episodes/` },
        { "@type": "ListItem", position: 3, name: ep.title, item: pageUrl },
      ],
    },
    {
      "@type": "VideoObject",
      "@id": `${pageUrl}#video`,
      name: ep.title,
      description,
      thumbnailUrl: thumb(ep.id),
      embedUrl: `https://www.youtube.com/embed/${ep.id}`,
      url: pageUrl,
      sameAs: ytUrl,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
      ...(uploadDate && { uploadDate }),
      ...(duration && { duration }),
      ...(ep.chapters.length > 0 && {
        hasPart: ep.chapters.map((c, i) => ({
          "@type": "Clip",
          name: c.title,
          startOffset: c.start,
          ...((ep.chapters[i + 1]?.start ?? ep.lengthSeconds) && {
            endOffset: ep.chapters[i + 1]?.start ?? ep.lengthSeconds,
          }),
          url: `${ytUrl}&t=${c.start}s`,
        })),
      }),
    },
  ];

  if (ep.kind === "episode") {
    const guestEntity = ep.guest
      ? {
          "@type": "Person",
          name: ep.guest,
          ...(ep.role && { jobTitle: ep.role }),
          ...(ep.company && { worksFor: { "@type": "Organization", name: ep.company } }),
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
      ...(ep.company && {
        about: {
          "@type": "Organization",
          name: ep.company,
          description: `${ep.category} startup featured on ${site.name}`,
        },
      }),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
