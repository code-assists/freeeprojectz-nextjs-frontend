"use client";

// =============================================================================
// FreeProjectz — Client-Side Providers
// =============================================================================
// Wraps the app with AuthProvider, GoogleOAuthProvider, and Toaster.
// This is a client component because AuthProvider uses React hooks.
// =============================================================================

import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider } from "@/lib/auth/AuthContext";
import { Toaster } from "@/components/ui/Toast";
import { GOOGLE_CLIENT_ID } from "@/lib/constants";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <AuthProvider>
        {children}
        <Toaster />
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}
