import TestimonialDragCarousel from "@/components/sections/testimonial/TestimonialDragCarousel";
import { CheckCircle2, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProcessPage() {
  const steps = [
    {
      step: "01",
      title: "1. Tell Us About Your Project",
      description: "Share your business goals, target market, preferred aesthetic, and functionality requirements via our inquiry form or initial discussion.",
    },
    {
      step: "02",
      title: "2. Choose Your Package",
      description: "Select the package (Starter, Professional, or Premium) that best fits your vision and requirements, or request a custom scope.",
    },
    {
      step: "03",
      title: "3. Approve the Project & Make Your Deposit",
      description: "Confirm project terms, timeline, and deliverables, then submit your initial deposit to secure your build slot.",
    },
    {
      step: "04",
      title: "4. Design & Development",
      description: "WEBFINITY crafts custom design layouts and engineers your high-performance, responsive website according to modern web standards.",
    },
    {
      step: "05",
      title: "5. Review & Revisions",
      description: "Review live staging preview links, provide feedback, and refine design elements until every detail meets your expectations.",
    },
    {
      step: "06",
      title: "6. Final Approval & Remaining Payment",
      description: "Complete final testing, approve the finished website, and settle the remaining balance prior to publication.",
    },
    {
      step: "07",
      title: "7. Website Publication",
      description: "We launch your website live on your official domain, configure SSL & analytics, and provide full post-launch onboarding.",
    },
  ];

  return (
    <div className="bg-background text-foreground py-24 px-6 min-h-svh">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-mono uppercase tracking-widest">
            <Workflow className="h-3.5 w-3.5" />
            <span>Structured Workflow</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Our 7-Step Process
          </h1>
          <p className="text-sm md:text-base text-foreground/70 leading-relaxed">
            A clear, predictable, and transparent process engineered to deliver bespoke digital platforms efficiently.
          </p>
        </div>

        {/* 7-Step Grid View */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {steps.map((s) => (
            <div
              key={s.step}
              className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-accent/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-xs font-bold text-accent bg-accent/10 border border-accent/30 rounded-full px-3 py-1 uppercase tracking-widest">
                    Step {s.step}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3 leading-snug">{s.title}</h3>
                <p className="text-xs text-foreground/65 leading-relaxed font-sans">{s.description}</p>
              </div>
            </div>
          ))}

          {/* What We Need From You Card */}
          <div className="p-8 rounded-2xl bg-accent/10 border border-accent/40 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-widest mb-4">
                <CheckCircle2 className="h-4 w-4" />
                <span>Client Requirements</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">What We Need From You</h3>
              <ul className="space-y-2.5 text-xs text-foreground/80 leading-relaxed font-sans">
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Text content for your pages & services</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Brand logo (vector or high-res transparent PNG)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Images & media assets you have the right to use</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Business & contact information</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Interactive Drag Carousel */}
        <div className="pt-8 border-t border-border/40">
          <TestimonialDragCarousel
            label="INTERACTIVE VIEW"
            title="Explore Step-by-Step"
            description="Drag to slide through the execution process."
          />
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:scale-105"
          >
            Start Step 1: Tell Us About Your Project
          </Link>
        </div>
      </div>
    </div>
  );
}
