import { episodes, slugOf, thumb } from "@/lib/episodes";
import { site } from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function rfc2822(published?: string): string {
  const date = published ? new Date(`${published}T12:00:00Z`) : new Date();
  return Number.isNaN(date.getTime()) ? new Date().toUTCString() : date.toUTCString();
}

export function GET() {
  const latestPub = episodes.find((e) => e.published)?.published;
  const items = episodes
    .map((ep) => {
      const url = `${site.url}/episodes/${slugOf(ep)}/`;
      const who = [ep.guest, ep.company].filter(Boolean).join(" — ");
      const summary = ep.notes
        ? ep.notes.replace(/\s+/g, " ").trim()
        : who
          ? `${who} on ${site.name}: ${ep.title}.`
          : ep.title;
      const author = ep.guest ? `${ep.guest}${ep.company ? ` (${ep.company})` : ""}` : site.host;

      return [
        "    <item>",
        `      <title>${escapeXml(ep.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${rfc2822(ep.published)}</pubDate>`,
        `      <category>${escapeXml(ep.category)}</category>`,
        `      <description>${escapeXml(summary)}</description>`,
        `      <dc:creator>${escapeXml(author)}</dc:creator>`,
        `      <media:thumbnail url="${escapeXml(thumb(ep.id))}" width="1280" height="720" />`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">',
    "  <channel>",
    `    <title>${escapeXml(site.name)}</title>`,
    `    <link>${escapeXml(`${site.url}/`)}</link>`,
    `    <description>${escapeXml(site.description)}</description>`,
    "    <language>en</language>",
    `    <lastBuildDate>${rfc2822(latestPub)}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(`${site.url}/feed.xml`)}" rel="self" type="application/rss+xml" />`,
    "    <image>",
    `      <url>${escapeXml(`${site.url}/logo.png`)}</url>`,
    `      <title>${escapeXml(site.name)}</title>`,
    `      <link>${escapeXml(`${site.url}/`)}</link>`,
    "    </image>",
    items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
