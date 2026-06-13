import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-sky-50 to-white" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-sky-200/20 rounded-full blur-[120px]" />

      <div className="relative text-center max-w-lg">
        <div className="text-8xl sm:text-9xl font-extrabold gradient-text mb-4 leading-none">404</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">Page Not Found</h1>
        <p className="text-slate-500 text-sm sm:text-base mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. It might be a project that hasn&apos;t been published yet.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity text-sm shadow-md"
          >
            <Home size={16} />
            Go Home
          </Link>
          <Link
            href="/projects"
            className="flex items-center gap-2 px-6 py-3 border border-slate-200 text-slate-600 font-medium rounded-xl hover:bg-slate-50 transition-colors text-sm"
          >
            <Search size={16} />
            Browse Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
