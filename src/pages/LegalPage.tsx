import { Link as RouterLink } from "react-router-dom";
import { ArrowLeft, Scale } from "lucide-react";

export default function LegalPage() {
  return (
    <div className="py-24 px-6 mx-auto max-w-4xl text-foreground">
      <RouterLink to="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent hover:underline mb-8">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </RouterLink>

      <div className="border-b border-border/40 pb-8 mb-10">
        <div className="flex items-center gap-3 text-accent text-xs font-mono uppercase tracking-widest mb-3">
          <Scale className="h-4 w-4" /> Official Notice
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Legal Notice
        </h1>
        <p className="text-xs text-foreground/50 mt-2 font-mono">Published in accordance with digital communication standards</p>
      </div>

      <div className="space-y-8 text-sm leading-relaxed text-foreground/80">
        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">1. Publisher Identification</h2>
          <p className="mb-3">
            This website (<span className="text-accent">www.webfinity.com</span>) is published and operated directly by <strong className="text-foreground">WEBFINITY</strong>, a premium digital agency specializing in bespoke web design, web engineering, website redesign, and ongoing maintenance.
          </p>
          <div className="bg-card p-6 rounded-lg border border-border/60 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-border/30 pb-2">
              <span className="text-foreground/50">Brand Name:</span>
              <span className="text-accent font-semibold">WEBFINITY</span>
            </div>
            <div className="flex items-center justify-between border-b border-border/30 pb-2">
              <span className="text-foreground/50">Primary Email:</span>
              <a href="mailto:hello@webfinity.com" className="text-foreground hover:text-accent">hello@webfinity.com</a>
            </div>
            <div className="flex items-center justify-between border-b border-border/30 pb-2">
              <span className="text-foreground/50">Website:</span>
              <a href="https://www.webfinity.com" className="text-foreground hover:text-accent">www.webfinity.com</a>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">2. International Contact Data</h2>
          <p className="mb-4">
            WEBFINITY provides direct design and engineering services to business clients across the United States, France, Morocco, and internationally. Clients can reach our operations directly via the designated phone lines below:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
            <div className="bg-card p-4 rounded-lg border border-border/60 flex flex-col gap-1">
              <span className="text-foreground/50 text-[10px] uppercase">United States</span>
              <a href="tel:+13156120994" className="text-accent font-semibold hover:underline">+1 (315) 612-0994</a>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border/60 flex flex-col gap-1">
              <span className="text-foreground/50 text-[10px] uppercase">France</span>
              <a href="tel:+33766571704" className="text-accent font-semibold hover:underline">+33 7 66 57 17 04</a>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border/60 flex flex-col gap-1">
              <span className="text-foreground/50 text-[10px] uppercase">Morocco</span>
              <a href="tel:+212669968616" className="text-accent font-semibold hover:underline">+212 6 69 96 86 16</a>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">3. Intellectual Property</h2>
          <p>
            All original text, bespoke visual concepts, graphic elements, vector branding, software architecture, and media presented on this site are protected by copyright and international intellectual property laws. Unauthorized duplication, reproduction, or redistribution without express written consent from WEBFINITY is strictly prohibited.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">4. Disclaimer & Liability</h2>
          <p>
            While WEBFINITY makes every effort to ensure information presented on this site is accurate, current, and complete, all information is provided on an &quot;as is&quot; basis for general inquiry. Official project commitments and guarantees are governed exclusively by formal Statements of Work executed between WEBFINITY and its clients.
          </p>
        </section>

        <section className="border-t border-border/40 pt-8 mt-12">
          <h2 className="text-lg font-serif font-semibold text-foreground mb-3">Inquiries & Legal Contact</h2>
          <p className="mb-4">For questions concerning this Legal Notice or administrative matters, email <a href="mailto:hello@webfinity.com" className="text-accent underline">hello@webfinity.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
