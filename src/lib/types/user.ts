// =============================================================================
// FreeProjectz — User Type Definitions
// =============================================================================

/** Login type enum */
export type LoginType = "NORMAL" | "GOOGLE";

/** User status enum */
export type UserStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED";

/** Full user profile (as returned by API, without password_hash) */
export interface User {
  user_id: string;
  name: string;
  email: string;
  mobile: string;
  isd_code: string;
  technology: string;
  country: string;
  city: string;
  gmail_id: string;
  profile_picture: string;
  login_type: LoginType;
  status: UserStatus;
  created_at: string;
  updated_at: string;
  last_login_at: string;
}

/** JWT token pair */
export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}

/** Auth response from login/register */
export interface AuthResponse {
  success: boolean;
  message?: string;
  data?: {
    user: User;
    access_token: string;
    refresh_token: string;
  };
}

/** Generic API response */
export interface ApiAuthResponse {
  success: boolean;
  message?: string;
  data?: User;
}

/** Login request payload */
export interface LoginRequest {
  email: string;
  password: string;
}

/** Registration request payload */
export interface RegisterRequest {
  name: string;
  email: string;
  mobile: string;
  isd_code: string;
  password: string;
  technology: string;
  country: string;
  city: string;
}

/** Profile update request payload */
export interface UpdateProfileRequest {
  name?: string;
  mobile?: string;
  isd_code?: string;
  technology?: string;
  country?: string;
  city?: string;
}

/** Change password request */
export interface ChangePasswordRequest {
  current_password: string;
  new_password: string;
}

/** Forgot password request */
export interface ForgotPasswordRequest {
  email: string;
}

/** Reset password request */
export interface ResetPasswordRequest {
  token: string;
  new_password: string;
}
