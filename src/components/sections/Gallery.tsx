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
    <section id="gallery" className="relative isolate overflow-hidden bg-[#E4DDD5] section-y">
      {/* Light fluted wall-panel texture (client's image) with a soft cove-light wash. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-[length:720px_auto] bg-repeat sm:bg-[length:1100px_auto]"
          style={{ backgroundImage: "url(/images/panel-light-bg.webp)" }}
        />
        <span className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,rgba(255,236,205,0.7)_0%,rgba(255,236,205,0)_70%)]" />
        <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,247,242,0.6)_0%,rgba(250,247,242,0.4)_35%,rgba(250,247,242,0.3)_100%)]" />
      </div>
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
                "shrink-0 rounded-full border px-5 py-2 text-sm transition-colors",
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
              className={cn(
                "card-media group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-card text-left shadow-card transition-shadow hover:shadow-lift",
                limit && "flex flex-col",
              )}
            >
              {item.cat === "3D Design" && (
                <span className="absolute top-3 left-3 z-10 rounded-full bg-ink/75 px-3 py-1 text-[0.7rem] tracking-[0.12em] text-background uppercase backdrop-blur-sm">
                  3D Concept
                </span>
              )}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                width={1200}
                height={900}
                className={cn("w-full", limit ? "aspect-square object-cover" : "h-auto")}
              />
              <div className="flex flex-col gap-1 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-4">
                <span className="line-clamp-2 text-[0.78rem] leading-snug font-medium text-ink sm:truncate sm:text-sm">
                  {item.title}
                </span>
                <span className="shrink-0 text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase sm:text-[0.72rem] sm:tracking-[0.18em]">
                  {item.cat}
                </span>
              </div>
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
