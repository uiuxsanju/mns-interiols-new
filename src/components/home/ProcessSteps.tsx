import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/lib/site-data";
import { Kicker, LineReveal } from "@/components/motion/in-view";
import { cn } from "@/lib/utils";

/** The seven steps from first call to move-in, with a line that fills as you read. */
export function ProcessSteps() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset["i"]));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const el of items.current) if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  const pct = (active / (processSteps.length - 1)) * 100;

  return (
    <section id="process" className="pad-y scroll-mt-16 bg-paper">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Kicker>Seven-step design process</Kicker>
            <LineReveal lines={["One team,", "seven clear steps."]} className="mt-5 text-h2" />
            <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-muted-foreground">
              Design usually takes two to three weeks. Manufacturing and installation take 35–50
              days after design sign-off, depending on the number of rooms.
            </p>
            <p
              className="mt-10 hidden font-display text-[7rem] leading-none text-ink/[0.07] tabular-nums lg:block"
              aria-hidden
            >
              {processSteps[active]?.no}
            </p>
          </div>
        </div>

        <ol className="relative lg:col-span-7">
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-[0.95rem] w-px bg-ink/12 sm:left-[1.2rem]"
          />
          <span
            aria-hidden
            className="absolute top-2 left-[0.95rem] w-px origin-top bg-primary transition-[height] duration-700 ease-out sm:left-[1.2rem]"
            style={{ height: `calc((100% - 1rem) * ${pct / 100})` }}
          />
          {processSteps.map((s, i) => (
            <li
              key={s.no}
              data-i={i}
              ref={(el) => void (items.current[i] = el)}
              className="relative grid grid-cols-[2rem_1fr] gap-5 pb-12 last:pb-0 sm:grid-cols-[2.5rem_1fr] sm:gap-8 sm:pb-16"
            >
              <span
                className={cn(
                  "relative z-10 mt-1 grid h-8 w-8 place-items-center rounded-full border text-[0.7rem] font-bold tabular-nums transition-colors duration-500 sm:h-10 sm:w-10 sm:text-[0.75rem]",
                  i <= active
                    ? "border-primary bg-primary text-white"
                    : "border-ink/20 bg-paper text-ink/65",
                )}
              >
                {s.no}
              </span>
              <div>
                <h3
                  className={cn(
                    "text-[1.7rem] leading-tight transition-colors duration-500 sm:text-[2.2rem]",
                    i === active ? "text-ink" : "text-ink/65",
                  )}
                >
                  {s.title}
                </h3>
                <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
