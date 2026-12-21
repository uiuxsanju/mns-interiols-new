import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEstimate } from "@/components/site/estimate-context";
import mnsMark from "@/assets/home/mns-mark.webp";
import { ProcessTicker } from "./ProcessTicker";
import { SketchTo3D } from "./SketchTo3D";

const stats = [
  { value: "200+", label: "Projects" },
  { value: "6+", label: "Years" },
  { value: "24", label: "Services" },
];

/**
 * Home hero laid out like a drafting sheet: the line top-left, one of our 3D
 * designs rendering out of its sketch under it, the brand and numbers on the
 * right, a slow ticker of the process underneath. On phones the brand comes
 * first, as a title page.
 */
export function HomeHero({ introDelay = 700 }: { introDelay?: number }) {
  const { openEstimate } = useEstimate();

  return (
    <section className="relative isolate overflow-hidden bg-blueprint">
      <p
        aria-hidden
        className="font-label pointer-events-none absolute top-1/2 left-3 hidden -translate-y-1/2 rotate-180 text-[0.55rem] tracking-[0.42em] text-ink/35 uppercase [writing-mode:vertical-rl] xl:block"
      >
        Make nice space / Built to be lived in
      </p>
      <a
        href="#founders"
        aria-label="Scroll down"
        className="font-label absolute right-3 bottom-24 hidden flex-col items-center gap-2 text-[0.55rem] tracking-[0.42em] text-ink/40 uppercase xl:flex"
      >
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="h-8 w-px bg-ink/25" />
      </a>

      <div className="container-x grid gap-x-8 gap-y-10 pt-10 pb-8 sm:pt-12 lg:min-h-[calc(100svh-4rem-3.4rem)] lg:grid-cols-12 lg:items-center lg:pt-6 lg:pb-6">
        {/* Brand — first on phones, right column on desktop */}
        <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8 lg:pl-2">
          <div className="flex items-center gap-4 sm:gap-6">
            <img src={mnsMark} alt="" width={480} height={334} className="h-12 w-auto sm:h-16 xl:h-20" />
            <div>
              <p className="font-label text-[1.7rem] leading-none font-semibold whitespace-nowrap text-primary uppercase sm:text-[2.3rem] lg:text-[2rem] xl:text-[2.5rem]">
                MNS Interiors
              </p>
              <p className="font-label mt-2 text-[0.56rem] font-medium tracking-[0.46em] text-ink/55 uppercase sm:text-[0.62rem]">
                Make Nice Space
              </p>
            </div>
          </div>
          <span aria-hidden className="mt-6 block h-px w-12 bg-ink/40" />
          <ul className="font-label mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.6rem] font-medium tracking-[0.24em] text-ink/60 uppercase">
            {["Residential", "Commercial", "Hospitality"].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <dl className="mt-8 grid grid-cols-3 divide-x divide-ink/10 border-t border-ink/10 pt-6 lg:mt-12">
            {stats.map((s) => (
              <div key={s.label} className="px-3 first:pl-0 sm:px-6">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[2.1rem] leading-none font-light tracking-[-0.02em] text-[#1F1915] sm:text-[2.6rem] xl:text-[2.9rem]">
                  {s.value}
                </dd>
                <dd className="font-label mt-2 text-[0.56rem] font-medium tracking-[0.24em] text-ink/55 uppercase">{s.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[0.8rem] text-ink/55">BNI · JCI · Meeting Millions member</p>
        </div>

        {/* Line + 3D design */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="rise-in relative z-10 max-w-md">
            <p className="font-label text-[0.62rem] font-medium tracking-[0.34em] text-ink/50 uppercase">Designing homes you'll love to</p>
            <h1 className="mt-2 font-sans text-[3.6rem] leading-[0.95] font-light tracking-[-0.025em] text-[#1F1915] uppercase sm:text-[4.4rem] xl:text-[5rem]">
              Live in<span className="text-primary">.</span>
              <span className="sr-only"> MNS Interiors — interior designers in Visakhapatnam</span>
            </h1>
            <span aria-hidden className="mt-5 block h-px w-10 bg-ink/70" />
            <p className="mt-4 max-w-[17rem] text-[0.82rem] leading-relaxed text-ink/60">
              Every home is designed in 3D first — so you see the room before a single panel is cut.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link
                to="/gallery"
                className="font-label group inline-flex items-center gap-2 border-b border-ink/80 pb-1 text-[0.64rem] font-semibold tracking-[0.22em] text-ink uppercase transition-colors hover:border-primary hover:text-primary"
              >
                Explore our work
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={openEstimate}
                className="font-label inline-flex items-center gap-2 text-[0.64rem] font-semibold tracking-[0.22em] text-primary uppercase hover:text-ink"
              >
                Free estimate <span aria-hidden>—</span>
              </button>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 lg:-ml-8">
            <SketchTo3D delay={introDelay} />
          </div>
        </div>
      </div>

      <ProcessTicker />
    </section>
  );
}
