import { Link } from "react-router-dom";
import { Globe, Award, Code2, Sparkles, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  const pillars = [
    {
      title: "Bespoke Art Direction",
      description: "We don't use off-the-shelf templates. Every website is engineered with a custom visual identity and structure that mirrors your business positioning.",
      icon: Sparkles,
    },
    {
      title: "High-Performance Code",
      description: "Engineered on modern web architecture for lightning-fast speed, robust security, clean code, and zero bloated plugins.",
      icon: Code2,
    },
    {
      title: "Global Partnership Hubs",
      description: "Direct agency partnership serving clients across the United States, France, Morocco, and internationally with multi-currency and multi-language capability.",
      icon: Globe,
    },
    {
      title: "All Sizes & Industries",
      description: "From local small businesses and independent professionals to established corporations and hospitality brands, we customize for every scale.",
      icon: Award,
    },
  ];

  return (
    <div className="bg-background text-foreground py-24 px-6 min-h-svh">
      <div className="mx-auto max-w-7xl">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-mono uppercase tracking-widest">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Digital Agency Profile</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-tight">
            About WEBFINITY
          </h1>
          <p className="font-serif text-xl md:text-2xl text-accent font-medium tracking-wide">
            "Premium Websites. Built for Business."
          </p>
          <p className="text-sm md:text-base text-foreground/75 leading-relaxed max-w-3xl mx-auto">
            WEBFINITY is a premium digital agency specializing in bespoke web design, modern front-end engineering, full website redesigns, and proactive ongoing maintenance. We partner directly with businesses of all sizes to turn complex digital requirements into elegant, high-performing websites.
          </p>
        </div>

        {/* Agency Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-accent/40 transition-all duration-300 space-y-4"
              >
                <div className="p-3 w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 text-accent flex items-center justify-center">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground">{p.title}</h3>
                <p className="text-xs text-foreground/70 leading-relaxed font-sans">{p.description}</p>
              </div>
            );
          })}
        </div>

        {/* Global Hubs */}
        <div className="p-10 rounded-2xl bg-card border border-border/60 max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
            International Client Partnership
          </h2>
          <p className="text-xs md:text-sm text-foreground/70 leading-relaxed max-w-2xl mx-auto">
            Operating across key hubs in North America and Europe, WEBFINITY provides responsive communication, direct project coordination, and transparent USD pricing worldwide.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs font-mono text-accent">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="block text-foreground/40 text-[10px] uppercase mb-1">United States</span>
              <a href="tel:+13156120994" className="hover:underline font-semibold">+1 (315) 612-0994</a>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="block text-foreground/40 text-[10px] uppercase mb-1">France</span>
              <a href="tel:+33766571704" className="hover:underline font-semibold">+33 7 66 57 17 04</a>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="block text-foreground/40 text-[10px] uppercase mb-1">Morocco</span>
              <a href="tel:+212669968616" className="hover:underline font-semibold">+212 6 69 96 86 16</a>
            </div>
          </div>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:scale-105"
            >
              Start a Conversation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
