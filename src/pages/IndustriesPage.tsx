import { Link } from "react-router-dom";
import { Building2, UtensilsCrossed, Hotel, Briefcase, ShoppingBag, Cpu, Home, Palette, Sparkles } from "lucide-react";

export default function IndustriesPage() {
  const industries = [
    {
      title: "Small & Medium Businesses",
      description: "Custom web solutions designed to elevate local presence, build trust, capture leads, and establish digital authority.",
      icon: Building2,
    },
    {
      title: "Restaurants & Culinary Brands",
      description: "Mobile-first websites with menu displays, location info, operating hours, reservation links, and event scheduling.",
      icon: UtensilsCrossed,
    },
    {
      title: "Hotels & Hospitality",
      description: "Immersive digital platforms for boutique hotels, resorts, and vacation rentals with direct booking showcase and photo galleries.",
      icon: Hotel,
    },
    {
      title: "Professional Services",
      description: "Tailored sites for consultants, law firms, accounting practices, and medical & dental clinics designed to convert visitors.",
      icon: Briefcase,
    },
    {
      title: "E-Commerce & Retail",
      description: "Online storefronts engineered for smooth checkout experiences, fast product discovery, and secure payment processing.",
      icon: ShoppingBag,
    },
    {
      title: "Software & Technology",
      description: "Clean, high-performance web applications and SaaS landing pages showcasing feature sets, pricing tiers, and API docs.",
      icon: Cpu,
    },
    {
      title: "Real Estate & Architecture",
      description: "High-impact visual showcases for real estate developers, architectural studios, and property management firms.",
      icon: Home,
    },
    {
      title: "Creative & Design Studios",
      description: "Bespoke portfolios and agency websites featuring interactive visual elements, motion graphics, and rich aesthetics.",
      icon: Palette,
    },
  ];

  return (
    <div className="bg-background text-foreground py-24 px-6 min-h-svh">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-mono uppercase tracking-widest">
            <Building2 className="h-3.5 w-3.5" />
            <span>Target Markets</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Industries We Serve
          </h1>
          <p className="text-sm md:text-base text-foreground/70 leading-relaxed">
            WEBFINITY creates custom websites for businesses across virtually every industry, adapted to your market, identity, and customer base.
          </p>
          <div className="pt-2 text-xs font-mono text-accent flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4" />
            <span>We build custom digital platforms for businesses of all sizes worldwide.</span>
          </div>
        </div>

        {/* Industry Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.title}
                className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-accent/40 hover:bg-white/[0.05] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 text-accent flex items-center justify-center mb-6">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">{ind.title}</h3>
                  <p className="text-xs text-foreground/65 leading-relaxed font-sans mb-6">{ind.description}</p>
                </div>
                <Link
                  to="/contact"
                  className="text-xs font-semibold uppercase tracking-wider text-accent hover:underline inline-flex items-center gap-1"
                >
                  <span>Build For {ind.title.split(" ")[0]}</span>
                  <span>→</span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Call to action */}
        <div className="p-10 rounded-2xl bg-card border border-border/60 text-center max-w-3xl mx-auto space-y-4">
          <h2 className="font-serif text-2xl font-bold text-foreground">Don't See Your Industry Listed?</h2>
          <p className="text-xs md:text-sm text-foreground/70 leading-relaxed max-w-xl mx-auto">
            We engineer websites for virtually every business type and industry sector. Reach out to discuss your specific requirements.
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
