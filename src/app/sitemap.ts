import type { MetadataRoute } from "next";
import { episodes, slugOf } from "@/lib/episodes";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPublished = episodes.find((e) => e.published)?.published;
  const latestDate = latestPublished ? new Date(`${latestPublished}T00:00:00Z`) : undefined;

  const pages: Array<{ path: string; changeFrequency: "weekly" | "monthly"; priority: number }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "episodes/", changeFrequency: "weekly", priority: 0.9 },
    { path: "founders/", changeFrequency: "weekly", priority: 0.9 },
    { path: "about/", changeFrequency: "monthly", priority: 0.7 },
    { path: "apply/", changeFrequency: "monthly", priority: 0.7 },
    { path: "sponsor/", changeFrequency: "monthly", priority: 0.6 },
  ];

  return [
    ...pages.map(({ path, changeFrequency, priority }) => ({
      url: `${site.url}/${path}`,
      ...(latestDate && { lastModified: latestDate }),
      changeFrequency,
      priority,
    })),
    ...episodes.map((e) => ({
      url: `${site.url}/episodes/${slugOf(e)}/`,
      ...(e.published && { lastModified: new Date(`${e.published}T00:00:00Z`) }),
      changeFrequency: "monthly" as const,
      priority: e.featured ? 0.85 : 0.8,
    })),
  ];
}
