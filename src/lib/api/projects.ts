// =============================================================================
// FreeProjectz — Projects API Service
// =============================================================================

import { apiFetch } from "./client";
import type { ApiListResponse, ApiItemResponse, PaginationParams } from "@/lib/types/api";
import type { Project, ProjectListItem } from "@/lib/types/project";
import { DEFAULT_PAGE_LIMIT } from "@/lib/constants";

// ---------------------------------------------------------------------------
// List Projects (Scan — paginated)
// ---------------------------------------------------------------------------
export async function getProjects(
  params?: PaginationParams,
): Promise<ApiListResponse<ProjectListItem>> {
  const searchParams = new URLSearchParams();
  searchParams.set("limit", String(params?.limit || DEFAULT_PAGE_LIMIT));
  if (params?.nextToken) {
    searchParams.set("nextToken", params.nextToken);
  }
  return apiFetch<ApiListResponse<ProjectListItem>>(
    `/projects?${searchParams.toString()}`,
    { revalidate: 300, tags: ["projects"] },
  );
}

// ---------------------------------------------------------------------------
// Get Project by ID
// ---------------------------------------------------------------------------
export async function getProjectById(projectId: string): Promise<Project> {
  const encoded = encodeURIComponent(projectId);
  const res = await apiFetch<ApiItemResponse<Project>>(
    `/projects/${encoded}`,
    { revalidate: 3600, tags: ["project", projectId] },
  );
  return res.data;
}

// ---------------------------------------------------------------------------
// Get Project by Slug (primary API for SSR)
// ---------------------------------------------------------------------------
export async function getProjectBySlug(slug: string): Promise<Project> {
  const res = await apiFetch<ApiItemResponse<Project>>(
    `/project-by-slug?slug=${encodeURIComponent(slug)}`,
    { revalidate: 3600, tags: ["project", slug] },
  );
  return res.data;
}

// ---------------------------------------------------------------------------
// Get Projects by Frontend Technology
// ---------------------------------------------------------------------------
export async function getProjectsByFrontend(
  frontend: string,
  params?: PaginationParams,
): Promise<ApiListResponse<ProjectListItem>> {
  const searchParams = new URLSearchParams();
  searchParams.set("limit", String(params?.limit || DEFAULT_PAGE_LIMIT));
  if (params?.nextToken) {
    searchParams.set("nextToken", params.nextToken);
  }
  return apiFetch<ApiListResponse<ProjectListItem>>(
    `/projects/frontend/${encodeURIComponent(frontend)}?${searchParams.toString()}`,
    { revalidate: 300, tags: ["projects", "frontend", frontend] },
  );
}

// ---------------------------------------------------------------------------
// Get Projects by Database Technology
// ---------------------------------------------------------------------------
export async function getProjectsByDatabase(
  database: string,
  params?: PaginationParams,
): Promise<ApiListResponse<ProjectListItem>> {
  const searchParams = new URLSearchParams();
  searchParams.set("limit", String(params?.limit || DEFAULT_PAGE_LIMIT));
  if (params?.nextToken) {
    searchParams.set("nextToken", params.nextToken);
  }
  return apiFetch<ApiListResponse<ProjectListItem>>(
    `/projects/database/${encodeURIComponent(database)}?${searchParams.toString()}`,
    { revalidate: 300, tags: ["projects", "database", database] },
  );
}

// ---------------------------------------------------------------------------
// Get Projects by Project Type
// ---------------------------------------------------------------------------
export async function getProjectsByType(
  type: string,
  params?: PaginationParams,
): Promise<ApiListResponse<ProjectListItem>> {
  const searchParams = new URLSearchParams();
  searchParams.set("limit", String(params?.limit || DEFAULT_PAGE_LIMIT));
  if (params?.nextToken) {
    searchParams.set("nextToken", params.nextToken);
  }
  return apiFetch<ApiListResponse<ProjectListItem>>(
    `/projects/project-type/${encodeURIComponent(type)}?${searchParams.toString()}`,
    { revalidate: 300, tags: ["projects", "project-type", type] },
  );
}

// ---------------------------------------------------------------------------
// Get Projects by Tag
// ---------------------------------------------------------------------------
export async function getProjectsByTag(
  tagName: string,
  params?: PaginationParams,
): Promise<ApiListResponse<ProjectListItem>> {
  const searchParams = new URLSearchParams();
  searchParams.set("limit", String(params?.limit || DEFAULT_PAGE_LIMIT));
  if (params?.nextToken) {
    searchParams.set("nextToken", params.nextToken);
  }
  return apiFetch<ApiListResponse<ProjectListItem>>(
    `/projects/tag/${encodeURIComponent(tagName)}?${searchParams.toString()}`,
    { revalidate: 300, tags: ["projects", "tag", tagName] },
  );
}

// ---------------------------------------------------------------------------
// Unified Search
// ---------------------------------------------------------------------------
export async function searchProjects(
  filter: Record<string, string>,
  params?: PaginationParams,
): Promise<ApiListResponse<ProjectListItem>> {
  const searchParams = new URLSearchParams(filter);
  searchParams.set("limit", String(params?.limit || DEFAULT_PAGE_LIMIT));
  if (params?.nextToken) {
    searchParams.set("nextToken", params.nextToken);
  }
  return apiFetch<ApiListResponse<ProjectListItem>>(
    `/search?${searchParams.toString()}`,
    { revalidate: 0, tags: ["search"] }, // No revalidate for search so it returns fresh results
  );
}

// ---------------------------------------------------------------------------
// Get All Projects for Sitemap (paginate through all)
// ---------------------------------------------------------------------------
export async function getAllProjectSlugs(): Promise<
  Array<{ slug: string; urlAlias: string; updatedAt?: string }>
> {
  const allSlugs: Array<{ slug: string; urlAlias: string; updatedAt?: string }> = [];
  let nextToken: string | null = null;

  do {
    const params: PaginationParams = { limit: 100 };
    if (nextToken) params.nextToken = nextToken;

    const response = await getProjects(params);
    // List endpoint doesn't return urlAlias — we'd need to construct it
    // For sitemap, we use the slug field from list items
    for (const item of response.data) {
      allSlugs.push({
        slug: item.slug,
        urlAlias: `/${slugToPath(item.frontend, item.projectType)}/${item.slug}`,
      });
    }
    nextToken = response.pagination.nextToken;
  } while (nextToken);

  return allSlugs;
}

/** Helper: construct URL path from frontend + projectType */
function slugToPath(frontend: string, projectType: string): string {
  const frontendSlug = frontend.toLowerCase().replace(/\s+/g, "-");
  const typeSlug = projectType.toLowerCase().replace(/\s+/g, "-");
  return `${frontendSlug}-${typeSlug}`;
}
