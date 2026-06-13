// =============================================================================
// FreeProjectz — Utility Functions
// =============================================================================

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format price in INR */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

/** Calculate savings percentage */
export function calculateDiscount(price: number, discountedPrice: number): number {
  if (!price || price <= 0) return 0;
  return Math.round(((price - discountedPrice) / price) * 100);
}

/** Create a URL-safe slug */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Strip "Projects" suffix for display */
export function cleanTechName(name: string): string {
  return name.replace(/\s*Projects?\s*$/i, "").trim();
}

/** Truncate text with ellipsis */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "…";
}

/** Get relative time string */
export function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}

/**
 * Encode an S3 URL that may contain spaces or special characters in the filename.
 * Splits on '/' and encodes each path segment individually, then re-joins.
 * Preserves the protocol and hostname untouched.
 *
 * Example:
 *   "https://bucket.s3.amazonaws.com/projects/123/images/Mini EBay.png"
 *   → "https://bucket.s3.amazonaws.com/projects/123/images/Mini%20EBay.png"
 */
export function encodeS3Url(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    // Use URL API to parse, then re-encode each path segment
    const parsed = new URL(url);
    // pathname already decodes %20 — we re-encode each segment
    const encodedPath = parsed.pathname
      .split("/")
      .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
      .join("/");
    return `${parsed.protocol}//${parsed.host}${encodedPath}`;
  } catch {
    // Fallback: encode space characters only
    return url.replace(/ /g, "%20");
  }
}
