import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Minus, Phone, Plus } from "lucide-react";
import bniLogo from "@/assets/memberships/bni.png";
import jciLogo from "@/assets/memberships/jci.png";
import mmnLogo from "@/assets/memberships/mmn.png";
import { brand, faqs } from "@/lib/site-data";
import { EstimateForm } from "@/components/site/EstimateForm";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { InView, Kicker, LineReveal } from "@/components/motion/in-view";
import { cn } from "@/lib/utils";

const memberships = [
  {
    name: "Business Network International",
    short: "BNI",
    logo: bniLogo,
    text: "A global networking organisation helping businesses grow together through meaningful relationships.",
  },
  {
    name: "Junior Chamber International",
    short: "JCI",
    logo: jciLogo,
    text: "A worldwide federation of young leaders and active citizens creating positive impact in their communities.",
  },
  {
    name: "Meeting Millions Network",
    short: "MMN",
    logo: mmnLogo,
    text: "A business community to create opportunities, share ideas and achieve success together.",
  },
];

export function MembershipsBand() {
  return (
    <section
      id="memberships"
      aria-labelledby="memberships-title"
      className="border-y border-ink/10 bg-white"
    >
      <div className="container-x grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-16">
        <div className="lg:col-span-3">
          <Kicker>Professional memberships</Kicker>
          <h2 id="memberships-title" className="mt-4 text-[1.9rem] leading-tight">
            Proud members of
          </h2>
        </div>
        <ul className="grid gap-8 sm:grid-cols-3 lg:col-span-9">
          {memberships.map((m, i) => (
            <InView as="li" key={m.short} className="fade-up flex items-start gap-4" delay={i * 90}>
              <span className="grid h-16 w-20 shrink-0 place-items-center rounded-[3px] border border-ink/10 bg-paper p-2">
                <img
                  src={m.logo}
                  alt={`${m.name} logo`}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </span>
              <span>
                <span className="block text-[0.92rem] font-semibold text-ink">{m.name}</span>
                <span className="mt-1 block text-[0.82rem] leading-relaxed text-muted-foreground">
                  {m.text}
                </span>
              </span>
            </InView>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="pad-y scroll-mt-16 bg-paper">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Kicker>Frequently asked questions</Kicker>
          <LineReveal lines={["Questions,", "answered plainly."]} className="mt-5 text-h2" />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-muted-foreground">
            Something else on your mind? Call or WhatsApp{" "}
            <a
              href={brand.phoneHref}
              className="font-semibold whitespace-nowrap text-ink underline decoration-primary/50 underline-offset-4 hover:text-primary"
            >
              {brand.phone}
            </a>
            .
          </p>
        </div>
        <ul className="border-t border-ink/10 lg:col-span-7 lg:col-start-6">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <li key={f.q} className="border-b border-ink/10">
                <h3 className="font-sans text-base">
                  <button
                    type="button"
                    onClick={() => setOpen(on ? null : i)}
                    aria-expanded={on}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left sm:py-6"
                  >
                    <span
                      className={cn(
                        "font-display text-[1.4rem] leading-snug transition-colors sm:text-[1.65rem]",
                        on ? "text-ink" : "text-ink/80",
                      )}
                    >
                      {f.q}
                    </span>
                    <span
                      className={cn(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors",
                        on ? "border-primary bg-primary text-white" : "border-ink/20 text-ink",
                      )}
                    >
                      {on ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-500 ease-out",
                    on ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-[0.98rem] leading-relaxed text-muted-foreground">
                      {f.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Free estimate form plus every way to reach the studio. */
export function EstimateContact() {
  return (
    <section id="estimate" className="pad-y scroll-mt-16 bg-walnut text-white">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Kicker light>Free estimate &amp; consultation</Kicker>
          <LineReveal
            lines={["Let’s plan", "your home."]}
            className="mt-5 text-h2 [&_*]:text-white"
          />
          <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-white/75">
            Tell us about your home and budget. Your estimate is itemised line by line before
            anything is booked, and a design consultant replies the same day.
          </p>

          <ul className="mt-10 space-y-6">
            <li className="flex gap-4">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-[#E2B48F]" aria-hidden />
              <div>
                <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-white/55 uppercase">
                  Call or WhatsApp
                </p>
                <div className="mt-1 space-y-1 text-[1.05rem]">
                  <a href={brand.phoneHref} className="block hover:text-[#E2B48F]">
                    {brand.phone}
                  </a>
                  <a href={brand.phone2Href} className="block hover:text-[#E2B48F]">
                    {brand.phone2}
                  </a>
                </div>
              </div>
            </li>
            <li className="flex gap-4">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-[#E2B48F]" aria-hidden />
              <div>
                <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-white/55 uppercase">
                  Email
                </p>
                <div className="mt-1 text-[1.05rem]">
                  <a href={`mailto:${brand.email}`} className="break-all hover:text-[#E2B48F]">
                    {brand.email}
                  </a>
                </div>
              </div>
            </li>
            <li className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#E2B48F]" aria-hidden />
              <div>
                <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-white/55 uppercase">
                  Studio
                </p>
                <div className="mt-1 text-[1.05rem]">{brand.address}</div>
              </div>
            </li>
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={brand.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-[0.92rem] font-semibold text-ink transition-colors hover:bg-[#E2B48F]"
            >
              <WhatsAppIcon className="h-4 w-4" aria-hidden /> WhatsApp us
            </a>
            <Link
              to="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-5 text-[0.92rem] font-semibold text-white transition-colors hover:border-white"
            >
              Visit the studio <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-[4px] bg-paper p-6 text-ink shadow-[0_40px_80px_-50px_rgba(0,0,0,0.8)] sm:p-9">
            <h3 className="text-[1.9rem] leading-tight">Get your free estimate</h3>
            <p className="mt-2 text-[0.9rem] text-muted-foreground">
              Takes a minute. Sent to us on WhatsApp with your details filled in.
            </p>
            <div className="mt-6">
              <EstimateForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
