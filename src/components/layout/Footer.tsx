import Link from "next/link";
import { Code2, Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { FRONTEND_TECHNOLOGIES, DATABASE_TECHNOLOGIES } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <Code2 size={20} className="text-white" />
              </div>
              <span className="text-xl font-bold text-white">Free<span className="text-sky-400">Projectz</span></span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              India&apos;s largest premium source code marketplace for students and developers. Download ready-to-run projects with full documentation.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin size={14} className="text-sky-400 flex-shrink-0" />
                <span>India</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Mail size={14} className="text-sky-400 flex-shrink-0" />
                <a href="mailto:contact@freeprojectz.com" className="hover:text-white transition-colors">contact@freeprojectz.com</a>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Phone size={14} className="text-sky-400 flex-shrink-0" />
                <span>+91 00000 00000</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "All Projects", href: "/projects" },
                { label: "About Us", href: "/about-us" },
                { label: "Contact Us", href: "/contact-us" },
                { label: "Login", href: "/login" },
                { label: "Register", href: "/register" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-400 hover:text-sky-400 text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Frontend Tech */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Frontend Tech</h3>
            <ul className="space-y-2.5">
              {FRONTEND_TECHNOLOGIES.slice(0, 7).map((tech) => (
                <li key={tech.slug}>
                  <Link href={`/frontend/${encodeURIComponent(tech.slug)}`} className="text-slate-400 hover:text-sky-400 text-sm transition-colors">
                    {tech.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Database Tech */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Database Tech</h3>
            <ul className="space-y-2.5">
              {DATABASE_TECHNOLOGIES.map((tech) => (
                <li key={tech.slug}>
                  <Link href={`/database/${encodeURIComponent(tech.slug)}`} className="text-slate-400 hover:text-sky-400 text-sm transition-colors">
                    {tech.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 mt-6">Project Types</h3>
            <ul className="space-y-2.5">
              {["Major Project", "Mini Project"].map((type) => (
                <li key={type}>
                  <Link href={`/projects?type=${encodeURIComponent(type)}`} className="text-slate-400 hover:text-sky-400 text-sm transition-colors">
                    {type}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {year} FreeProjectz. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <Link href="/sitemap.xml" className="hover:text-slate-300 transition-colors flex items-center gap-1">
              Sitemap <ExternalLink size={12} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
