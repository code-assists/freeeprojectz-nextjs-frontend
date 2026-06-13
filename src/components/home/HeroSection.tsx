"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Star, Download } from "lucide-react";

const CAROUSEL_SLIDES = [
  {
    id: 1,
    title: "Hospital Management System",
    description: "Complete patient, doctor & billing management system",
    tech: ["PHP", "MySQL", "Bootstrap"],
    price: "₹499",
    rating: 4.8,
    downloads: "2.3k",
    gradient: "from-blue-500 to-cyan-500",
    icon: "🏥",
  },
  {
    id: 2,
    title: "E-Commerce Shopping App",
    description: "Full-featured online store with payment integration",
    tech: ["React", "Node.js", "MongoDB"],
    price: "₹699",
    rating: 4.9,
    downloads: "3.1k",
    gradient: "from-violet-500 to-purple-600",
    icon: "🛒",
  },
  {
    id: 3,
    title: "Library Management System",
    description: "Digital library with book tracking and member portal",
    tech: ["Java", "Spring Boot", "MySQL"],
    price: "₹399",
    rating: 4.7,
    downloads: "1.8k",
    gradient: "from-emerald-500 to-teal-600",
    icon: "📚",
  },
  {
    id: 4,
    title: "Online Food Ordering System",
    description: "Restaurant ordering platform with admin dashboard",
    tech: ["Django", "Python", "PostgreSQL"],
    price: "₹599",
    rating: 4.9,
    downloads: "2.7k",
    gradient: "from-orange-500 to-red-500",
    icon: "🍔",
  },
];

const BENEFITS = [
  "Instant Download",
  "Full Source Code",
  "Project Report Included",
  "Lifetime Access",
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback((idx: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveSlide(idx);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const nextSlide = useCallback(() => {
    goToSlide((activeSlide + 1) % CAROUSEL_SLIDES.length);
  }, [activeSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((activeSlide - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
  }, [activeSlide, goToSlide]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const slide = CAROUSEL_SLIDES[activeSlide];

  return (
    <section className="relative overflow-hidden pt-16 pb-12 lg:pt-20 lg:pb-16">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-blue-50/60 to-white" />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(rgba(14,165,233,1) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />
      {/* Gradient blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-sky-200/25 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-200/20 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* LEFT: Content */}
          <div className="animate-slideInLeft">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-200 bg-white/80 text-sky-700 text-xs font-semibold mb-6 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
              India&apos;s #1 Student Project Marketplace
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[52px] font-extrabold text-slate-900 mb-4 leading-[1.15]">
              Download Ready-Made
              <span className="block gradient-text mt-1">Final Year Projects</span>
              <span className="block text-slate-900">with Source Code</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg mb-7 leading-relaxed max-w-lg">
              1200+ Premium Projects in PHP, Java, Python, React, Spring Boot, Django and more. Instant access, full documentation.
            </p>

            {/* Benefits list */}
            <ul className="grid grid-cols-2 gap-2 mb-8">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                  <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-sky-500/25 text-sm sm:text-base"
              >
                Browse Projects
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-slate-300 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 hover:border-slate-400 transition-all text-sm sm:text-base"
              >
                Start Searching
              </Link>
            </div>
          </div>

          {/* RIGHT: Carousel */}
          <div className="animate-slideInRight">
            <div className="relative">
              {/* Main card */}
              <div
                key={activeSlide}
                className="glass-card rounded-2xl p-6 animate-carousel"
              >
                {/* Project preview */}
                <div className={`w-full h-48 rounded-xl bg-gradient-to-br ${slide.gradient} flex items-center justify-center mb-5 relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 21px), repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 21px)`
                    }}
                  />
                  <div className="text-center relative z-10">
                    <div className="text-6xl mb-2">{slide.icon}</div>
                    <div className="text-white/80 text-xs font-medium px-4 text-center">{slide.description}</div>
                  </div>
                </div>

                {/* Card details */}
                <div>
                  <h3 className="text-slate-900 font-bold text-lg mb-2 leading-snug">{slide.title}</h3>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {slide.tech.map(t => (
                      <span key={t} className="px-2 py-0.5 rounded-full text-xs font-medium bg-sky-50 text-sky-700 border border-sky-100">{t}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-extrabold text-sky-600">{slide.price}</div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star size={12} fill="currentColor" className="text-amber-400" />
                        <span className="text-xs text-slate-600 font-medium">{slide.rating}</span>
                        <span className="text-slate-300 mx-1">•</span>
                        <Download size={11} className="text-slate-400" />
                        <span className="text-xs text-slate-500">{slide.downloads} downloads</span>
                      </div>
                    </div>
                    <Link
                      href="/projects"
                      className="px-4 py-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity shadow-md shadow-sky-500/20"
                    >
                      View Project
                    </Link>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-2">
                  {CAROUSEL_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => goToSlide(idx)}
                      className={`transition-all duration-300 rounded-full ${
                        idx === activeSlide
                          ? "w-6 h-2 bg-sky-500"
                          : "w-2 h-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevSlide}
                    className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-200 hover:bg-sky-50 transition-all"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-200 hover:bg-sky-50 transition-all"
                    aria-label="Next slide"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              {/* Floating trust badge */}
              <div className="absolute -top-3 -right-3 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-emerald-500/25">
                🔥 1200+ Projects
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
