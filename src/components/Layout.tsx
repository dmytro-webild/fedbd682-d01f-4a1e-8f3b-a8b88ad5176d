import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Phone, Mail, Globe, Menu, X, ArrowUpRight } from "lucide-react";

export function WebfinityLogo({ className = "h-8" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg className="h-7 w-7 text-accent shrink-0" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="8" fill="#12121a" stroke="rgba(197, 160, 89, 0.4)" strokeWidth="1" />
        <path d="M9 13L15 29L20 18L25 29L31 13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="11" r="1.5" fill="currentColor" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-serif text-lg font-bold tracking-[0.22em] text-foreground">WEBFINITY</span>
        <span className="text-[9px] uppercase tracking-[0.3em] text-accent font-medium mt-0.5">DIGITAL AGENCY</span>
      </div>
    </div>
  );
}

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === "/";

  const navLinks = [
    { label: "Services", href: isHome ? "#services" : "/#services" },
    { label: "Selected Work", href: isHome ? "#work" : "/#work" },
    { label: "Process", href: isHome ? "#process" : "/#process" },
    { label: "Contact", href: isHome ? "#contact" : "/#contact" },
  ];

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground selection:bg-accent selection:text-accent-foreground font-sans">
      {/* Header / Navbar */}
      <header data-webild-section="Header" className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="transition-opacity hover:opacity-90">
            <WebfinityLogo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.18em] text-foreground/70 transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <a
              href={isHome ? "#contact" : "/#contact"}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-foreground px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-background transition-transform duration-200 hover:bg-accent hover:text-background hover:scale-105"
            >
              Start a Project
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground/80 hover:text-foreground focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-border/40 bg-background/95 backdrop-blur-xl px-6 py-6 transition-all duration-300">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium uppercase tracking-[0.2em] text-foreground/80 hover:text-accent py-2 border-b border-border/20"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3 text-xs text-foreground/60">
                <a href="mailto:hello@webfinity.com" className="flex items-center gap-2 hover:text-accent">
                  <Mail className="h-4 w-4 text-accent" />
                  hello@webfinity.com
                </a>
                <a href="tel:+13156120994" className="flex items-center gap-2 hover:text-accent">
                  <Phone className="h-4 w-4 text-accent" />
                  United States: +1 (315) 612-0994
                </a>
                <a href="tel:+33766571704" className="flex items-center gap-2 hover:text-accent">
                  <Phone className="h-4 w-4 text-accent" />
                  France: +33 7 66 57 17 04
                </a>
                <a href="tel:+212669968616" className="flex items-center gap-2 hover:text-accent">
                  <Phone className="h-4 w-4 text-accent" />
                  Morocco: +212 6 69 96 86 16
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-[#050508] text-foreground/80 py-16 px-6">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: Brand */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link to="/">
              <WebfinityLogo />
            </Link>
            <p className="text-sm text-foreground/60 max-w-sm mt-2 leading-relaxed">
              Premium Websites. Built for Business. Custom digital solutions designed, engineered, and maintained for ambitious brands worldwide.
            </p>
            <div className="flex items-center gap-2 text-xs text-accent mt-2 font-mono">
              <Globe className="h-3.5 w-3.5" />
              <span>United States · France · Morocco</span>
            </div>
          </div>

          {/* Column 2: Contact Info (Strict per brief) */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Contact Data</h4>
            <div className="flex flex-col gap-2.5 text-xs text-foreground/75 mt-1">
              <a href="mailto:hello@webfinity.com" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Mail className="h-3.5 w-3.5 text-accent shrink-0" />
                <span>hello@webfinity.com</span>
              </a>
              <a href="https://www.webfinity.com" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Globe className="h-3.5 w-3.5 text-accent shrink-0" />
                <span>www.webfinity.com</span>
              </a>
              <div className="pt-2 flex flex-col gap-2 border-t border-border/30">
                <a href="tel:+13156120994" className="flex items-center justify-between hover:text-accent transition-colors">
                  <span className="text-foreground/50">United States:</span>
                  <span className="font-mono">+1 (315) 612-0994</span>
                </a>
                <a href="tel:+33766571704" className="flex items-center justify-between hover:text-accent transition-colors">
                  <span className="text-foreground/50">France:</span>
                  <span className="font-mono">+33 7 66 57 17 04</span>
                </a>
                <a href="tel:+212669968616" className="flex items-center justify-between hover:text-accent transition-colors">
                  <span className="text-foreground/50">Morocco:</span>
                  <span className="font-mono">+212 6 69 96 86 16</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Navigation & Legal Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Navigation & Legal</h4>
            <ul className="flex flex-col gap-2 text-xs text-foreground/70 mt-1">
              <li>
                <a href={isHome ? "#services" : "/#services"} className="hover:text-accent transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href={isHome ? "#work" : "/#work"} className="hover:text-accent transition-colors">
                  Selected Work
                </a>
              </li>
              <li>
                <a href={isHome ? "#process" : "/#process"} className="hover:text-accent transition-colors">
                  Our Process
                </a>
              </li>
              <li>
                <a href={isHome ? "#contact" : "/#contact"} className="hover:text-accent transition-colors">
                  Contact Us
                </a>
              </li>
              <li className="pt-2 border-t border-border/30">
                <Link to="/privacy" className="hover:text-accent transition-colors flex items-center justify-between">
                  <span>Privacy Policy</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-accent transition-colors flex items-center justify-between">
                  <span>Terms of Service</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/legal" className="hover:text-accent transition-colors flex items-center justify-between">
                  <span>Legal Notice</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mx-auto max-w-7xl border-t border-border/30 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-foreground/40">
          <p>© 2026 WEBFINITY. All rights reserved.</p>
          <p className="tracking-widest uppercase">Premium Websites. Built for Business.</p>
        </div>
      </footer>
    </div>
  );
}
