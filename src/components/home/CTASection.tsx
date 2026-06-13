import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 bg-[#0F172A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Subtle gradient overlay */}
        <div className="relative rounded-3xl p-10 sm:p-16 overflow-hidden border border-white/5"
          style={{ background: "linear-gradient(135deg, rgba(14,165,233,0.1) 0%, rgba(37,99,235,0.15) 100%)" }}
        >
          {/* Glow effects */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-sky-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-60 h-40 bg-blue-600/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold mb-6">
              🚀 Get Started Today
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
              Ready to Complete Your
              <span className="block gradient-text mt-1">Final Year Project?</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-xl mx-auto">
              Join 50,000+ students who&apos;ve successfully submitted their projects using our premium source code.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/projects"
                className="px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-sky-500/25 flex items-center gap-2 text-sm sm:text-base"
              >
                Browse Projects
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/register"
                className="px-8 py-4 border border-white/15 text-white font-semibold rounded-xl hover:bg-white/5 transition-colors text-sm sm:text-base"
              >
                Register Free
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
