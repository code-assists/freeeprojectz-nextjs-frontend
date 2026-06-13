import { redirect, notFound } from "next/navigation";
import { apiFetch } from "@/lib/api/client";
import type { ApiItemResponse } from "@/lib/types/api";
import type { Project } from "@/lib/types/project";

interface Props {
  params: Promise<{ slug: string }>;
}

/**
 * Slug resolver: /p/[slug]
 * The list endpoint returns only `slug` (last path segment).
 * This page looks up the project by slug and redirects
 * to the canonical urlAlias (full multi-segment path).
 */
export default async function SlugResolverPage({ params }: Props) {
  const { slug } = await params;
  let alias: string | null = null;

  try {
    const res = await apiFetch<ApiItemResponse<Project>>(
      `/project-by-slug?slug=${encodeURIComponent(slug)}`,
      { revalidate: 3600 }
    );

    if (res.success && res.data?.urlAlias) {
      // Normalize urlAlias: ensure it begins with a leading slash so
      // redirect always resolves to the canonical absolute path on this host.
      alias = res.data.urlAlias.startsWith("/") ? res.data.urlAlias : `/${res.data.urlAlias}`;
    }
  } catch {
    // slug alone didn't match — 404
  }

  if (alias) {
    redirect(alias);
  }

  notFound();
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: `Loading — ${slug}` };
}
