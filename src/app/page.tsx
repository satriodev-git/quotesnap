"use client";

import { ArrowRight, CheckCircle2, Clock, FileText, Smartphone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleJoinWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, businessType }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to join waitlist");
      }

      trackEvent('waitlist_submit', { businessType });

      const waitlistId = data.data?.id;
      window.location.href = waitlistId ? `/thank-you?id=${waitlistId}` : "/thank-you";
    } catch (err: any) {
      setError(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">Q</div>
            <span className="font-bold text-xl tracking-tight text-slate-900">QuoteSnap</span>
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => {
                trackEvent('pricing_click');
                alert("Pricing is currently being finalized! Join the waitlist to get early access founding member rates.");
              }}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors hidden sm:block"
            >
              Pricing
            </button>
            <Link
              href="#waitlist"
              className="text-sm font-medium text-primary hover:text-primary-hover transition-colors"
            >
              Join Early Access
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-24 pb-16 px-6 max-w-6xl mx-auto text-center md:pt-32 md:pb-24">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Early Access Waitlist Open
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight mb-6">
          Generate Professional Service Quotes in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400">10 Seconds</span>
        </h1>

        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Create polished PDF quotes for your clients instantly. Perfect for cleaning, pressure washing, lawn care and other home service businesses.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="#waitlist"
            onClick={() => trackEvent('cta_join_click', { location: 'hero_primary' })}
            className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-medium text-lg transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            Join Early Access <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/product-preview"
            onClick={() => trackEvent('cta_preview_click', { location: 'hero_secondary' })}
            className="w-full sm:w-auto px-8 py-4 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl font-medium text-lg transition-all border border-slate-200 flex items-center justify-center gap-2"
          >
            See Live Preview
          </Link>
        </div>

        {/* Hero Visual */}
        <div className="relative mx-auto w-full max-w-4xl rounded-2xl border border-slate-200/60 bg-slate-50/50 p-2 sm:p-4 shadow-2xl backdrop-blur-sm shadow-slate-200/40">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-indigo-400/5 rounded-2xl -z-10"></div>
          <div className="aspect-[16/9] bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden flex flex-col items-center justify-center text-slate-400 p-8">
            <div className="flex items-center gap-8 w-full max-w-2xl justify-between">
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center">
                  <Smartphone className="w-8 h-8 text-slate-500" />
                </div>
                <span className="text-sm font-medium text-slate-500">Simple Form</span>
              </div>

              <div className="flex-1 border-t-2 border-dashed border-slate-200 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-3 text-slate-400 flex items-center gap-2 text-sm font-medium">
                  <span className="w-2 h-2 rounded-full bg-primary/40 animate-pulse"></span>
                  AI Processing
                </div>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20 shadow-sm shadow-primary/10">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <span className="text-sm font-medium text-slate-700">Professional PDF</span>
              </div>
            </div>

            <p className="mt-8 text-sm text-center max-w-sm text-slate-500">
              *Preview representation. See <Link href="/product-preview" className="text-primary underline">interactive mockup</Link> for details.
            </p>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF PLACEHOLDER */}
      <section className="py-10 border-y border-slate-100 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-6">Built specifically for home service businesses</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-60">
            <span className="font-bold text-xl text-slate-700">Pressure Washing</span>
            <span className="font-bold text-xl text-slate-700">Cleaning Service</span>
            <span className="font-bold text-xl text-slate-700">Lawn Care</span>
            <span className="font-bold text-xl text-slate-700">HVAC</span>
            <span className="font-bold text-xl text-slate-700">Car Detailing</span>
          </div>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Creating quotes shouldn't take 30 minutes.</h2>
          <p className="text-lg text-slate-600">The old way of quoting costs you time and loses you customers.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[
            { title: "Writing quotes manually", desc: "Wasting time typing out the same services and prices over and over." },
            { title: "Sending messy texts", desc: "Sending unstructured WhatsApp or text messages that look unprofessional." },
            { title: "Losing customers", desc: "Taking too long to reply means they hire the competitor who answered first." },
            { title: "Looking unprofessional", desc: "No branding, no clear terms, leading to confusion and disputes later." }
          ].map((problem, i) => (
            <div key={i} className="bg-red-50/50 border border-red-100 p-6 rounded-2xl flex gap-4">
              <div className="mt-1">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-sm font-bold">X</div>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">{problem.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{problem.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUTION SECTION */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Generate quotes instantly with AI</h2>
            <p className="text-lg text-slate-400">A completely new way to send estimates to your customers.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-6 border border-slate-700">
                <span className="text-primary font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Fill simple form</h3>
              <p className="text-slate-400 leading-relaxed">Just input the core details: service type, property size, and location. No complex math required.</p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-6 border border-slate-700">
                <span className="text-indigo-400 font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">AI Formatting</h3>
              <p className="text-slate-400 leading-relaxed">Our AI instantly generates a professional estimate with itemized pricing and terms tailored to the job.</p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-6 border border-slate-700">
                <span className="text-blue-400 font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Download or Send</h3>
              <p className="text-slate-400 leading-relaxed">One click to generate a beautiful PDF or shareable link that you can instantly send to your client.</p>
            </div>
          </div>
        </div>
      </section>

      {/* WAITLIST SECTION */}
      <section id="waitlist" className="py-24 px-6 bg-primary/5">
        <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 border border-slate-100">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Join Early Access</h2>
            <p className="text-slate-500 text-sm">Be the first to try QuoteSnap and get exclusive founding member pricing.</p>
          </div>

          <form onSubmit={handleJoinWaitlist} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-slate-50 focus:bg-white"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                id="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-slate-50 focus:bg-white"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label htmlFor="business" className="block text-sm font-medium text-slate-700 mb-1">Business Type</label>
              <select
                id="business"
                required
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-slate-50 focus:bg-white text-slate-700"
              >
                <option value="" disabled>Select your industry...</option>
                <option value="pressure_washing">Pressure Washing</option>
                <option value="cleaning">Cleaning Service</option>
                <option value="lawn_care">Lawn Care</option>
                <option value="hvac">HVAC</option>
                <option value="car_detailing">Car Detailing</option>
                <option value="handyman">Handyman / Repairs</option>
                <option value="other">Other Home Service</option>
              </select>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600 text-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              onClick={() => {
                if (!isSubmitting) trackEvent('cta_join_click', { location: 'waitlist_form' })
              }}
              className="w-full py-4 px-6 bg-primary hover:bg-primary-hover text-white rounded-xl font-medium transition-all shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 mt-2 disabled:opacity-70 flex justify-center items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Joining...
                </>
              ) : (
                'Get Early Access'
              )}
            </button>
            <p className="text-xs text-center text-slate-400 mt-4 flex items-center justify-center gap-1">
              <Clock className="w-3 h-3" /> No credit card required. Launching soon.
            </p>
          </form>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 px-6 max-w-3xl mx-auto border-t border-slate-100">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Frequently Asked Questions</h2>

        <div className="space-y-6">
          {[
            { q: "Do I need technical skills to use this?", a: "Not at all. If you can type on a keyboard or tap on a phone, you can use QuoteSnap. The AI handles all the formatting and professional language." },
            { q: "Can I customize the quote template?", a: "Yes, you can add your logo, choose basic branding colors, and set standard terms and conditions that apply to all your quotes." },
            { q: "How much will it cost?", a: "We are finalizing pricing, but early access members will lock in a deeply discounted 'founding member' rate that will be significantly cheaper than losing one job to a slow quote." },
            { q: "When will the product launch?", a: "We are currently building the MVP. By joining the waitlist, you'll be among the first beta testers invited to try the platform in the coming weeks." }
          ].map((faq, i) => (
            <div key={i} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h3 className="font-bold text-lg text-slate-900 mb-2">{faq.q}</h3>
              <p className="text-slate-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6 text-center border-t border-slate-100 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 max-w-2xl mx-auto tracking-tight">Be the first to try QuoteSnap</h2>
        <Link
          href="#waitlist"
          className="inline-flex px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium text-lg transition-all shadow-xl"
        >
          Join Early Access Now
        </Link>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-slate-100">
        <p className="text-slate-500 text-sm">© {new Date().getFullYear()} QuoteSnap. All rights reserved.</p>
      </footer>
    </div>
  );
}
