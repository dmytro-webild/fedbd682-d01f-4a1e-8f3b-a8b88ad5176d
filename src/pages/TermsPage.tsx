import { Link } from "react-router-dom";
import { ArrowLeft, FileText, Mail, Phone } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="py-24 px-6 mx-auto max-w-4xl text-foreground">
      <Link to="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent hover:underline mb-8">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>

      <div className="border-b border-border/40 pb-8 mb-10">
        <div className="flex items-center gap-3 text-accent text-xs font-mono uppercase tracking-widest mb-3">
          <FileText className="h-4 w-4" /> Legal Agreements
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Terms of Service
        </h1>
        <p className="text-xs text-foreground/50 mt-2 font-mono">Last updated: December 2026</p>
      </div>

      <div className="space-y-8 text-sm leading-relaxed text-foreground/80">
        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">1. Scope of Services</h2>
          <p>
            WEBFINITY provides direct, end-to-end digital agency services including custom website design, web engineering, website redesign, digital identity configuration, performance optimization, and ongoing maintenance. All client engagements are executed directly by WEBFINITY under customized project scopes and statements of work.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">2. Engagement & Proposal Acceptance</h2>
          <p>
            Each client engagement begins with a tailored proposal detailing project objectives, deliverables, timelines, and financial terms. Upon execution of a Statement of Work (SOW) or written project agreement, WEBFINITY initiates design and engineering phases tailored specifically to the client&apos;s brand and business goals across all industries.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">3. Intellectual Property Rights</h2>
          <p>
            Upon full payment of agreed fees, client retains full ownership of customized final website deliverables, unique brand assets, and proprietary content produced specifically for the project. WEBFINITY retains ownership of core technical frameworks, reusable libraries, and background technology utilized in building the solutions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">4. Currency & Payment Terms</h2>
          <p>
            All financial quotes, invoices, and pricing estimates issued by WEBFINITY are denominated in United States Dollars (USD). Payment schedules are outlined in individual service agreements. We serve clients in the United States, France, Morocco, and globally.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">5. Ongoing Maintenance & SLAs</h2>
          <p>
            Clients subscribing to WEBFINITY maintenance plans receive proactive technical updates, continuous security monitoring, speed optimization, and support based on the Service Level Agreement (SLA) defined in their maintenance contract.
          </p>
        </section>

        <section className="border-t border-border/40 pt-8 mt-12">
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">Legal & Governance Contact</h2>
          <p className="mb-4">For legal questions regarding our terms or active project agreements, reach out to our team:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono bg-card p-6 rounded-lg border border-border/60">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-accent" />
              <a href="mailto:hello@webfinity.com" className="hover:text-accent">hello@webfinity.com</a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-accent" />
              <a href="tel:+13156120994" className="hover:text-accent">US: +1 (315) 612-0994</a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-accent" />
              <a href="tel:+33766571704" className="hover:text-accent">FR: +33 7 66 57 17 04</a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-accent" />
              <a href="tel:+212669968616" className="hover:text-accent">MA: +212 6 69 96 86 16</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
