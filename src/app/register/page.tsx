"use client";

// =============================================================================
// FreeProjectz — Register Page (Split-Screen Premium Layout)
// =============================================================================
// Modern registration page with left branding panel and right form card.
// Inspired by Stripe, Clerk, and Vercel authentication pages.
// =============================================================================

import { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Code2, Loader2, CheckCircle2, Users, FolderOpen,
  Star, FileText, Download, Headphones, Layers, ArrowRight,
} from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";
import { useAuth } from "@/lib/auth/AuthContext";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { COUNTRIES } from "@/lib/data/countries";
import { TECHNOLOGIES } from "@/lib/data/technologies";

// ---------------------------------------------------------------------------
// Data mappings
// ---------------------------------------------------------------------------
const countryOptions = COUNTRIES.map((c) => ({
  value: c.name,
  label: `${c.flag} ${c.name}`,
}));
const isdOptions = COUNTRIES.map((c) => ({
  value: c.code,
  label: `${c.flag} ${c.name} (${c.isdCode})`,
}));

/** Look up actual ISD code from country ISO code */
function getIsdCodeByIsoCode(isoCode: string): string {
  return COUNTRIES.find((c) => c.code === isoCode)?.isdCode || "";
}

/** Look up country ISO code from country name */
function getIsoCodeByCountry(countryName: string): string {
  return COUNTRIES.find((c) => c.name.toLowerCase() === countryName.toLowerCase())?.code || "";
}
const techOptions = TECHNOLOGIES.map((t) => ({
  value: t.value,
  label: t.label,
}));

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface FormData {
  name: string;
  email: string;
  mobile: string;
  isd_code: string; // stores ISO country code (e.g. "IN") for unique dropdown mapping
  password: string;
  confirmPassword: string;
  technology: string;
  country: string;
  city: string;
}
interface FormErrors {
  [key: string]: string | undefined;
}

// ---------------------------------------------------------------------------
// Feature items for left panel
// ---------------------------------------------------------------------------
const FEATURES = [
  { icon: Download, label: "Source Code Included" },
  { icon: FileText, label: "Documentation Included" },
  { icon: Layers, label: "Instant Download" },
  { icon: FileText, label: "Project Reports" },
  { icon: Code2, label: "Multiple Technologies" },
  { icon: Headphones, label: "Premium Support" },
];

const TRUST_STATS = [
  { icon: Users, value: "50,000+", label: "Students" },
  { icon: FolderOpen, value: "10,000+", label: "Projects" },
  { icon: Star, value: "4.8/5", label: "User Rating" },
];

// =============================================================================
// Component
// =============================================================================
export default function RegisterPage() {
  const router = useRouter();
  const { register, googleLogin } = useAuth();
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    mobile: "",
    isd_code: "IN",
    password: "",
    confirmPassword: "",
    technology: "",
    country: "India",
    city: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);

  // Auto-focus name field on mount
  useEffect(() => {
    const timer = setTimeout(() => nameInputRef.current?.focus(), 300);
    return () => clearTimeout(timer);
  }, []);

  const updateField = useCallback(
    (field: keyof FormData, value: string) => {
      setForm((prev) => {
        const next = { ...prev, [field]: value };
        if (field === "country") {
          const isoCode = getIsoCodeByCountry(value);
          if (isoCode) next.isd_code = isoCode;
        }
        return next;
      });
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    },
    []
  );

  function validate(): boolean {
    const e: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      e.name = "Name must be at least 2 characters";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.mobile.trim()) e.mobile = "Mobile is required";
    else if (!/^\d{7,15}$/.test(form.mobile.trim()))
      e.mobile = "Enter valid mobile (7-15 digits)";
    if (!form.isd_code || !getIsdCodeByIsoCode(form.isd_code)) e.isd_code = "ISD code required";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 8) e.password = "Min 8 characters";
    else if (!/[A-Z]/.test(form.password))
      e.password = "Need uppercase letter";
    else if (!/[0-9]/.test(form.password)) e.password = "Need a number";
    else if (
      !/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(form.password)
    )
      e.password = "Need special character";
    if (form.password !== form.confirmPassword)
      e.confirmPassword = "Passwords don't match";
    if (!form.technology) e.technology = "Select technology";
    if (!form.country) e.country = "Select country";
    if (!form.city.trim()) e.city = "City is required";
    if (!agreedTerms) e.terms = "You must agree to terms";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        mobile: form.mobile.trim(),
        isd_code: getIsdCodeByIsoCode(form.isd_code),
        password: form.password,
        technology: form.technology,
        country: form.country,
        city: form.city.trim(),
      });
      toast.success("Account created!");
      router.push("/account");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSuccess(cr: { credential?: string }) {
    if (!cr.credential) {
      toast.error("Google sign-up failed");
      return;
    }
    setLoading(true);
    try {
      await googleLogin(cr.credential);
      toast.success("Welcome!");
      router.push("/account");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Google sign-up failed"
      );
    } finally {
      setLoading(false);
    }
  }

  const inputCls = (field: string) =>
    `w-full px-4 py-3 bg-white border rounded-xl text-slate-900 text-sm outline-none transition-all duration-200 placeholder-slate-400 ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
        : "border-slate-200 hover:border-slate-300 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
    }`;

  return (
    <div className="min-h-screen pt-16">
      <div className="flex min-h-[calc(100vh-4rem)]">
        {/* ============================================================
            LEFT PANEL — Branding (Desktop Only)
            ============================================================ */}
        <div className="hidden lg:flex lg:w-[480px] xl:w-[520px] flex-col relative overflow-hidden flex-shrink-0">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900" />

          {/* Decorative elements */}
          <div className="absolute top-20 -left-10 w-72 h-72 bg-sky-500/10 rounded-full blur-[80px] animate-floatSlow" />
          <div className="absolute bottom-32 -right-10 w-60 h-60 bg-cyan-400/10 rounded-full blur-[60px] animate-floatReverse" />
          <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-violet-500/8 rounded-full blur-[50px]" />

          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center h-full px-10 xl:px-14 py-12">
            {/* Brand */}
            <Link href="/" className="flex items-center gap-2.5 mb-10 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-cyan-400 flex items-center justify-center shadow-lg shadow-sky-500/30 group-hover:shadow-sky-500/50 transition-shadow">
                <Code2 size={20} className="text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Free<span className="text-sky-400">Projectz</span>
              </span>
            </Link>

            {/* Headline */}
            <h1 className="text-3xl xl:text-4xl font-bold text-white leading-tight mb-4">
              Download Ready-to-Run{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">
                Final Year Projects
              </span>
            </h1>
            <p className="text-sky-200/70 text-base leading-relaxed mb-10 max-w-sm">
              Join 50,000+ students building academic and professional
              projects with complete source code.
            </p>

            {/* Feature list */}
            <div className="space-y-3.5 mb-10">
              {FEATURES.map((feat) => (
                <div
                  key={feat.label}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-7 h-7 rounded-lg bg-sky-500/15 border border-sky-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-sky-500/25 transition-colors">
                    <CheckCircle2 size={14} className="text-sky-400" />
                  </div>
                  <span className="text-sm text-sky-100/80 font-medium">
                    {feat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 pt-8 border-t border-white/10">
              {TRUST_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <div className="flex items-center justify-center gap-1.5 mb-1">
                      <Icon size={14} className="text-sky-400" />
                      <span className="text-xl font-bold text-white">
                        {stat.value}
                      </span>
                    </div>
                    <span className="text-xs text-sky-300/60 font-medium uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ============================================================
            RIGHT PANEL — Registration Form
            ============================================================ */}
        <div className="flex-1 flex items-start lg:items-center justify-center relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-sky-50/40" />
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-sky-100/30 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-cyan-100/20 rounded-full blur-[100px]" />

          <div className="relative z-10 w-full max-w-[540px] mx-auto px-4 sm:px-6 py-8 lg:py-6">
            {/* Mobile-only logo */}
            <div className="text-center mb-6 lg:hidden">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center shadow-md">
                  <Code2 size={20} className="text-white" />
                </div>
                <span className="text-xl font-bold text-slate-900">
                  Free<span className="text-sky-600">Projectz</span>
                </span>
              </Link>
            </div>

            {/* Form Card */}
            <div className="bg-white/80 backdrop-blur-xl border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-900/5">
              {/* Header */}
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-slate-900 mb-1">
                  Create Account
                </h1>
                <p className="text-slate-500 text-sm">
                  Join thousands of students and developers today
                </p>
              </div>

              {/* Google Sign Up */}
              <div className="mb-5 flex justify-center">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() =>
                    toast.error("Google sign-up failed")
                  }
                  theme="outline"
                  size="large"
                  text="continue_with"
                  shape="pill"
                />
              </div>

              {/* Divider */}
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs text-slate-400">
                  <span className="bg-white/80 px-3 uppercase tracking-wider font-medium">
                    or continue with email
                  </span>
                </div>
              </div>

              {/* Registration Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="reg-name"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="reg-name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      updateField("name", e.target.value)
                    }
                    placeholder="John Doe"
                    className={inputCls("name")}
                    disabled={loading}
                    autoComplete="name"
                    aria-describedby={
                      errors.name ? "name-error" : undefined
                    }
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="text-red-500 text-xs mt-1 flex items-center gap-1"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      updateField("email", e.target.value)
                    }
                    placeholder="john@example.com"
                    className={inputCls("email")}
                    disabled={loading}
                    autoComplete="email"
                    aria-describedby={
                      errors.email ? "email-error" : undefined
                    }
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="text-red-500 text-xs mt-1"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* ISD Code + Mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                  <div className="sm:col-span-2">
                    <SearchableSelect
                      label="ISD Code"
                      options={isdOptions}
                      value={form.isd_code}
                      onChange={(v) =>
                        updateField("isd_code", v)
                      }
                      placeholder="+91"
                      error={errors.isd_code}
                      disabled={loading}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label
                      htmlFor="reg-mobile"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="reg-mobile"
                      type="tel"
                      value={form.mobile}
                      onChange={(e) =>
                        updateField(
                          "mobile",
                          e.target.value.replace(/\D/g, "")
                        )
                      }
                      placeholder="9876543210"
                      className={inputCls("mobile")}
                      disabled={loading}
                      autoComplete="tel"
                      aria-describedby={
                        errors.mobile
                          ? "mobile-error"
                          : undefined
                      }
                    />
                    {errors.mobile && (
                      <p
                        id="mobile-error"
                        className="text-red-500 text-xs mt-1"
                      >
                        {errors.mobile}
                      </p>
                    )}
                  </div>
                </div>

                {/* Password */}
                <PasswordInput
                  label="Password"
                  value={form.password}
                  onChange={(v) => updateField("password", v)}
                  placeholder="Create a strong password"
                  showStrength
                  error={errors.password}
                  id="reg-password"
                  autoComplete="new-password"
                />

                {/* Confirm Password */}
                <PasswordInput
                  label="Confirm Password"
                  value={form.confirmPassword}
                  onChange={(v) =>
                    updateField("confirmPassword", v)
                  }
                  placeholder="Repeat your password"
                  error={errors.confirmPassword}
                  id="reg-confirm-password"
                  autoComplete="new-password"
                />

                {/* Technology */}
                <SearchableSelect
                  label="Technology"
                  options={techOptions}
                  value={form.technology}
                  onChange={(v) =>
                    updateField("technology", v)
                  }
                  placeholder="Select your technology"
                  error={errors.technology}
                  allowCustom
                  disabled={loading}
                />

                {/* Country + City */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <SearchableSelect
                    label="Country"
                    options={countryOptions}
                    value={form.country}
                    onChange={(v) =>
                      updateField("country", v)
                    }
                    placeholder="Select country"
                    error={errors.country}
                    disabled={loading}
                  />
                  <div>
                    <label
                      htmlFor="reg-city"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      City
                    </label>
                    <input
                      id="reg-city"
                      type="text"
                      value={form.city}
                      onChange={(e) =>
                        updateField("city", e.target.value)
                      }
                      placeholder="Delhi"
                      className={inputCls("city")}
                      disabled={loading}
                      autoComplete="address-level2"
                      aria-describedby={
                        errors.city
                          ? "city-error"
                          : undefined
                      }
                    />
                    {errors.city && (
                      <p
                        id="city-error"
                        className="text-red-500 text-xs mt-1"
                      >
                        {errors.city}
                      </p>
                    )}
                  </div>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreedTerms}
                    onChange={(e) => {
                      setAgreedTerms(e.target.checked);
                      setErrors((p) => ({
                        ...p,
                        terms: undefined,
                      }));
                    }}
                    className="mt-0.5 w-4 h-4 accent-sky-500 rounded border-slate-300"
                    aria-describedby={
                      errors.terms ? "terms-error" : undefined
                    }
                  />
                  <label
                    htmlFor="terms"
                    className="text-xs text-slate-500 leading-relaxed"
                  >
                    I agree to the{" "}
                    <Link
                      href="/terms"
                      className="text-sky-600 hover:text-sky-700 underline underline-offset-2"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy"
                      className="text-sky-600 hover:text-sky-700 underline underline-offset-2"
                    >
                      Privacy Policy
                    </Link>
                  </label>
                </div>
                {errors.terms && (
                  <p
                    id="terms-error"
                    className="text-red-500 text-xs -mt-2"
                  >
                    {errors.terms}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-sky-500/25 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-md shadow-sky-500/20 disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-md flex items-center justify-center gap-2 text-sm"
                >
                  {loading ? (
                    <>
                      <Loader2
                        size={18}
                        className="animate-spin"
                      />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create Free Account
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>

              {/* Sign In Link */}
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs text-slate-400">
                  <span className="bg-white/80 px-3">
                    Already have an account?
                  </span>
                </div>
              </div>
              <Link
                href="/login"
                className="block w-full text-center py-3 border border-slate-200 text-slate-600 font-medium rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all text-sm"
              >
                Sign In Instead
              </Link>
            </div>

            {/* Mobile-only trust badges */}
            <div className="flex items-center justify-center gap-6 mt-6 lg:hidden">
              {TRUST_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <Icon
                        size={12}
                        className="text-sky-500"
                      />
                      <span className="text-sm font-bold text-slate-800">
                        {stat.value}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
