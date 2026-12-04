import { Link } from "react-router-dom";
import { ShieldCheck, Server, Globe, CheckCircle2 } from "lucide-react";

export default function CarePlansPage() {
  const plans = [
    {
      name: "Essential Care",
      price: "$99",
      period: "/ month",
      description: "Core technical maintenance and hosting management for peace of mind.",
      features: [
        "Monthly core & plugin updates",
        "Continuous security monitoring",
        "Automated cloud backups",
        "Domain & DNS setup management",
        "SSL certificate renewal tracking",
        "Email support response",
      ],
    },
    {
      name: "Business Care",
      price: "$199",
      period: "/ month",
      description: "Comprehensive maintenance and monthly content updates for growing businesses.",
      popular: true,
      features: [
        "Everything in Essential Care",
        "1 hour monthly developer updates",
        "Performance & speed optimization",
        "Broken link & uptime tracking",
        "Database health optimization",
        "Priority email & chat support",
      ],
    },
    {
      name: "Premium Care",
      price: "$399",
      period: "/ month",
      description: "Dedicated maintenance, ongoing enhancements, and proactive optimization.",
      features: [
        "Everything in Business Care",
        "3 hours monthly developer updates",
        "Monthly UX & analytics review",
        "Security hardening & firewall audit",
        "Emergency technical restoration",
        "Direct phone & priority support",
      ],
    },
  ];

  return (
    <div className="bg-background text-foreground py-24 px-6 min-h-svh">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-mono uppercase tracking-widest">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Website Care & Domain Management</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Care Plans & Domain Services
          </h1>
          <p className="text-sm md:text-base text-foreground/70 leading-relaxed">
            Proactive monthly maintenance plans and seamless domain management to ensure your platform remains secure, fast, and up to date.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col justify-between p-8 rounded-2xl border transition-all duration-300 ${
                plan.popular
                  ? "bg-accent/10 border-accent/60 shadow-2xl scale-[1.02]"
                  : "bg-white/[0.03] border-white/10 hover:border-white/25"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-black">
                  Recommended
                </span>
              )}

              <div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="font-serif text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-xs font-mono text-foreground/50 ml-1">{plan.period}</span>
                </div>
                <p className="text-xs text-foreground/65 leading-relaxed mb-6 border-b border-border/40 pb-6">
                  {plan.description}
                </p>

                <ul className="space-y-3 text-xs text-foreground/80 mb-8 font-sans">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/contact"
                className={`w-full py-3.5 text-center text-xs font-semibold uppercase tracking-[0.18em] rounded-full transition-transform hover:scale-105 ${
                  plan.popular
                    ? "bg-accent text-black"
                    : "bg-white/10 text-foreground border border-white/20 hover:bg-accent hover:text-black hover:border-accent"
                }`}
              >
                Select Care Plan
              </Link>
            </div>
          ))}
        </div>

        {/* Domain & Infrastructure Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="p-8 rounded-2xl bg-card border border-border/60 space-y-4">
            <div className="flex items-center gap-3 text-accent font-mono text-xs uppercase tracking-widest">
              <Globe className="h-4 w-4 text-accent" />
              <span>Domain Configuration</span>
            </div>
            <h2 className="font-serif text-xl font-bold text-foreground">Domain & DNS Setup</h2>
            <p className="text-xs text-foreground/70 leading-relaxed">
              We assist with domain purchasing, DNS configuration, custom domain mapping, and SSL certificate installation to ensure your web address points seamlessly to your new website.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-card border border-border/60 space-y-4">
            <div className="flex items-center gap-3 text-accent font-mono text-xs uppercase tracking-widest">
              <Server className="h-4 w-4 text-accent" />
              <span>Managed Infrastructure</span>
            </div>
            <h2 className="font-serif text-xl font-bold text-foreground">High-Speed Hosting</h2>
            <p className="text-xs text-foreground/70 leading-relaxed">
              Our care plans include hosting setup on fast global CDNs, offering rapid load times, DDoS protection, global edge deployment, and automatic security backups.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
