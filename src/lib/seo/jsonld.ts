// =============================================================================
// FreeProjectz — JSON-LD Structured Data Generators
// =============================================================================

import { SITE_NAME, SITE_URL } from "@/lib/constants";
import type { Project } from "@/lib/types/project";

/** Website schema */
export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Premium source code projects for students and developers. Download PHP, Java, Python, React, Angular projects with full documentation.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/projects?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/** Organization schema */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    sameAs: [],
    contactPoint: {
      "@type": "ContactPoint",
      email: "contact@freeprojectz.com",
      contactType: "customer support",
    },
  };
}

/** Breadcrumb schema */
export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

/** Product schema for project detail pages */
export function generateProductSchema(project: Project) {
  const image =
    project.images?.[0]?.s3Url || `${SITE_URL}/images/placeholder.png`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: project.title,
    description: project.shortDescription || project.metaTags?.description || "",
    image,
    url: `${SITE_URL}${project.urlAlias}`,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    category: project.projectType,
    offers: {
      "@type": "Offer",
      price: project.discountedPrice || project.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}${project.urlAlias}`,
      ...(project.price > project.discountedPrice && {
        priceValidUntil: new Date(
          Date.now() + 365 * 24 * 60 * 60 * 1000,
        ).toISOString().split("T")[0],
      }),
    },
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Frontend Technology",
        value: project.frontend,
      },
      {
        "@type": "PropertyValue",
        name: "Database Technology",
        value: project.database,
      },
    ],
  };
}
