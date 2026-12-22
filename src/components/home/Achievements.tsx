import { useEffect, useState } from "react";
import { achievements } from "@/lib/home-data";
import { useInView } from "@/components/motion/in-view";
import { cn } from "@/lib/utils";

function CountUp({ to, run }: { to: number; run: boolean }) {
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    setN(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{n}</>;
}

/** A quiet horizontal band of the studio's numbers, right under the hero. */
export function Achievements() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section aria-label="MNS Interiors in numbers" className="border-b border-ink/10 bg-white">
      <div
        ref={ref}
        className="container-x grid divide-y divide-ink/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        {achievements.map((a, i) => (
          <div
            key={a.label}
            className={cn(
              "fade-up flex items-start gap-5 py-7 sm:flex-col sm:gap-2 sm:px-8 sm:py-10 sm:first:pl-0 lg:px-12",
              inView && "is-in",
            )}
            style={{ transitionDelay: `${i * 120}ms` }}
          >
            <p className="w-24 shrink-0 font-display text-[3.2rem] leading-none text-ink tabular-nums sm:w-auto sm:text-[4rem] lg:text-[4.6rem]">
              <CountUp to={Number(a.value)} run={inView} />
              <span className="text-primary">{a.suffix}</span>
            </p>
            <div className="pt-1 sm:pt-0">
              <p className="text-[0.95rem] font-semibold text-ink">{a.label}</p>
              <p className="mt-1 max-w-xs text-[0.85rem] leading-relaxed text-muted-foreground">
                {a.note}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
