import type { MetadataRoute } from "next";
import content from "@/data/content.json";

const siteUrl = content.settings.siteUrl || "https://your-domain.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
