import { Link } from "react-router-dom";
import { HelpCircle, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FaqPage() {
  const faqs = [
    {
      q: "What types of websites do you build?",
      a: "WEBFINITY builds custom websites for businesses of all sizes across virtually every industry—including corporate business sites, restaurant platforms, boutique hotel sites, professional services (lawyers, consultants, medical practices), e-commerce storefronts, redesigns, and high-converting landing pages.",
    },
    {
      q: "How long does a website project typically take?",
      a: "Project timelines depend on scope. Starter and landing page builds take approximately 1–2 weeks, Professional multi-page platforms take 2–3 weeks, and complex custom or e-commerce platforms take 3–5 weeks. We establish clear timelines during Step 2 of our process.",
    },
    {
      q: "What do I need to provide before we begin?",
      a: "We need basic information about your business, text content for your pages, your logo (if available), any brand colors/guidelines, and media assets you have the right to use. If you need assistance sourcing high-quality imagery, we provide image sourcing support.",
    },
    {
      q: "How does the payment schedule work?",
      a: "All projects require an initial deposit upon project approval (Step 3). The remaining balance is due after final review, testing, and approval (Step 6) prior to live publication on your domain.",
    },
    {
      q: "Do you offer ongoing website maintenance and hosting?",
      a: "Yes. We offer optional monthly Care Plans starting at $99/month that include security monitoring, performance optimization, core updates, cloud backups, domain/DNS management, and developer update hours.",
    },
    {
      q: "Can you redesign our existing website?",
      a: "Absolutely. We specialize in modernizing outdated websites with elevated art direction, responsive layouts, faster loading speeds, and optimized conversion architecture.",
    },
    {
      q: "Which countries do you work with?",
      a: "We work with clients globally. Our primary hubs are in the United States, France, and Morocco, and all pricing is quoted transparently in USD.",
    },
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-background text-foreground py-24 px-6 min-h-svh">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-mono uppercase tracking-widest">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Questions & Answers</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Frequently Asked Questions
          </h1>
          <p className="text-sm md:text-base text-foreground/70 leading-relaxed">
            Everything you need to know about working with WEBFINITY, our packages, execution process, and maintenance plans.
          </p>
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-4 mb-16">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.q}
                className="rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="font-serif text-lg font-bold text-foreground">{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-accent transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-xs md:text-sm text-foreground/70 leading-relaxed font-sans border-t border-border/20 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="p-10 rounded-2xl bg-card border border-border/60 text-center space-y-4">
          <h2 className="font-serif text-2xl font-bold text-foreground">Have a Specific Question?</h2>
          <p className="text-xs md:text-sm text-foreground/70 max-w-xl mx-auto leading-relaxed">
            Webfinity is available to answer any questions regarding your project scope, custom features, or timeline.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:scale-105"
            >
              Contact Webfinity
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
