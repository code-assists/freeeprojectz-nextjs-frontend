import type { Metadata } from "next";
import { Users, Target, Lightbulb, Award, Heart, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — FreeProjectz | Premium Student Project Marketplace",
  description: "Learn about FreeProjectz — India's leading platform for premium software projects. Our mission, vision, and the team behind 50,000+ student success stories.",
};

export default function AboutUsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-50 to-white" />
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-sky-200/20 rounded-full blur-[120px]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-sky-600 text-sm font-semibold uppercase tracking-widest mb-3">About Us</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-5">
            Empowering Students with
            <span className="gradient-text block">Premium Projects</span>
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            FreeProjectz is India&apos;s largest premium source code marketplace, dedicated to helping students complete their academic projects with confidence and excellence.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 border-y border-slate-200 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {[
            { value: "1,200+", label: "Projects Available" },
            { value: "50,000+", label: "Students Served" },
            { value: "20+", label: "Technologies" },
            { value: "4.9/5", label: "Average Rating" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl sm:text-3xl font-bold gradient-text">{s.value}</div>
              <div className="text-slate-500 text-xs mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AboutCard icon={<Target size={24} />} color="#0284c7" title="Our Mission">
            To provide students and developers with high-quality, ready-to-use software project source code that helps them excel in their academic and professional careers.
          </AboutCard>
          <AboutCard icon={<Lightbulb size={24} />} color="#f59e0b" title="Our Vision">
            To be the most trusted platform for academic project downloads in India, fostering innovation and practical learning through technology.
          </AboutCard>
          <AboutCard icon={<Heart size={24} />} color="#ec4899" title="Our Values">
            We believe in quality, transparency, and student success. Every project we offer is verified, documented, and backed by our support team.
          </AboutCard>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sky-600 text-sm font-semibold uppercase tracking-widest mb-3">Our Journey</p>
            <h2 className="text-3xl font-bold text-slate-900">The FreeProjectz Story</h2>
          </div>
          <div className="space-y-5 text-slate-600 leading-relaxed">
            <p>
              FreeProjectz was founded with a single goal: to make quality software project source code accessible to every student in India. We saw thousands of students struggling to find reliable, well-documented projects for their final year submissions.
            </p>
            <p>
              Starting with just a few PHP projects, we&apos;ve grown to a comprehensive marketplace featuring 1,200+ projects spanning PHP, Java, Python, React, Angular, Spring Boot, and many more technologies.
            </p>
            <p>
              Today, we serve over 50,000 students and developers, providing them with premium quality projects that have been reviewed, tested, and documented by our experienced development team.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Why Students Love Us</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: <Award size={20} />, title: "Quality Assured", desc: "Every project goes through rigorous quality checks before being listed on our platform." },
            { icon: <Users size={20} />, title: "Expert Team", desc: "Our team of experienced developers ensures every project follows best practices." },
            { icon: <Globe size={20} />, title: "Wide Coverage", desc: "Projects covering 20+ technologies, from traditional PHP to modern React and Angular." },
            { icon: <Heart size={20} />, title: "Student Focused", desc: "Designed specifically for academic requirements with proper documentation and reports." },
            { icon: <Target size={20} />, title: "Affordable Pricing", desc: "Premium quality at student-friendly prices, with regular discounts and offers." },
            { icon: <Lightbulb size={20} />, title: "Regular Updates", desc: "Projects updated regularly to match current academic requirements and technologies." },
          ].map((b, i) => (
            <div key={i} className="flex gap-4 p-5 rounded-2xl bg-white border border-slate-200 card-hover shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 flex-shrink-0">
                {b.icon}
              </div>
              <div>
                <h3 className="text-slate-900 font-semibold text-sm mb-1">{b.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AboutCard({ icon, color, title, children }: { icon: React.ReactNode; color: string; title: string; children: React.ReactNode }) {
  return (
    <div className="p-8 rounded-2xl bg-white border border-slate-200 text-center shadow-sm">
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: `${color}12`, color, border: `1px solid ${color}25` }}>
        {icon}
      </div>
      <h3 className="text-slate-900 font-bold text-lg mb-3">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{children}</p>
    </div>
  );
}
