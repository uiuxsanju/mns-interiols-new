import { useEffect, useRef, useState, type PointerEvent } from "react";
import roomStill from "@/assets/home/room-3d-still.webp";
import type { RoomScene } from "./room-scene";
import type { Finishes } from "./room-finishes";

const labels: Record<string, { text: string; side: "left" | "right"; dx: number; dy: number }> = {
  ceiling: { text: "False ceiling", side: "left", dx: -64, dy: -30 },
  display: { text: "Display unit", side: "left", dx: -128, dy: 10 },
  tv: { text: "TV unit", side: "right", dx: 36, dy: -64 },
  sofa: { text: "Modular sofa", side: "left", dx: -96, dy: 34 },
};

/**
 * The hero's 3D design: a living room built in real 3D that draws itself as a
 * sketch, fills in with colour, then slowly turns. Drag to turn it yourself.
 * three.js is loaded only in the browser, after the page is up; until then
 * (or if WebGL is missing) a still of the same room is shown.
 */
export function Room3D({
  delay = 600,
  finishes,
  showLabels = true,
}: {
  delay?: number;
  finishes?: Finishes | undefined;
  /** Drafting call-outs on the room; the designer turns them off. */
  showLabels?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<RoomScene | null>(null);
  const labelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const dragFrom = useRef<{ x: number; base: number } | null>(null);
  const [live, setLive] = useState(false);
  const finishesRef = useRef(finishes);
  finishesRef.current = finishes;

  useEffect(() => {
    let cancelled = false;
    let ro: ResizeObserver | null = null;
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const probe = document.createElement("canvas");
      if (!probe.getContext("webgl2") && !probe.getContext("webgl")) return;
    } catch {
      return;
    }
    import("./room-scene").then(({ createRoomScene }) => {
      if (cancelled) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const s = createRoomScene(canvas, { reducedMotion: reduced, introDelay: delay });
      sceneRef.current = s;
      if (finishesRef.current) s.setFinishes(finishesRef.current);
      setLive(true);
      ro = new ResizeObserver(() => s.resize());
      ro.observe(canvas);
      s.onFrame(() => {
        for (const a of s.anchors()) {
          const el = labelRefs.current[a.id];
          if (el) el.style.transform = `translate(${a.x * canvas.clientWidth}px, ${a.y * canvas.clientHeight}px)`;
        }
      });
    });
    return () => {
      cancelled = true;
      ro?.disconnect();
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [delay]);

  useEffect(() => {
    if (finishes) sceneRef.current?.setFinishes(finishes);
  }, [finishes]);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!sceneRef.current) return;
    dragFrom.current = { x: e.clientX, base: 0 };
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragFrom.current || !sceneRef.current) return;
    const w = wrapRef.current?.clientWidth || 600;
    sceneRef.current.setDrag(((e.clientX - dragFrom.current.x) / w) * 120);
  };
  const onUp = () => {
    dragFrom.current = null;
    sceneRef.current?.setDrag(null);
  };

  return (
    <div
      ref={wrapRef}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      className="relative aspect-[4/3] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      role="img"
      aria-label="3D design of a living room by MNS Interiors — false ceiling with cove lighting, walnut and marble TV unit, backlit display unit and an L-shaped sofa"
    >
      <img
        src={roomStill}
        alt=""
        width={1200}
        height={900}
        draggable={false}
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 hidden transition-opacity duration-700 ${showLabels ? "sm:block" : ""} ${live ? "opacity-100" : "opacity-0"}`}
      >
        {Object.entries(labels).map(([id, l]) => (
          <div key={id} ref={(el) => void (labelRefs.current[id] = el)} className="absolute top-0 left-0 will-change-transform">
            <span
              className="absolute top-0 left-0 block h-px origin-left bg-ink/40"
              style={{ width: Math.hypot(l.dx, l.dy), transform: `rotate(${Math.atan2(l.dy, l.dx)}rad)` }}
            />
            <span className="absolute -top-[4px] -left-[4px] block h-2 w-2 rounded-full border-[1.5px] border-primary bg-[#FAF8F5]" />
            <span
              className="font-label absolute text-[0.55rem] font-semibold tracking-[0.24em] whitespace-nowrap text-ink/60 uppercase"
              style={{
                left: l.dx + (l.side === "right" ? 6 : -6),
                top: l.dy,
                transform: `translate(${l.side === "right" ? "0" : "-100%"}, -50%)`,
              }}
            >
              {l.text}
            </span>
          </div>
        ))}
      </div>

      <p
        aria-hidden
        className="font-label pointer-events-none absolute bottom-[4%] left-[6%] text-[0.55rem] tracking-[0.26em] text-ink/40 uppercase"
      >
        3D design · living room
      </p>
      <p
        aria-hidden
        className="font-label pointer-events-none absolute right-[4%] bottom-[4%] hidden text-[0.55rem] tracking-[0.26em] text-ink/40 uppercase sm:block"
      >
        Drag to turn
      </p>
    </div>
  );
}
