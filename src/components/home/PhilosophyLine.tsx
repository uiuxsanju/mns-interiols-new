import { useEffect, useRef, useState } from "react";

const LINE = "Make nice space — rooms that work as beautifully as they look.";

/** "Our philosophy" — one line that types itself out when it scrolls into view. */
export function PhilosophyLine() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [n, setN] = useState(LINE.length);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let timer = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        let i = 0;
        timer = window.setInterval(() => {
          i += 1;
          setN(i);
          if (i >= LINE.length) window.clearInterval(timer);
        }, 38);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section className="bg-white py-14 text-center sm:py-20">
      <div className="container-x">
        <span aria-hidden className="mx-auto block h-px w-8 bg-primary/60" />
        <p className="font-label mt-4 text-[0.56rem] font-medium tracking-[0.4em] text-ink/40 uppercase">Our philosophy</p>
        <p ref={ref} className="font-quote mx-auto mt-4 min-h-[2.6em] max-w-3xl text-[1.6rem] leading-snug text-ink/85 sm:min-h-[1.4em] sm:text-[2.1rem]">
          <span className="sr-only">{LINE}</span>
          <span aria-hidden>
            {LINE.slice(0, n)}
            <span className={`ml-0.5 inline-block w-px bg-primary align-middle ${n < LINE.length ? "h-[0.9em] animate-pulse" : "h-0"}`} />
          </span>
        </p>
      </div>
    </section>
  );
}
