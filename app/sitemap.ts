import type { MetadataRoute } from "next";
import { DRAMAS } from "@/data/dramas";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  return [
    { url: base, changeFrequency: "daily", priority: 1 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.3 },
    ...DRAMAS.map((d) => ({
      url: `${base}/drama/${d.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.9,
    })),
    ...DRAMAS.flatMap((d) =>
      d.items.map((i) => ({
        url: `${base}/drama/${d.slug}/item/${i.id}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }))
    ),
  ];
}
