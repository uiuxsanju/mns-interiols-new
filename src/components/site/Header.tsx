import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/site-data";
import mnsMark from "@/assets/home/mns-mark.webp";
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
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openEstimate } = useEstimate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      setPastHero(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useScrollLock(menuOpen);

  // On Home the hero already carries the big logo, so the header logo
  // only slides in once you scroll past it (as on the reference site).
  const showLogo = !isHome || pastHero || menuOpen;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled ? "border-ink/10 bg-white/92 backdrop-blur-md" : "border-ink/5 bg-white",
      )}
    >
      <div className="container-x relative flex h-14 items-center justify-between gap-3 lg:h-16">
        <Button
          variant="ghost"
          size="icon"
          className="-ml-2 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="font-label relative py-2 text-[0.66rem] font-semibold tracking-[0.16em] whitespace-nowrap text-ink/85 uppercase transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-primary hover:after:scale-x-100"
              activeProps={{ className: "text-primary after:scale-x-100" }}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={openEstimate}
            className="font-label py-2 text-[0.66rem] font-semibold tracking-[0.16em] whitespace-nowrap text-primary uppercase transition-colors hover:text-ink"
          >
            Free Estimate
          </button>
        </nav>

        <Link
          to="/"
          aria-label={`${brand.name} — home`}
          className={cn(
            "absolute left-1/2 flex -translate-x-1/2 items-center gap-2.5 transition-all duration-500 lg:static lg:ml-auto lg:translate-x-0",
            showLogo ? "opacity-100" : "pointer-events-none -translate-y-1 opacity-0 lg:translate-y-0",
          )}
        >
          <img src={mnsMark} alt="" width={480} height={334} className="h-6 w-auto lg:h-7" />
          <span className="font-label text-[0.95rem] leading-none font-semibold whitespace-nowrap text-primary uppercase lg:text-[1.05rem]">
            MNS Interiors
          </span>
        </Link>

        <div className="flex items-center gap-1 lg:hidden">
          <SearchButton />
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <SearchButton />
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-x-0 top-14 bottom-0 z-40 origin-top bg-white transition-all duration-300 lg:hidden",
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
