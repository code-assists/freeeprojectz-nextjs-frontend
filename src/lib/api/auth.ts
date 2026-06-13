// =============================================================================
// FreeProjectz — Auth API Client
// =============================================================================
// Client-side fetch wrapper for authentication endpoints.
// Unlike the server-side apiFetch, this runs in the browser with no caching.
// Automatically attaches Authorization header for protected endpoints.
//
// DESIGN: authFetch ALWAYS returns the parsed JSON body (never throws on HTTP
// errors). Only true network/parse failures throw. This lets AuthContext
// inspect response.success to decide what to do, and surface the backend's
// error message to the user via toast.
// =============================================================================

import { API_URL } from "@/lib/constants";
import type {
  AuthResponse,
  ApiAuthResponse,
  LoginRequest,
  RegisterRequest,
  UpdateProfileRequest,
  ChangePasswordRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  User,
} from "@/lib/types/user";

// ---------------------------------------------------------------------------
// Base Fetch Helper
// ---------------------------------------------------------------------------
async function authFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_URL}${path}`;

  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...options.headers,
      },
    });
  } catch {
    // True network failure (DNS, CORS, offline, timeout)
    throw new Error("Network error. Please check your connection and try again.");
  }

  // Parse JSON body — works for both success and error responses
  let data: T;
  try {
    data = await response.json();
  } catch {
    // Non-JSON response (e.g. 502 from API Gateway)
    throw new Error(`Server error (${response.status}). Please try again later.`);
  }

  // Return the parsed body as-is. The caller (AuthContext) checks
  // response.success to decide whether the operation succeeded.
  // We do NOT throw on non-200 status codes — the backend always returns
  // structured { success, message, data } even for 400/401/409 errors.
  return data;
}

/** Helper to get auth headers */
function authHeaders(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("access_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// ---------------------------------------------------------------------------
// Auth Endpoints
// ---------------------------------------------------------------------------

/** POST /auth/register */
export async function registerApi(data: RegisterRequest): Promise<AuthResponse> {
  return authFetch<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/** POST /auth/login */
export async function loginApi(data: LoginRequest): Promise<AuthResponse> {
  return authFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/** POST /auth/google-login */
export async function googleLoginApi(credential: string): Promise<AuthResponse> {
  return authFetch<AuthResponse>("/auth/google-login", {
    method: "POST",
    body: JSON.stringify({ credential }),
  });
}

/** POST /auth/logout */
export async function logoutApi(): Promise<{ success: boolean; message: string }> {
  return authFetch("/auth/logout", {
    method: "POST",
    headers: authHeaders(),
  });
}

/** POST /auth/refresh-token */
export async function refreshTokenApi(
  refresh_token: string
): Promise<AuthResponse> {
  return authFetch<AuthResponse>("/auth/refresh-token", {
    method: "POST",
    body: JSON.stringify({ refresh_token }),
  });
}

/** POST /auth/forgot-password */
export async function forgotPasswordApi(
  data: ForgotPasswordRequest
): Promise<{ success: boolean; message: string }> {
  return authFetch("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/** POST /auth/reset-password */
export async function resetPasswordApi(
  data: ResetPasswordRequest
): Promise<{ success: boolean; message: string }> {
  return authFetch("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/** POST /auth/change-password */
export async function changePasswordApi(
  data: ChangePasswordRequest
): Promise<{ success: boolean; message: string }> {
  return authFetch("/auth/change-password", {
    method: "POST",
    body: JSON.stringify(data),
    headers: authHeaders(),
  });
}

// ---------------------------------------------------------------------------
// User Profile Endpoints
// ---------------------------------------------------------------------------

/** GET /users/me */
export async function getProfileApi(): Promise<ApiAuthResponse> {
  return authFetch<ApiAuthResponse>("/users/me", {
    method: "GET",
    headers: authHeaders(),
  });
}

/** PUT /users/me */
export async function updateProfileApi(
  data: UpdateProfileRequest
): Promise<ApiAuthResponse & { data?: User }> {
  return authFetch("/users/me", {
    method: "PUT",
    body: JSON.stringify(data),
    headers: authHeaders(),
  });
}
