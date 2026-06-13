import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

// Static pages
const STATIC_PAGES: MetadataRoute.Sitemap = [
  { url: SITE_URL, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
  { url: `${SITE_URL}/projects`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
  { url: `${SITE_URL}/about-us`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  { url: `${SITE_URL}/contact-us`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
  { url: `${SITE_URL}/login`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  { url: `${SITE_URL}/register`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Start with static pages
  const urls: MetadataRoute.Sitemap = [...STATIC_PAGES];

  // Fetch project slugs from API for dynamic project pages
  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "";
    let nextToken: string | null = null;
    let page = 0;
    const MAX_PAGES = 50; // Safety limit

    do {
      const searchParams = new URLSearchParams({ limit: "100" });
      if (nextToken) searchParams.set("nextToken", nextToken);

      const res = await fetch(`${API_URL}/projects?${searchParams.toString()}`, {
        next: { revalidate: 86400 },
      });

      if (!res.ok) break;

      const data = await res.json();
      const projects = data?.data || [];

      for (const project of projects) {
        if (project.slug) {
          urls.push({
            url: `${SITE_URL}${project.slug}`,
            lastModified: project.updatedAt ? new Date(project.updatedAt) : new Date(),
            changeFrequency: "weekly",
            priority: 0.8,
          });
        }
      }

      nextToken = data?.pagination?.nextToken || null;
      page++;
    } while (nextToken && page < MAX_PAGES);
  } catch {
    // Return static pages only if API fails
  }

  return urls;
}
