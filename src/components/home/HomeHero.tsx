import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEstimate } from "@/components/site/estimate-context";
import render3d from "@/assets/home/render-living-3d.webp";
import renderSketch from "@/assets/home/render-living-sketch.webp";
import mnsMark from "@/assets/home/mns-mark.webp";
import { ProcessTicker } from "./ProcessTicker";

const stats = [
  { value: "200+", label: "Projects" },
  { value: "6+", label: "Years" },
  { value: "24", label: "Services" },
];

// Drafting call-outs pinned to parts of the 3D render (positions in %).
const notes = [
  { label: "False ceiling", x: 60, y: 14, side: "right" },
  { label: "TV unit", x: 26, y: 50, side: "right" },
  { label: "Wall panelling", x: 88, y: 36, side: "left" },
  { label: "Sofa & rug", x: 72, y: 74, side: "left" },
] as const;

const INTRO_STOP = 46; // the 3D render covers everything right of this %

/**
 * One of MNS's own 3D designs that "renders" out of its line drawing, floating
 * on drafting paper with call-outs — the home hero's centrepiece. Move the
 * pointer (or drag on touch) to sweep between sketch and 3D.
 */
function SketchTo3D({ delay }: { delay: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [pos, setPos] = useState(100);
  const [tilt, setTilt] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPos(INTRO_STOP);
      return;
    }
    let raf = 0;
    const start = performance.now() + delay;
    const dur = 1900;
    const tick = (now: number) => {
      if (touched.current) return;
      const k = Math.min(1, Math.max(0, (now - start) / dur));
      const e = 1 - Math.pow(1 - k, 3);
      setPos(100 - e * (100 - INTRO_STOP));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [delay]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    if (e.pointerType === "mouse" || e.buttons) {
      touched.current = true;
      setPos(Math.min(100, Math.max(0, px * 100)));
    }
    if (e.pointerType === "mouse") setTilt({ x: (0.5 - py) * 6, y: (px - 0.5) * 8 });
  };

  return (
    <div className="relative">
      <div
        ref={wrapRef}
        onPointerMove={onMove}
        onPointerDown={onMove}
        onPointerLeave={() => setTilt(null)}
        className="relative aspect-[16/9] w-full cursor-ew-resize touch-pan-y select-none [perspective:1400px]"
      >
        <div
          className={`absolute inset-0 transition-transform duration-500 ease-out [transform-style:preserve-3d] ${tilt ? "" : "mns-sway"}`}
          style={tilt ? { transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` } : undefined}
        >
          <div className="mns-soft-edge absolute inset-0">
            <img
              src={renderSketch}
              alt=""
              width={1280}
              height={720}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <img
              src={render3d}
              alt="3D design of a living room by MNS Interiors — wood-panelled TV unit, cove ceiling and sectional sofa"
              width={1280}
              height={720}
              draggable={false}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
            />
            <span
              aria-hidden
              className="absolute inset-y-[8%] w-px bg-primary/70"
              style={{ left: `${pos}%`, opacity: pos > 98 || pos < 2 ? 0 : 1 }}
            />
          </div>

          {notes.map((n) => (
            <span
              key={n.label}
              aria-hidden
              className="font-label pointer-events-none absolute hidden items-center gap-1.5 text-[0.55rem] font-semibold tracking-[0.22em] whitespace-nowrap text-ink/70 uppercase sm:flex"
              style={{
                left: `${n.x}%`,
                top: `${n.y}%`,
                transform: `translate(${n.side === "left" ? "calc(-100% + 4px)" : "-4px"}, -50%) translateZ(30px)`,
                flexDirection: n.side === "left" ? "row-reverse" : "row",
              }}
            >
              <span className="h-2 w-2 shrink-0 rounded-full border-2 border-primary bg-[#FAF8F5]" />
              <span className="h-px w-5 bg-ink/40" />
              <span className="rounded-full bg-[#FAF8F5]/90 px-2 py-0.5 shadow-[0_1px_6px_rgba(44,37,33,0.12)]">{n.label}</span>
            </span>
          ))}
        </div>

        <span className="font-label absolute top-[8%] left-[9%] rounded-full border border-ink/15 bg-white/80 px-2.5 py-1 text-[0.55rem] font-semibold tracking-[0.22em] text-ink/70 uppercase backdrop-blur-sm">
          3D Design
        </span>
      </div>
      <p className="font-label mt-1 text-center text-[0.58rem] tracking-[0.26em] text-ink/40 uppercase">
        From sketch to 3D · slide across to explore
      </p>
    </div>
  );
}

/**
 * Home hero laid out like a drafting sheet: the big word top-left, the brand
 * block top-right, a 3D design rendering out of its sketch below, the numbers
 * beside it and a slow process ticker underneath.
 */
export function HomeHero({ introDelay = 700 }: { introDelay?: number }) {
  const { openEstimate } = useEstimate();

  return (
    <section className="relative isolate overflow-hidden bg-blueprint">
      <p
        aria-hidden
        className="font-label pointer-events-none absolute top-1/2 left-3 hidden -translate-y-1/2 rotate-180 text-[0.56rem] tracking-[0.42em] text-ink/35 uppercase [writing-mode:vertical-rl] xl:block"
      >
        Make nice space / Built to be lived in
      </p>
      <p
        aria-hidden
        className="font-label pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 text-[0.56rem] tracking-[0.42em] text-ink/35 uppercase [writing-mode:vertical-rl] xl:block"
      >
        Visakhapatnam · Interiors &amp; 3D design
      </p>

      <div className="container-x grid gap-x-10 gap-y-10 pt-10 pb-10 sm:pt-14 lg:grid-cols-12 lg:items-center lg:pt-12 lg:pb-10">
        {/* Left — the word, then the 3D design */}
        <div className="lg:col-span-7">
          <div className="rise-in">
            <p className="font-label text-[0.66rem] font-medium tracking-[0.32em] text-ink/55 uppercase sm:text-[0.7rem]">
              Designing homes you'll love to
            </p>
            <h1 className="font-label mt-3 text-[clamp(3.6rem,1.9rem+6.4vw,7rem)] leading-[0.9] font-light tracking-[-0.03em] text-[#1F1915] uppercase">
              Live in<span className="text-primary">.</span>
              <span className="sr-only"> MNS Interiors — interior designers in Visakhapatnam</span>
            </h1>
            <span aria-hidden className="mt-6 block h-px w-14 bg-ink/70" />
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink/70">
              Full-home interiors, modular kitchens and wardrobes across Visakhapatnam — drawn, designed in 3D and
              built by one team.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                to="/gallery"
                className="font-label group inline-flex items-center gap-2 border-b border-ink/80 pb-1 text-[0.7rem] font-semibold tracking-[0.22em] text-ink uppercase transition-colors hover:border-primary hover:text-primary"
              >
                Explore our work
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Button onClick={openEstimate} className="h-11 rounded-full px-6">
                Get Free Estimate
              </Button>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 lg:-ml-8">
            <SketchTo3D delay={introDelay} />
          </div>
        </div>

        {/* Right — brand block and numbers */}
        <div className="lg:col-span-5 lg:pl-4 xl:pl-10">
          <div className="flex items-center gap-4 sm:gap-6">
            <img src={mnsMark} alt="" width={480} height={334} className="h-12 w-auto sm:h-20 lg:h-16 xl:h-[4.6rem]" />
            <div>
              <p className="font-label text-[1.75rem] leading-none font-semibold whitespace-nowrap text-primary uppercase sm:text-[2.6rem] lg:text-[2.05rem] xl:text-[2.45rem]">
                MNS Interiors
              </p>
              <p className="font-label mt-2 text-[0.58rem] font-medium tracking-[0.46em] text-ink/55 uppercase sm:text-[0.66rem]">
                Make Nice Space
              </p>
            </div>
          </div>
          <span aria-hidden className="mt-7 block h-px w-14 bg-ink/40" />
          <ul className="font-label mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.62rem] font-medium tracking-[0.26em] text-ink/60 uppercase">
            {["Residential", "Commercial", "Hospitality"].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <dl className="mt-10 grid grid-cols-3 divide-x divide-ink/10 border-t border-ink/10 pt-8 lg:mt-14">
            {stats.map((s) => (
              <div key={s.label} className="px-3 first:pl-0 sm:px-6">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-label text-[2.1rem] leading-none font-light text-[#1F1915] sm:text-[2.8rem]">
                  {s.value}
                </dd>
                <dd className="font-label mt-2 text-[0.58rem] font-medium tracking-[0.24em] text-ink/55 uppercase">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[0.8rem] text-ink/55">BNI · JCI · Meeting Millions member</p>
        </div>
      </div>

      <ProcessTicker />
    </section>
  );
}
