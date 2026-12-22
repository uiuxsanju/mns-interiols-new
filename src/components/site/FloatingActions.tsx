import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { brand } from "@/lib/site-data";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { useEstimate } from "./estimate-context";

/**
 * Phones: one sticky bar at the bottom (Call · WhatsApp · Free Estimate) —
 * nothing floats over the content. Desktop: a single WhatsApp button.
 */
export function FloatingActions() {
  const { openEstimate } = useEstimate();
  // Desktop button appears once the first screen has scrolled away, so it never sits on the hero controls.
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.75);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
        <div className="grid grid-cols-[1fr_1.12fr_1.3fr] gap-2 px-3 py-2.5 max-[370px]:[&_a]:text-[0.8rem] max-[370px]:[&_button]:text-[0.8rem]">
          <a
            href={brand.phoneHref}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ink/15 text-[0.88rem] font-semibold text-ink"
          >
            <Phone className="h-4 w-4" aria-hidden /> Call
          </a>
          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ink/15 text-[0.88rem] font-semibold text-ink"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#1F7A47]" aria-hidden /> WhatsApp
          </a>
          <button
            type="button"
            onClick={openEstimate}
            className="inline-flex h-11 items-center justify-center rounded-full bg-primary text-[0.88rem] font-semibold text-white"
          >
            Free Estimate
          </button>
        </div>
      </div>
      <a
        href={brand.whatsapp}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Chat on WhatsApp"
        className={`fixed right-7 bottom-7 z-40 hidden h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-lift transition-[opacity,transform] duration-300 hover:scale-105 motion-reduce:transition-none lg:grid ${show ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
      >
        <WhatsAppIcon className="h-6 w-6" aria-hidden />
      </a>
    </>
  );
}
