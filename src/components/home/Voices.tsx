import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/lib/site-data";
import { Kicker, LineReveal } from "@/components/motion/in-view";
import { cn } from "@/lib/utils";

/** Client words, one at a time, with every name listed beside them. */
export function Voices() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  const t = testimonials[i]!;
  const go = (k: number) => setI((k + n) % n);

  return (
    <section id="testimonials" className="pad-y scroll-mt-16 bg-paper">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Kicker>Customer testimonials</Kicker>
          <LineReveal lines={["In our", "clients’ words."]} className="mt-5 text-h2" />
          <ul className="mt-10 hidden space-y-1 lg:block" aria-label="Clients">
            {testimonials.map((c, k) => (
              <li key={c.name + c.city}>
                <button
                  type="button"
                  onClick={() => go(k)}
                  aria-current={k === i}
                  className={cn(
                    "flex w-full items-baseline justify-between gap-4 border-b border-ink/10 py-3 text-left transition-colors",
                    k === i ? "text-ink" : "text-ink/65 hover:text-ink",
                  )}
                >
                  <span className="text-[0.95rem] font-semibold">{c.name}</span>
                  <span className="text-[0.8rem]">{c.city}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <figure className="flex flex-col justify-between lg:col-span-7 lg:col-start-6">
          <div>
            <span
              aria-hidden
              className="block font-display text-[6rem] leading-[0.6] text-primary/30"
            >
              “
            </span>
            <blockquote
              key={i}
              className="mt-2 animate-in fade-in slide-in-from-bottom-2 duration-700"
            >
              <p className="font-display text-[1.9rem] leading-[1.2] text-ink sm:text-[2.6rem] lg:text-[3rem]">
                {t.quote}
              </p>
            </blockquote>
          </div>
          <figcaption className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-ink/10 pt-6">
            <div>
              <p className="text-[1rem] font-semibold text-ink">{t.name}</p>
              <p className="text-[0.85rem] text-muted-foreground">
                {t.project} · {t.city}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-[0.8rem] font-semibold text-ink/60 tabular-nums">
                {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </p>
              <button
                type="button"
                onClick={() => go(i - 1)}
                aria-label="Previous testimonial"
                className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go(i + 1)}
                aria-label="Next testimonial"
                className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
