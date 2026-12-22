import { useRef, useState, type PointerEvent } from "react";
import { MoveHorizontal } from "lucide-react";
import { comparePairs } from "@/lib/home-data";
import { Kicker, LineReveal, InView } from "@/components/motion/in-view";
import { cn } from "@/lib/utils";
import { srcSetOf } from "@/lib/img";

/**
 * Drag to compare: the designer's drawing on one side, the 3D render made
 * from it on the other — the same room from the same viewpoint.
 */
export function BeforeAfter() {
  const [pairId, setPairId] = useState(comparePairs[0]!.id);
  const [pos, setPos] = useState(52);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const pair = comparePairs.find((p) => p.id === pairId)!;

  const update = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(2, Math.min(98, ((clientX - r.left) / r.width) * 100)));
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    update(e.clientX);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => dragging.current && update(e.clientX);
  const up = () => (dragging.current = false);

  return (
    <section id="before-after" className="pad-y scroll-mt-16 bg-white">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>Before &amp; after</Kicker>
            <LineReveal
              lines={["From a pencil line", "to a finished look."]}
              className="mt-5 text-h2"
            />
          </div>
          <InView className="fade-up lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] leading-relaxed text-muted-foreground">
              Slide across one of our living-room designs to see the same room as a pencil sketch
              and as the finished 3D render — the view you approve before any work starts on site.
            </p>
          </InView>
        </div>

        <div
          className="no-scrollbar -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0 lg:mt-14"
          role="tablist"
          aria-label="Choose a design"
        >
          {comparePairs.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={p.id === pairId}
              onClick={() => {
                setPairId(p.id);
                setPos(52);
              }}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-[0.85rem] font-semibold whitespace-nowrap transition-colors",
                p.id === pairId
                  ? "border-ink bg-ink text-white"
                  : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink",
              )}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div
          ref={box}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          className="relative mt-6 aspect-[4/3] cursor-ew-resize touch-pan-y overflow-hidden rounded-[2px] sm:aspect-(--ar) bg-[#F4F1EC] select-none has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-primary"
          style={{ ["--ar" as string]: `${pair.w} / ${pair.h}` }}
        >
          <img
            key={`${pair.id}-after`}
            src={pair.after}
            srcSet={srcSetOf(pair.after, pair.w)}
            sizes="(min-width: 1280px) 1200px, 100vw"
            alt={`${pair.label} — 3D render by MNS Interiors`}
            loading="lazy"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <img
              key={`${pair.id}-before`}
              src={pair.before}
              srcSet={srcSetOf(pair.before, pair.w)}
              sizes="(min-width: 1280px) 1200px, 100vw"
              alt={`${pair.label} — pencil sketch`}
              loading="lazy"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[0.68rem] font-semibold tracking-[0.1em] text-ink/75 uppercase sm:top-5 sm:left-5">
            Sketch
          </span>
          <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-ink/80 px-3 py-1 text-[0.68rem] font-semibold tracking-[0.1em] text-white uppercase sm:top-5 sm:right-5">
            3D render
          </span>

          {/* keyboard control (pointer dragging is handled by the frame) */}
          <input
            type="range"
            min={2}
            max={98}
            value={Math.round(pos)}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Compare the sketch with the 3D render"
            className="peer pointer-events-none absolute inset-0 h-full w-full opacity-0"
          />
          <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
            <span className="absolute inset-y-0 -ml-px w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08)]" />
            <span className="absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
              <MoveHorizontal className="h-5 w-5" aria-hidden />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
