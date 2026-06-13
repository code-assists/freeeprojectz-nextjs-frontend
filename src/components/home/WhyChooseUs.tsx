import { Shield, Zap, HeadphonesIcon, BookOpen, Award, Clock } from "lucide-react";

const BENEFITS = [
  {
    icon: Shield,
    title: "Verified Source Code",
    description: "Every project is reviewed and tested before listing. Get bug-free, ready-to-run code.",
    color: "#0EA5E9",
    bg: "#f0f9ff",
  },
  {
    icon: Zap,
    title: "Instant Download",
    description: "Access your project files immediately after purchase. No waiting, no delays.",
    color: "#f59e0b",
    bg: "#fffbeb",
  },
  {
    icon: BookOpen,
    title: "Project Documentation",
    description: "Detailed documentation, ER diagrams, and setup instructions included.",
    color: "#10b981",
    bg: "#f0fdf4",
  },
  {
    icon: HeadphonesIcon,
    title: "Expert Support",
    description: "Get help from our technical team if you face any issues with your project.",
    color: "#7c3aed",
    bg: "#faf5ff",
  },
  {
    icon: Award,
    title: "Lifetime Access",
    description: "Pay once, access forever. Including all future updates at no extra cost.",
    color: "#ec4899",
    bg: "#fdf2f8",
  },
  {
    icon: Clock,
    title: "Regular Updates",
    description: "Projects updated regularly to match the latest technology versions and standards.",
    color: "#06b6d4",
    bg: "#ecfeff",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sky-600 text-xs font-bold uppercase tracking-widest mb-3">Why FreeProjectz</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Why Students Choose Us
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base">
            We&apos;ve helped 50,000+ students complete their projects with flying colors. Here&apos;s what sets us apart.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div
                key={idx}
                className="group relative p-6 rounded-2xl bg-white border border-slate-200 card-hover shadow-sm"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-300"
                  style={{ background: benefit.bg, border: `1px solid ${benefit.color}20`, color: benefit.color }}
                >
                  <Icon size={22} />
                </div>
                <h3 className="text-slate-900 font-bold text-base mb-2">{benefit.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{benefit.description}</p>
                {/* Accent bar on hover */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: benefit.color }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
