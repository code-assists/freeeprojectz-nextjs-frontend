// =============================================================================
// FreeProjectz — API Client
// =============================================================================
// Server-side fetch wrapper with caching, revalidation, and error handling.
// Uses native fetch with Next.js cache extensions.
// =============================================================================

import { API_URL } from "@/lib/constants";

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface FetchOptions {
  revalidate?: number | false;
  tags?: string[];
  cache?: RequestCache;
}

/**
 * Server-side fetch wrapper for API Gateway endpoints.
 * Includes automatic JSON parsing and error handling.
 */
export async function apiFetch<T>(
  path: string,
  options: FetchOptions = {},
): Promise<T> {
  const { revalidate = 300, tags, cache } = options;
  const url = `${API_URL}${path}`;

  const fetchOptions: RequestInit & { next?: { revalidate?: number | false; tags?: string[] } } = {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  };

  if (cache) {
    fetchOptions.cache = cache;
  } else if (revalidate !== undefined) {
    fetchOptions.next = { revalidate };
    if (tags) {
      fetchOptions.next.tags = tags;
    }
  }

  const response = await fetch(url, fetchOptions);

  if (!response.ok) {
    const errorBody = await response.text().catch(() => "Unknown error");
    throw new ApiError(response.status, `API error ${response.status}: ${errorBody}`);
  }

  return response.json();
}
