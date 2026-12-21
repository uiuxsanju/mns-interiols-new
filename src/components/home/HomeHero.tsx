import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEstimate } from "@/components/site/estimate-context";
import tvUnitPhoto from "@/assets/portfolio/tv-unit-3.webp";
import tvUnitSketch from "@/assets/home/tv-unit-sketch.webp";
import { ProcessTicker } from "./ProcessTicker";

const stats = [
  { value: "200+", label: "Projects" },
  { value: "6+", label: "Years" },
  { value: "24", label: "Services" },
];

const INTRO_STOP = 58; // % of the real photo shown once the intro sweep ends

/**
 * Home hero: drafting-grid paper, one big word, and a real MNS living room
 * that sweeps in over its own line drawing. The divider can be dragged
 * (mouse, touch or arrow keys) to compare the sketch with the finished room.
 */
export function HomeHero() {
  const { openEstimate } = useEstimate();
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const userMoved = useRef(false);
  const [pos, setPos] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPos(INTRO_STOP);
      return;
    }
    let raf = 0;
    const start = performance.now() + 450;
    const duration = 1700;
    const tick = (now: number) => {
      if (userMoved.current) return;
      const k = Math.min(1, Math.max(0, (now - start) / duration));
      setPos((1 - Math.pow(1 - k, 3)) * INTRO_STOP);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const moveTo = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    userMoved.current = true;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) moveTo(e.clientX);
  };
  const stopDrag = () => {
    dragging.current = false;
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    userMoved.current = true;
    setPos((p) => Math.min(100, Math.max(0, p + (e.key === "ArrowRight" ? 5 : -5))));
  };

  return (
    <section className="relative isolate overflow-hidden bg-blueprint">
      <p
        aria-hidden
        className="font-label pointer-events-none absolute top-1/2 left-4 hidden -translate-y-1/2 rotate-180 text-[0.58rem] tracking-[0.42em] text-ink/35 uppercase [writing-mode:vertical-rl] 2xl:block"
      >
        Make Nice Space · Visakhapatnam
      </p>

      <div className="container-x grid gap-10 pt-10 pb-10 sm:pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14 lg:pt-16 lg:pb-14">
        <div className="rise-in">
          <p className="font-label text-[0.66rem] font-medium tracking-[0.32em] text-ink/55 uppercase sm:text-[0.7rem]">
            Interiors designed to
          </p>
          <h1 className="font-label mt-3 text-[clamp(3.6rem,1.9rem+6.4vw,7.4rem)] leading-[0.9] font-light tracking-[-0.03em] text-[#1F1915] uppercase">
            Live in<span className="text-primary">.</span>
            <span className="sr-only"> MNS Interiors — interior designers in Visakhapatnam</span>
          </h1>
          <span aria-hidden className="mt-7 block h-px w-14 bg-ink/70" />
          <p className="mt-6 max-w-md text-[0.97rem] leading-relaxed text-ink/70 sm:text-base">
            Full-home interiors, modular kitchens and wardrobes for families across Visakhapatnam —
            consultation, designing and execution under one roof.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Button onClick={openEstimate} className="h-12 rounded-full px-7 text-[0.95rem]">
              Get Free Estimate
            </Button>
            <Link
              to="/gallery"
              className="font-label group inline-flex items-center gap-2 border-b border-ink/80 pb-1 text-[0.7rem] font-semibold tracking-[0.22em] text-ink uppercase transition-colors hover:border-primary hover:text-primary"
            >
              Explore our work
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div>
          <div
            ref={frameRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={stopDrag}
            onPointerCancel={stopDrag}
            className="relative aspect-[16/10] w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-[22px] border border-ink/10 bg-[#FAF8F5] shadow-[0_34px_70px_-44px_rgba(44,37,33,0.55)] select-none sm:aspect-[16/9]"
          >
            <img
              src={tvUnitSketch}
              alt="Line drawing of a living-room TV wall"
              width={1600}
              height={889}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <img
              src={tvUnitPhoto}
              alt="The same TV wall as built by MNS Interiors — marble panel, open shelves and overhead storage"
              width={1600}
              height={889}
              draggable={false}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            />

            <span className="font-label absolute top-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-[0.58rem] font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-sm sm:text-[0.62rem]">
              Real project
            </span>
            <span className="font-label absolute top-4 right-4 rounded-full border border-ink/15 bg-white/85 px-3 py-1 text-[0.58rem] font-semibold tracking-[0.2em] text-ink/70 uppercase sm:text-[0.62rem]">
              Sketch
            </span>

            <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
              <span aria-hidden className="absolute inset-y-0 -left-px w-0.5 bg-primary" />
              <button
                type="button"
                role="slider"
                aria-label="Compare sketch with the finished room"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(pos)}
                onKeyDown={onKey}
                className="pointer-events-auto absolute top-1/2 left-0 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ink/10 bg-white text-primary shadow-[0_8px_20px_-8px_rgba(44,37,33,0.5)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <MoveHorizontal className="h-4 w-4" />
              </button>
            </div>
          </div>
          <p className="font-label mt-3 text-[0.6rem] tracking-[0.24em] text-ink/45 uppercase">
            Drag to compare · sketch to finished room
          </p>

          <div className="mt-7 grid gap-6 border-t border-ink/10 pt-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-10">
            <ul className="font-label flex flex-wrap gap-x-4 gap-y-1.5 text-[0.62rem] font-medium tracking-[0.26em] text-ink/60 uppercase sm:flex-col">
              {["Residential", "Commercial", "Hospitality"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden className="h-1 w-1 rounded-full bg-primary" />
                  {t}
                </li>
              ))}
            </ul>
            <dl className="grid grid-cols-3 divide-x divide-ink/10">
              {stats.map((s) => (
                <div key={s.label} className="px-3 first:pl-0 sm:px-6">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-label text-[1.9rem] leading-none font-light text-[#1F1915] sm:text-[2.5rem]">
                    {s.value}
                  </dd>
                  <dd className="font-label mt-2 text-[0.58rem] font-medium tracking-[0.24em] text-ink/55 uppercase">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-5 text-[0.8rem] text-ink/55">BNI · JCI · Meeting Millions member</p>
        </div>
      </div>

      <ProcessTicker />
    </section>
  );
}
