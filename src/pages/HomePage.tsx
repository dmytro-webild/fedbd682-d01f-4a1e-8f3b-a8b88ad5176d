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
              title: "Bespoke digital platforms built for businesses of all sizes.",
              description: "Custom web design, robust engineering, and dedicated maintenance for small businesses, professionals, established companies, and international brands.",
              from: 0.14,
              to: 0.32,
              align: "left"
            },
            {
              index: "02",
              title: "Refined aesthetics backed by high-performance tech.",
              description: "Tailored user experiences designed to elevate brand authority and drive measurable business growth across every industry.",
              from: 0.36,
              to: 0.54,
              align: "right"
            },
            {
              index: "03",
              title: "Serving global clients across key international hubs.",
              description: "Direct agency partnership serving small businesses to global brands in the United States, France, Morocco, and worldwide.",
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
          description="Direct digital agency services designed, engineered, and maintained to elevate your business. These are examples. We build websites for virtually every industry."
          items={[
            {
              title: "Bespoke Web Design",
              description: "Tailored visual identity, art direction, and custom user interfaces crafted specifically for your business goals.",
              tags: ["Art Direction", "UI/UX Design", "Motion Design"],
              icon: "browser"
            },
            {
              title: "Custom Web Development",
              description: "High-performance, secure web applications built on modern, scalable engineering standards.",
              tags: ["TypeScript", "Full-Stack", "Performance"],
              icon: "code"
            },
            {
              title: "Website Redesign & Optimization",
              description: "Modernize existing platforms with elevated design standards, refined UX, and conversion optimization.",
              tags: ["Brand Refresh", "UX Optimization", "Speed & SEO"],
              icon: "nib"
            },
            {
              title: "E-Commerce Engineering",
              description: "Tailored online storefronts designed for intuitive buyer journeys, security, and seamless checkouts.",
              tags: ["Custom Storefronts", "Checkout UX", "Analytics"],
              icon: "bag"
            },
            {
              title: "Website Maintenance",
              description: "Optional monthly plans, proactive technical updates, security monitoring, speed optimization, and ongoing enhancements. See our Care Plans for details.",
              tags: ["Security", "Technical Support", "Updates"],
              icon: "growth"
            },
            {
              title: "Business Websites",
              description: "Custom web solutions engineered for corporate, commercial, and small-to-midsize businesses seeking a commanding digital presence.",
              tags: ["Corporate Sites", "Company Branding", "Lead Capture"],
              icon: "browser"
            },
            {
              title: "Restaurant Websites",
              description: "Elegant digital platforms featuring online menu displays, location details, table reservation integrations, and mobile-first experience.",
              tags: ["Interactive Menus", "Reservations", "Local SEO"],
              icon: "bag"
            },
            {
              title: "Hotel & Hospitality Websites",
              description: "Immersive, visually captivating websites designed for boutique hotels, luxury resorts, guest houses, and hospitality experiences.",
              tags: ["Direct Bookings", "Room Galleries", "Guest Experience"],
              icon: "browser"
            },
            {
              title: "Professional Services",
              description: "Tailored websites for consultants, lawyers, accountants, medical and dental practices engineered to build trust, authority, and client acquisition.",
              tags: ["Consultants", "Legal & Accounting", "Medical & Dental"],
              icon: "code"
            },
            {
              title: "Landing Pages",
              description: "High-impact single-page websites engineered for targeted marketing campaigns, product announcements, app launches, and lead conversion.",
              tags: ["Campaign Pages", "High-Conversion", "Lead Generation"],
              icon: "nib"
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="ProjectsCurvedReel" data-webild-section-id="ProjectsCurvedReel-1" data-section="gallery" data-scene>
        <ProjectsCurvedReel
          label="Website Designs"
          linkText="View Design"
          items={[
            {
              name: "Vauclair",
              category: "Luxury Horology & Craftsmanship",
              year: "",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg?_wi=1",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/watch-maison.mp4#_wi=1",
              href: "/website-designs"
            },
            {
              name: "Showroom 911",
              category: "Automotive Digital Platform",
              year: "",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg?_wi=1",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/car-showroom.mp4#_wi=1",
              href: "/website-designs"
            },
            {
              name: "Weeby",
              category: "Consumer Product Brand",
              year: "",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg?_wi=1",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4#_wi=1",
              href: "/website-designs"
            },
            {
              name: "Funkel",
              category: "Artisan Beverage House",
              year: "",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg?_wi=1",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/craft-soda.mp4#_wi=1",
              href: "/website-designs"
            },
            {
              name: "Solenne",
              category: "Boutique Hospitality Group",
              year: "",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg?_wi=1",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4#_wi=1",
              href: "/website-designs"
            },
            {
              name: "Keel",
              category: "Software & SaaS",
              year: "",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg?_wi=1",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4#_wi=1",
              href: "/website-designs"
            },
            {
              name: "Stack Shack",
              category: "Culinary Brand Network",
              year: "",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/burger-restaurant.jpg?_wi=1",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/burger-restaurant.mp4#_wi=1",
              href: "/website-designs"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="TestimonialDragCarousel" data-webild-section-id="TestimonialDragCarousel-1" data-section="process">
        <TestimonialDragCarousel
          label="Our Approach"
          title="7-Step Execution Process"
          description="How WEBFINITY crafts, deploys, and maintains high-performance digital platforms for clients worldwide."
        />
      </div>

      <div id="contact" data-webild-section="ContactSpotlightRoom" data-webild-section-id="ContactSpotlightRoom-1" data-section="contact" data-scene>
        <ContactSpotlightRoom
          label="CONTACT WEBFINITY"
          title="Initiate a Project"
          description="Discuss your project with Webfinity."
          email="webfinity.ma@gmail.com"
          roomSrc="https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp"
          roomAlt="Dark minimalist agency studio with metallic desk and warm ambient lighting"
        />
      </div>
    </>
  );
}
