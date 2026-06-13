"use client";

// =============================================================================
// FreeProjectz — Password Input with Strength Meter
// =============================================================================
// Password input field with show/hide toggle and real-time strength indicator.
// =============================================================================

import { useState, useMemo } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface PasswordInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  showStrength?: boolean;
  id?: string;
  autoComplete?: string;
}

interface StrengthResult {
  score: number; // 0-4
  label: string;
  color: string;
  bgColor: string;
}

function calculateStrength(password: string): StrengthResult {
  if (!password) return { score: 0, label: "", color: "", bgColor: "" };

  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password) && /[0-9]/.test(password)) score++;
  if (/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) score++;

  const levels: StrengthResult[] = [
    { score: 0, label: "", color: "", bgColor: "" },
    { score: 1, label: "Weak", color: "text-red-500", bgColor: "bg-red-500" },
    { score: 2, label: "Fair", color: "text-amber-500", bgColor: "bg-amber-500" },
    { score: 3, label: "Good", color: "text-sky-500", bgColor: "bg-sky-500" },
    { score: 4, label: "Strong", color: "text-emerald-500", bgColor: "bg-emerald-500" },
  ];

  return levels[score];
}

export function PasswordInput({
  value,
  onChange,
  placeholder = "Enter password",
  label,
  error,
  showStrength = false,
  id,
  autoComplete,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  const strength = useMemo(
    () => (showStrength ? calculateStrength(value) : null),
    [value, showStrength]
  );

  return (
    <div>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-2">
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={cn(
            "w-full px-4 py-3 pr-11 bg-slate-50 border rounded-xl text-slate-900 text-sm outline-none transition-all placeholder-slate-400",
            error
              ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              : "border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
          )}
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
          tabIndex={-1}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      {/* Strength Meter */}
      {showStrength && value && strength && (
        <div className="mt-2 space-y-1">
          <div className="flex gap-1">
            {[1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-all duration-300",
                  level <= strength.score ? strength.bgColor : "bg-slate-200"
                )}
              />
            ))}
          </div>
          <p className={cn("text-xs font-medium", strength.color)}>
            {strength.label}
          </p>
        </div>
      )}

      {/* Error */}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
