import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { brand } from "@/lib/site-data";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { ThreadsIcon } from "@/components/site/ThreadsIcon";

const links = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/gallery" },
  { label: "Services", to: "/services" },
  { label: "3D Designs", to: "/design-concepts" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

const rooms = [
  { label: "Modular Kitchens", to: "/modular-kitchens" },
  { label: "Wardrobes", to: "/wardrobes" },
  { label: "Living Rooms", to: "/living-rooms" },
  { label: "Bedrooms", to: "/bedrooms" },
  { label: "Bathrooms", to: "/bathrooms" },
  { label: "Home Office", to: "/home-office" },
] as const;

// MNS Interiors' official profiles (tracking parameters stripped).
const socials: {
  Icon: LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;
  href: string;
  label: string;
}[] = [
  {
    Icon: Instagram,
    href: "https://www.instagram.com/mnsinteriors/",
    label: "MNS Interiors on Instagram",
  },
  {
    Icon: Facebook,
    href: "https://www.facebook.com/share/1cFAJ6NSvw/",
    label: "MNS Interiors on Facebook",
  },
  {
    Icon: Linkedin,
    href: "https://www.linkedin.com/in/mns-interiors-09a520176",
    label: "MNS Interiors on LinkedIn",
  },
  {
    Icon: Youtube,
    href: "https://www.youtube.com/@mnsinteriors",
    label: "MNS Interiors on YouTube",
  },
  {
    Icon: ThreadsIcon,
    href: "https://www.threads.com/@mnsinteriors",
    label: "MNS Interiors on Threads",
  },
];

/** Closing footer: tagline, studio details, links and socials on deep ink. */
export function Footer() {
  return (
    <footer className="bg-ink pb-20 text-white lg:pb-0">
      <div className="container-x pt-16 pb-12 lg:pt-24">
        <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-12 lg:items-end">
          <p className="font-display text-[clamp(3rem,2rem+5vw,7rem)] leading-[0.95] text-white lg:col-span-8">
            Make Nice <em className="text-[#E2B48F]">Space.</em>
          </p>
          <p className="max-w-sm text-[0.95rem] leading-relaxed text-white/60 lg:col-span-4">
            MNS Interiors — interior design, our own manufacturing and installation for homes and
            businesses across Visakhapatnam and North Andhra Pradesh.
          </p>
        </div>

        <div className="grid gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-white/45 uppercase">
              Studio
            </p>
            <ul className="mt-4 space-y-3 text-[0.95rem] text-white/85">
              {[
                { text: brand.phone, href: brand.phoneWa },
                { text: brand.phone2, href: brand.phone2Wa },
              ].map((n) => (
                <li key={n.text}>
                  <a
                    href={n.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2.5 hover:text-[#E2B48F]"
                    aria-label={`WhatsApp ${n.text}`}
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#5BD08A]" aria-hidden />
                    <span className="whitespace-nowrap">{n.text}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="inline-flex items-center gap-2.5 break-all hover:text-[#E2B48F]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#E2B48F]" strokeWidth={1.6} aria-hidden />
                  {brand.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/65">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E2B48F]"
                  strokeWidth={1.6}
                  aria-hidden
                />
                {brand.address}
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-white/45 uppercase">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem] text-white/80">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-[#E2B48F]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-white/45 uppercase">
              Rooms we design
            </p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem] text-white/80">
              {rooms.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="hover:text-[#E2B48F]">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-white/45 uppercase">
              Follow the work
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-[#E2B48F] hover:text-[#E2B48F]"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
            <p className="mt-5 text-[0.85rem] leading-relaxed text-white/50">
              Member of BNI, JCI and Meeting Millions Network.
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-[0.8rem] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MNS Interiors · Make Nice Space</p>
          <p>Visakhapatnam, Andhra Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
