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

const WORD = "MNS INTERIORS";

/**
 * Brief brand curtain on first load (about 1.7s). It hides itself with CSS
 * alone, so the page is never stuck behind it even if scripts are slow.
 */
export function IntroLoader({ active }: { active: boolean }) {
  const [show, setShow] = useState(active);

  useEffect(() => {
    if (!active) return;
    const t = window.setTimeout(() => setShow(false), 1800);
    return () => window.clearTimeout(t);
  }, [active]);

  if (!show) return null;

  return (
    <div aria-hidden className="mns-intro fixed inset-0 z-[200] grid place-items-center bg-[#7A2F15]">
      <p className="font-label flex text-[1rem] font-medium tracking-[0.42em] text-white/85 uppercase sm:text-[1.25rem]">
        {WORD.split("").map((ch, i) => (
          <span
            key={i}
            className="mns-intro-letter"
            style={{ animationDelay: `${i * 45}ms`, color: i < 3 ? "#F59A3C" : undefined }}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </p>
    </div>
  );
}
