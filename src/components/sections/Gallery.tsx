import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryItems, galleryTabs } from "@/lib/site-data";
import { SectionHeading } from "@/components/site/SectionHeading";
import { cn } from "@/lib/utils";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { BodyPortal } from "@/components/site/BodyPortal";

export function Gallery({
  heading = true,
  limit,
}: {
  heading?: boolean;
  /** Show only the first N items with a "view all" link — used on the homepage
   *  so the preview stays a readable length. The /gallery page passes nothing
   *  and therefore still renders every item. */
  limit?: number;
}) {
  const [tab, setTab] = useState("All");
  const [index, setIndex] = useState<number | null>(null);

  const allItems = useMemo(
    () => (tab === "All" ? galleryItems : galleryItems.filter((g) => g.cat === tab)),
    [tab],
  );
  const items = useMemo(() => (limit ? allItems.slice(0, limit) : allItems), [allItems, limit]);
  const hasMore = limit !== undefined && allItems.length > items.length;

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

  return (
    <section id="gallery" className="relative isolate overflow-hidden bg-white section-y">
      <div className="container-x">
        {heading && (
          <SectionHeading
            eyebrow="Design Gallery"
            title="Homes we've finished recently"
            desc="Real projects, photographed after handover — plus a few 3D design concepts, clearly tagged. Filter by room to find a direction you like."
          />
        )}

        <div className="scrollbar-none mt-10 flex gap-2 overflow-x-auto pb-1">
          {galleryTabs.map((t) => (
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

        {/* Homepage preview (limit set): an even grid of square tiles so rows
            line up. Full gallery page: masonry at each photo's own shape, so
            nothing is cropped. */}
        <div
          className={cn(
            "mt-6 sm:mt-8",
            limit
              ? "grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3"
              : "columns-2 gap-3 sm:gap-5 lg:columns-3 [&>*]:mb-3 sm:[&>*]:mb-5",
          )}
        >
          {items.map((item, i) => (
            <button
              key={`${item.title}-${i}`}
              onClick={() => setIndex(i)}
              className={cn("group relative block w-full break-inside-avoid text-left", limit && "flex flex-col")}
            >
              {item.cat === "3D Design" && (
                <span className="font-label absolute top-3 left-3 z-10 rounded-full bg-black/45 px-2.5 py-1 text-[0.52rem] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-sm">
                  3D Concept
                </span>
              )}
              <span className="block overflow-hidden rounded-[22px] bg-[#EFE9E1] shadow-[0_22px_44px_-32px_rgba(44,37,33,0.6)] sm:rounded-[26px]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className={cn(
                    "w-full transition-transform duration-700 group-hover:scale-[1.04]",
                    limit ? "aspect-square object-cover" : "h-auto",
                  )}
                />
              </span>
              <span className="block px-1 pt-3 pb-1">
                <span className="line-clamp-2 text-[0.8rem] leading-snug font-medium text-ink group-hover:text-primary sm:text-[0.86rem]">
                  {item.title}
                </span>
                <span className="font-label mt-1 block text-[0.56rem] font-medium tracking-[0.22em] text-ink/45 uppercase">
                  {item.cat === "3D Design" ? "3D design" : `${item.cat} · completed`}
                </span>
              </span>
            </button>
          ))}
        </div>

        {hasMore && (
          <div className="mt-8 flex justify-center">
            <Link
              to="/gallery"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary"
            >
              View full gallery
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        )}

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
                  src={active.image}
                  alt={active.title}
                  className="max-h-[78svh] w-full rounded-xl object-contain"
                />
                <figcaption className="mt-4 text-center text-sm text-background/75">
                  {active.title} · {active.cat}
                  {active.cat === "3D Design" ? " · 3D Concept Render" : ""}
                </figcaption>
              </figure>
            </div>
          </BodyPortal>
        )}
      </div>
    </section>
  );
}
