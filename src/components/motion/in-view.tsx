import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type PointerEvent,
} from "react";
import { cn } from "@/lib/utils";
import { srcSetOf } from "@/lib/img";

/** True once the element has scrolled into view (and stays true). */
export function useInView<T extends Element>(rootMargin = "0px 0px -8% 0px") {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting || e.boundingClientRect.top < 0)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin, threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, rootMargin]);
  return { ref, inView };
}

/** Wrapper that adds `is-in` when it enters the viewport (pairs with .fade-up / .mask-reveal / .line-reveal). */
export function InView({
  as: Tag = "div",
  className,
  delay = 0,
  children,
  style,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  delay?: number;
  children?: ReactNode;
  style?: CSSProperties;
  id?: string;
}) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={cn(className, inView && "is-in")}
      style={delay ? { ...style, transitionDelay: `${delay}ms` } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Heading whose lines rise out of their baseline, one after another. */
export function LineReveal({
  as: Tag = "h2",
  lines,
  className,
  stagger = 110,
  id,
}: {
  as?: ElementType;
  lines: ReactNode[];
  className?: string;
  stagger?: number;
  id?: string;
}) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag ref={ref} id={id} className={cn("line-reveal", className, inView && "is-in")}>
      {lines.map((l, i) => (
        <span key={i}>
          <span style={{ transitionDelay: `${i * stagger}ms` }}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

/** Picture revealed by a lifting curtain, settling from a slight zoom. */
export function MaskImage({
  src,
  srcSet,
  sizes,
  alt,
  className,
  imgClassName,
  width,
  height,
  delay = 0,
  eager = false,
  imgStyle,
}: {
  imgStyle?: CSSProperties;
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  delay?: number;
  eager?: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("mask-reveal overflow-hidden", className, inView && "is-in")}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      <img
        src={src}
        srcSet={srcSet ?? srcSetOf(src)}
        sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : undefined}
        style={imgStyle}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </div>
  );
}

/**
 * Small magnetic pull toward the pointer (fine pointers only, never with
 * reduced motion). Wraps a single button or link.
 */
export function Magnetic({
  children,
  className,
  strength = 0.28,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const enabled = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const move = (e: PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el || !enabled()) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * strength;
    const dy = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${Math.max(-10, Math.min(10, dx))}px, ${Math.max(-8, Math.min(8, dy))}px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <span
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={cn("inline-flex transition-transform duration-300 ease-out", className)}
    >
      {children}
    </span>
  );
}

/** Kicker label with the three material chips. */
export function Kicker({
  children,
  className,
  light = false,
}: {
  children: ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <p className={cn("kicker", light && "text-white/70", className)}>
      <span aria-hidden className="flex -space-x-1">
        <span
          className={cn(
            "h-2.5 w-2.5 rounded-full ring-2",
            light ? "bg-[#7A5A4A] ring-walnut" : "bg-walnut ring-paper",
          )}
        />
        <span
          className={cn(
            "h-2.5 w-2.5 rounded-full bg-taupe ring-2",
            light ? "ring-walnut" : "ring-paper",
          )}
        />
        <span
          className={cn(
            "h-2.5 w-2.5 rounded-full bg-primary ring-2",
            light ? "ring-walnut" : "ring-paper",
          )}
        />
      </span>
      {children}
    </p>
  );
}
