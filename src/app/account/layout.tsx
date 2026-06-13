"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Lock, Shield } from "lucide-react";
import { ProtectedRoute } from "@/lib/auth/ProtectedRoute";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { href: "/account", label: "My Profile", icon: User },
  { href: "/account/change-password", label: "Change Password", icon: Lock },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <ProtectedRoute>
      <div className="min-h-screen pt-20 pb-16 bg-gradient-to-b from-sky-50/50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Account Settings</h1>
            <p className="text-slate-500 text-sm mt-1">Manage your profile and security settings</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <nav className="bg-white border border-slate-200 rounded-2xl p-3 shadow-sm space-y-1">
                {sidebarLinks.map((link) => {
                  const Icon = link.icon;
                  const active = pathname === link.href;
                  return (
                    <Link key={link.href} href={link.href} className={cn("flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all", active ? "bg-sky-50 text-sky-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900")}>
                      <Icon size={16} />{link.label}
                    </Link>
                  );
                })}
                <div className="border-t border-slate-100 my-2" />
                <button disabled className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 cursor-not-allowed">
                  <Shield size={16} />Delete Account
                </button>
              </nav>
            </div>
            {/* Content */}
            <div className="lg:col-span-3">{children}</div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
