// =============================================================================
// FreeProjectz — API Type Definitions
// =============================================================================

export interface ApiListResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    nextToken: string | null;
  };
}

export interface ApiItemResponse<T> {
  success: boolean;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
}

export interface PaginationParams {
  limit?: number;
  nextToken?: string;
}

export type SearchFilter =
  | { frontend: string }
  | { database: string }
  | { projectType: string }
  | { tag: string };
