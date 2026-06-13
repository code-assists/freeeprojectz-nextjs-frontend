"use client";
import { useState } from "react";
import Link from "next/link";
import { Code2, Loader2, Mail, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { forgotPasswordApi } from "@/lib/api/auth";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) { setError("Email is required"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("Enter a valid email"); return; }
    setLoading(true);
    setError("");
    try {
      await forgotPasswordApi({ email: email.trim().toLowerCase() });
      setSent(true);
      toast.success("Reset link sent!");
    } catch (err) { toast.error(err instanceof Error ? err.message : "Failed to send reset link"); }
    finally { setLoading(false); }
  }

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
          {sent ? (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto"><Mail size={28} className="text-emerald-500" /></div>
              <h1 className="text-2xl font-bold text-slate-900">Check Your Email</h1>
              <p className="text-slate-500 text-sm">If an account exists with <strong className="text-slate-700">{email}</strong>, we&apos;ve sent a password reset link.</p>
              <p className="text-slate-400 text-xs">The link expires in 15 minutes.</p>
              <Link href="/login" className="inline-flex items-center gap-2 text-sm text-sky-600 hover:text-sky-700 font-medium mt-4"><ArrowLeft size={14} />Back to Login</Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-slate-900 mb-1">Forgot Password?</h1>
                <p className="text-slate-500 text-sm">Enter your email and we&apos;ll send you a reset link</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="fp-email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input id="fp-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} placeholder="john@example.com" className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-900 text-sm outline-none transition-all placeholder-slate-400 ${error ? "border-red-400" : "border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"}`} disabled={loading} autoComplete="email" />
                  {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                </div>
                <button type="submit" disabled={loading} className="w-full py-3.5 bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-md shadow-sky-500/20 disabled:opacity-60 flex items-center justify-center gap-2">
                  {loading ? (<><Loader2 size={18} className="animate-spin" />Sending...</>) : "Send Reset Link"}
                </button>
              </form>
              <div className="mt-6 text-center">
                <Link href="/login" className="inline-flex items-center gap-2 text-sm text-sky-600 hover:text-sky-700 font-medium"><ArrowLeft size={14} />Back to Login</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
