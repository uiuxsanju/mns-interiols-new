import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { waLink } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Room3D } from "./Room3D";
import {
  defaultFinishes,
  finishGroups,
  presets,
  swatchOf,
  type FinishKey,
  type Finishes,
  type Swatch,
} from "./room-finishes";

const order: FinishKey[] = ["wall", "wood", "marble", "sofa", "floor", "light"];

function SwatchDot({ s, kind }: { s: Swatch; kind: FinishKey }) {
  // Marble and tile swatches get a vein stroke so they read as stone.
  const veined = kind === "marble" || s.kind === "tile";
  const planks = s.kind === "wood";
  return (
    <span
      aria-hidden
      className="block h-full w-full rounded-full"
      style={{
        backgroundColor: s.color,
        backgroundImage: veined
          ? `linear-gradient(115deg, transparent 38%, ${s.vein} 42%, transparent 47%), linear-gradient(60deg, transparent 62%, ${s.vein}aa 65%, transparent 69%)`
          : planks
            ? "repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 1px, transparent 1px 7px)"
            : kind === "light"
              ? `radial-gradient(circle at 50% 45%, #fff 0%, ${s.color} 55%, ${s.color} 100%)`
              : undefined,
      }}
    />
  );
}

/**
 * "Design your living room" — a living room built in real 3D whose finishes
 * the visitor picks (paint, laminate, marble, sofa, floor, cove light), then
 * sends to MNS on WhatsApp as an estimate request.
 */
export function Studio3D() {
  const [finishes, setFinishes] = useState<Finishes>(defaultFinishes);
  const set = (key: FinishKey, id: string) => setFinishes((f) => ({ ...f, [key]: id }));
  const activePreset = presets.find((p) => order.every((k) => p.finishes[k] === finishes[k]))?.id;

  const message = useMemo(() => {
    const lines = order.map((k) => `• ${finishGroups[k].label}: ${swatchOf(k, finishes[k]).label}`);
    return `Hi MNS Interiors, I designed my living room on your website:\n${lines.join("\n")}\nPlease share an estimate for this look.`;
  }, [finishes]);

  return (
    <section id="design-your-room" className="relative scroll-mt-16 overflow-x-clip bg-white py-14 sm:py-16 lg:py-20">
      <div className="container-x grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4 lg:pt-4">
          <p className="font-label flex items-center gap-3 text-[0.6rem] font-medium tracking-[0.3em] text-ink/60 uppercase">
            <span aria-hidden className="h-px w-8 bg-primary" />
            3D room designer
          </p>
          <h2 className="mt-4 font-sans text-[2rem] leading-[1.08] font-light tracking-[-0.02em] text-[#1F1915] sm:text-[2.5rem]">
            Design your living room<span className="text-primary">.</span>
          </h2>
          <p className="mt-4 max-w-sm text-[0.9rem] leading-relaxed text-ink/60">
            Pick the finishes and watch the 3D room change. Drag it to see every side — then send the look to us on
            WhatsApp for an estimate.
          </p>

          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Ready-made looks">
            {presets.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setFinishes(p.finishes)}
                aria-pressed={activePreset === p.id}
                className={cn(
                  "font-label rounded-full border px-3.5 py-1.5 text-[0.58rem] font-semibold tracking-[0.16em] uppercase transition-colors",
                  activePreset === p.id
                    ? "border-ink bg-ink text-white"
                    : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink",
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="mt-7 hidden space-y-5 lg:block">
            <Controls finishes={finishes} set={set} />
          </div>
        </Reveal>

        <div className="lg:col-span-8">
          {/* On phones the room stays pinned under the header while the swatches scroll past it. */}
          <div className="sticky top-14 z-10 -mx-4 overflow-hidden border-b border-ink/10 bg-blueprint sm:mx-0 sm:rounded-[30px] sm:border lg:relative lg:top-0">
            <Room3D delay={300} finishes={finishes} showLabels={false} />
            <span className="font-label pointer-events-none absolute top-4 right-5 rounded-full bg-white/85 px-2.5 py-1 text-[0.52rem] font-semibold tracking-[0.2em] text-ink/70 uppercase backdrop-blur-sm">
              Live 3D
            </span>
          </div>

          <div className="mt-6 space-y-5 lg:hidden">
            <Controls finishes={finishes} set={set} />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={waLink(message)}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1F8F4E] px-5 text-[0.85rem] font-medium text-white shadow-[0_12px_24px_-14px_rgba(31,143,78,0.9)] transition-colors hover:bg-[#187A42]"
            >
              <WhatsAppIcon className="h-4 w-4" aria-hidden />
              Send this design on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setFinishes(defaultFinishes)}
              className="font-label inline-flex items-center gap-1.5 text-[0.6rem] font-semibold tracking-[0.18em] text-ink/55 uppercase hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
            </button>
            <Link
              to="/design-concepts"
              className="font-label group inline-flex items-center gap-2 text-[0.6rem] font-semibold tracking-[0.18em] text-ink/70 uppercase hover:text-primary"
            >
              See real 3D designs
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Controls({ finishes, set }: { finishes: Finishes; set: (k: FinishKey, id: string) => void }) {
  return (
    <>
      {order.map((key) => {
        const g = finishGroups[key];
        const current = swatchOf(key, finishes[key]);
        return (
          <fieldset key={key}>
            <legend className="font-label flex w-full items-baseline justify-between gap-3 text-[0.56rem] font-semibold tracking-[0.22em] text-ink/50 uppercase">
              {g.label}
              <span className="font-sans text-[0.74rem] font-normal tracking-normal text-ink/80 normal-case">{current.label}</span>
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {(g.options as Swatch[]).map((s) => {
                const on = finishes[key] === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => set(key, s.id)}
                    aria-pressed={on}
                    aria-label={`${g.label}: ${s.label}`}
                    title={s.label}
                    className={cn(
                      "h-9 w-9 rounded-full p-[3px] transition-[box-shadow,transform] hover:scale-105",
                      on ? "shadow-[0_0_0_2px_var(--primary)]" : "shadow-[0_0_0_1px_rgba(44,37,33,0.15)]",
                    )}
                  >
                    <SwatchDot s={s} kind={key} />
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </>
  );
}
