import { categories, companies, episodes, slugOf } from "@/lib/episodes";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const founderEpisodes = episodes.filter((e) => e.kind === "episode");
  const tutorials = episodes.filter((e) => e.kind === "tutorial");
  const startupList = companies();

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.tagline}. ${site.description}`,
    "",
    `- Website: ${site.url}/`,
    `- Founder & Host: ${site.founder.name} (Founder of Maybe Labs: ${site.founder.ventures[0].url} and ShowMeYourSaaS: ${site.founder.ventures[1].url})`,
    `- Host Profiles: X (${site.founder.links.x}), LinkedIn (${site.founder.links.linkedin}), Substack (${site.founder.links.substack})`,
    `- Cadence: ${site.cadence}`,
    `- YouTube: ${site.links.youtube}`,
    `- Spotify: ${site.links.spotify}`,
    `- LinkedIn: ${site.links.linkedin}`,
    `- Topics: ${categories.join(", ")}`,
    `- Full catalog with summaries and chapters: ${site.url}/llms-full.txt`,
    "",
    "## Key Pages",
    "",
    `- [Home](${site.url}/): Overview, latest episode, founder marquee, and featured demos`,
    `- [All Episodes](${site.url}/episodes/): Searchable catalog of ${founderEpisodes.length} founder episodes and ${tutorials.length} tutorials`,
    `- [Featured Founders & Products](${site.url}/founders/): Directory of ${startupList.length} European startups demoed on the show`,
    `- [About & FAQ](${site.url}/about/): Mission, host & team, and frequently asked questions`,
    `- [Apply to Demo](${site.url}/apply/): Eligibility and application for European founders`,
    `- [Sponsor the Show](${site.url}/sponsor/): Sponsorship formats and audience overview`,
    "",
    `## Featured Founder Episodes (${founderEpisodes.length})`,
    "",
    ...founderEpisodes.map((e) => {
      const who = [e.guest, e.company].filter(Boolean).join(" — ");
      return `- [${e.title}](${site.url}/episodes/${slugOf(e)}/)${who ? ` (${who}, ${e.category})` : ` (${e.category})`}`;
    }),
    "",
    `## Product Tutorials (${tutorials.length})`,
    "",
    ...tutorials.map(
      (e) =>
        `- [${e.title}](${site.url}/episodes/${slugOf(e)}/)${e.company ? ` (${e.company}, ${e.category})` : ` (${e.category})`}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
