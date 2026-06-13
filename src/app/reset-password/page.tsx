"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Code2, Loader2, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { resetPasswordApi } from "@/lib/api/auth";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors: typeof errors = {};
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 8) newErrors.password = "Min 8 characters";
    else if (!/[A-Z]/.test(password)) newErrors.password = "Need uppercase letter";
    else if (!/[0-9]/.test(password)) newErrors.password = "Need a number";
    else if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) newErrors.password = "Need special character";
    if (password !== confirmPassword) newErrors.confirm = "Passwords don't match";
    if (!token) { toast.error("Invalid reset link"); return; }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    setLoading(true);
    try {
      await resetPasswordApi({ token, new_password: password });
      setSuccess(true);
      toast.success("Password reset successfully!");
      setTimeout(() => router.push("/login"), 3000);
    } catch (err) { toast.error(err instanceof Error ? err.message : "Reset failed"); }
    finally { setLoading(false); }
  }

  if (!token) {
    return (
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Invalid Reset Link</h1>
        <p className="text-slate-500 text-sm">This reset link is invalid or has expired.</p>
        <Link href="/forgot-password" className="inline-block text-sm text-sky-600 hover:text-sky-700 font-medium">Request a new link</Link>
      </div>
    );
  }

  if (success) {
    return (
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto"><CheckCircle size={28} className="text-emerald-500" /></div>
        <h1 className="text-2xl font-bold text-slate-900">Password Reset!</h1>
        <p className="text-slate-500 text-sm">Your password has been reset. Redirecting to login...</p>
      </div>
    );
  }

  return (
    <>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Reset Password</h1>
        <p className="text-slate-500 text-sm">Enter your new password below</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <PasswordInput label="New Password" value={password} onChange={setPassword} placeholder="Enter new password" showStrength error={errors.password} id="rp-password" autoComplete="new-password" />
        <PasswordInput label="Confirm Password" value={confirmPassword} onChange={setConfirmPassword} placeholder="Confirm new password" error={errors.confirm} id="rp-confirm" autoComplete="new-password" />
        <button type="submit" disabled={loading} className="w-full py-3.5 bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-md shadow-sky-500/20 disabled:opacity-60 flex items-center justify-center gap-2">
          {loading ? (<><Loader2 size={18} className="animate-spin" />Resetting...</>) : "Reset Password"}
        </button>
      </form>
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen pt-16 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-cyan-50/30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-200/20 rounded-full blur-[120px]" />
      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center shadow-md"><Code2 size={20} className="text-white" /></div>
            <span className="text-xl font-bold text-slate-900">Free<span className="text-sky-600">Projectz</span></span>
          </Link>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xl">
          <Suspense fallback={<div className="text-center py-8"><Loader2 size={24} className="animate-spin text-sky-500 mx-auto" /></div>}>
            <ResetPasswordForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
