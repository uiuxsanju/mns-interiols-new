import type { LucideIcon } from "lucide-react";
import {
  Box,
  ChefHat,
  DoorClosed,
  Hammer,
  KeyRound,
  LampCeiling,
  PaintRoller,
  PencilRuler,
} from "lucide-react";

// The services MNS actually delivers, in the order a project moves through them.
const steps: { label: string; Icon: LucideIcon }[] = [
  { label: "Space Planning", Icon: PencilRuler },
  { label: "3D Design", Icon: Box },
  { label: "Modular Kitchen", Icon: ChefHat },
  { label: "Wardrobes", Icon: DoorClosed },
  { label: "False Ceiling", Icon: LampCeiling },
  { label: "Painting", Icon: PaintRoller },
  { label: "Installation", Icon: Hammer },
  { label: "Handover", Icon: KeyRound },
];

/** Slow, endless strip of process words under the home hero. */
export function ProcessTicker() {
  const loop = [...steps, ...steps];
  return (
    <div className="relative overflow-hidden border-y border-ink/10 bg-white">
      <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {loop.map((s, i) => (
          <span
            key={`${s.label}-${i}`}
            aria-hidden={i >= steps.length}
            className="font-label flex shrink-0 items-center gap-2.5 py-4 pl-6 text-[0.6rem] font-medium tracking-[0.24em] whitespace-nowrap text-ink/50 uppercase sm:pl-8"
          >
            <s.Icon className="h-4 w-4 text-ink/40" strokeWidth={1.3} aria-hidden />
            {s.label}
            <span aria-hidden className="pl-4 text-ink/20 sm:pl-6">
              /
            </span>
          </span>
        ))}
      </div>
      {/* soft fade at both edges */}
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent sm:w-24" />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent sm:w-24" />
      <span aria-hidden className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink/40 sm:left-6">←</span>
      <span aria-hidden className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink/40 sm:right-6">→</span>
    </div>
  );
}
