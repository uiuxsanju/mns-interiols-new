import { useEffect, useRef, useState } from "react";

/**
 * A thin hand-drawn style line that "draws itself" once it scrolls into view —
 * the connecting strokes that run behind the founders and work sections.
 */
export function DrawLine({
  d,
  viewBox = "0 0 1000 200",
  className = "",
  delay = 0,
  duration = 2200,
}: {
  d: string;
  viewBox?: string;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg ref={ref} viewBox={viewBox} preserveAspectRatio="none" fill="none" aria-hidden className={className}>
      <path
        d={d}
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        style={{
          strokeDasharray: 1,
          strokeDashoffset: drawn ? 0 : 1,
          transition: `stroke-dashoffset ${duration}ms cubic-bezier(0.65, 0, 0.35, 1) ${delay}ms`,
        }}
      />
    </svg>
  );
}
