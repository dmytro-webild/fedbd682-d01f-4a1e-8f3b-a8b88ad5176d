import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Phone, Mail, Globe, Menu, X, ChevronDown } from "lucide-react";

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
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const location = useLocation();

  const primaryNavLinks = [
    { label: "Services", href: "/services" },
    { label: "Website Designs", href: "/website-designs" },
    { label: "Pricing", href: "/pricing" },
    { label: "Care Plans", href: "/care-plans" },
    { label: "Process", href: "/process" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];

  const secondaryNavLinks = [
    { label: "Industries", href: "/industries" },
    { label: "Why a Website", href: "/why-a-website" },
  ];

  const allPageLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Website Designs", href: "/website-designs" },
    { label: "Pricing", href: "/pricing" },
    { label: "Care Plans & Domain", href: "/care-plans" },
    { label: "Process", href: "/process" },
    { label: "Industries", href: "/industries" },
    { label: "Why a Website", href: "/why-a-website" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];

  const legalLinks = [
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Refund & Cancellation Policy", href: "/refund-policy" },
  ];

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground selection:bg-accent selection:text-accent-foreground font-sans">
      {/* Header / Navbar */}
      <header data-webild-section="Header" className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="transition-opacity hover:opacity-90">
            <WebfinityLogo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-6">
            {primaryNavLinks.map((link) => {
              const active = location.pathname === link.href;
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    active ? "text-accent font-semibold" : "text-foreground/75 hover:text-accent"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Dropdown for More */}
            <div className="relative">
              <button
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                onBlur={() => setTimeout(() => setMoreDropdownOpen(false), 200)}
                className="flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-foreground/75 hover:text-accent transition-colors focus:outline-none"
              >
                <span>More</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              {moreDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 rounded-xl border border-border/60 bg-[#0c0c14] p-2 shadow-2xl backdrop-blur-xl">
                  {secondaryNavLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.href}
                      className="block px-3 py-2 text-xs text-foreground/80 hover:bg-accent/10 hover:text-accent rounded-lg transition-colors"
                      onClick={() => setMoreDropdownOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Medium Desktop Nav fallback for slightly smaller screens */}
          <nav className="hidden md:flex xl:hidden items-center gap-4">
            {primaryNavLinks.slice(0, 5).map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-[10px] uppercase tracking-[0.14em] text-foreground/75 hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="relative">
              <button
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                onBlur={() => setTimeout(() => setMoreDropdownOpen(false), 200)}
                className="flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-foreground/75 hover:text-accent transition-colors focus:outline-none"
              >
                <span>Pages</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              {moreDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-border/60 bg-[#0c0c14] p-2 shadow-2xl backdrop-blur-xl">
                  {[...primaryNavLinks.slice(5), ...secondaryNavLinks].map((link) => (
                    <Link
                      key={link.label}
                      to={link.href}
                      className="block px-3 py-2 text-xs text-foreground/80 hover:bg-accent/10 hover:text-accent rounded-lg transition-colors"
                      onClick={() => setMoreDropdownOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* CTA & Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-foreground px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-background transition-transform duration-200 hover:bg-accent hover:text-background hover:scale-105"
            >
              Start a Project
            </Link>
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
            <nav className="flex flex-col gap-3">
              {[...primaryNavLinks, ...secondaryNavLinks].map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium uppercase tracking-[0.18em] text-foreground/80 hover:text-accent py-1.5 border-b border-border/20"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-3 text-xs text-foreground/60">
                <a href="mailto:webfinity.ma@gmail.com" className="flex items-center gap-2 hover:text-accent">
                  <Mail className="h-4 w-4 text-accent" />
                  webfinity.ma@gmail.com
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
          <div className="md:col-span-4 flex flex-col gap-4">
            <Link to="/">
              <WebfinityLogo />
            </Link>
            <p className="text-sm text-foreground/60 max-w-sm mt-2 leading-relaxed">
              Premium Websites. Built for Business. Custom digital solutions designed, engineered, and maintained for businesses of all sizes worldwide.
            </p>
            <div className="flex items-center gap-2 text-xs text-accent mt-2 font-mono">
              <Globe className="h-3.5 w-3.5" />
              <span>United States · France · Morocco</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Main Navigation</h4>
            <ul className="flex flex-col gap-2 text-xs text-foreground/70 mt-1">
              {allPageLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal & Governance Links */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Legal Policies</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-foreground/70 mt-1">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Data */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Contact Data</h4>
            <div className="flex flex-col gap-2.5 text-xs text-foreground/75 mt-1">
              <a href="mailto:webfinity.ma@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Mail className="h-3.5 w-3.5 text-accent shrink-0" />
                <span>webfinity.ma@gmail.com</span>
              </a>
              <a href="https://www.webfinity.ma" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Globe className="h-3.5 w-3.5 text-accent shrink-0" />
                <span>www.webfinity.ma</span>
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
