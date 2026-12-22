import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Youtube, type LucideIcon } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { brand } from "@/lib/site-data";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { ThreadsIcon } from "@/components/site/ThreadsIcon";
import mnsMark from "@/assets/home/mns-mark.webp";

const links = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/gallery" },
  { label: "3D Designs", to: "/design-concepts" },
  { label: "About Us", to: "/about" },
  { label: "Get in Touch", to: "/contact" },
] as const;

const rooms = [
  { label: "Modular Kitchens", to: "/modular-kitchens" },
  { label: "Wardrobes", to: "/wardrobes" },
  { label: "Living Rooms", to: "/living-rooms" },
  { label: "Bedrooms", to: "/bedrooms" },
  { label: "Bathrooms", to: "/bathrooms" },
  { label: "Home Office", to: "/home-office" },
] as const;

// Website credit — opens a WhatsApp chat with the designer/developer.
const creditWhatsApp = `https://wa.me/916301989793?text=${encodeURIComponent(
  "Hi Sanju, I found you through the MNS Interiors website.",
)}`;

// MNS Interiors' official profiles (tracking parameters stripped).
const socials: { Icon: LucideIcon | ComponentType<SVGProps<SVGSVGElement>>; href: string; label: string }[] = [
  { Icon: Instagram, href: "https://www.instagram.com/mnsinteriors/", label: "MNS Interiors on Instagram" },
  { Icon: Facebook, href: "https://www.facebook.com/share/1cFAJ6NSvw/", label: "MNS Interiors on Facebook" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/mns-interiors-09a520176", label: "MNS Interiors on LinkedIn" },
  { Icon: Youtube, href: "https://www.youtube.com/@mnsinteriors", label: "MNS Interiors on YouTube" },
  { Icon: ThreadsIcon, href: "https://www.threads.com/@mnsinteriors", label: "MNS Interiors on Threads" },
];

/** Quiet, ROAR-style footer: contact line, room links, then one slim brand bar. */
export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-white">
      <div className="container-x grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-12 lg:py-12">
        <div>
          <p className="font-label text-[0.58rem] font-semibold tracking-[0.3em] text-ink/45 uppercase">Talk to us</p>
          <ul className="mt-4 space-y-2.5 text-[0.88rem] text-ink/80">
            {[
              { text: brand.phone, href: brand.phoneWa },
              { text: brand.phone2, href: brand.phone2Wa },
            ].map((n) => (
              <li key={n.text}>
                <a href={n.href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2.5 hover:text-primary" aria-label={`WhatsApp ${n.text}`}>
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" aria-hidden />
                  <span className="whitespace-nowrap">{n.text}</span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${brand.email}`} className="inline-flex items-center gap-2.5 break-all hover:text-primary">
                <Mail className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.6} aria-hidden />
                {brand.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-ink/65">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.6} aria-hidden />
              {brand.address}
            </li>
          </ul>
        </div>

        <div>
          <p className="font-label text-[0.58rem] font-semibold tracking-[0.3em] text-ink/45 uppercase">Rooms we design</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.86rem] text-ink/75">
            {rooms.map((r) => (
              <li key={r.to}>
                <Link to={r.to} className="hover:text-primary">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-label text-[0.58rem] font-semibold tracking-[0.3em] text-ink/45 uppercase">Follow the work</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink/70 transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
          <p className="mt-5 text-[0.8rem] leading-relaxed text-ink/55">
            Member of BNI, JCI and Meeting Millions Network, Visakhapatnam.
          </p>
        </div>
      </div>

      <div className="border-t border-ink/10">
        {/* Extra bottom space on small screens keeps the credit clear of the floating WhatsApp/Call buttons. */}
        <div className="container-x flex flex-col items-center gap-4 pt-6 pb-36 text-center lg:flex-row lg:justify-between lg:py-6 lg:text-left">
          <Link to="/" className="flex items-center gap-2.5" aria-label={`${brand.name} — home`}>
            <img src={mnsMark} alt="" width={480} height={334} className="h-7 w-auto" />
            <span className="font-label text-[1rem] font-semibold text-primary uppercase">MNS Interiors</span>
          </Link>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="font-label text-[0.6rem] font-medium tracking-[0.2em] text-ink/55 uppercase hover:text-primary">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col items-center gap-1.5 lg:items-end lg:pr-14">
            <p className="font-label text-[0.58rem] tracking-[0.16em] text-ink/45">© {new Date().getFullYear()} MNS Interiors. All rights reserved.</p>
            <p className="font-label text-[0.58rem] tracking-[0.16em] whitespace-nowrap text-ink/45">
              Designed &amp; developed by{" "}
              <a
                href={creditWhatsApp}
                target="_blank"
                rel="noreferrer noopener"
                className="font-semibold text-ink/70 underline-offset-2 transition-colors hover:text-primary hover:underline"
              >
                Sanju Mutchakarla
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
