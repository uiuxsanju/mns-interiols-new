import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { useEstimate } from "@/components/site/estimate-context";
import { brand } from "@/lib/site-data";
import bniLogo from "@/assets/memberships/bni.png";
import jciLogo from "@/assets/memberships/jci.png";
import mmnLogo from "@/assets/memberships/mmn.png";

const logos = [
  { src: bniLogo, alt: "BNI" },
  { src: jciLogo, alt: "JCI" },
  { src: mmnLogo, alt: "Meeting Millions" },
];

/** Closing band before the footer: the brand line, two ways to start, memberships. */
export function PhilosophyBand() {
  const { openEstimate } = useEstimate();
  return (
    <section className="border-t border-ink/10 bg-[#FAF8F5] py-16 text-center sm:py-20">
      <Reveal className="container-x">
        <p className="font-label text-[0.62rem] font-semibold tracking-[0.32em] text-primary uppercase">Our philosophy</p>
        <h2 className="font-quote mx-auto mt-4 max-w-3xl text-[2.6rem] leading-[1.05] text-ink sm:text-[3.6rem] lg:text-[4.2rem]">
          Make nice <span className="italic text-primary">space.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[0.95rem] leading-relaxed text-ink/65">
          Consultation, designing and execution under one roof — every home planned around the people who live in it.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={openEstimate} className="h-12 rounded-full px-7">
            Get Free Estimate
          </Button>
          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/20 bg-white px-6 text-[0.92rem] font-medium text-ink transition-colors hover:border-primary hover:text-primary"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp us
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          <span className="font-label text-[0.58rem] font-semibold tracking-[0.3em] text-ink/40 uppercase">Proud member</span>
          {logos.map((l) => (
            <img
              key={l.alt}
              src={l.src}
              alt={`${l.alt} logo`}
              loading="lazy"
              className="h-8 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 sm:h-10"
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
