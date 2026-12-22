import { useEffect, useRef, useState, type PointerEvent } from "react";
// MNS 4K living-room render (and its pencil version), in two widths for phones and desktops.
import render3d from "@/assets/home/hero-living-3d-1600.webp";
import render3dSm from "@/assets/home/hero-living-3d-960.webp";
import renderSketch from "@/assets/home/hero-living-sketch-1600.webp";
import renderSketchSm from "@/assets/home/hero-living-sketch-960.webp";

const SIZES = "(min-width: 1024px) 58vw, 100vw";

// Drafting call-outs pinned to parts of the 3D render (positions in %).
const notes = [
  { label: "False ceiling", x: 46, y: 12, side: "right" },
  { label: "Wall mural", x: 13, y: 30, side: "right" },
  { label: "Marble TV unit", x: 71, y: 58, side: "left" },
  { label: "Wall panelling", x: 86, y: 24, side: "left" },
  { label: "Sofa & rug", x: 30, y: 74, side: "right" },
] as const;

const INTRO_STOP = 46; // the 3D render covers everything right of this %

/**
 * One of MNS's own 3D designs that "renders" out of its line drawing, floating
 * on drafting paper with call-outs. Move the pointer (or drag on touch) to
 * sweep between sketch and 3D; it sways gently in 3D when left alone.
 */
export function SketchTo3D({ delay = 700 }: { delay?: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [pos, setPos] = useState(100);
  const [tilt, setTilt] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPos(INTRO_STOP);
      return;
    }
    let raf = 0;
    const start = performance.now() + delay;
    const dur = 1900;
    const tick = (now: number) => {
      if (touched.current) return;
      const k = Math.min(1, Math.max(0, (now - start) / dur));
      const e = 1 - Math.pow(1 - k, 3);
      setPos(100 - e * (100 - INTRO_STOP));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [delay]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    if (e.pointerType === "mouse" || e.buttons) {
      touched.current = true;
      setPos(Math.min(100, Math.max(0, px * 100)));
    }
    if (e.pointerType === "mouse") setTilt({ x: (0.5 - py) * 6, y: (px - 0.5) * 8 });
  };

  return (
    <div className="relative">
      <div
        ref={wrapRef}
        onPointerMove={onMove}
        onPointerDown={onMove}
        onPointerLeave={() => setTilt(null)}
        className="relative aspect-[16/9] w-full cursor-ew-resize touch-pan-y select-none [perspective:1400px]"
      >
        <div
          className={`absolute inset-0 transition-transform duration-500 ease-out [transform-style:preserve-3d] ${tilt ? "" : "mns-sway"}`}
          style={tilt ? { transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` } : undefined}
        >
          <div className="mns-soft-edge absolute inset-0">
            <img
              src={renderSketch}
              srcSet={`${renderSketchSm} 960w, ${renderSketch} 1600w`}
              sizes={SIZES}
              alt=""
              width={1600}
              height={900}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <img
              src={render3d}
              srcSet={`${render3dSm} 960w, ${render3d} 1600w`}
              sizes={SIZES}
              alt="3D design of a living room by MNS Interiors in Visakhapatnam — marble TV wall with walnut panelling, cove false ceiling, forest wall mural and L-shaped sofa"
              width={1600}
              height={900}
              draggable={false}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
            />
            <span
              aria-hidden
              className="absolute inset-y-[8%] w-px bg-primary/70"
              style={{ left: `${pos}%`, opacity: pos > 98 || pos < 2 ? 0 : 1 }}
            />
          </div>

          {notes.map((n) => (
            <span
              key={n.label}
              aria-hidden
              className="font-label pointer-events-none absolute hidden items-center gap-1.5 text-[0.55rem] font-semibold tracking-[0.22em] whitespace-nowrap text-ink/70 uppercase sm:flex"
              style={{
                left: `${n.x}%`,
                top: `${n.y}%`,
                transform: `translate(${n.side === "left" ? "calc(-100% + 4px)" : "-4px"}, -50%) translateZ(30px)`,
                flexDirection: n.side === "left" ? "row-reverse" : "row",
              }}
            >
              <span className="h-2 w-2 shrink-0 rounded-full border-2 border-primary bg-[#FAF8F5]" />
              <span className="h-px w-5 bg-ink/40" />
              <span className="rounded-full bg-[#FAF8F5]/90 px-2 py-0.5 shadow-[0_1px_6px_rgba(44,37,33,0.12)]">{n.label}</span>
            </span>
          ))}
        </div>

        <span className="font-label absolute top-[8%] left-[9%] rounded-full border border-ink/15 bg-white/80 px-2.5 py-1 text-[0.55rem] font-semibold tracking-[0.22em] text-ink/70 uppercase backdrop-blur-sm">
          3D Design
        </span>
      </div>
      <p className="font-label mt-1 text-center text-[0.58rem] tracking-[0.26em] text-ink/40 uppercase">
        From sketch to 3D · slide across to explore
      </p>
    </div>
  );
}
