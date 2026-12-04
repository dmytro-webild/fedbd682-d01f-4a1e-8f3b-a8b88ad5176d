import { Link } from "react-router-dom";
import { ArrowLeft, Shield, Mail, Phone } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="py-24 px-6 mx-auto max-w-4xl text-foreground">
      <Link to="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent hover:underline mb-8">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>

      <div className="border-b border-border/40 pb-8 mb-10">
        <div className="flex items-center gap-3 text-accent text-xs font-mono uppercase tracking-widest mb-3">
          <Shield className="h-4 w-4" /> Legal & Governance
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Privacy Policy
        </h1>
        <p className="text-xs text-foreground/50 mt-2 font-mono">Last updated: December 2026</p>
      </div>

      <div className="space-y-8 text-sm leading-relaxed text-foreground/80">
        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">1. Overview</h2>
          <p>
            WEBFINITY (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is a premium digital agency specializing in custom web design, software development, website redesign, and ongoing maintenance for business clients globally. We respect your privacy and are committed to safeguarding personal information collected through our website (<span className="text-accent">www.webfinity.com</span>) and service communications.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">2. Information We Collect</h2>
          <p className="mb-3">
            We collect information strictly necessary to provide tailored agency services, respond to project inquiries, and communicate effectively with current and prospective clients:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-foreground/75">
            <li><strong className="text-foreground">Contact Details:</strong> Your name, business email address, company name, phone number, and project details provided voluntarily via our contact forms or direct communications.</li>
            <li><strong className="text-foreground">Technical Analytics:</strong> Standard non-identifying server log data, browser type, operating system, and anonymized access metrics to optimize site performance.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">3. How We Use Information</h2>
          <p className="mb-3">Information collected by WEBFINITY is used exclusively to:</p>
          <ul className="list-disc pl-5 space-y-2 text-foreground/75">
            <li>Evaluate project proposals and deliver bespoke digital solutions tailored to your business goals.</li>
            <li>Maintain client communication, provide technical support, and fulfill service agreements.</li>
            <li>Ensure security, mitigate fraud, and maintain compliance with applicable legal obligations.</li>
          </ul>
          <p className="mt-3">We never sell, rent, or trade client or visitor personal data to third parties.</p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">4. Data Protection & International Transfers</h2>
          <p>
            WEBFINITY operates primary business activities serving clients across the United States and international markets, including France and Morocco. We employ industry-standard technical and organizational security measures to protect data against unauthorized access, loss, or disclosure regardless of jurisdiction.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">5. Client Privacy Rights</h2>
          <p>
            Depending on your jurisdiction, you have rights to request access to, correction of, or deletion of your personal contact data stored in our records. To exercise these rights, please contact our legal team at <a href="mailto:hello@webfinity.com" className="text-accent underline">hello@webfinity.com</a>.
          </p>
        </section>

        <section className="border-t border-border/40 pt-8 mt-12">
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">Contact Us</h2>
          <p className="mb-4">For any inquiries regarding our privacy policy or data practices, contact us directly:</p>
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
