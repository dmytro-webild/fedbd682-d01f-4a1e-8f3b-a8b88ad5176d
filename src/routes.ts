export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
  { path: '/website-designs', label: 'Website Designs', pageFile: 'WebsiteDesignsPage' },
  { path: '/pricing', label: 'Pricing', pageFile: 'PricingPage' },
  { path: '/care-plans', label: 'Care Plans & Domain', pageFile: 'CarePlansPage' },
  { path: '/process', label: 'Process', pageFile: 'ProcessPage' },
  { path: '/industries', label: 'Industries', pageFile: 'IndustriesPage' },
  { path: '/why-a-website', label: 'Why a Website', pageFile: 'WhyWebsitePage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
  { path: '/faq', label: 'FAQ', pageFile: 'FaqPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
  { path: '/terms', label: 'Terms & Conditions', pageFile: 'TermsPage' },
  { path: '/privacy', label: 'Privacy Policy', pageFile: 'PrivacyPage' },
  { path: '/refund-policy', label: 'Refund & Cancellation Policy', pageFile: 'RefundPolicyPage' },
];
