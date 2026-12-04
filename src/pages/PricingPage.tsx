import { Link } from "react-router-dom";
import { Check, Zap, DollarSign } from "lucide-react";

export default function PricingPage() {
  const packages = [
    {
      name: "Starter",
      price: "$1,490",
      description: "Ideal for small businesses, professionals, and targeted landing page initiatives.",
      popular: false,
      features: [
        "Custom responsive web design",
        "Up to 5 custom page layouts",
        "Mobile-optimized UX & typography",
        "Contact form & inquiry setup",
        "Basic search engine setup",
        "Fast turnaround & deployment",
      ],
      cta: "Choose Starter",
    },
    {
      name: "Professional",
      price: "$2,990",
      description: "Comprehensive digital solution tailored for established companies and growing brands.",
      popular: true,
      features: [
        "Bespoke multi-page architecture",
        "Up to 10 tailored section templates",
        "Interactive animation & motion design",
        "Industry-specific feature integration",
        "Speed profiling & SEO optimization",
        "Full post-launch onboarding",
      ],
      cta: "Choose Professional",
    },
    {
      name: "Premium",
      price: "$4,990",
      description: "Full-featured web platform or e-commerce solution for high-growth businesses.",
      popular: false,
      features: [
        "Complete custom design system",
        "Unlimited custom page layouts",
        "E-Commerce or portal architecture",
        "Custom 3D / canvas visual features",
        "Priority development turnaround",
        "3 months included website maintenance",
      ],
      cta: "Choose Premium",
    },
  ];

  return (
    <div className="bg-background text-foreground py-24 px-6 min-h-svh">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-mono uppercase tracking-widest">
            <DollarSign className="h-3.5 w-3.5" />
            <span>Transparent Pricing</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Packages & Pricing
          </h1>
          <p className="text-sm md:text-base text-foreground/70 leading-relaxed">
            Straightforward pricing in USD for businesses of all sizes. All packages include custom design, engineering, and publication.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative flex flex-col justify-between p-8 rounded-2xl border transition-all duration-300 ${
                pkg.popular
                  ? "bg-accent/10 border-accent/60 shadow-2xl scale-[1.02]"
                  : "bg-white/[0.03] border-white/10 hover:border-white/25"
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-black">
                  Most Popular
                </span>
              )}

              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-serif text-2xl font-bold text-foreground">{pkg.name}</h3>
                </div>
                <div className="mb-4">
                  <span className="font-serif text-4xl font-bold text-foreground">{pkg.price}</span>
                  <span className="text-xs font-mono text-foreground/50 ml-2">USD</span>
                </div>
                <p className="text-xs text-foreground/65 leading-relaxed mb-6 border-b border-border/40 pb-6">
                  {pkg.description}
                </p>

                <ul className="space-y-3 text-xs text-foreground/80 mb-8 font-sans">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/contact"
                className={`w-full py-3.5 text-center text-xs font-semibold uppercase tracking-[0.18em] rounded-full transition-transform hover:scale-105 ${
                  pkg.popular
                    ? "bg-accent text-black"
                    : "bg-white/10 text-foreground border border-white/20 hover:bg-accent hover:text-black hover:border-accent"
                }`}
              >
                {pkg.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Custom Scope Box */}
        <div className="p-8 rounded-2xl bg-card border border-border/60 max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-accent text-xs font-mono uppercase tracking-widest">
            <Zap className="h-4 w-4" /> Custom Specifications
          </div>
          <h2 className="font-serif text-2xl font-bold text-foreground">Need a Tailored Quote?</h2>
          <p className="text-xs text-foreground/70 leading-relaxed max-w-xl mx-auto">
            Have multi-language requirements, complex integrations, or custom business specifications? We build custom packages tailored to your exact budget and scope.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-foreground text-background px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-accent hover:text-background transition-colors"
            >
              Request Custom Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
