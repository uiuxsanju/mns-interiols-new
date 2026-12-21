import { useEffect, useMemo, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { renderImages, renderRooms } from "@/lib/render-images";
import { cn } from "@/lib/utils";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { BodyPortal } from "@/components/site/BodyPortal";

// Gallery of photoreal 3D design-concept renders, pulled from MNS Interiors'
// own client presentation decks. Deliberately kept visually separate from
// the real, photographed Design Gallery — every card carries a "3D Concept"
// tag so it's never mistaken for a completed, photographed project.
export function DesignConcepts() {
  const [tab, setTab] = useState("All");
  const [index, setIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (tab === "All" ? renderImages : renderImages.filter((r) => r.room === tab)),
    [tab],
  );

  useScrollLock(index !== null);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length]);

  const active = index === null ? null : items[index];
  const tabs = ["All", ...renderRooms];

  return (
    <section className="container-x section-y">
      <div className="scrollbar-none flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => {
              setTab(t);
              setIndex(null);
            }}
            className={cn(
              "font-label shrink-0 rounded-full border px-5 py-2 text-[0.62rem] font-medium tracking-[0.16em] uppercase transition-colors",
              tab === t
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary hover:text-primary",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5 sm:mt-8 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-3">
        {items.map((item, i) => (
          <button
            key={`${item.title}-${i}`}
            onClick={() => setIndex(i)}
            className="group relative block w-full break-inside-avoid text-left"
          >
            <span className="font-label absolute top-3 left-3 z-10 rounded-full bg-black/45 px-2.5 py-1 text-[0.52rem] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-sm">
              3D Concept
            </span>
            <span className="block overflow-hidden rounded-[22px] bg-[#EFE9E1] shadow-[0_22px_44px_-32px_rgba(44,37,33,0.6)] sm:rounded-[26px]">
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                width={1200}
                height={900}
                className={cn(
                  "w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]",
                  "aspect-4/3",
                )}
              />
            </span>
            <span className="block px-1 pt-3 pb-1">
              <span className="line-clamp-2 text-[0.8rem] leading-snug font-medium text-ink group-hover:text-primary sm:text-[0.86rem]">
                {item.title}
              </span>
              <span className="font-label mt-1 block text-[0.56rem] font-medium tracking-[0.22em] text-ink/45 uppercase">
                3D design · {item.room}
              </span>
            </span>
          </button>
        ))}
      </div>

      {active && (
        <BodyPortal>
          <div
            className="fixed inset-0 z-100 flex items-center justify-center bg-ink/95 p-4 animate-in fade-in"
            role="dialog"
            aria-modal="true"
            onClick={() => setIndex(null)}
          >
            <button
              aria-label="Close"
              onClick={() => setIndex(null)}
              className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full border border-background/25 text-background hover:bg-background/10"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                setIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
              }}
              className="absolute left-3 grid h-11 w-11 place-items-center rounded-full border border-background/25 text-background hover:bg-background/10 lg:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                setIndex((i) => (i === null ? i : (i + 1) % items.length));
              }}
              className="absolute right-3 grid h-11 w-11 place-items-center rounded-full border border-background/25 text-background hover:bg-background/10 lg:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <figure className="max-h-full w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <img
                src={active.src}
                alt={active.title}
                className="max-h-[78svh] w-full rounded-xl object-contain"
              />
              <figcaption className="mt-4 text-center text-sm text-background/75">
                {active.title} · {active.room} · 3D Concept Render
              </figcaption>
            </figure>
          </div>
        </BodyPortal>
      )}
    </section>
  );
}
