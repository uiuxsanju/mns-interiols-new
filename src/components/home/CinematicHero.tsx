import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { heroSlides } from "@/lib/home-data";
import { useEstimate } from "@/components/site/estimate-context";
import { Magnetic } from "@/components/motion/in-view";
import { cn } from "@/lib/utils";
import { srcSetOf } from "@/lib/img";

const DURATION = 7000;

/**
 * Full-bleed photographs of completed MNS projects with manual controls.
 * Slides advance on their own until the visitor takes over (or always stay
 * put with reduced motion).
 */
export function CinematicHero() {
  const { openEstimate } = useEstimate();
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));
  const touchX = useRef<number | null>(null);
  const imgWrap = useRef<HTMLDivElement>(null);
  const count = heroSlides.length;

  const go = useCallback(
    (i: number, manual = true) => {
      const next = (i + count) % count;
      setLoaded((s) => (s.has(next) ? s : new Set(s).add(next)));
      setIndex(next);
      if (manual) setAuto(false);
    },
    [count],
  );

  useEffect(() => {
    setReady(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
    // Warm the next picture once the first one is up.
    const t = window.setTimeout(() => setLoaded((s) => new Set(s).add(1)), 1500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!auto) return;
    const t = window.setTimeout(() => go(index + 1, false), DURATION);
    return () => window.clearTimeout(t);
  }, [auto, index, go]);

  // A touch of parallax on the photograph while the hero scrolls away.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        if (imgWrap.current) imgWrap.current.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0]?.clientX ?? null);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
    if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  const slide = heroSlides[index]!;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Completed MNS Interiors projects"
      className="relative isolate h-[calc(100svh-7.5rem)] min-h-[33rem] overflow-hidden bg-walnut text-white sm:h-[calc(100svh-7.5rem)] lg:h-[calc(100svh-4.5rem)] lg:min-h-[40rem]"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div ref={imgWrap} className="absolute inset-0 -top-[6%] -bottom-[6%] will-change-transform">
        {heroSlides.map((s, i) => (
          <div
            key={s.image}
            className={cn("hero-slide absolute inset-0", i === index && "is-active")}
            aria-hidden={i !== index}
          >
            {loaded.has(i) && (
              <img
                src={s.image}
                srcSet={srcSetOf(s.image)}
                sizes="100vw"
                alt={i === index ? `${s.title} — completed MNS Interiors project` : ""}
                width={1600}
                height={1200}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "low"}
                decoding={i === 0 ? "sync" : "async"}
                className="h-full w-full object-cover"
                style={{ objectPosition: s.position }}
              />
            )}
          </div>
        ))}
      </div>

      {/* legibility: soft walnut shade from the lower left */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(34,33,31,0.35)_0%,rgba(34,33,31,0)_28%,rgba(34,33,31,0.15)_52%,rgba(34,33,31,0.82)_100%)] lg:bg-[linear-gradient(90deg,rgba(34,33,31,0.78)_0%,rgba(34,33,31,0.45)_42%,rgba(34,33,31,0.05)_75%),linear-gradient(180deg,rgba(34,33,31,0)_55%,rgba(34,33,31,0.55)_100%)]"
      />

      <div className="relative z-10 container-x flex h-full flex-col justify-end pb-24 sm:pb-32 lg:justify-center lg:pt-6 lg:pb-32">
        <p
          className={cn(
            "fade-up text-[0.72rem] font-semibold tracking-[0.2em] text-white/75 uppercase",
            ready && "is-in",
          )}
        >
          Interior design studio · Visakhapatnam
        </p>
        <h1 className={cn("line-reveal mt-4 text-hero font-display text-white", ready && "is-in")}>
          <span>
            <span>Beautiful Interiors.</span>
          </span>
          <span>
            <span style={{ transitionDelay: "120ms" }}>
              <em className="text-[#E9C7A8]">Thoughtfully</em> Designed.
            </span>
          </span>
        </h1>
        <p
          className={cn(
            "fade-up mt-4 max-w-[34rem] text-[0.95rem] leading-relaxed text-white/85 sm:mt-5 sm:text-[1.08rem]",
            ready && "is-in",
          )}
          style={{ transitionDelay: "260ms" }}
        >
          From the first 3D concept to the final installation, we create spaces designed around the
          way you live.
        </p>
        <div
          className={cn(
            "fade-up mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-4",
            ready && "is-in",
          )}
          style={{ transitionDelay: "380ms" }}
        >
          <Magnetic>
            <button
              type="button"
              onClick={openEstimate}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-[0.92rem] font-semibold text-white sm:px-6 sm:text-[0.95rem] shadow-[0_18px_40px_-18px_rgba(173,89,45,0.9)] transition-colors hover:bg-[#984C25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get Free Estimate
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </button>
          </Magnetic>
          <Magnetic>
            <Link
              to="/gallery"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/50 px-5 text-[0.92rem] font-semibold text-white sm:px-6 sm:text-[0.95rem] backdrop-blur-[2px] transition-colors hover:border-white hover:bg-white hover:text-ink"
            >
              Explore Projects
            </Link>
          </Magnetic>
        </div>
      </div>

      {/* caption + controls */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="container-x flex items-end justify-between gap-6 pb-6 sm:pb-8">
          <p className="text-[0.85rem] font-semibold text-white/85 tabular-nums sm:hidden">
            {String(index + 1).padStart(2, "0")}{" "}
            <span className="text-white/45">/ {String(count).padStart(2, "0")}</span>
          </p>
          <div className="hidden min-w-0 sm:block" aria-live="polite">
            <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-white/60 uppercase">
              Completed project · {slide.space}
            </p>
            <p
              key={slide.title}
              className="mt-1 truncate font-display text-[1.15rem] text-white sm:text-[1.35rem] animate-in fade-in duration-700"
            >
              {slide.title}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <p className="hidden text-[0.8rem] font-semibold text-white/80 tabular-nums sm:block">
              {String(index + 1).padStart(2, "0")}{" "}
              <span className="text-white/40">/ {String(count).padStart(2, "0")}</span>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous project"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-ink"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next project"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-ink"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
        <div className="container-x pb-0">
          <div className="flex gap-1.5" role="tablist" aria-label="Choose a project">
            {heroSlides.map((s, i) => (
              <button
                key={s.image}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${s.title}`}
                onClick={() => go(i)}
                className="group relative h-6 flex-1"
              >
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden bg-white/25">
                  <span
                    key={`${i}-${index}-${auto}`}
                    className={cn(
                      "absolute inset-0 bg-white",
                      i < index && "scale-x-100",
                      i > index && "scale-x-0",
                      i === index && (auto ? "hero-progress" : "scale-x-100"),
                    )}
                    style={{
                      transformOrigin: "left",
                      ["--dur" as string]: `${DURATION}ms`,
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
