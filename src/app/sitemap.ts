import type { MetadataRoute } from "next";
import { categories, categorySlug, companies, episodes, slugOf } from "@/lib/episodes";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPublished = episodes.find((e) => e.published)?.published;
  const latestDate = latestPublished ? new Date(`${latestPublished}T00:00:00Z`) : undefined;

  const pages: Array<{ path: string; changeFrequency: "weekly" | "monthly"; priority: number }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "episodes/", changeFrequency: "weekly", priority: 0.9 },
    { path: "tutorials/", changeFrequency: "weekly", priority: 0.85 },
    { path: "guides/", changeFrequency: "weekly", priority: 0.9 },
    { path: "founders/", changeFrequency: "weekly", priority: 0.9 },
    { path: "about/", changeFrequency: "monthly", priority: 0.7 },
    { path: "apply/", changeFrequency: "monthly", priority: 0.7 },
    { path: "sponsor/", changeFrequency: "monthly", priority: 0.6 },
  ];

  const guidePages = guides.map((g) => ({
    url: `${site.url}/guides/${g.slug}/`,
    lastModified: new Date(`${g.updated}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const topicPages = categories.map((cat) => {
    const newest = episodes.find((e) => e.category === cat && e.published)?.published;
    return {
      url: `${site.url}/topics/${categorySlug(cat)}/`,
      ...(newest && { lastModified: new Date(`${newest}T00:00:00Z`) }),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    };
  });

  const startupPages = companies().map((c) => {
    const newest = c.episodes.find((e) => e.published)?.published;
    return {
      url: `${site.url}/startups/${c.slug}/`,
      ...(newest && { lastModified: new Date(`${newest}T00:00:00Z`) }),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    };
  });

  return [
    ...pages.map(({ path, changeFrequency, priority }) => ({
      url: `${site.url}/${path}`,
      ...(latestDate && { lastModified: latestDate }),
      changeFrequency,
      priority,
    })),
    ...guidePages,
    ...topicPages,
    ...startupPages,
    ...episodes.map((e) => ({
      url: `${site.url}/episodes/${slugOf(e)}/`,
      ...(e.published && { lastModified: new Date(`${e.published}T00:00:00Z`) }),
      changeFrequency: "monthly" as const,
      priority: e.featured ? 0.85 : 0.8,
    })),
  ];
}
