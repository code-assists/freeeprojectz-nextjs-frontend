"use client";

// =============================================================================
// FreeProjectz — Toast Notification System
// =============================================================================
// Wrapper around react-hot-toast with premium styling matching the design system.
// =============================================================================

import { Toaster as HotToaster } from "react-hot-toast";

export function Toaster() {
  return (
    <HotToaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: "#ffffff",
          color: "#0f172a",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          padding: "12px 16px",
          fontSize: "14px",
          fontFamily: "'Inter', system-ui, sans-serif",
          boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.1), 0 4px 8px rgba(15, 23, 42, 0.06)",
        },
        success: {
          iconTheme: {
            primary: "#22c55e",
            secondary: "#ffffff",
          },
        },
        error: {
          iconTheme: {
            primary: "#ef4444",
            secondary: "#ffffff",
          },
          duration: 5000,
        },
      }}
    />
  );
}
