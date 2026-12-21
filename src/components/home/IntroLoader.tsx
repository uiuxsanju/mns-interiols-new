import { useEffect, useState } from "react";

// Plays on the first page load only; going back to Home inside the site skips it.
let played = false;

/** True on the first render of a page load (server render included). */
export function useFirstVisit() {
  const [first] = useState(() => typeof window === "undefined" || !played);
  useEffect(() => {
    played = true;
  }, []);
  return first;
}

// The MNS mark redrawn as vector bars (traced from the logo file) so each bar
// can fly in on its own. Order = the order they appear.
const bars = [
  { fill: "#AAABAC", from: "-650px, 650px", points: "1108,1696 1407,1696 316,2832 0,2832" },
  { fill: "#AAABAC", from: "-650px, 650px", points: "1667,1592 1966,1592 766,2832 450,2832" },
  { fill: "#0B76FB", from: "-1000px, 0px", points: "1175,2546 2724,2546 2516,2753 975,2753" },
  { fill: "#0B76FB", from: "-1000px, 0px", points: "1508,2221 3191,2221 2991,2432 1292,2432" },
  { fill: "#FA930B", from: "-550px, -750px", points: "1408,833 1716,833 2882,2057 2590,2057" },
  { fill: "#FA930B", from: "-550px, -750px", points: "1967,942 2249,942 3341,2057 3050,2057" },
];

const WORD = "MNS INTERIORS";

/**
 * Opening curtain on first load: the MNS logo builds itself bar by bar, the
 * name types in under it, then the sheet lifts away (about 2.4s in all). It
 * leaves with CSS alone, so the page is never stuck behind it.
 */
export function IntroLoader({ active }: { active: boolean }) {
  const [show, setShow] = useState(active);

  useEffect(() => {
    if (!active) return;
    const t = window.setTimeout(() => setShow(false), 2600);
    return () => window.clearTimeout(t);
  }, [active]);

  if (!show) return null;

  return (
    <div aria-hidden className="mns-intro bg-blueprint fixed inset-0 z-[200] grid place-items-center">
      <div className="flex flex-col items-center">
        <svg viewBox="-40 780 3440 2100" className="h-24 w-auto overflow-visible sm:h-32">
          {bars.map((b, i) => (
            <polygon
              key={i}
              points={b.points}
              fill={b.fill}
              className="mns-intro-bar"
              style={{ animationDelay: `${120 + i * 110}ms`, ["--from" as string]: `translate(${b.from})` }}
            />
          ))}
        </svg>
        <p className="font-label mt-6 flex text-[1.35rem] leading-none font-semibold tracking-[0.12em] text-primary uppercase sm:text-[1.9rem]">
          {WORD.split("").map((ch, i) => (
            <span key={i} className="mns-intro-letter" style={{ animationDelay: `${820 + i * 40}ms` }}>
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </p>
        <p
          className="mns-intro-letter font-label mt-3 text-[0.62rem] font-medium tracking-[0.5em] text-ink/55 uppercase sm:text-[0.7rem]"
          style={{ animationDelay: "1350ms" }}
        >
          Make Nice Space
        </p>
      </div>
    </div>
  );
}
