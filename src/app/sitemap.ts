import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://nexaclean.id";

  return [
    {
      url: baseUrl,
      lastModified: "2026-11-28",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/laundry-hotel`,
      lastModified: "2026-11-28",
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
