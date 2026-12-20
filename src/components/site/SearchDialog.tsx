import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search, X } from "lucide-react";
import { services } from "@/lib/services-data";
import { BodyPortal } from "@/components/site/BodyPortal";
import { useScrollLock } from "@/lib/use-scroll-lock";

type Hit =
  | { kind: "page"; label: string; hint: string; to: "/gallery" | "/modular-kitchens" | "/wardrobes" | "/bedrooms" | "/living-rooms" | "/bathrooms" | "/home-office" | "/design-concepts" | "/contact" | "/about" | "/estimate" }
  | { kind: "service"; label: string; hint: string; slug: string };

const pages: Hit[] = [
  { kind: "page", label: "Design Gallery", hint: "Photos of our finished homes", to: "/gallery" },
  { kind: "page", label: "Modular Kitchen", hint: "Kitchen designs", to: "/modular-kitchens" },
  { kind: "page", label: "Wardrobe", hint: "Sliding, hinged, walk-in", to: "/wardrobes" },
  { kind: "page", label: "Bedroom", hint: "Bedroom interiors", to: "/bedrooms" },
  { kind: "page", label: "Living Room", hint: "Living room interiors", to: "/living-rooms" },
  { kind: "page", label: "Bathroom", hint: "Bathroom interiors", to: "/bathrooms" },
  { kind: "page", label: "Home Office", hint: "Study and work corners", to: "/home-office" },
  { kind: "page", label: "Design Concepts", hint: "2D and 3D concepts", to: "/design-concepts" },
  { kind: "page", label: "Get Free Estimate", hint: "Request a quote", to: "/estimate" },
  { kind: "page", label: "Contact", hint: "Phone, email, address", to: "/contact" },
  { kind: "page", label: "About Us", hint: "Founders and studio", to: "/about" },
];

const index: Hit[] = [
  ...pages,
  ...services.map((s): Hit => ({ kind: "service", label: s.title, hint: s.shortDesc, slug: s.slug })),
];

export function SearchButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label="Search the site"
        onClick={() => setOpen(true)}
        className={
          className ??
          "grid h-10 w-10 place-items-center rounded-full text-foreground/75 transition-colors hover:bg-secondary hover:text-primary"
        }
      >
        <Search className="h-5 w-5" />
      </button>
      {open && <SearchDialog onClose={() => setOpen(false)} />}
    </>
  );
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  useScrollLock(true);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const hits = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return index.slice(0, 8);
    return index
      .filter((h) => {
        const hay = `${h.label} ${h.hint}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      })
      .slice(0, 12);
  }, [q]);

  const go = (h: Hit) => {
    onClose();
    if (h.kind === "service") void navigate({ to: "/services/$slug", params: { slug: h.slug } });
    else void navigate({ to: h.to });
  };

  return (
    <BodyPortal>
      <div
        className="fixed inset-0 z-100 flex items-start justify-center bg-black/60 p-4 pt-[12vh] backdrop-blur-sm animate-in fade-in"
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        onClick={onClose}
      >
        <div
          className="w-full max-w-xl overflow-hidden rounded-2xl bg-background shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                const first = hits[0];
                if (e.key === "Enter" && first) go(first);
              }}
              placeholder="Search kitchens, wardrobes, false ceiling…"
              className="h-14 w-full bg-transparent text-base text-ink outline-none placeholder:text-muted-foreground"
              aria-label="Search the site"
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={onClose}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-secondary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <ul className="max-h-[55vh] overflow-y-auto p-2">
            {hits.length === 0 && (
              <li className="px-3 py-6 text-center text-sm text-muted-foreground">
                No match. Try “kitchen”, “wardrobe” or “ceiling”.
              </li>
            )}
            {hits.map((h) => {
              const inner = (
                <>
                  <span className="min-w-0">
                    <span className="block truncate text-[0.95rem] text-ink">{h.label}</span>
                    <span className="block truncate text-[0.8rem] text-muted-foreground">{h.hint}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                </>
              );
              const cls =
                "flex min-h-12 items-center justify-between gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-secondary";
              return (
                <li key={h.kind === "service" ? `s-${h.slug}` : `p-${h.to}`}>
                  {h.kind === "service" ? (
                    <Link to="/services/$slug" params={{ slug: h.slug }} onClick={onClose} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <Link to={h.to} onClick={onClose} className={cls}>
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </BodyPortal>
  );
}
