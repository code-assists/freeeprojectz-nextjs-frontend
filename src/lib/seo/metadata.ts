// =============================================================================
// FreeProjectz — SEO Metadata Helpers
// =============================================================================

import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import type { MetaTags } from "@/lib/types/project";

interface PageMetadataOptions {
  title: string;
  description: string;
  keywords?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

/** Generate consistent page metadata */
export function createPageMetadata(options: PageMetadataOptions): Metadata {
  const { title, description, keywords, path = "", image, noIndex = false } = options;
  const url = `${SITE_URL}${path}`;
  const fullTitle = path === "/" || path === "" ? title : `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    keywords: keywords || undefined,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      ...(image && { images: [{ url: image, width: 1200, height: 630, alt: title }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image && { images: [image] }),
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

/** Generate metadata from API metaTags */
export function createProjectMetadata(
  metaTags: MetaTags,
  urlAlias: string,
  image?: string,
): Metadata {
  return createPageMetadata({
    title: metaTags.title || "Project Details",
    description: metaTags.description || metaTags.abstract || "",
    keywords: metaTags.keywords,
    path: urlAlias,
    image,
  });
}
