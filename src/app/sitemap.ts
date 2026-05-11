import type { MetadataRoute } from "next";
import content from "@/data/content.json";

const siteUrl = content.settings.siteUrl || "https://your-domain.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
