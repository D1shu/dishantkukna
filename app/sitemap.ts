import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://dishantpatel.dev";

/**
 * Generates `/sitemap.xml` for search engine indexing.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: "2026-11-28",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
