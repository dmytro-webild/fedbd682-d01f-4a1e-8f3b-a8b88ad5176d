import { Link } from "react-router-dom";
import { ArrowRight, Layers, Sparkles } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      title: "Bespoke Web Design",
      description: "Tailored visual identity, art direction, and custom user interfaces crafted specifically for your unique business goals and brand image.",
      category: "Design & Art Direction",
      tags: ["Art Direction", "UI/UX Design", "Motion Design"],
    },
    {
      title: "Custom Web Development",
      description: "High-performance, secure web applications built on modern, scalable engineering standards and responsive front-end architecture.",
      category: "Engineering",
      tags: ["TypeScript", "Full-Stack", "Performance"],
    },
    {
      title: "Website Redesign & Optimization",
      description: "Modernize existing platforms with elevated visual design, refined user experiences, speed improvements, and conversion optimization.",
      category: "Redesign",
      tags: ["Brand Refresh", "UX Optimization", "Speed & SEO"],
    },
    {
      title: "E-Commerce Engineering",
      description: "Tailored online storefronts engineered for intuitive buyer journeys, robust payment integrations, security, and seamless checkouts.",
      category: "E-Commerce",
      tags: ["Custom Storefronts", "Checkout UX", "Analytics"],
    },
    {
      title: "Website Maintenance",
      description: "Optional monthly plans featuring proactive technical updates, continuous security monitoring, speed optimization, and ongoing enhancements. Learn more about our Care Plans.",
      category: "Maintenance",
      tags: ["Security", "Technical Support", "Updates"],
      link: "/care-plans",
    },
    {
      title: "Business Websites",
      description: "Custom web solutions engineered for corporate, commercial, and small-to-midsize businesses seeking a commanding digital presence.",
      category: "Business",
      tags: ["Corporate Sites", "Company Branding", "Lead Capture"],
    },
    {
      title: "Restaurant Websites",
      description: "Elegant digital platforms featuring online menu displays, location details, table reservation integrations, and mobile-first experience.",
      category: "Hospitality",
      tags: ["Interactive Menus", "Reservations", "Local SEO"],
    },
    {
      title: "Hotel & Hospitality Websites",
      description: "Immersive, visually captivating websites designed for boutique hotels, luxury resorts, guest houses, and hospitality experiences.",
      category: "Hospitality",
      tags: ["Direct Bookings", "Room Galleries", "Guest Experience"],
    },
    {
      title: "Professional Services",
      description: "Tailored websites for consultants, lawyers, accountants, medical and dental practices engineered to build trust, authority, and client acquisition.",
      category: "Professional",
      tags: ["Consultants", "Legal & Accounting", "Medical & Dental"],
    },
    {
      title: "Landing Pages",
      description: "High-impact single-page websites engineered for targeted marketing campaigns, product announcements, app launches, and lead conversion.",
      category: "Marketing",
      tags: ["Campaign Pages", "High-Conversion", "Lead Generation"],
    },
  ];

  return (
    <div className="bg-background text-foreground py-24 px-6 min-h-svh">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-mono uppercase tracking-widest">
            <Layers className="h-3.5 w-3.5" />
            <span>Digital Agency Services</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Bespoke Web Solutions
          </h1>
          <p className="text-sm md:text-base text-foreground/70 leading-relaxed">
            Direct digital agency services designed, engineered, and maintained to elevate your business across every sector.
          </p>
          <div className="pt-2 text-xs font-mono text-accent flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4" />
            <span>These are examples. We build websites for virtually every industry.</span>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, idx) => (
            <div
              key={item.title}
              className="group relative flex flex-col justify-between p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-accent/40 hover:bg-white/[0.05] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent">
                    {item.category}
                  </span>
                  <span className="text-xs font-mono text-foreground/40">0{idx + 1}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-foreground/65 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2.5 py-1 rounded-full border border-border/40 text-foreground/60 bg-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {item.link ? (
                  <Link
                    to={item.link}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent hover:underline"
                  >
                    <span>View Care Plans</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground/75 hover:text-accent transition-colors"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-20 p-10 rounded-2xl bg-card border border-border/60 text-center max-w-4xl mx-auto space-y-4">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
            Need a Custom Website for Your Industry?
          </h2>
          <p className="text-xs md:text-sm text-foreground/70 max-w-xl mx-auto leading-relaxed">
            Every business is unique. We tailor visual identity, structure, and features to your exact target market and goals.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:scale-105"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
