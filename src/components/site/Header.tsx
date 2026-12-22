import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { brand } from "@/lib/site-data";
import logoFull from "@/assets/thumbs/mns-logo-full.webp";
import { useEstimate } from "./estimate-context";
import { cn } from "@/lib/utils";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { SearchButton } from "@/components/site/SearchDialog";
import { Magnetic } from "@/components/motion/in-view";

const nav = [
  { label: "Projects", to: "/gallery" },
  { label: "Services", to: "/services" },
  { label: "3D Designs", to: "/design-concepts" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

const rooms = [
  { label: "Modular Kitchens", to: "/modular-kitchens" },
  { label: "Wardrobes", to: "/wardrobes" },
  { label: "Bedrooms", to: "/bedrooms" },
  { label: "Living Rooms", to: "/living-rooms" },
  { label: "Bathrooms", to: "/bathrooms" },
  { label: "Home Office", to: "/home-office" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openEstimate } = useEstimate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useScrollLock(menuOpen);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || menuOpen
          ? "border-ink/10 bg-paper/95 shadow-[0_10px_30px_-24px_rgba(34,33,31,0.5)] backdrop-blur-md"
          : "border-transparent bg-paper",
      )}
    >
      <div className="container-x flex h-14 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link to="/" aria-label={`${brand.name} — home`} className="flex shrink-0 items-center">
          <img
            src={logoFull}
            alt={`${brand.name} — ${brand.tagline}`}
            width={480}
            height={90}
            className="h-8 w-auto max-w-[58vw] object-contain sm:h-9 lg:h-10"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative rounded-full px-3.5 py-2 text-[0.92rem] font-medium text-ink/80 transition-colors hover:text-ink xl:px-4"
              activeProps={{
                className:
                  "text-ink after:absolute after:bottom-1 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-primary",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <SearchButton />
          <a
            href={brand.phoneHref}
            className="hidden items-center gap-2 px-2 text-[0.88rem] font-semibold text-ink/80 hover:text-primary xl:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden /> {brand.phone}
          </a>
          <Magnetic className="hidden lg:inline-flex">
            <button
              type="button"
              onClick={openEstimate}
              className="ml-2 inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-5 text-[0.88rem] font-semibold text-white transition-colors hover:bg-[#984C25]"
            >
              Free Estimate <ArrowUpRight className="h-4 w-4" aria-hidden />
            </button>
          </Magnetic>
          <button
            type="button"
            className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-ink lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 top-14 bottom-0 z-40 bg-paper transition-[opacity,transform] duration-300 lg:hidden",
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <div className="container-x flex h-full flex-col overflow-y-auto pt-6 pb-28">
          <nav aria-label="Mobile" className="flex flex-col">
            <Link
              to="/"
              className="border-b border-ink/10 py-3 font-display text-[2.1rem] leading-tight text-ink"
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-primary" }}
            >
              Home
            </Link>
            {nav.map((item, i) => (
              <Link
                key={item.to}
                to={item.to}
                style={{ animationDelay: `${(i + 1) * 40}ms` }}
                className={cn(
                  "flex items-baseline justify-between border-b border-ink/10 py-3 font-display text-[2.1rem] leading-tight text-ink",
                  menuOpen && "rise-in",
                )}
                activeProps={{ className: "text-primary" }}
              >
                {item.label}
                <span className="font-sans text-[0.72rem] font-bold text-ink/60 tabular-nums">
                  0{i + 1}
                </span>
              </Link>
            ))}
          </nav>
          <p className="mt-8 text-[0.7rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            Rooms
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {rooms.map((r) => (
              <Link
                key={r.to}
                to={r.to}
                className="rounded-full border border-ink/12 px-4 py-2.5 text-center text-[0.88rem] text-ink/80"
                activeProps={{ className: "border-primary text-primary" }}
              >
                {r.label}
              </Link>
            ))}
          </div>
          <div className="mt-8 space-y-1 text-[0.95rem]">
            <a href={brand.phoneHref} className="block py-1.5 font-semibold text-ink">
              {brand.phone}
            </a>
            <a href={brand.phone2Href} className="block py-1.5 font-semibold text-ink">
              {brand.phone2}
            </a>
            <a href={`mailto:${brand.email}`} className="block py-1.5 text-muted-foreground">
              {brand.email}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
