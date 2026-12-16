import ProjectsCurvedReel from "@/components/sections/gallery/ProjectsCurvedReel";
import { Sparkles } from "lucide-react";

export default function WebsiteDesignsPage() {
  const designs = [
    {
      name: "Vauclair",
      category: "Luxury Horology & Craftsmanship",
      year: "",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg?_wi=2",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/watch-maison.mp4#_wi=2",
      href: "/contact"
    },
    {
      name: "Showroom 911",
      category: "Automotive Digital Platform",
      year: "",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg?_wi=2",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/car-showroom.mp4#_wi=2",
      href: "/contact"
    },
    {
      name: "Weeby",
      category: "Consumer Product Brand",
      year: "",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg?_wi=2",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4#_wi=2",
      href: "/contact"
    },
    {
      name: "Funkel",
      category: "Artisan Beverage House",
      year: "",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg?_wi=2",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/craft-soda.mp4#_wi=2",
      href: "/contact"
    },
    {
      name: "Solenne",
      category: "Boutique Hospitality Group",
      year: "",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg?_wi=2",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4#_wi=2",
      href: "/contact"
    },
    {
      name: "Keel",
      category: "Software & SaaS Platform",
      year: "",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg?_wi=2",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4#_wi=2",
      href: "/contact"
    },
    {
      name: "Stack Shack",
      category: "Culinary Brand Network",
      year: "",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/burger-restaurant.jpg?_wi=2",
      videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/burger-restaurant.mp4#_wi=2",
      href: "/contact"
    }
  ];

  return (
    <div className="bg-black text-white min-h-svh">
      {/* Top Banner Header */}
      <div className="pt-24 pb-8 px-6 text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-mono uppercase tracking-widest">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Capabilities Showcase</span>
        </div>
        <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-white">
          Selected Website Designs
        </h1>
        <p className="text-sm md:text-base text-white/70 max-w-2xl mx-auto leading-relaxed">
          Design demonstrations showcasing our capabilities across industries.
        </p>
      </div>

      {/* 3D Reel Showcase */}
      <ProjectsCurvedReel
        label="Selected Website Designs"
        linkText="View Design"
        items={designs}
      />
    </div>
  );
}
