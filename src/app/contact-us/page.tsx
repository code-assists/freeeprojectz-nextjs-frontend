import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us — FreeProjectz",
  description: "Get in touch with the FreeProjectz team. We're here to help with your project needs.",
};

export default function ContactUsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-50 to-white" />
        <div className="relative max-w-2xl mx-auto px-4">
          <p className="text-sky-600 text-sm font-semibold uppercase tracking-widest mb-3">Contact Us</p>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Get In Touch</h1>
          <p className="text-slate-600">Have a question? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Contact Information</h2>
              <p className="text-slate-500 text-sm">Feel free to reach us through any of these channels.</p>
            </div>

            <div className="space-y-4">
              <ContactItem icon={<MapPin size={18} />} title="Address">
                FreeProjectz, India
              </ContactItem>
              <ContactItem icon={<Mail size={18} />} title="Email">
                <a href="mailto:contact@freeprojectz.com" className="text-sky-600 hover:text-sky-700">contact@freeprojectz.com</a>
              </ContactItem>
              <ContactItem icon={<Phone size={18} />} title="Phone">
                +91 00000 00000
              </ContactItem>
              <ContactItem icon={<Clock size={18} />} title="Business Hours">
                Mon – Sat: 9:00 AM – 6:00 PM IST
              </ContactItem>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden aspect-video flex items-center justify-center">
              <div className="text-center text-slate-400 p-8">
                <MapPin size={40} className="mx-auto mb-3 text-sky-300" />
                <p className="text-sm">Map coming soon</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-lg">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Send Us a Message</h2>
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label="First Name" type="text" placeholder="John" />
                <FormField label="Last Name" type="text" placeholder="Doe" />
              </div>
              <FormField label="Email Address" type="email" placeholder="john@example.com" />
              <FormField label="Phone Number" type="tel" placeholder="+91 00000 00000" />
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all">
                  <option value="">Select a subject</option>
                  <option>Project Download Issue</option>
                  <option>Technical Support</option>
                  <option>Billing Inquiry</option>
                  <option>Partnership</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all placeholder-slate-400 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-md shadow-sky-500/20"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactItem({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
      <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-500 flex-shrink-0">{icon}</div>
      <div>
        <p className="text-xs text-slate-400 mb-0.5">{title}</p>
        <div className="text-sm text-slate-700">{children}</div>
      </div>
    </div>
  );
}

function FormField({ label, type, placeholder }: { label: string; type: string; placeholder: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all placeholder-slate-400"
      />
    </div>
  );
}
