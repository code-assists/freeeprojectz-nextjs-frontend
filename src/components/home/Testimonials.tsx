"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    college: "VIT University, Vellore",
    text: "I downloaded the Hospital Management System and it helped me score an A+ in my final year project. The code was clean and well-documented. Highly recommend!",
    rating: 5,
    initials: "RS",
    color: "#0EA5E9",
  },
  {
    name: "Priya Patel",
    college: "BITS Pilani",
    text: "FreeProjectz saved me weeks of work! The Django e-commerce project had everything I needed — source code, ER diagrams, and even a project report.",
    rating: 5,
    initials: "PP",
    color: "#22C55E",
  },
  {
    name: "Arjun Mehta",
    college: "NIT Surathkal",
    text: "The Java Spring Boot project was perfectly structured. The setup instructions were crystal clear and I got it running in 20 minutes. 10/10!",
    rating: 5,
    initials: "AM",
    color: "#f59e0b",
  },
  {
    name: "Sneha Krishnan",
    college: "Anna University, Chennai",
    text: "Amazing platform! Downloaded 3 projects for reference during my BTech. The customer support was super helpful when I had setup questions.",
    rating: 5,
    initials: "SK",
    color: "#ec4899",
  },
  {
    name: "Mohammed Zaid",
    college: "Osmania University",
    text: "Best investment for my final year. The PHP food ordering system was exactly what my professor wanted. Got full marks on my project presentation!",
    rating: 5,
    initials: "MZ",
    color: "#7c3aed",
  },
  {
    name: "Kavya Reddy",
    college: "SRM University",
    text: "The library management system project was very professional. The UI was modern and the backend code was well-organized. Totally worth it!",
    rating: 5,
    initials: "KR",
    color: "#06b6d4",
  },
];

export function Testimonials() {
  const [start, setStart] = useState(0);
  const visible = 3;

  const prev = () => setStart(Math.max(0, start - 1));
  const next = () => setStart(Math.min(TESTIMONIALS.length - visible, start + 1));

  const shown = TESTIMONIALS.slice(start, start + visible);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">💬 Student Reviews</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">What Students Say</h2>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} size={14} fill="currentColor" className="text-amber-400" />
                ))}
              </div>
              <span className="text-sm text-slate-500 font-medium">4.9 / 5 from 1,200+ reviews</span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={prev}
              disabled={start === 0}
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-200 hover:bg-sky-50 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              disabled={start >= TESTIMONIALS.length - visible}
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-200 hover:bg-sky-50 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {shown.map((t, idx) => (
            <div key={idx} className="group p-6 rounded-2xl border border-slate-200 bg-white card-hover shadow-sm flex flex-col gap-4">
              {/* Stars */}
              <div className="flex">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" className="text-amber-400" />
                ))}
              </div>

              {/* Review */}
              <p className="text-slate-600 text-sm leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-slate-900 font-semibold text-sm">{t.name}</div>
                  <div className="text-slate-400 text-xs">{t.college}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile controls */}
        <div className="flex sm:hidden items-center justify-center gap-3 mt-6">
          <button
            onClick={prev}
            disabled={start === 0}
            className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 transition-all disabled:opacity-40"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-xs text-slate-400">{start + 1} / {TESTIMONIALS.length - visible + 1}</span>
          <button
            onClick={next}
            disabled={start >= TESTIMONIALS.length - visible}
            className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 transition-all disabled:opacity-40"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
