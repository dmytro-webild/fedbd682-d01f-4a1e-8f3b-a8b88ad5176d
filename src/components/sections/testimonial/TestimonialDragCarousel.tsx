import { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import MarkerText from "@/components/kit/MarkerText";

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

type TestimonialDragCarouselProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: ProcessStep[];
  cta?: { title: string; text: string; button: string; href: string };
  dragText?: string;
};

const defaultSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Tell Us About Your Project",
    description: "Share your goals, business scope, preferred design direction, and functionality needs via our inquiry form or initial discussion.",
  },
  {
    step: "02",
    title: "Choose Your Package",
    description: "Select the package (Starter, Professional, or Premium) that fits your vision and requirements, or request a custom scope.",
  },
  {
    step: "03",
    title: "Approve Project & Make Deposit",
    description: "Confirm project terms, timeline, and deliverables, then make your initial deposit to secure your build schedule.",
  },
  {
    step: "04",
    title: "Design & Development",
    description: "WEBFINITY crafts custom design layouts and engineers your high-performance, responsive platform with precision.",
  },
  {
    step: "05",
    title: "Review & Revisions",
    description: "Review live preview links, provide feedback, and refine design elements until every detail meets your exact standards.",
  },
  {
    step: "06",
    title: "Final Approval & Remaining Payment",
    description: "Complete final quality assurance testing, approve the finished website, and settle the remaining balance.",
  },
  {
    step: "07",
    title: "Website Publication",
    description: "We launch your website live on your domain, configure performance optimization & SSL, and provide complete post-launch support.",
  },
];

const WhatWeNeedCard = () => (
  <div className="flex h-full flex-col justify-between gap-4">
    <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-widest border-b border-white/10 pb-3">
      <CheckCircle2 className="h-4 w-4 text-accent" />
      <span>Requirements</span>
    </div>
    <h3 className="font-serif text-xl font-bold text-white">What We Need From You</h3>
    <ul className="space-y-2.5 text-xs text-white/70 leading-relaxed font-sans">
      <li className="flex items-start gap-2">
        <span className="text-accent shrink-0">•</span>
        <span>Text content for your business & services</span>
      </li>
      <li className="flex items-start gap-2">
        <span className="text-accent shrink-0">•</span>
        <span>Your brand logo (vector or transparent high-res PNG)</span>
      </li>
      <li className="flex items-start gap-2">
        <span className="text-accent shrink-0">•</span>
        <span>Images & media assets you have the right to use</span>
      </li>
      <li className="flex items-start gap-2">
        <span className="text-accent shrink-0">•</span>
        <span>Business & contact information (address, phone, email)</span>
      </li>
    </ul>
  </div>
);

const TestimonialDragCarousel = ({
  label = "OUR PROCESS",
  title = "7-Step Execution Process",
  description = "A structured, transparent workflow from initial concept to live website publication.",
  items = defaultSteps,
  dragText = "Drag",
}: TestimonialDragCarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ dragFree: true, align: "start", containScroll: "trimSnaps" });
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const viewportRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!emblaApi) return;
    const update = () => {
      setProgress(Math.max(0, Math.min(1, emblaApi.scrollProgress())));
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
    };
    update();
    emblaApi.on("scroll", update).on("reInit", update).on("select", update);
    return () => {
      emblaApi.off("scroll", update).off("reInit", update).off("select", update);
    };
  }, [emblaApi]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const cursor = cursorRef.current;
    if (!viewport || !cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const aim = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let shown = false;
    let raf = 0;
    const tick = () => {
      pos.x += (aim.x - pos.x) * 0.2;
      pos.y += (aim.y - pos.y) * 0.2;
      cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${shown ? 1 : 0.4})`;
      raf = shown ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      aim.x = e.clientX;
      aim.y = e.clientY;
      if (!shown) {
        pos.x = aim.x;
        pos.y = aim.y;
      }
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      onMove(e);
      shown = true;
      cursor.style.opacity = "1";
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      shown = false;
      cursor.style.opacity = "0";
    };
    viewport.addEventListener("pointerenter", onEnter);
    viewport.addEventListener("pointermove", onMove);
    viewport.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      viewport.removeEventListener("pointerenter", onEnter);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const card = {
    hidden: { opacity: 0, y: 60 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section className="relative overflow-hidden bg-black py-28 text-white md:py-40" aria-label={label}>
      <div className="mx-auto mb-12 flex max-w-[70em] flex-col gap-4 px-6 md:mb-16 md:px-[10vw] md:max-w-none">
        <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">{label}</p>
        <MarkerText as="h2" className="text-platinum font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-tight">
          {title}
        </MarkerText>
        <p className="max-w-xl text-base text-white/60 md:text-lg">{description}</p>
      </div>

      <div ref={viewportRef} className="cursor-grab overflow-hidden active:cursor-grabbing md:cursor-none">
        <div ref={emblaRef}>
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="shown"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.08 } } }}
            className="flex gap-4 pl-6 md:gap-[1vw] md:pl-[10vw] [&>*:last-child]:mr-6 md:[&>*:last-child]:mr-[10vw]"
          >
            {items.map((item, idx) => (
              <motion.article
                key={item.step}
                className="relative flex min-h-[22rem] w-[min(22rem,80vw)] shrink-0 select-none flex-col overflow-hidden rounded-[1.5rem] p-8 md:min-h-[22rem] md:w-[22rem] bg-white/[0.03] border border-white/10 shadow-2xl transition-colors duration-500 hover:border-accent/40 hover:bg-white/[0.05]"
                variants={card}
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:2vw_2vw]" />
                <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center font-mono text-xs font-semibold uppercase tracking-widest text-accent bg-accent/10 border border-accent/30 rounded-full px-3 py-1">
                      Step {item.step}
                    </span>
                    <span className="font-mono text-xs text-white/40">{idx + 1} / {items.length}</span>
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-serif text-xl font-bold text-white leading-tight">{item.title}</h3>
                    <p className="text-xs text-white/65 leading-relaxed font-sans">{item.description}</p>
                  </div>
                </div>
              </motion.article>
            ))}

            {/* What We Need Card */}
            <motion.article
              className="relative flex min-h-[22rem] w-[min(22rem,80vw)] shrink-0 select-none flex-col overflow-hidden rounded-[1.5rem] p-8 md:min-h-[22rem] md:w-[24rem] bg-accent/5 border border-accent/30 shadow-2xl transition-colors duration-500 hover:bg-accent/10"
              variants={card}
            >
              <WhatWeNeedCard />
            </motion.article>
          </motion.div>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between gap-8 px-6 md:px-[10vw]">
        <div className="h-px w-full max-w-xs overflow-hidden bg-white/15">
          <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${Math.max(progress, 0.04)})` }} />
        </div>
        <div className="flex gap-2">
          {[
            { label: "Previous", Icon: ArrowLeft, onClick: () => emblaApi?.scrollPrev(), enabled: canPrev },
            { label: "Next", Icon: ArrowRight, onClick: () => emblaApi?.scrollNext(), enabled: canNext },
          ].map(({ label: name, Icon, onClick, enabled }) => (
            <button
              key={name}
              type="button"
              aria-label={name}
              onClick={onClick}
              disabled={!enabled}
              className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-[background-color,opacity] duration-300 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <Icon className="size-4" />
            </button>
          ))}
        </div>
      </div>

      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 flex size-20 items-center justify-center rounded-full bg-accent/90 text-xs font-semibold uppercase tracking-[0.2em] text-black opacity-0 backdrop-blur-sm transition-opacity duration-300"
      >
        {dragText}
      </div>
    </section>
  );
};

export default TestimonialDragCarousel;
