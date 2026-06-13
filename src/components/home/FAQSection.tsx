"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQS = [
  {
    q: "How do I download projects?",
    a: "After browsing our project listings, click 'View Project' on any project. You'll be directed to the project detail page where you can download the complete source code package. Registration may be required for paid projects.",
  },
  {
    q: "Will I get the complete source code?",
    a: "Yes! Every project on FreeProjectz comes with 100% complete source code. You get all files including frontend, backend, database scripts, configuration files, and assets. No partial code — everything you need to run the project.",
  },
  {
    q: "Can I modify the project for my own use?",
    a: "Absolutely! You have full rights to modify, customize, and use the projects for your academic purposes. You can change the UI, add features, modify the database, and make it your own. The source code is yours to work with.",
  },
  {
    q: "Do you provide documentation with the project?",
    a: "Yes! Each project comes with detailed documentation including a project report, database ER diagrams, system flow diagrams, setup/installation guide, and module descriptions. This helps you understand and present the project effectively.",
  },
  {
    q: "What technologies do you support?",
    a: "We support 20+ technologies including PHP, Java, Python, React, Angular, Vue.js, Node.js, Spring Boot, Django, .NET, Android, Flutter, MySQL, PostgreSQL, MongoDB, and more. New projects are added regularly.",
  },
  {
    q: "Is there any technical support available?",
    a: "Yes! Our technical support team is available to help you with installation, setup, and any issues you encounter. You can reach us via the Contact Us page. We typically respond within 24 hours.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`border rounded-xl transition-all duration-200 ${open ? "border-sky-200 bg-sky-50/30 shadow-sm" : "border-slate-200 bg-white"}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
        aria-expanded={open}
      >
        <span className="text-slate-900 font-semibold text-sm sm:text-base">{q}</span>
        <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${open ? "bg-sky-500 text-white" : "bg-slate-100 text-slate-500"}`}>
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </div>
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-slate-600 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export function FAQSection() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <p className="text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">Got Questions?</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
          <p className="text-slate-500 text-sm mt-3">Everything you need to know about FreeProjectz.</p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <FAQItem key={idx} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>

      {/* JSON-LD FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />
    </section>
  );
}
