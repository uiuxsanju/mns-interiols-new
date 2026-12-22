import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from "react";
import { ArrowLeft, ArrowRight, Box, Camera, X } from "lucide-react";
import {
  portfolioFilters,
  portfolioItems,
  type PortfolioFilter,
  type PortfolioItem,
} from "@/lib/portfolio-data";
import { waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { BodyPortal } from "@/components/site/BodyPortal";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { MaskImage } from "@/components/motion/in-view";
import { cn } from "@/lib/utils";

const PAGE = 18;

// Repeating editorial rhythm: each entry is one row, its numbers the column spans (of 12) and aspect of each slot.
type Slot = { span: string; aspect: string; offset?: string };
const rows: Slot[][] = [
  [
    { span: "lg:col-span-7", aspect: "aspect-[4/3]" },
    {
      span: "lg:col-span-4 lg:col-start-9",
      aspect: "aspect-[4/5]",
      offset: "lg:mt-24",
    },
  ],
  [
    { span: "lg:col-span-4", aspect: "aspect-[4/5]" },
    { span: "lg:col-span-4", aspect: "aspect-[4/5]", offset: "lg:mt-16" },
    { span: "lg:col-span-4", aspect: "aspect-[4/5]" },
  ],
  [{ span: "lg:col-span-12", aspect: "aspect-[16/10] lg:aspect-[21/9]" }],
  [
    {
      span: "lg:col-span-4 lg:col-start-2",
      aspect: "aspect-[4/5]",
      offset: "lg:mt-20",
    },
    { span: "lg:col-span-6 lg:col-start-7", aspect: "aspect-[4/3]" },
  ],
];

function layout(items: PortfolioItem[]) {
  const out: { item: PortfolioItem; slot: Slot; index: number }[][] = [];
  let i = 0;
  let r = 0;
  while (i < items.length) {
    const pattern = rows[r % rows.length]!;
    const row = pattern
      .slice(0, items.length - i)
      .map((slot, k) => ({ item: items[i + k]!, slot, index: i + k }));
    out.push(row);
    i += row.length;
    r += 1;
  }
  return out;
}

function KindBadge({ kind, className }: { kind: PortfolioItem["kind"]; className?: string }) {
  return kind === "completed" ? (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 text-[0.64rem] font-semibold tracking-[0.08em] text-white uppercase",
        className,
      )}
    >
      <Camera className="h-3 w-3" aria-hidden /> Completed
    </span>
  ) : (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-primary/50 bg-paper px-2.5 py-1 text-[0.64rem] font-semibold tracking-[0.08em] text-primary uppercase",
        className,
      )}
    >
      <Box className="h-3 w-3" aria-hidden /> 3D concept
    </span>
  );
}

/**
 * Magazine-style portfolio with category filters. Completed work and 3D
 * concepts are always labelled; any project opens full screen with its
 * details and a WhatsApp enquiry.
 */
export function Portfolio({ scope = "all" }: { scope?: "all" | "concepts" }) {
  const filters = useMemo(
    () =>
      scope === "concepts"
        ? portfolioFilters.filter((f) =>
            ["concepts", "living", "bedrooms", "kitchens", "pooja", "commercial"].includes(f.id),
          )
        : portfolioFilters,
    [scope],
  );
  const [filter, setFilter] = useState<PortfolioFilter>(scope === "concepts" ? "concepts" : "all");
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(
    () =>
      portfolioItems.filter(
        (p) => p.filters.includes(filter) && (scope === "all" || p.kind === "concept"),
      ),
    [filter, scope],
  );
  const shown = items.slice(0, limit);
  const grid = useMemo(() => layout(shown), [shown]);

  const pick = (f: PortfolioFilter) => {
    setFilter(f);
    setLimit(PAGE);
  };

  const counts = useMemo(() => {
    const done = items.filter((i) => i.kind === "completed").length;
    return { done, concept: items.length - done };
  }, [items]);

  return (
    <section className="bg-paper pb-24 lg:pb-32">
      <div className="sticky top-14 z-30 border-b border-ink/10 bg-paper/95 backdrop-blur-md lg:top-[4.5rem]">
        <div className="container-x">
          <div
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-3 sm:mx-0 sm:px-0"
            role="tablist"
            aria-label="Filter projects"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => pick(f.id)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-[0.85rem] font-semibold transition-colors",
                  filter === f.id
                    ? "border-ink bg-ink text-white"
                    : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink",
                )}
              >
                {scope === "concepts" && f.id === "concepts" ? "All 3D designs" : f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container-x">
        <p className="mt-8 text-[0.88rem] text-muted-foreground" aria-live="polite">
          {counts.done > 0 && (
            <>
              <span className="font-semibold text-ink">{counts.done}</span> completed{" "}
              {counts.done === 1 ? "project" : "projects"}
            </>
          )}
          {counts.done > 0 && counts.concept > 0 && " · "}
          {counts.concept > 0 && (
            <>
              <span className="font-semibold text-ink">{counts.concept}</span> 3D design{" "}
              {counts.concept === 1 ? "concept" : "concepts"}
            </>
          )}
        </p>

        <div key={filter} className="mt-8 space-y-12 lg:mt-12 lg:space-y-20">
          {grid.map((row, r) => (
            <div
              key={r}
              className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-12 lg:gap-x-6"
            >
              {row.map(({ item, slot, index }, k) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setOpen(index)}
                  className={cn(
                    "group zoom-hover block text-left",
                    row.length === 1
                      ? "col-span-2"
                      : row.length === 3 && k === 2
                        ? "col-span-2"
                        : "col-span-1",
                    slot.span,
                    slot.offset,
                  )}
                  aria-label={`Open ${item.title}`}
                >
                  <div className="relative">
                    <MaskImage
                      src={item.image}
                      alt={`${item.title} — ${item.kind === "completed" ? "completed by MNS Interiors" : "3D design concept by MNS Interiors"}`}
                      className={cn("rounded-[2px] bg-taupe/30", slot.aspect)}
                      sizes="(min-width: 1024px) 50vw, 50vw"
                    />
                    <KindBadge
                      kind={item.kind}
                      className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3"
                    />
                  </div>
                  <p className="mt-3 text-[0.68rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                    {item.space}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  <h3 className="mt-1 text-[1.15rem] leading-snug transition-colors group-hover:text-primary sm:text-[1.4rem]">
                    {item.title}
                  </h3>
                </button>
              ))}
            </div>
          ))}
        </div>

        {limit < items.length && (
          <div className="mt-16 flex justify-center">
            <button
              type="button"
              onClick={() => setLimit((l) => l + PAGE)}
              className="inline-flex h-12 items-center rounded-full border border-ink/20 px-7 text-[0.92rem] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
            >
              Show more ({items.length - limit} left)
            </button>
          </div>
        )}
      </div>

      {open !== null && items[open] && (
        <ProjectViewer
          items={items}
          index={open}
          onClose={() => setOpen(null)}
          onNavigate={setOpen}
        />
      )}
    </section>
  );
}

function ProjectViewer({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: PortfolioItem[];
  index: number;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  useScrollLock(true);
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index]!;
  const n = items.length;
  const go = useCallback((k: number) => onNavigate((k + n) % n), [n, onNavigate]);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go, onClose]);

  const message = `Hi MNS Interiors, I liked this ${item.kind === "completed" ? "project" : "3D design"} on your website: "${item.title}" (${item.space}${item.location ? `, ${item.location}` : ""}). Please share details and an estimate for something similar.`;

  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0]?.clientX ?? null);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
    if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <BodyPortal>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        className="fixed inset-0 z-[100] flex flex-col bg-[#161513] text-white animate-in fade-in duration-300 lg:flex-row"
      >
        <div
          className="relative min-h-0 flex-1"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <img
            key={item.id}
            src={item.image}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-contain p-3 animate-in fade-in duration-500 sm:p-8"
          />
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous project"
            className="absolute top-1/2 left-3 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-ink sm:left-6"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next project"
            className="absolute top-1/2 right-3 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-ink sm:right-6"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <aside className="shrink-0 border-t border-white/10 bg-[#1D1C1A] p-5 sm:p-7 lg:flex lg:w-[24rem] lg:flex-col lg:border-t-0 lg:border-l lg:p-9">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[0.8rem] font-semibold text-white/50 tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="-mt-1 -mr-1 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-3 lg:mt-10">
            <KindBadge kind={item.kind} />
            <h2 className="mt-4 text-[1.7rem] leading-tight text-white lg:text-[2.2rem]">
              {item.title}
            </h2>
            <dl className="mt-5 grid grid-cols-2 gap-4 text-[0.88rem] lg:grid-cols-1">
              <div>
                <dt className="text-[0.68rem] font-semibold tracking-[0.14em] text-white/45 uppercase">
                  Space
                </dt>
                <dd className="mt-1 text-white/85">{item.space}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-semibold tracking-[0.14em] text-white/45 uppercase">
                  {item.location ? "Location" : "Type"}
                </dt>
                <dd className="mt-1 text-white/85">
                  {item.location ??
                    (item.kind === "completed"
                      ? "Photographed after handover"
                      : "Design visual, before execution")}
                </dd>
              </div>
            </dl>
          </div>
          <a
            href={waLink(message)}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1F7A47] px-5 text-[0.92rem] font-semibold text-white transition-colors hover:bg-[#186139] lg:mt-auto"
          >
            <WhatsAppIcon className="h-4 w-4" aria-hidden /> Enquire about this on WhatsApp
          </a>
        </aside>
      </div>
    </BodyPortal>
  );
}
