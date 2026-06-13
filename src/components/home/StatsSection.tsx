"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { target: 1200, suffix: "+", label: "Premium Projects", sub: "Across all technologies", icon: "📦" },
  { target: 50000, suffix: "+", label: "Students Served", sub: "Across India", icon: "🎓" },
  { target: 20, suffix: "+", label: "Technologies", sub: "Frontend & Backend", icon: "💻" },
  { target: 4.9, suffix: "★", label: "Average Rating", sub: "Student satisfaction", icon: "⭐" },
];

function AnimatedCounter({ target, suffix, started }: { target: number; suffix: string; started: boolean }) {
  const [count, setCount] = useState(0);
  const animationRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!started) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    animationRef.current = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        if (animationRef.current) clearInterval(animationRef.current);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => {
      if (animationRef.current) clearInterval(animationRef.current);
    };
  }, [started, target]);

  const display = target >= 1000
    ? (count >= 1000 ? `${(count / 1000).toFixed(count >= 1000 ? 0 : 1)}k` : count.toString())
    : target < 10
    ? count.toFixed(1)
    : count.toString();

  return (
    <span className="counter-animate animate-countUp">
      {display}{suffix}
    </span>
  );
}

export function StatsSection() {
  const [started, setStarted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sky-400 text-xs font-bold uppercase tracking-widest mb-3">Our Impact</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Trusted by Students Nationwide</h2>
          <p className="text-slate-400 text-sm mt-2">Numbers that speak for themselves</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {STATS.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-1 tabular-nums">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} started={started} />
              </div>
              <div className="text-white font-semibold text-sm sm:text-base mb-0.5">{stat.label}</div>
              <div className="text-slate-500 text-xs">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
