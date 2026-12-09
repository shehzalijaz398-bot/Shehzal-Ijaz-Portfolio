import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://shehzalijaz.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: "2026-12-07",
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${SITE_URL}/images/shehzal-ijaz.jpg`,
        ...projects.map((project) => `${SITE_URL}${project.image}`),
      ],
    },
  ];
}
