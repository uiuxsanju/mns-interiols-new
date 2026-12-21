import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/site-data";
import logoFull from "@/assets/mns-logo-full.webp";
import { useEstimate } from "./estimate-context";
import { cn } from "@/lib/utils";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { SearchButton } from "@/components/site/SearchDialog";

// Short, uppercase primary nav (ROAR-style). Room pages stay one tap away
// in the mobile menu, the footer and the home "Our work" albums.
const nav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Work", to: "/gallery" },
  { label: "3D Designs", to: "/design-concepts" },
  { label: "Get in Touch", to: "/contact" },
] as const;

const rooms = [
  { label: "Modular Kitchen", to: "/modular-kitchens" },
  { label: "Wardrobe", to: "/wardrobes" },
  { label: "Bedroom", to: "/bedrooms" },
  { label: "Living Room", to: "/living-rooms" },
  { label: "Bathroom", to: "/bathrooms" },
  { label: "Home Office", to: "/home-office" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openEstimate } = useEstimate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useScrollLock(menuOpen);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-ink/10 transition-colors duration-300",
        scrolled ? "bg-white/92 backdrop-blur-md" : "bg-white",
      )}
    >
      <div className="container-x grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:h-[4.5rem] lg:flex lg:h-20 lg:justify-between">
        <Link to="/" className="flex min-w-0 shrink-0 items-center" aria-label={`${brand.name} — home`}>
          <img
            src={logoFull}
            alt={`${brand.name} — ${brand.tagline}`}
            width={1366}
            height={256}
            className="h-9 w-auto max-w-full shrink-0 object-contain max-[359px]:h-8 sm:h-10 lg:h-11"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="font-label relative py-2 text-[0.68rem] font-semibold tracking-[0.18em] whitespace-nowrap text-ink/80 uppercase transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-primary hover:after:scale-x-100"
              activeProps={{ className: "text-primary after:scale-x-100" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SearchButton />
          <a
            href={brand.phoneHref}
            className="hidden items-center gap-2 text-sm whitespace-nowrap text-foreground/75 transition-colors hover:text-primary 2xl:flex"
          >
            <Phone className="h-4 w-4" /> {brand.phone}
          </a>
          <Button onClick={openEstimate} className="hidden shrink-0 rounded-full px-5 whitespace-nowrap sm:inline-flex">
            Get Free Estimate
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-40 origin-top bg-white transition-all duration-300 sm:top-[4.5rem] lg:hidden",
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <div className="container-x flex h-full flex-col overflow-y-auto pt-4 pb-8">
          <nav className="flex flex-col divide-y divide-border">
            {nav.map((item, i) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                style={{ animationDelay: `${i * 35}ms` }}
                className={cn(
                  "font-label py-3.5 text-[0.8rem] font-semibold tracking-[0.2em] text-ink uppercase sm:py-4",
                  menuOpen && "rise-in",
                )}
                activeProps={{ className: "text-primary" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="font-label mt-6 text-[0.6rem] font-semibold tracking-[0.28em] text-ink/45 uppercase">Rooms</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {rooms.map((r) => (
              <Link
                key={r.to}
                to={r.to}
                className="rounded-full border border-ink/10 px-4 py-2.5 text-center text-[0.85rem] text-ink/80 hover:border-primary hover:text-primary"
                activeProps={{ className: "border-primary text-primary" }}
              >
                {r.label}
              </Link>
            ))}
          </div>
          <div className="mt-6 space-y-3">
            <Button onClick={openEstimate} className="h-11 w-full rounded-full">
              Get Free Estimate
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Or WhatsApp{" "}
              <a href={brand.phoneWa} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center whitespace-nowrap text-ink hover:text-primary">
                {brand.phone}
              </a>{" "}
              /{" "}
              <a href={brand.phone2Wa} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center whitespace-nowrap text-ink hover:text-primary">
                {brand.phone2}
              </a>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
