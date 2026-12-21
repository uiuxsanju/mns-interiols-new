import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { DrawLine } from "./DrawLine";
import { renderImages } from "@/lib/render-images";
import kitchenModular4 from "@/assets/portfolio/kitchen-modular-4.webp";
import wardrobeChevron from "@/assets/portfolio/wardrobe-chevron-pattern.webp";
import tvUnitWoodSlat from "@/assets/portfolio/tv-unit-wood-slat-divider-marble.webp";
import hexagonBedroom from "@/assets/portfolio/wallpaper-hexagon-pattern-bedroom.webp";
import bathroomVanity from "@/assets/portfolio/bathroom-circular-pattern-sink.webp";
import bunkBed from "@/assets/portfolio/bunk-bed-kids-pink.webp";
import spiralCeiling from "@/assets/portfolio/ceiling-spiral-cove-marble.webp";
import poojaJali from "@/assets/portfolio/pooja-jali-cnc-unit.webp";

type Album = { title: string; desc: string; image: string; to: string };

// Real, photographed MNS projects — one album per room type.
const interiors: Album[] = [
  { title: "Kitchens", desc: "L, U and parallel modular layouts.", image: kitchenModular4, to: "/modular-kitchens" },
  { title: "Wardrobes", desc: "Sliding, hinged and loft storage.", image: wardrobeChevron, to: "/wardrobes" },
  { title: "Living Rooms", desc: "TV units, panelling and ceilings.", image: tvUnitWoodSlat, to: "/living-rooms" },
  { title: "Bedrooms", desc: "Feature walls and kids' rooms.", image: hexagonBedroom, to: "/bedrooms" },
];
const interiorsMore = [bathroomVanity, bunkBed, spiralCeiling, poojaJali];

// Concept renders from client presentations — always labelled as 3D.
const concepts = [0, 43, 49].map((i) => renderImages[i]!).filter(Boolean);
const conceptsMore = [14, 39, 55, 56].map((i) => renderImages[i]!).filter(Boolean);

function RowLabel({ title, note }: { title: string; note: string }) {
  return (
    <div className="font-label flex items-center gap-3 text-[0.64rem] font-semibold tracking-[0.26em] uppercase">
      <span aria-hidden className="h-px w-8 bg-primary" />
      <span className="text-ink">{title}</span>
      <span className="font-medium tracking-[0.2em] text-ink/40">· {note}</span>
    </div>
  );
}

function Chip({ text }: { text: string }) {
  return (
    <span className="font-label absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-full bg-black/35 px-3 py-1.5 text-[0.58rem] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-md transition-colors group-hover:bg-primary">
      {text}
      <ArrowUpRight className="h-3 w-3" />
    </span>
  );
}

function AlbumCard({ a, wide }: { a: Album; wide?: boolean }) {
  return (
    <Link to={a.to} className="group block w-[72vw] shrink-0 snap-start sm:w-auto">
      <div className={`relative overflow-hidden rounded-[26px] bg-[#EFE9E1] ${wide ? "aspect-[4/3]" : "aspect-[4/5]"}`}>
        <img
          src={a.image}
          alt={a.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        />
        <span aria-hidden className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/30 to-transparent" />
        <Chip text="View album" />
      </div>
      <h3 className="font-label mt-4 text-[0.95rem] font-medium text-ink transition-colors group-hover:text-primary">
        {a.title}
      </h3>
      <p className="mt-1 line-clamp-1 text-[0.82rem] text-ink/55">{a.desc}</p>
    </Link>
  );
}

function MosaicCard({ images, label, to, wide }: { images: string[]; label: string; to: string; wide?: boolean }) {
  return (
    <Link to={to} className="group block w-[72vw] shrink-0 snap-start sm:w-auto">
      <div
        className={`relative grid grid-cols-2 gap-1.5 overflow-hidden rounded-[26px] bg-[#EFE5D8] p-1.5 ${wide ? "aspect-[4/3]" : "aspect-[4/5]"}`}
      >
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            className="h-full min-h-0 w-full rounded-[18px] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ))}
        <Chip text="View more" />
      </div>
      <h3 className="font-label mt-4 text-[0.95rem] font-medium text-ink transition-colors group-hover:text-primary">
        {label}
      </h3>
      <p className="mt-1 text-[0.82rem] text-ink/55">Bathrooms, kids' rooms, ceilings & more</p>
    </Link>
  );
}

/** ROAR-style "albums" — rounded photo cards grouped by room, real work first. */
export function WorkAlbums() {
  return (
    <section id="work" className="relative overflow-hidden bg-[#FAF8F5] py-16 sm:py-20 lg:py-24">
      <DrawLine
        className="pointer-events-none absolute top-24 left-0 hidden h-[78%] w-full text-primary/35 lg:block"
        viewBox="0 0 1000 600"
        d="M1010 40 C 820 10, 760 150, 600 150 S 330 60, 220 210 S 60 420, 180 470 S 560 420, 640 560 S 900 620, 1010 520"
      />
      <div className="relative container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-label text-[0.66rem] font-semibold tracking-[0.3em] text-primary uppercase">Our work</p>
            <h2 className="font-display mt-3 text-[2.1rem] leading-[1.08] text-ink sm:text-[2.8rem] lg:text-[3.2rem]">
              Homes we've designed <span className="italic text-primary">&amp;</span> delivered
            </h2>
          </div>
          <Link
            to="/gallery"
            className="font-label group inline-flex items-center gap-2 border-b border-ink/80 pb-1 text-[0.68rem] font-semibold tracking-[0.22em] text-ink uppercase hover:border-primary hover:text-primary"
          >
            Full gallery
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-12 sm:mt-14">
          <RowLabel title="Interiors" note="Real projects" />
          <div className="scrollbar-none -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-5">
            {interiors.map((a) => (
              <AlbumCard key={a.title} a={a} />
            ))}
            <MosaicCard images={interiorsMore} label="More rooms" to="/gallery" />
          </div>
        </div>

        <div className="mt-14 sm:mt-16">
          <RowLabel title="3D Designs" note="Concept renders" />
          <div className="scrollbar-none -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {concepts.map((r) => (
              <AlbumCard
                key={r.title}
                wide
                a={{ title: r.title, desc: `${r.room} · 3D concept`, image: r.src, to: "/design-concepts" }}
              />
            ))}
            <Link to="/design-concepts" className="group block w-[72vw] shrink-0 snap-start sm:w-auto">
              <div className="relative grid aspect-[4/3] grid-cols-2 gap-1.5 overflow-hidden rounded-[26px] bg-[#EFE5D8] p-1.5">
                {conceptsMore.map((r) => (
                  <img
                    key={r.title}
                    src={r.src}
                    alt=""
                    loading="lazy"
                    className="h-full min-h-0 w-full rounded-[18px] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ))}
                <Chip text="View more" />
              </div>
              <h3 className="font-label mt-4 text-[0.95rem] font-medium text-ink transition-colors group-hover:text-primary">
                All 3D concepts
              </h3>
              <p className="mt-1 text-[0.82rem] text-ink/55">Living, bedrooms, kitchens, dining &amp; more</p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
