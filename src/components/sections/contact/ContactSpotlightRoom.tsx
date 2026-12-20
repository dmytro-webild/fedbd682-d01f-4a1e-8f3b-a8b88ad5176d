import { useEffect, useRef } from "react";
import MarkerText from "@/components/kit/MarkerText";
import { useSiteForm } from "@/components/kit/submitForm";
import { Mail, Globe, Send, CheckCircle2, AlertCircle } from "lucide-react";

type ContactSpotlightRoomProps = {
  label?: string;
  title?: string;
  description?: string;
  email?: string;
  roomSrc?: string;
  roomAlt?: string;
};

const SPOT_FLOOR = 0.3;
const SPOT_STOPS = [0, 0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.7, 1];
const SPOT_FOLLOW = 0.16;
const spotFactor = (t: number) => SPOT_FLOOR + (1 - SPOT_FLOOR) * Math.pow(1 - Math.min(1, t), 4);

const ContactSpotlightRoom = ({
  label = "CONTACT WEBFINITY",
  title = "Initiate a Project",
  description = "Discuss your project with Webfinity.",
  email = "webfinity.ma@gmail.com",
  roomSrc = "https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp",
  roomAlt = "Dark minimalist agency studio with metallic desk and warm ambient lighting",
}: ContactSpotlightRoomProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const form = useSiteForm();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;

    const room = new Image();
    room.decoding = "async";
    let dirty = true;
    room.onload = () => (dirty = true);
    room.src = roomSrc;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let spotOn = finePointer.matches;
    const onPointerType = () => {
      spotOn = finePointer.matches;
      dirty = true;
    };
    finePointer.addEventListener("change", onPointerType);

    let width = 1;
    let height = 1;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      width = section.clientWidth;
      height = section.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = true;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const spot = { x: NaN, y: NaN };
    const aim = { x: NaN, y: NaN };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !visible) return;
      const r = section.getBoundingClientRect();
      aim.x = e.clientX - r.left;
      aim.y = e.clientY - r.top;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = false;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(section);

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const ratio = Math.min(3, (now - last) / (1000 / 60));
      last = now;
      if (!visible) return;

      if (Number.isNaN(spot.x)) {
        spot.x = width / 2;
        spot.y = height / 2;
      }
      if (!Number.isNaN(aim.x)) {
        const k = 1 - Math.pow(1 - SPOT_FOLLOW, ratio);
        const dx = (aim.x - spot.x) * k;
        const dy = (aim.y - spot.y) * k;
        spot.x += dx;
        spot.y += dy;
        if (spotOn && Math.abs(dx) + Math.abs(dy) > 0.01) dirty = true;
      }
      if (!dirty) return;
      dirty = false;

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);
      if (room.complete && room.naturalWidth > 0) {
        const s = Math.max(width / room.naturalWidth, height / room.naturalHeight);
        const w = room.naturalWidth * s;
        const h = room.naturalHeight * s;
        ctx.drawImage(room, (width - w) / 2, (height - h) / 2, w, h);
      }

      if (spotOn) {
        const reach = height;
        const shade = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, reach);
        const glint = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, reach);
        for (const t of SPOT_STOPS) {
          const v = Math.round(255 * spotFactor(t));
          shade.addColorStop(t, `rgb(${v},${v},${v})`);
          glint.addColorStop(t, `rgba(255,255,255,${(0.045 * Math.pow(1 - t, 2)).toFixed(4)})`);
        }
        ctx.globalCompositeOperation = "multiply";
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = glint;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "source-over";
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      finePointer.removeEventListener("change", onPointerType);
      ro.disconnect();
      io.disconnect();
    };
  }, [roomSrc]);

  return (
    <section ref={sectionRef} className="relative min-h-[50rem] w-full py-24 px-6 overflow-hidden bg-black text-white" aria-label={label}>
      <canvas ref={canvasRef} role="img" aria-label={roomAlt} className="absolute inset-0 size-full" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-black/80 via-black/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black via-black/80 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">{label}</p>
          <MarkerText as="h2" className="text-platinum font-serif text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            {title}
          </MarkerText>
          <p className="text-sm md:text-base text-white/70 leading-relaxed">{description}</p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 bg-black/60 backdrop-blur-xl border border-white/15 p-8 rounded-2xl space-y-8">
            <div>
              <h3 className="font-serif text-xl font-semibold text-white mb-2">Direct Inquiry</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                Reach out to discuss new web design, development, redesign, or maintenance projects with Webfinity.
              </p>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-accent/50 transition-colors">
                <span className="text-white/40 uppercase text-[10px] block mb-1">Email Address</span>
                <a href={`mailto:${email}`} className="text-sm font-sans font-medium text-accent hover:underline flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {email}
                </a>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-accent/50 transition-colors">
                <span className="text-white/40 uppercase text-[10px] block mb-1">Official Website</span>
                <a href="https://www.webfinity.ma" className="text-sm font-sans font-medium text-accent hover:underline flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  www.webfinity.ma
                </a>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                <span className="text-white/40 uppercase text-[10px] block border-b border-white/10 pb-2">Direct Phone Lines</span>
                
                <a href="tel:+13156120994" className="flex items-center justify-between hover:text-accent transition-colors">
                  <span className="text-white/60 font-sans text-xs">United States:</span>
                  <span className="text-white font-mono text-xs font-medium">+1 (315) 612-0994</span>
                </a>

                <a href="tel:+33766571704" className="flex items-center justify-between hover:text-accent transition-colors pt-2 border-t border-white/5">
                  <span className="text-white/60 font-sans text-xs">France:</span>
                  <span className="text-white font-mono text-xs font-medium">+33 7 66 57 17 04</span>
                </a>

                <a href="tel:+212669968616" className="flex items-center justify-between hover:text-accent transition-colors pt-2 border-t border-white/5">
                  <span className="text-white/60 font-sans text-xs">Morocco:</span>
                  <span className="text-white font-mono text-xs font-medium">+212 6 69 96 86 16</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 bg-black/60 backdrop-blur-xl border border-white/15 p-8 rounded-2xl">
            <h3 className="font-serif text-xl font-semibold text-white mb-2 font-mono uppercase text-xs tracking-widest text-accent">Submit Your Inquiry</h3>
            <p className="text-xs text-white/60 mb-6 leading-relaxed">
              Fill in your project details below. Webfinity will review your request and get back to you promptly.
            </p>

            <form onSubmit={form.onSubmit} className="space-y-4">
              {form.honeypot}
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/60 mb-1 font-mono">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="John Smith"
                    className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/60 mb-1 font-mono">Business Name</label>
                  <input
                    type="text"
                    name="businessName"
                    placeholder="Acme Corp"
                    className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/60 mb-1 font-mono">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="john@company.com"
                    className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/60 mb-1 font-mono">Country</label>
                  <input
                    type="text"
                    name="country"
                    placeholder="United States, France, etc."
                    className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/60 mb-1 font-mono">Industry</label>
                  <input
                    type="text"
                    name="industry"
                    placeholder="e.g. Healthcare, Tech"
                    className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/60 mb-1 font-mono">Website Type</label>
                  <select
                    name="websiteType"
                    className="w-full bg-[#121218] border border-white/15 rounded-lg px-3 py-3 text-xs text-white focus:outline-none focus:border-accent transition-colors"
                  >
                    <option value="Business Website">Business Website</option>
                    <option value="Restaurant">Restaurant</option>
                    <option value="Hotel & Hospitality">Hotel & Hospitality</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Redesign">Redesign</option>
                    <option value="Landing Page">Landing Page</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/60 mb-1 font-mono">Preferred Package</label>
                  <select
                    name="package"
                    className="w-full bg-[#121218] border border-white/15 rounded-lg px-3 py-3 text-xs text-white focus:outline-none focus:border-accent transition-colors"
                  >
                    <option value="Starter">Starter</option>
                    <option value="Professional">Professional</option>
                    <option value="Premium">Premium</option>
                    <option value="Not sure">Not sure</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/60 mb-1 font-mono">Project Description *</label>
                <textarea
                  name="projectDescription"
                  required
                  rows={4}
                  placeholder="Describe your project requirements, goals, timeline, or any specific details..."
                  className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors resize-none"
                />
              </div>

              {form.status === "sent" ? (
                <div className="p-4 bg-emerald-950/80 border border-emerald-500/50 rounded-lg text-xs text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                  <span>Thank you! Your project request has been submitted to Webfinity. We will contact you shortly.</span>
                </div>
              ) : (
                <>
                  {form.status === "error" && (
                    <div className="p-3 bg-red-950/80 border border-red-500/50 rounded-lg text-xs text-red-200 flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
                      <span>{form.error || "Failed to submit request. Please try again."}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={form.status === "sending"}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-black transition-transform duration-200 hover:scale-[1.02] disabled:opacity-50"
                  >
                    {form.status === "sending" ? "Submitting..." : "Submit Your Project"}
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSpotlightRoom;
