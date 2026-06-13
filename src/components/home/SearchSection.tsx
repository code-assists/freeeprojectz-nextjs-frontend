"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";

const FILTER_PILLS = [
  { label: "PHP", query: "php" },
  { label: "Java", query: "java" },
  { label: "Python", query: "python" },
  { label: "React", query: "react" },
  { label: "Django", query: "django" },
  { label: "Spring Boot", query: "spring boot" },
  { label: "Android", query: "android" },
  { label: "Node.js", query: "node.js" },
];

export function SearchSection() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/projects?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/projects");
    }
  };

  const handlePill = (q: string) => {
    router.push(`/projects?q=${encodeURIComponent(q)}`);
  };

  return (
    <section className="py-8 bg-white border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Search Bar */}
        <form onSubmit={handleSubmit} className="relative mb-4">
          <div className="flex items-center bg-white rounded-2xl border-2 border-slate-200 focus-within:border-sky-400 transition-colors shadow-md shadow-slate-900/5 overflow-hidden">
            <Search size={20} className="ml-4 text-slate-400 flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 1200+ Projects, Technologies, Reports..."
              className="flex-1 bg-transparent outline-none px-4 py-4 text-slate-900 placeholder-slate-400 text-base"
              id="hero-search-input"
            />
            <button
              type="button"
              className="mr-2 p-2.5 text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Filters"
            >
              <SlidersHorizontal size={18} />
            </button>
            <button
              type="submit"
              className="mr-2 px-5 py-2.5 bg-gradient-to-r from-sky-500 to-blue-600 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-md shadow-sky-500/20 flex-shrink-0"
            >
              Search
            </button>
          </div>
        </form>

        {/* Quick filter pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 font-medium mr-1">Popular:</span>
          {FILTER_PILLS.map((pill) => (
            <button
              key={pill.query}
              onClick={() => handlePill(pill.query)}
              className="pill-btn text-xs px-3 py-1.5"
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
