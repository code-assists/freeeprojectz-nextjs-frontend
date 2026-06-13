"use client";

// =============================================================================
// FreeProjectz — Auth Context & Provider
// =============================================================================
// Global authentication state management using React Context.
// Handles login, registration, Google OAuth, logout, token refresh,
// and session persistence via localStorage.
// =============================================================================

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { User, LoginRequest, RegisterRequest } from "@/lib/types/user";
import {
  loginApi,
  registerApi,
  googleLoginApi,
  logoutApi,
  refreshTokenApi,
  getProfileApi,
} from "@/lib/api/auth";

// ---------------------------------------------------------------------------
// Context Types
// ---------------------------------------------------------------------------
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  googleLogin: (credential: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  updateUserState: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ---------------------------------------------------------------------------
// Token Storage Helpers
// ---------------------------------------------------------------------------
function storeTokens(accessToken: string, refreshToken: string) {
  localStorage.setItem("access_token", accessToken);
  localStorage.setItem("refresh_token", refreshToken);
}

function clearTokens() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
}

function getStoredRefreshToken(): string | null {
  return localStorage.getItem("refresh_token");
}

function getStoredAccessToken(): string | null {
  return localStorage.getItem("access_token");
}

// ---------------------------------------------------------------------------
// Auth Provider
// ---------------------------------------------------------------------------
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user;

  /** Restore session from stored tokens */
  async function restoreSession() {
    try {
      const accessToken = getStoredAccessToken();
      if (!accessToken) {
        setIsLoading(false);
        return;
      }

      // Try to get profile with existing access token
      const response = await getProfileApi();
      if (response.success && response.data) {
        setUser(response.data);
      } else {
        // Access token expired or invalid — try refresh
        const refreshToken = getStoredRefreshToken();
        if (refreshToken) {
          const refreshResponse = await refreshTokenApi(refreshToken);
          if (refreshResponse.success && refreshResponse.data) {
            storeTokens(
              refreshResponse.data.access_token,
              refreshResponse.data.refresh_token
            );
            setUser(refreshResponse.data.user);
          } else {
            clearTokens();
          }
        } else {
          clearTokens();
        }
      }
    } catch {
      // Network error during session restore — don't clear tokens,
      // the user may just be offline temporarily. They'll get fresh
      // state on the next successful API call.
      console.warn("Session restore failed (likely network issue)");
    } finally {
      setIsLoading(false);
    }
  }

  // Restore session on mount
  useEffect(() => {
    Promise.resolve().then(() => {
      restoreSession();
    });
  }, []);

  // Auto-refresh token every 12 minutes (token expires in 15m)
  useEffect(() => {
    if (!isAuthenticated) return;

    const interval = setInterval(async () => {
      try {
        const refreshToken = getStoredRefreshToken();
        if (!refreshToken) return;

        const response = await refreshTokenApi(refreshToken);
        if (response.success && response.data) {
          storeTokens(response.data.access_token, response.data.refresh_token);
          setUser(response.data.user);
        }
      } catch {
        // Silent refresh failure — don't logout, let the next API call handle it
        console.warn("Token refresh failed silently");
      }
    }, 12 * 60 * 1000); // 12 minutes

    return () => clearInterval(interval);
  }, [isAuthenticated]);

  /** Login with email + password */
  const login = useCallback(async (data: LoginRequest) => {
    const response = await loginApi(data);
    if (response.success && response.data) {
      storeTokens(response.data.access_token, response.data.refresh_token);
      setUser(response.data.user);
    } else {
      throw new Error(response.message || "Invalid email or password");
    }
  }, []);

  /** Register new account */
  const register = useCallback(async (data: RegisterRequest) => {
    const response = await registerApi(data);
    if (response.success && response.data) {
      storeTokens(response.data.access_token, response.data.refresh_token);
      setUser(response.data.user);
    } else {
      throw new Error(response.message || "Registration failed. Please try again.");
    }
  }, []);

  /** Login/register with Google */
  const googleLogin = useCallback(async (credential: string) => {
    const response = await googleLoginApi(credential);
    if (response.success && response.data) {
      storeTokens(response.data.access_token, response.data.refresh_token);
      setUser(response.data.user);
    } else {
      throw new Error(response.message || "Google login failed. Please try again.");
    }
  }, []);

  /** Logout */
  const logout = useCallback(async () => {
    try {
      await logoutApi();
    } catch {
      // Ignore logout API errors
    } finally {
      clearTokens();
      setUser(null);
    }
  }, []);

  /** Refresh user profile from API */
  const refreshUser = useCallback(async () => {
    try {
      const response = await getProfileApi();
      if (response.success && response.data) {
        setUser(response.data);
      }
    } catch {
      // Silent failure
    }
  }, []);

  /** Directly update user state (e.g., after profile edit) */
  const updateUserState = useCallback((updatedUser: User) => {
    setUser(updatedUser);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        login,
        register,
        googleLogin,
        logout,
        refreshUser,
        updateUserState,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
