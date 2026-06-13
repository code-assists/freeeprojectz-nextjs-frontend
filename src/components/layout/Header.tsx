"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu, X, ChevronDown, Code2,
  Phone, Info, Home, FolderOpen,
  Monitor, Database, Server, Smartphone, Cloud,
  User, Settings, Lock, LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  FRONTEND_TECHNOLOGIES,
  DATABASE_TECHNOLOGIES,
  BACKEND_TECHNOLOGIES,
  MOBILE_TECHNOLOGIES,
  CLOUD_DEVOPS_TECHNOLOGIES,
} from "@/lib/constants";
import { useAuth } from "@/lib/auth/AuthContext";
import toast from "react-hot-toast";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setMegaMenuOpen(false);
    setUserMenuOpen(false);
  }

  // -------------------------------------------------------------------------
  // Mega Menu Hover Handlers (Desktop)
  // Uses a 150ms close delay so the cursor can cross the gap between
  // the trigger button and the dropdown panel without closing the menu.
  // -------------------------------------------------------------------------
  const cancelCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const handleMegaMouseEnter = useCallback(() => {
    cancelCloseTimer();
    setMegaMenuOpen(true);
  }, [cancelCloseTimer]);

  const handleMegaMouseLeave = useCallback(() => {
    cancelCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 150);
  }, [cancelCloseTimer]);

  // Toggle on click (for touch devices and accessibility)
  const handleMegaToggle = useCallback(() => {
    cancelCloseTimer();
    setMegaMenuOpen((prev) => !prev);
  }, [cancelCloseTimer]);

  // Close mega menu when clicking outside
  useEffect(() => {
    if (!megaMenuOpen) return;
    const handleClickOutside = (e: PointerEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    };
    // Use a rAF delay so the current click event finishes before we start listening
    const rafId = requestAnimationFrame(() => {
      document.addEventListener("pointerdown", handleClickOutside);
    });
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, [megaMenuOpen]);

  // Close user menu when clicking outside
  useEffect(() => {
    if (!userMenuOpen) return;
    const handleClickOutside = (e: PointerEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", handleClickOutside);
    return () => document.removeEventListener("pointerdown", handleClickOutside);
  }, [userMenuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    cancelCloseTimer();
  }, [pathname, cancelCloseTimer]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Cleanup close timer on unmount
  useEffect(() => {
    return () => cancelCloseTimer();
  }, [cancelCloseTimer]);

  async function handleLogout() {
    await logout();
    toast.success("Logged out successfully");
    router.push("/");
  }

  const initials = user?.name ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "U";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm"
            : "bg-white/70 backdrop-blur-md"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center shadow-md shadow-sky-500/20 group-hover:shadow-sky-500/40 transition-shadow">
                <Code2 size={18} className="text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900 hidden sm:block">
                Free<span className="text-sky-600">Projectz</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              <NavLink href="/" label="Home" icon={<Home size={14} />} active={pathname === "/"} />
              <NavLink href="/about-us" label="About Us" icon={<Info size={14} />} active={pathname === "/about-us"} />

              {/* All Projects Mega Menu */}
              <div
                ref={megaMenuRef}
                className="relative"
                onMouseEnter={handleMegaMouseEnter}
                onMouseLeave={handleMegaMouseLeave}
              >
                <button
                  onClick={handleMegaToggle}
                  aria-expanded={megaMenuOpen}
                  aria-haspopup="true"
                  className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                  pathname.startsWith("/projects") ? "text-sky-700 bg-sky-50" : "text-slate-600 hover:text-sky-700 hover:bg-sky-50"
                )}>
                  <FolderOpen size={14} />
                  All Projects
                  <ChevronDown size={12} className={cn("transition-transform duration-200", megaMenuOpen && "rotate-180")} />
                </button>
                {megaMenuOpen && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-1 z-50"
                    onMouseEnter={handleMegaMouseEnter}
                    onMouseLeave={handleMegaMouseLeave}
                  >
                    <div className="w-[820px] bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-900/10 py-6 px-8 animate-slideDown">
                    <div className="grid grid-cols-5 gap-6">
                      {/* Backend Technologies */}
                      <div>
                        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 pb-2 border-b border-slate-100 flex items-center gap-1.5">
                          <Server size={12} className="text-sky-500" />
                          Backend
                        </h3>
                        <ul className="space-y-1.5">
                          {BACKEND_TECHNOLOGIES.map(t => (
                            <li key={t.slug}><Link href={`/frontend/${encodeURIComponent(t.slug)}`} className="text-sm text-slate-500 hover:text-sky-600 transition-colors block py-0.5">{t.name.replace(' Projects', '')}</Link></li>
                          ))}
                        </ul>
                      </div>

                      {/* Frontend Technologies */}
                      <div>
                        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 pb-2 border-b border-slate-100 flex items-center gap-1.5">
                          <Monitor size={12} className="text-emerald-500" />
                          Frontend
                        </h3>
                        <ul className="space-y-1.5">
                          {FRONTEND_TECHNOLOGIES.filter(t => !BACKEND_TECHNOLOGIES.some(b => b.slug === t.slug)).slice(0, 6).map(t => (
                            <li key={t.slug}><Link href={`/frontend/${encodeURIComponent(t.slug)}`} className="text-sm text-slate-500 hover:text-emerald-600 transition-colors block py-0.5">{t.name.replace(' Projects', '')}</Link></li>
                          ))}
                        </ul>
                      </div>

                      {/* Database Technologies */}
                      <div>
                        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 pb-2 border-b border-slate-100 flex items-center gap-1.5">
                          <Database size={12} className="text-amber-500" />
                          Database
                        </h3>
                        <ul className="space-y-1.5">
                          {DATABASE_TECHNOLOGIES.map(t => (
                            <li key={t.slug}><Link href={`/database/${encodeURIComponent(t.slug)}`} className="text-sm text-slate-500 hover:text-amber-600 transition-colors block py-0.5">{t.name.replace(' Projects', '')}</Link></li>
                          ))}
                        </ul>
                      </div>

                      {/* Mobile Technologies */}
                      <div>
                        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 pb-2 border-b border-slate-100 flex items-center gap-1.5">
                          <Smartphone size={12} className="text-violet-500" />
                          Mobile
                        </h3>
                        <ul className="space-y-1.5">
                          {MOBILE_TECHNOLOGIES.map(t => (
                            <li key={t.slug}><Link href={`/frontend/${encodeURIComponent(t.slug)}`} className="text-sm text-slate-500 hover:text-violet-600 transition-colors block py-0.5">{t.name.replace(' Projects', '')}</Link></li>
                          ))}
                        </ul>

                        {/* Cloud & DevOps */}
                        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 pb-2 border-b border-slate-100 flex items-center gap-1.5 mt-5">
                          <Cloud size={12} className="text-orange-500" />
                          Cloud & AI
                        </h3>
                        <ul className="space-y-1.5">
                          {CLOUD_DEVOPS_TECHNOLOGIES.map(t => (
                            <li key={t.slug}><Link href={`/frontend/${encodeURIComponent(t.slug)}`} className="text-sm text-slate-500 hover:text-orange-600 transition-colors block py-0.5">{t.name.replace(' Projects', '')}</Link></li>
                          ))}
                        </ul>
                      </div>

                      {/* Project Type & CTA */}
                      <div>
                        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 pb-2 border-b border-slate-100">
                          Project Type
                        </h3>
                        <ul className="space-y-2">
                          <li><Link href="/projects?type=Major%20Project" className="block p-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all"><span className="block text-sm font-medium text-slate-700">Major Projects</span><span className="block text-xs text-slate-400 mt-0.5">Comprehensive systems</span></Link></li>
                          <li><Link href="/projects?type=Mini%20Project" className="block p-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all"><span className="block text-sm font-medium text-slate-700">Mini Projects</span><span className="block text-xs text-slate-400 mt-0.5">Smaller applications</span></Link></li>
                        </ul>
                        <div className="mt-4 pt-3 border-t border-slate-100">
                          <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-sky-600 font-semibold hover:text-sky-700 transition-colors">
                            Browse All Projects
                            <ChevronDown size={12} className="-rotate-90" />
                          </Link>
                        </div>
                      </div>
                    </div>
                    </div>
                  </div>
                )}
              </div>

              <NavLink href="/contact-us" label="Contact Us" icon={<Phone size={14} />} active={pathname === "/contact-us"} />
            </nav>

            {/* Desktop CTA / User Menu */}
            <div className="hidden lg:flex items-center gap-2">
              {isLoading ? (
                <div className="w-9 h-9 rounded-full bg-slate-100 animate-pulse" />
              ) : isAuthenticated && user ? (
                <div ref={userMenuRef} className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-slate-50 transition-colors"
                    aria-expanded={userMenuOpen}
                    aria-haspopup="true"
                    aria-label="User menu"
                  >
                    {user.profile_picture ? (
                      <Image src={user.profile_picture} alt={user.name ?? "User profile"} width={32} height={32} className="w-8 h-8 rounded-full object-cover border border-slate-200" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">{initials}</div>
                    )}
                    <span className="text-sm font-medium text-slate-700 max-w-[100px] truncate">{user.name?.split(" ")[0] || "User"}</span>
                    <ChevronDown size={14} className={cn("text-slate-400 transition-transform", userMenuOpen && "rotate-180")} />
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-xl shadow-slate-900/10 py-2 z-50 animate-scaleIn">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-sm font-semibold text-slate-900 truncate">{user.name}</p>
                        <p className="text-xs text-slate-400 truncate">{user.email}</p>
                      </div>
                      <div className="py-1">
                        <Link href="/account" className="flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-sky-700 transition-colors"><User size={14} />My Account</Link>
                        <Link href="/account" className="flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-sky-700 transition-colors"><Settings size={14} />Profile Settings</Link>
                        {user.login_type !== "GOOGLE" && (
                          <Link href="/account/change-password" className="flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-sky-700 transition-colors"><Lock size={14} />Change Password</Link>
                        )}
                      </div>
                      <div className="border-t border-slate-100 py-1">
                        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"><LogOut size={14} />Logout</button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link href="/login" className="px-4 py-2 text-sm text-slate-600 hover:text-sky-700 font-medium transition-colors">Login</Link>
                  <Link href="/register" className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-sky-500 to-cyan-500 text-white rounded-lg hover:opacity-90 transition-opacity shadow-md shadow-sky-500/20">Register</Link>
                </>
              )}
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-sky-700 hover:bg-sky-50 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-white border-l border-slate-200 flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-slate-200">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center"><Code2 size={16} className="text-white" /></div>
                <span className="font-bold text-slate-900">Free<span className="text-sky-600">Projectz</span></span>
              </Link>
              <button onClick={() => setMobileOpen(false)} className="p-2 text-slate-400 hover:text-slate-600" aria-label="Close menu"><X size={20} /></button>
            </div>

            {/* User info in mobile */}
            {isAuthenticated && user && (
              <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                {user.profile_picture ? (
                  <Image src={user.profile_picture} alt={user.name ?? "User profile"} width={40} height={40} className="w-10 h-10 rounded-full object-cover border border-slate-200" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center text-white text-sm font-bold">{initials}</div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{user.name}</p>
                  <p className="text-xs text-slate-400 truncate">{user.email}</p>
                </div>
              </div>
            )}

            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              <MobileNavLink href="/" label="Home" icon={<Home size={16} />} />
              <MobileNavLink href="/about-us" label="About Us" icon={<Info size={16} />} />
              
              <MobileAccordion label="All Projects" icon={<FolderOpen size={16} />}>
                <Link href="/projects" className="block pl-8 pr-4 py-2 text-sm font-semibold text-sky-600 hover:bg-sky-50 rounded-lg transition-colors">Browse All Projects</Link>
                
                {/* Backend */}
                <div className="pl-8 mt-2 space-y-1">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Backend</span>
                  {BACKEND_TECHNOLOGIES.map(t => (
                    <Link key={t.slug} href={`/frontend/${encodeURIComponent(t.slug)}`} className="block pr-4 py-1.5 text-sm text-slate-500 hover:text-sky-600 transition-colors">{t.name}</Link>
                  ))}
                </div>

                {/* Frontend */}
                <div className="pl-8 mt-3 space-y-1">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Frontend</span>
                  {FRONTEND_TECHNOLOGIES.filter(t => !BACKEND_TECHNOLOGIES.some(b => b.slug === t.slug)).slice(0, 6).map(t => (
                    <Link key={t.slug} href={`/frontend/${encodeURIComponent(t.slug)}`} className="block pr-4 py-1.5 text-sm text-slate-500 hover:text-sky-600 transition-colors">{t.name}</Link>
                  ))}
                </div>

                {/* Database */}
                <div className="pl-8 mt-3 space-y-1">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Database</span>
                  {DATABASE_TECHNOLOGIES.map(t => (
                    <Link key={t.slug} href={`/database/${encodeURIComponent(t.slug)}`} className="block pr-4 py-1.5 text-sm text-slate-500 hover:text-emerald-600 transition-colors">{t.name}</Link>
                  ))}
                </div>

                {/* Mobile */}
                <div className="pl-8 mt-3 space-y-1">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Mobile</span>
                  {MOBILE_TECHNOLOGIES.map(t => (
                    <Link key={t.slug} href={`/frontend/${encodeURIComponent(t.slug)}`} className="block pr-4 py-1.5 text-sm text-slate-500 hover:text-violet-600 transition-colors">{t.name}</Link>
                  ))}
                </div>

                {/* Cloud & AI */}
                <div className="pl-8 mt-3 space-y-1">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Cloud & AI</span>
                  {CLOUD_DEVOPS_TECHNOLOGIES.map(t => (
                    <Link key={t.slug} href={`/frontend/${encodeURIComponent(t.slug)}`} className="block pr-4 py-1.5 text-sm text-slate-500 hover:text-orange-600 transition-colors">{t.name}</Link>
                  ))}
                </div>

                {/* Project Type */}
                <div className="pl-8 mt-3 space-y-1 pb-2">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Project Type</span>
                  <Link href="/projects?type=Major%20Project" className="block pr-4 py-1.5 text-sm text-slate-500 hover:text-amber-600 transition-colors">Major Projects</Link>
                  <Link href="/projects?type=Mini%20Project" className="block pr-4 py-1.5 text-sm text-slate-500 hover:text-amber-600 transition-colors">Mini Projects</Link>
                </div>
              </MobileAccordion>

              <MobileNavLink href="/contact-us" label="Contact Us" icon={<Phone size={16} />} />

              {isAuthenticated && (
                <>
                  <div className="border-t border-slate-100 my-3" />
                  <MobileNavLink href="/account" label="My Account" icon={<User size={16} />} />
                  {user?.login_type !== "GOOGLE" && (
                    <MobileNavLink href="/account/change-password" label="Change Password" icon={<Lock size={16} />} />
                  )}
                </>
              )}
            </nav>

            <div className="p-4 border-t border-slate-200">
              {isAuthenticated ? (
                <button onClick={handleLogout} className="w-full text-center py-2.5 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
                  <LogOut size={14} />Logout
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/login" className="text-center py-2.5 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">Login</Link>
                  <Link href="/register" className="text-center py-2.5 text-sm font-semibold bg-gradient-to-r from-sky-500 to-cyan-500 text-white rounded-lg hover:opacity-90 transition-opacity">Register</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function NavLink({ href, label, icon, active }: { href: string; label: string; icon: React.ReactNode; active: boolean }) {
  return (
    <Link href={href} className={cn("flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all", active ? "text-sky-700 bg-sky-50" : "text-slate-600 hover:text-sky-700 hover:bg-sky-50")}>{icon}{label}</Link>
  );
}

function MobileNavLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <Link href={href} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:text-sky-700 hover:bg-sky-50 transition-colors text-sm font-medium"><span className="text-sky-500">{icon}</span>{label}</Link>
  );
}

function MobileAccordion({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:text-sky-700 hover:bg-sky-50 transition-colors text-sm font-medium" aria-expanded={open}>
        <span className="flex items-center gap-3"><span className="text-sky-500">{icon}</span>{label}</span>
        <ChevronDown size={14} className={cn("transition-transform text-slate-400", open && "rotate-180")} />
      </button>
      {open && <div className="mt-1 space-y-0.5">{children}</div>}
    </div>
  );
}
