import Link from "next/link";

const CATEGORIES = [
  { label: "PHP", count: 230, slug: "php", color: "#6366f1" },
  { label: "Java", count: 180, slug: "java", color: "#f59e0b" },
  { label: "Python", count: 140, slug: "python", color: "#3b82f6" },
  { label: "React", count: 95, slug: "react", color: "#06b6d4" },
  { label: "Django", count: 120, slug: "django", color: "#10b981" },
  { label: "Spring Boot", count: 110, slug: "spring-boot", color: "#22c55e" },
  { label: "Angular", count: 80, slug: "angular", color: "#ef4444" },
  { label: ".NET", count: 90, slug: "dotnet", color: "#8b5cf6" },
  { label: "Android", count: 150, slug: "android", color: "#84cc16" },
  { label: "Node.js", count: 75, slug: "node", color: "#f97316" },
  { label: "Vue.js", count: 60, slug: "vue", color: "#a3e635" },
  { label: "Flutter", count: 55, slug: "flutter", color: "#0ea5e9" },
];

export function CategoriesSection() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-slate-900">Browse by Technology</h2>
          <Link href="/projects" className="text-sm text-sky-600 hover:text-sky-700 font-medium transition-colors">
            View All →
          </Link>
        </div>

        {/* Scrollable pill row */}
        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/frontend/${cat.slug}`}
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50 transition-all duration-200 text-sm font-medium text-slate-700 hover:text-sky-700 shadow-xs hover:shadow-sm"
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0 transition-transform group-hover:scale-125"
                style={{ background: cat.color }}
              />
              {cat.label}
              <span className="text-xs text-slate-400 group-hover:text-sky-500 transition-colors font-normal">
                ({cat.count})
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
