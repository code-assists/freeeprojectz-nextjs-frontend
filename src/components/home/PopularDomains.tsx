import Link from "next/link";

const DOMAINS = [
  { icon: "🏥", label: "Hospital", query: "hospital" },
  { icon: "🎓", label: "Student", query: "student" },
  { icon: "🛒", label: "E-Commerce", query: "e-commerce" },
  { icon: "🏦", label: "Banking", query: "banking" },
  { icon: "🚗", label: "Vehicle", query: "vehicle" },
  { icon: "🍔", label: "Food Ordering", query: "food ordering" },
  { icon: "🏨", label: "Hotel", query: "hotel" },
  { icon: "📚", label: "Library", query: "library" },
];

export function PopularDomains() {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">Project Domains</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Browse by Domain</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {DOMAINS.map((domain) => (
            <Link
              key={domain.query}
              href={`/projects?q=${encodeURIComponent(domain.query)}`}
              className="group flex flex-col items-center gap-3 p-5 rounded-2xl border border-slate-200 bg-white hover:border-sky-300 hover:bg-gradient-to-b hover:from-sky-50 hover:to-white transition-all duration-250 card-hover shadow-sm"
            >
              <div className="text-4xl group-hover:scale-110 transition-transform duration-200">
                {domain.icon}
              </div>
              <span className="text-slate-700 font-semibold text-sm group-hover:text-sky-700 transition-colors text-center">
                {domain.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
