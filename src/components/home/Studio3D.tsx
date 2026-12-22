import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Move3d, RotateCcw } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { waLink } from "@/lib/site-data";
import { executionPhotos } from "@/lib/home-data";
import { Kicker, LineReveal, InView } from "@/components/motion/in-view";
import { cn } from "@/lib/utils";
import { srcSetOf, thumbOf } from "@/lib/img";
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

const steps = [
  {
    no: "01",
    title: "2D floor plan",
    short: "Floor plan",
    text: "We start with your measurements. Furniture, storage and walking space are planned to scale before anything is drawn in 3D.",
  },
  {
    no: "02",
    title: "3D interior model",
    short: "3D model",
    text: "The plan rises into a 3D model with the false ceiling, TV wall, display unit and sofa in place. Drag the room to see every side.",
  },
  {
    no: "03",
    title: "Material selection",
    short: "Materials",
    text: "Choose paint, laminate, marble, sofa fabric, flooring and cove light, and watch the room change. Send the look to us for an estimate.",
  },
  {
    no: "04",
    title: "Final interior execution",
    short: "Execution",
    text: "Our own factory and crews build it. These are living rooms MNS has completed in Visakhapatnam, photographed after handover.",
  },
] as const;

function SwatchDot({ s, kind }: { s: Swatch; kind: FinishKey }) {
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
 * The signature feature: one living room taken through the MNS design
 * journey — floor plan → 3D model → materials → the real thing.
 */
export function Studio3D() {
  const [step, setStep] = useState(0);
  const [finishes, setFinishes] = useState<Finishes>(defaultFinishes);
  const [photo, setPhoto] = useState(0);
  const set = (key: FinishKey, id: string) => setFinishes((f) => ({ ...f, [key]: id }));
  const activePreset = presets.find((p) => order.every((k) => p.finishes[k] === finishes[k]))?.id;
  const current = steps[step]!;

  const message = useMemo(() => {
    const lines = order.map((k) => `• ${finishGroups[k].label}: ${swatchOf(k, finishes[k]).label}`);
    return `Hi MNS Interiors, I designed my living room on your website:\n${lines.join("\n")}\nPlease share an estimate for this look.`;
  }, [finishes]);

  const exec = executionPhotos[photo]!;

  return (
    <section id="design-studio" className="pad-y relative scroll-mt-16 overflow-x-clip bg-sand">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>Interactive 3D design studio</Kicker>
            <LineReveal lines={["See your room", "before it’s built."]} className="mt-5 text-h2" />
          </div>
          <InView className="fade-up lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] leading-relaxed text-muted-foreground">
              Every MNS project moves from a measured plan to a 3D model you can turn, then to the
              materials you choose — and finally to the room we build. Try it on our sample living
              room.
            </p>
          </InView>
        </div>

        {/* journey */}
        <div
          className="no-scrollbar -mx-4 mt-10 flex snap-x gap-2 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-0 sm:overflow-visible sm:px-0 lg:mt-14"
          role="tablist"
          aria-label="Design journey"
        >
          {steps.map((s, i) => (
            <button
              key={s.no}
              type="button"
              role="tab"
              aria-selected={step === i}
              aria-controls="studio-stage"
              onClick={() => setStep(i)}
              className={cn(
                "group relative flex shrink-0 snap-start items-center gap-3 sm:w-full rounded-full border px-4 py-2.5 text-left whitespace-nowrap transition-colors sm:rounded-none sm:border-0 sm:border-t-2 sm:px-0 sm:pt-4 sm:pb-1",
                step === i
                  ? "border-ink bg-ink text-white sm:bg-transparent sm:text-ink"
                  : "border-ink/15 text-ink/75 hover:text-ink sm:border-ink/15",
              )}
            >
              <span
                className={cn(
                  "text-[0.75rem] font-bold tabular-nums",
                  step === i ? "text-[#E2B48F] sm:text-primary" : "",
                )}
              >
                {s.no}
              </span>
              <span className="text-[0.9rem] font-semibold sm:text-[0.95rem]">
                <span className="sm:hidden">{s.short}</span>
                <span className="hidden sm:inline">{s.title}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid items-start gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
          {/* stage */}
          <div
            className={cn(
              "lg:col-span-8",
              step === 2 && "sticky top-14 z-10 -mx-4 sm:mx-0 lg:static",
            )}
            id="studio-stage"
            role="tabpanel"
          >
            <div className="relative overflow-hidden bg-[#F8F5F0] shadow-[0_30px_60px_-40px_rgba(73,55,46,0.55)] sm:rounded-[4px]">
              <Room3D
                delay={250}
                view={step === 0 ? "plan" : "model"}
                finishes={finishes}
                showLabels={step === 1}
                className={cn(step === 2 && "max-sm:aspect-[16/11]")}
              />

              {/* step 4: the real thing */}
              <div
                className={cn(
                  "absolute inset-0 bg-walnut transition-opacity duration-700",
                  step === 3 ? "opacity-100" : "pointer-events-none opacity-0",
                )}
                aria-hidden={step !== 3}
              >
                {executionPhotos.map((p, i) => (
                  <img
                    key={p.image}
                    src={p.image}
                    srcSet={srcSetOf(p.image)}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    alt={i === photo ? `${p.title} — completed by MNS Interiors` : ""}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
                      i === photo ? "opacity-100" : "opacity-0",
                    )}
                  />
                ))}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-16 sm:p-6 sm:pt-20">
                  <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-white/70 uppercase">
                    Completed project
                  </p>
                  <p className="mt-1 font-display text-[1.25rem] text-white sm:text-[1.5rem]">
                    {exec.title}
                  </p>
                </div>
              </div>

              <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[0.66rem] font-semibold tracking-[0.1em] text-ink/75 uppercase backdrop-blur-sm sm:top-4 sm:left-4">
                {step === 3 ? (
                  "Real photograph"
                ) : step === 0 ? (
                  "2D plan"
                ) : (
                  <>
                    <Move3d className="h-3.5 w-3.5" aria-hidden /> Live 3D
                  </>
                )}
              </span>
            </div>
          </div>

          {/* panel */}
          <div className="lg:col-span-4">
            <p className="text-[0.75rem] font-bold text-[#8F4421] tabular-nums">
              {current.no} <span className="text-ink/65">/ 04</span>
            </p>
            <h3
              key={current.title}
              className="mt-2 text-h3 animate-in fade-in slide-in-from-bottom-1 duration-500"
            >
              {current.title}
            </h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
              {current.text}
            </p>

            {step === 0 && (
              <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-ink/10 bg-ink/10 text-[0.85rem]">
                {[
                  ["Room", "6.0 × 5.0 m"],
                  ["Seating", "L-shaped sofa"],
                  ["Media wall", "TV unit + slats"],
                  ["Storage", "Backlit display unit"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-paper p-3.5">
                    <dt className="text-[0.68rem] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                      {k}
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            {step === 1 && (
              <ul className="mt-6 space-y-2.5 text-[0.92rem] text-ink/80">
                {[
                  "False ceiling with warm cove light",
                  "Walnut slats around a marble TV panel",
                  "Backlit display unit",
                  "L-shaped sofa, rug and arc lamp",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    {t}
                  </li>
                ))}
              </ul>
            )}

            {step === 2 && (
              <div className="mt-6">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Ready-made looks">
                  {presets.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setFinishes(p.finishes)}
                      aria-pressed={activePreset === p.id}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-[0.78rem] font-semibold transition-colors",
                        activePreset === p.id
                          ? "border-ink bg-ink text-white"
                          : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink",
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <div className="mt-6 space-y-5">
                  {order.map((key) => {
                    const g = finishGroups[key];
                    const cur = swatchOf(key, finishes[key]);
                    return (
                      <fieldset key={key}>
                        <legend className="flex w-full items-baseline justify-between gap-3 text-[0.7rem] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                          {g.label}
                          <span className="text-[0.82rem] font-medium tracking-normal text-ink normal-case">
                            {cur.label}
                          </span>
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
                                  "h-10 w-10 rounded-full p-[3px] transition-[box-shadow,transform] hover:scale-105",
                                  on
                                    ? "shadow-[0_0_0_2px_var(--primary)]"
                                    : "shadow-[0_0_0_1px_rgba(34,33,31,0.15)]",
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
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href={waLink(message)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1F7A47] px-5 text-[0.88rem] font-semibold text-white transition-colors hover:bg-[#186139]"
                  >
                    <WhatsAppIcon className="h-4 w-4" aria-hidden />
                    Send this design on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setFinishes(defaultFinishes)}
                    className="inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-muted-foreground hover:text-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="mt-6">
                <div className="flex gap-2.5" role="group" aria-label="Completed living rooms">
                  {executionPhotos.map((p, i) => (
                    <button
                      key={p.image}
                      type="button"
                      onClick={() => setPhoto(i)}
                      aria-pressed={photo === i}
                      aria-label={`Show ${p.title}`}
                      className={cn(
                        "h-20 w-16 overflow-hidden rounded-[3px] transition-[box-shadow,opacity]",
                        photo === i
                          ? "shadow-[0_0_0_2px_var(--primary)]"
                          : "opacity-70 hover:opacity-100",
                      )}
                    >
                      <img
                        src={thumbOf(p.image)}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                  <Link
                    to="/gallery"
                    className="inline-flex items-center gap-2 border-b border-ink pb-1 text-[0.9rem] font-semibold text-ink hover:border-primary hover:text-primary"
                  >
                    See completed projects <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/design-concepts"
                    className="inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-[0.9rem] font-semibold text-ink/75 hover:border-primary hover:text-primary"
                  >
                    Browse 3D designs <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}

            <div className="mt-8 flex items-center gap-3 border-t border-ink/10 pt-6">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                aria-label="Previous step"
                className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(3, s + 1))}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.88rem] font-semibold text-white transition-colors hover:bg-primary"
                >
                  Next: {steps[step + 1]!.short}
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/20 px-5 text-[0.88rem] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  Start again
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
