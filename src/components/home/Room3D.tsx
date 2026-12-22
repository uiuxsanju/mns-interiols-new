import { useEffect, useRef, useState, type PointerEvent } from "react";
import roomStill from "@/assets/home/room-3d-still.webp";
import type { RoomScene, RoomView } from "./room-scene";
import type { Finishes } from "./room-finishes";
import { cn } from "@/lib/utils";

const labels: Record<string, { text: string; side: "left" | "right"; dx: number; dy: number }> = {
  ceiling: { text: "False ceiling", side: "left", dx: -64, dy: -30 },
  display: { text: "Display unit", side: "left", dx: -128, dy: 10 },
  tv: { text: "TV unit", side: "right", dx: 36, dy: -64 },
  sofa: { text: "Modular sofa", side: "left", dx: -96, dy: 34 },
};

// Call-outs drawn on the top-down floor plan.
const planLabels: Record<string, string> = {
  "plan-width": "6.0 m",
  "plan-depth": "5.0 m",
  "plan-tv": "TV wall",
  "plan-display": "Display unit",
  "plan-window": "Window",
  "plan-sofa": "L-sofa",
  "plan-table": "Coffee table",
};

/**
 * A living room built in real 3D. It can be shown as a top-down floor plan
 * (line drawing) or as the furnished model, which the visitor can drag to turn.
 * three.js loads only in the browser; until then (or without WebGL) a still
 * of the same room is shown.
 */
export function Room3D({
  delay = 600,
  finishes,
  showLabels = true,
  view = "model",
  className,
}: {
  delay?: number;
  finishes?: Finishes | undefined;
  /** Drafting call-outs on the model view. */
  showLabels?: boolean;
  view?: RoomView;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<RoomScene | null>(null);
  const labelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const dragFrom = useRef<{ x: number } | null>(null);
  const [live, setLive] = useState(false);
  const finishesRef = useRef(finishes);
  finishesRef.current = finishes;
  const viewRef = useRef(view);
  viewRef.current = view;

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
    // three.js is only fetched when the room is about to scroll into view.
    const start = () =>
      import("./room-scene").then(({ createRoomScene }) => {
        if (cancelled) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const s = createRoomScene(canvas, {
          reducedMotion: reduced,
          introDelay: delay,
          initialView: viewRef.current,
        });
        sceneRef.current = s;
        if (finishesRef.current) s.setFinishes(finishesRef.current);
        setLive(true);
        ro = new ResizeObserver(() => s.resize());
        ro.observe(canvas);
        s.onFrame(() => {
          for (const a of s.anchors()) {
            const el = labelRefs.current[a.id];
            if (el)
              el.style.transform = `translate(${a.x * canvas.clientWidth}px, ${a.y * canvas.clientHeight}px)`;
          }
        });
      });
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === "undefined") void start();
    else {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io?.disconnect();
            void start();
          }
        },
        { rootMargin: "600px 0px" },
      );
      io.observe(canvas);
    }
    return () => {
      cancelled = true;
      io?.disconnect();
      ro?.disconnect();
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [delay]);

  useEffect(() => {
    if (finishes) sceneRef.current?.setFinishes(finishes);
  }, [finishes]);

  useEffect(() => {
    sceneRef.current?.setView(view);
  }, [view, live]);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!sceneRef.current || view === "plan") return;
    dragFrom.current = { x: e.clientX };
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragFrom.current || !sceneRef.current) return;
    const w = wrapRef.current?.clientWidth || 600;
    sceneRef.current.setDrag(((e.clientX - dragFrom.current.x) / w) * 160);
  };
  const onUp = () => {
    dragFrom.current = null;
    sceneRef.current?.setDrag(null);
  };

  const isPlan = view === "plan";

  return (
    <div
      ref={wrapRef}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      className={cn(
        "relative aspect-[4/3] w-full touch-pan-y select-none",
        isPlan ? "cursor-default" : "cursor-grab active:cursor-grabbing",
        className,
      )}
      role="img"
      aria-label={
        isPlan
          ? "Floor plan of a 6 by 5 metre living room: TV wall, display unit, window, L-shaped sofa and coffee table"
          : "3D design of a living room by MNS Interiors — false ceiling with cove lighting, walnut and marble TV unit, backlit display unit and an L-shaped sofa"
      }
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

      {/* model call-outs */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 hidden transition-opacity duration-500",
          showLabels && "sm:block",
          live && !isPlan ? "opacity-100" : "opacity-0",
        )}
      >
        {Object.entries(labels).map(([id, l]) => (
          <div
            key={id}
            ref={(el) => void (labelRefs.current[id] = el)}
            className="absolute top-0 left-0 will-change-transform"
          >
            <span
              className="absolute top-0 left-0 block h-px origin-left bg-ink/40"
              style={{
                width: Math.hypot(l.dx, l.dy),
                transform: `rotate(${Math.atan2(l.dy, l.dx)}rad)`,
              }}
            />
            <span className="absolute -top-[4px] -left-[4px] block h-2 w-2 rounded-full border-[1.5px] border-primary bg-paper" />
            <span
              className="absolute text-[0.62rem] font-semibold tracking-[0.14em] whitespace-nowrap text-ink/65 uppercase"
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

      {/* plan call-outs */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-500",
          live && isPlan ? "opacity-100 delay-300" : "opacity-0",
        )}
      >
        {Object.entries(planLabels).map(([id, text]) => (
          <div
            key={id}
            ref={(el) => void (labelRefs.current[id] = el)}
            className="absolute top-0 left-0 will-change-transform"
          >
            <span
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap",
                id === "plan-width" || id === "plan-depth"
                  ? "rounded-full bg-paper px-2 py-0.5 text-[0.7rem] font-semibold text-primary tabular-nums"
                  : "text-[0.6rem] font-semibold tracking-[0.12em] text-ink/70 uppercase sm:text-[0.66rem]",
                id === "plan-depth" && "-rotate-90",
              )}
            >
              {text}
            </span>
          </div>
        ))}
      </div>

      <p
        aria-hidden
        className="pointer-events-none absolute right-[4%] bottom-[4%] text-[0.62rem] font-semibold tracking-[0.14em] text-ink/65 uppercase"
      >
        {isPlan ? "Floor plan · not to scale" : "Drag to turn"}
      </p>
    </div>
  );
}
