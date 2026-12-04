import HeroScreenWell from "@/components/sections/hero/HeroScreenWell";
import ServicesParticleBento from "@/components/sections/features/ServicesParticleBento";
import ProjectsCurvedReel from "@/components/sections/gallery/ProjectsCurvedReel";
import TestimonialDragCarousel from "@/components/sections/testimonial/TestimonialDragCarousel";
import ContactSpotlightRoom from "@/components/sections/contact/ContactSpotlightRoom";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroScreenWell" data-webild-section-id="HeroScreenWell-1" data-section="hero" className="contents" data-scene>
        <HeroScreenWell
          brand="WEBFINITY"
          screens={[
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/watch-maison.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/car-showroom.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/racing-driver.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/prebiotic-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/craft-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/saas-product.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/burger-restaurant.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/seaside-hotel.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/joes-coffee.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/le-cercle.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/essentia-safari.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/bakery.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/rev-productions.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/kinimatic.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/ecommerce-dark.mp4"
          ]}
          intro={{
            title: "WEBFINITY",
            description: "Premium Websites. Built for Business."
          }}
          chapters={[
            {
              index: "01",
              title: "Bespoke digital platforms built for enterprise goals.",
              description: "Custom web design, robust engineering, and dedicated maintenance for ambitious companies across all industries.",
              from: 0.14,
              to: 0.32,
              align: "left"
            },
            {
              index: "02",
              title: "Refined aesthetics backed by high-performance tech.",
              description: "Tailored user experiences designed to elevate brand authority and drive measurable business growth.",
              from: 0.36,
              to: 0.54,
              align: "right"
            },
            {
              index: "03",
              title: "Serving global clients across key international hubs.",
              description: "Direct agency partnership serving businesses in the United States, France, Morocco, and worldwide.",
              from: 0.58,
              to: 0.72,
              align: "left"
            }
          ]}
          length={7}
          scrollHint="Scroll to Explore"
          interactionHint="Hover to scatter · Drag to rotate"
        />
      </div>

      <div id="services" data-webild-section="ServicesParticleBento" data-webild-section-id="ServicesParticleBento-1" data-section="services" data-scene>
        <ServicesParticleBento
          label="Services"
          title="Bespoke Web Solutions"
          description="Direct digital agency services designed, engineered, and maintained to elevate your business across all industries."
          items={[
            {
              title: "Bespoke Web Design",
              description: "Tailored visual identity, art direction, and custom user interfaces crafted specifically for your business goals.",
              tags: [
                "Art Direction",
                "UI/UX Design",
                "Motion Design"
              ],
              icon: "browser"
            },
            {
              title: "Custom Web Development",
              description: "High-performance, secure web applications built on modern, scalable engineering standards.",
              tags: [
                "TypeScript",
                "Full-Stack",
                "Performance Architecture"
              ],
              icon: "code"
            },
            {
              title: "Website Redesign & Optimization",
              description: "Modernize existing platforms with elevated design standards, refined UX, and conversion optimization.",
              tags: [
                "Brand Refresh",
                "UX Optimization",
                "Speed & SEO"
              ],
              icon: "nib"
            },
            {
              title: "E-Commerce Engineering",
              description: "Tailored online storefronts designed for intuitive buyer journeys, security, and seamless checkouts.",
              tags: [
                "Custom Storefronts",
                "Checkout UX",
                "Analytics"
              ],
              icon: "bag"
            },
            {
              title: "Maintenance & SLA Growth",
              description: "Proactive technical maintenance, security monitoring, speed optimization, and ongoing enhancements.",
              tags: [
                "Security & SLA",
                "Technical Support",
                "Continuous Updates"
              ],
              icon: "growth"
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="ProjectsCurvedReel" data-webild-section-id="ProjectsCurvedReel-1" data-section="gallery" data-scene>
        <ProjectsCurvedReel
          label="Selected Work"
          linkText="Explore Project"
          items={[
            {
              name: "Vauclair",
              category: "Luxury Horology & Craftsmanship",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/watch-maison.mp4",
              href: "#contact"
            },
            {
              name: "Showroom 911",
              category: "Automotive Digital Platform",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/car-showroom.mp4",
              href: "#contact"
            },
            {
              name: "Weeby",
              category: "Consumer Product Brand",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4",
              href: "#contact"
            },
            {
              name: "Funkel",
              category: "Artisan Beverage House",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/craft-soda.mp4",
              href: "#contact"
            },
            {
              name: "Solenne",
              category: "Boutique Hospitality Group",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4",
              href: "#contact"
            },
            {
              name: "Keel",
              category: "Enterprise Software & SaaS",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4",
              href: "#contact"
            },
            {
              name: "Stack Shack",
              category: "Culinary Brand Network",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/burger-restaurant.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/burger-restaurant.mp4",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="TestimonialDragCarousel" data-webild-section-id="TestimonialDragCarousel-1" data-section="process">
        <TestimonialDragCarousel
          label="Our Approach"
          title="Engineered for Execution"
          description="How WEBFINITY crafts, deploys, and maintains high-performance digital platforms for clients worldwide."
          items={[
            {
              quote: "We conduct a thorough analysis of your business goals, target audience, and market positioning before establishing the architectural blueprint.",
              name: "Phase 01",
              role: "Discovery & Strategy",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/portrait-smiling-man-with-beard-1600.webp",
              link: {
                text: "Discuss project",
                href: "#contact"
              }
            },
            {
              quote: "Every screen layout, typography scale, and interaction effect is created specifically for your company—never standard off-the-shelf templates.",
              name: "Phase 02",
              role: "Bespoke Design & UI",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/portrait-woman-with-curly-hair-1600.webp",
              link: {
                text: "Discuss project",
                href: "#contact"
              }
            },
            {
              quote: "We engineer fast, secure, and accessible digital platforms adhering to strict modern software standards and clean codebase architecture.",
              name: "Phase 03",
              role: "Custom Web Engineering",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/businesswoman-happy-be-back-work-1600.webp",
              link: {
                text: "Discuss project",
                href: "#contact"
              }
            },
            {
              quote: "Exhaustive cross-device validation, speed profiling, accessibility checks, and security audits ensure a flawless initial deployment.",
              name: "Phase 04",
              role: "Quality Assurance & Launch",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/side-view-smiley-man-working-desk-1600.webp",
              link: {
                text: "Discuss project",
                href: "#contact"
              }
            },
            {
              quote: "We provide ongoing security monitoring, proactive content updates, speed optimization, and technical support under tailored SLAs.",
              name: "Phase 05",
              role: "Ongoing Maintenance & Support",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/front-view-business-woman-suit-1600.webp",
              link: {
                text: "Discuss project",
                href: "#contact"
              }
            }
          ]}
          cta={{
            title: "Initiate your digital project.",
            text: "Partner with WEBFINITY for bespoke design, engineering, and maintenance.",
            button: "Start a Project",
            href: "#contact"
          }}
          dragText="Drag"
        />
      </div>

      <div id="contact" data-webild-section="ContactSpotlightRoom" data-webild-section-id="ContactSpotlightRoom-1" data-section="contact" data-scene>
        <ContactSpotlightRoom
          label="CONTACT WEBFINITY"
          title="Initiate a Project"
          description="Discuss your project with our team. We reply to inquiries within one business day."
          email="hello@webfinity.com"
          cta={{
            text: "Start a Project",
            href: "#contact"
          }}
          roomSrc="https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp"
          roomAlt="Dark minimalist agency studio with metallic desk and warm ambient lighting"
        />
      </div>
    </>
  );
}
