import { Link } from "react-router-dom";
import { HelpCircle, ShieldCheck, Target, Clock, TrendingUp, Globe2, Lock } from "lucide-react";

export default function WhyWebsitePage() {
  const reasons = [
    {
      title: "Establishes Instant Credibility & Trust",
      description: "Modern customers research online before making purchasing decisions. A professional website validates your legitimacy and projects authority.",
      icon: ShieldCheck,
    },
    {
      title: "Captures Customers 24/7/365",
      description: "Your physical store or office has opening hours, but your website works continuously to inform leads and generate inquiries day and night.",
      icon: Clock,
    },
    {
      title: "Full Ownership & Brand Control",
      description: "Unlike social media platforms where algorithms change constantly, you own your domain, design, and content completely.",
      icon: Lock,
    },
    {
      title: "Expands Your Local & Global Reach",
      description: "Connect with prospective clients across your local region or expand internationally into global markets seamlessly.",
      icon: Globe2,
    },
    {
      title: "Showcases Products & Services Artfully",
      description: "Present high-resolution visual galleries, service details, pricing tiers, and client case studies in a controlled, elegant layout.",
      icon: Target,
    },
    {
      title: "Drives High Return on Investment (ROI)",
      description: "A customized website is an enduring business asset that reduces sales friction and yields continuous compounding returns over time.",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="bg-background text-foreground py-24 px-6 min-h-svh">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-mono uppercase tracking-widest">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Digital Value Proposition</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Why Your Business Needs a Website
          </h1>
          <p className="text-sm md:text-base text-foreground/70 leading-relaxed">
            In today's digital economy, a high-quality website is not an expense—it is the foundational hub for your company's growth, reputation, and customer conversion.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.title}
                className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-accent/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 text-accent flex items-center justify-center mb-6">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">{r.title}</h3>
                  <p className="text-xs text-foreground/65 leading-relaxed font-sans">{r.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to action */}
        <div className="p-10 rounded-2xl bg-card border border-border/60 text-center max-w-3xl mx-auto space-y-4">
          <h2 className="font-serif text-2xl font-bold text-foreground">Ready to Build Your Digital Hub?</h2>
          <p className="text-xs md:text-sm text-foreground/70 leading-relaxed max-w-xl mx-auto">
            Partner with WEBFINITY for bespoke web design, custom engineering, and ongoing maintenance tailored for your business.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:scale-105"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
