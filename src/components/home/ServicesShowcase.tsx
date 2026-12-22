import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services, type ServiceItem } from "@/lib/services-data";
import { serviceGroups } from "@/lib/service-groups";
import { Kicker, LineReveal, InView } from "@/components/motion/in-view";
import { cn } from "@/lib/utils";
import { srcSetOf, thumbOf } from "@/lib/img";

const bySlug = new Map(services.map((s) => [s.slug, s]));
const numberOf = new Map(serviceGroups.flatMap((g) => g.slugs).map((slug, i) => [slug, i + 1]));

/** All 24 services: a typographic list with a large picture that follows the pointer. */
export function ServicesShowcase() {
  const [group, setGroup] = useState(serviceGroups[0]!.id);
  const list = serviceGroups
    .find((g) => g.id === group)!
    .slugs.map((s) => bySlug.get(s))
    .filter(Boolean) as ServiceItem[];
  const [active, setActiveRaw] = useState<string>(list[0]!.slug);
  // Only pictures that have been asked for are put on the page.
  const [seen, setSeen] = useState<Set<string>>(() => new Set([list[0]!.slug]));
  const setActive = (slug: string) => {
    setActiveRaw(slug);
    setSeen((s) => (s.has(slug) ? s : new Set(s).add(slug)));
  };
  const shown = bySlug.get(active) ?? list[0]!;

  const pick = (id: string) => {
    setGroup(id);
    const first = serviceGroups.find((g) => g.id === id)!.slugs[0]!;
    setActive(first);
  };

  return (
    <section id="services" className="pad-y scroll-mt-16 bg-paper">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>24 interior services</Kicker>
            <LineReveal
              lines={["Everything a home needs,", "from one studio."]}
              className="mt-5 text-h2"
            />
          </div>
          <InView className="fade-up lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] leading-relaxed text-muted-foreground">
              Design, joinery, civil and finishing work handled by one team — so nothing falls
              between contractors.
            </p>
            <Link
              to="/services"
              className="mt-5 inline-flex items-center gap-2 border-b border-ink pb-1 text-[0.9rem] font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
            >
              All services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </InView>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* preview */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-24">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-taupe/30">
                {services
                  .filter((s) => seen.has(s.slug))
                  .map((s) => (
                    <img
                      key={s.slug}
                      src={s.heroImage}
                      srcSet={srcSetOf(s.heroImage)}
                      sizes="(min-width: 1024px) 36vw, 100vw"
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out",
                        s.slug === shown.slug ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
                      )}
                    />
                  ))}
              </div>
              <p
                className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-muted-foreground"
                aria-live="polite"
              >
                <span className="font-semibold text-ink">{shown.title}.</span> {shown.shortDesc}
              </p>
            </div>
          </div>

          {/* list */}
          <div className="lg:col-span-7">
            <div
              className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0"
              role="tablist"
              aria-label="Service groups"
            >
              {serviceGroups.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={group === g.id}
                  onClick={() => pick(g.id)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-[0.85rem] font-semibold transition-colors",
                    group === g.id
                      ? "border-ink bg-ink text-white"
                      : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink",
                  )}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <ul key={group} className="mt-6 border-t border-ink/10 animate-in fade-in duration-500">
              {list.map((s) => (
                <li key={s.slug} className="border-b border-ink/10">
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    onMouseEnter={() => setActive(s.slug)}
                    onFocus={() => setActive(s.slug)}
                    className="group flex items-center gap-4 py-4 sm:gap-6 sm:py-5"
                  >
                    <span className="w-7 shrink-0 text-[0.75rem] font-bold text-ink/65 tabular-nums transition-colors group-hover:text-primary">
                      {String(numberOf.get(s.slug)).padStart(2, "0")}
                    </span>
                    <img
                      src={thumbOf(s.heroImage)}
                      alt=""
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded-[2px] object-cover lg:hidden"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[1.4rem] leading-tight text-ink transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-primary sm:text-[1.75rem]">
                        {s.title}
                      </span>
                      <span className="mt-1 line-clamp-1 block text-[0.85rem] text-muted-foreground lg:hidden">
                        {s.shortDesc}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-ink/30 transition-colors group-hover:text-primary"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
