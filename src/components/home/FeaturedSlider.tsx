"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star, Download } from "lucide-react";

const FEATURED_PROJECTS = [
  {
    id: "1",
    title: "Hospital Management System",
    tech: "PHP + MySQL",
    price: "₹499",
    rating: 4.8,
    downloads: "2.3k",
    icon: "🏥",
    gradient: "from-blue-500 to-cyan-400",
    slug: "hospital-management-system",
  },
  {
    id: "2",
    title: "Online Food Ordering System",
    tech: "Django + Python",
    price: "₹599",
    rating: 4.9,
    downloads: "2.7k",
    icon: "🍔",
    gradient: "from-orange-500 to-red-400",
    slug: "food-ordering-system",
  },
  {
    id: "3",
    title: "E-Commerce Shopping Platform",
    tech: "React + Node.js",
    price: "₹699",
    rating: 4.9,
    downloads: "3.1k",
    icon: "🛒",
    gradient: "from-violet-500 to-purple-400",
    slug: "ecommerce-platform",
  },
  {
    id: "4",
    title: "Library Management System",
    tech: "Java + Spring Boot",
    price: "₹399",
    rating: 4.7,
    downloads: "1.8k",
    icon: "📚",
    gradient: "from-emerald-500 to-teal-400",
    slug: "library-management-system",
  },
  {
    id: "5",
    title: "Banking System",
    tech: "Java + MySQL",
    price: "₹449",
    rating: 4.8,
    downloads: "1.5k",
    icon: "🏦",
    gradient: "from-amber-500 to-yellow-400",
    slug: "banking-system",
  },
  {
    id: "6",
    title: "Vehicle Parking System",
    tech: "PHP + Bootstrap",
    price: "₹299",
    rating: 4.6,
    downloads: "1.2k",
    icon: "🚗",
    gradient: "from-sky-500 to-blue-400",
    slug: "vehicle-parking-system",
  },
];

export function FeaturedSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!sliderRef.current) return;
    const amount = 280;
    sliderRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">⭐ Editor&apos;s Pick</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Featured Projects</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-200 hover:bg-sky-50 transition-all"
              aria-label="Scroll left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-200 hover:bg-sky-50 transition-all"
              aria-label="Scroll right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Scrollable row */}
        <div
          ref={sliderRef}
          className="featured-slider flex gap-4 overflow-x-auto pb-2"
        >
          {FEATURED_PROJECTS.map((project) => (
            <Link
              key={project.id}
              href={`/projects`}
              className="group flex-shrink-0 w-[250px] bg-white rounded-2xl border border-slate-200 card-hover shadow-sm overflow-hidden"
            >
              {/* Project image area */}
              <div className={`h-36 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 11px)`
                  }}
                />
                <span className="text-5xl relative z-10">{project.icon}</span>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-slate-900 font-semibold text-sm mb-1 leading-snug group-hover:text-sky-700 transition-colors line-clamp-2">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-xs mb-3">{project.tech}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sky-600 font-extrabold text-base">{project.price}</span>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-0.5 text-xs text-slate-500">
                      <Star size={11} fill="currentColor" className="text-amber-400" />
                      {project.rating}
                    </span>
                    <span className="flex items-center gap-0.5 text-xs text-slate-400">
                      <Download size={10} />
                      {project.downloads}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
