import { getEpisodeFaqs } from "@/lib/episode-faqs";
import { categorySlug, companies, companySlug, episodes, formatTime, slugOf, watchUrl } from "@/lib/episodes";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const startupList = companies();

  const lines: string[] = [
    `# ${site.name} — Full Show Index`,
    "",
    `> ${site.tagline}. ${site.description}`,
    "",
    `- Canonical URL: ${site.url}/`,
    `- RSS Feed: ${site.url}/feed.xml`,
    `- Founder & Host: ${site.founder.name} (Founder of Maybe Labs: ${site.founder.ventures[0].url} and ShowMeYourSaaS: ${site.founder.ventures[1].url})`,
    `- Host Profiles: X (${site.founder.links.x}), LinkedIn (${site.founder.links.linkedin}), Substack (${site.founder.links.substack})`,
    `- Cadence: ${site.cadence}`,
    `- YouTube: ${site.links.youtube}`,
    `- Spotify: ${site.links.spotify}`,
    "",
    `## Field Guides & Comparisons (${guides.length})`,
    "",
  ];

  for (const g of guides) {
    lines.push(`### ${g.title}`);
    lines.push(`- URL: ${site.url}/guides/${g.slug}/`);
    lines.push(`- Updated: ${g.updated}`);
    lines.push("");
    lines.push(g.tldr);
    lines.push("");
    lines.push("Key takeaways:");
    for (const t of g.takeaways) lines.push(`- ${t}`);
    if (g.faqs.length) {
      lines.push("");
      lines.push("FAQ:");
      for (const f of g.faqs) lines.push(`- Q: ${f.q} — A: ${f.a}`);
    }
    lines.push("");
  }

  lines.push(`## European Startups & Founders Featured (${startupList.length})`);
  lines.push("");
  for (const c of startupList) {
    const people = c.people.map((p) => (p.role ? `${p.name} (${p.role})` : p.name)).join(", ");
    const origin = [c.city, c.country].filter(Boolean).join(", ");
    const details = [
      c.category,
      origin || null,
      c.website ? `Website: ${c.website}` : null,
      `Profile: ${site.url}/startups/${c.slug}/`,
    ]
      .filter(Boolean)
      .join(" | ");
    lines.push(`- **${c.name}** (${details})${people ? ` — ${people}` : ""}${c.tagline ? `. ${c.tagline}` : ""}`);
  }
  lines.push("");
  lines.push(`## Episodes & Tutorials (${episodes.length})`);
  lines.push("");

  for (const e of episodes) {
    lines.push(`### ${e.title}`);
    lines.push(`- URL: ${site.url}/episodes/${slugOf(e)}/`);
    lines.push(`- YouTube: ${watchUrl(e.id)}`);
    lines.push(`- Format: ${e.kind === "tutorial" ? "Tutorial" : "Founder episode"}`);
    lines.push(`- Category: ${e.category} (${site.url}/topics/${categorySlug(e.category)}/)`);
    if (e.guest) lines.push(`- Guest: ${e.guest}${e.role ? `, ${e.role}` : ""}`);
    if (e.company) lines.push(`- Company / Product: ${e.company} (${site.url}/startups/${companySlug(e.company)}/)`);
    if (e.published) lines.push(`- Published: ${e.published}`);
    if (e.duration) lines.push(`- Duration: ${e.duration}`);
    if (e.notes) {
      lines.push("");
      lines.push(e.notes.trim());
    }
    if (e.takeaways?.length) {
      lines.push("");
      lines.push("Key topics:");
      for (const t of e.takeaways) lines.push(`- ${t}`);
    }
    const faqs = getEpisodeFaqs(e.id);
    if (faqs.length) {
      lines.push("");
      lines.push("Key questions answered:");
      for (const f of faqs) lines.push(`- Q: ${f.q} — A: ${f.a}`);
    }
    if (e.chapters.length) {
      lines.push("");
      lines.push("Chapters:");
      for (const c of e.chapters) lines.push(`- ${formatTime(c.start)} ${c.title}`);
    }
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
