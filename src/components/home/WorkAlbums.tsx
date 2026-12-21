import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { DrawLine } from "./DrawLine";
// 3D designs — MNS's own 4K renders (concepts, not photos)
import r3dLivingGold from "@/assets/premium/3d-living-gold-accents.webp";
import r3dDiningTerracotta from "@/assets/premium/3d-dining-terracotta-ceiling.webp";
import r3dBedroomGinkgo from "@/assets/premium/3d-bedroom-gold-ginkgo.webp";
import r3dKitchenIsland from "@/assets/premium/3d-kitchen-mint-island.webp";
import r3dLivingMarbleMural from "@/assets/premium/3d-living-marble-tv-mural.webp";
import r3dBedroomBlush from "@/assets/premium/3d-bedroom-blush-scallop.webp";
import r3dOfficeMarble from "@/assets/premium/3d-office-reception-marble.webp";
import r3dOfficeWalnut from "@/assets/premium/3d-office-reception-walnut.webp";
import officeLounge from "@/assets/renders/render-office-lounge-tv-wall.webp";
// Completed work — real site photos
import realTvUnit from "@/assets/premium/real-tv-unit-backlit-marble.webp";
import realBedroomLed from "@/assets/premium/real-bedroom-led-floating-bed.webp";
import realDoor from "@/assets/premium/real-carved-teak-main-door.webp";
import realPooja from "@/assets/premium/real-pooja-backlit-circle.webp";
import buddhaLiving from "@/assets/portfolio/living-buddha-mural-tv-unit.webp";
import kitchenModular from "@/assets/portfolio/kitchen-modular-4.webp";
import restaurant from "@/assets/portfolio/restaurant-meet-eat-dining.webp";
import salon from "@/assets/portfolio/salon-colour-block-wall.webp";

type Card = { title: string; desc: string; image: string; to: string };
type Row = { label: string; note: string; cards: [Card, Card]; more: string[]; moreTo: string; moreTitle: string; moreDesc: string };

const rows: Row[] = [
  {
    label: "3D Designs",
    note: "Designed before it's built",
    cards: [
      {
        title: "Gold & walnut living room",
        desc: "3D design · marble TV wall, brass ring screens and a walnut cove ceiling.",
        image: r3dLivingGold,
        to: "/design-concepts",
      },
      {
        title: "Dining under a wood-strip ceiling",
        desc: "3D design · terracotta chairs, fluted wash counter and a round brass mirror.",
        image: r3dDiningTerracotta,
        to: "/design-concepts",
      },
    ],
    more: [r3dBedroomGinkgo, r3dKitchenIsland, r3dLivingMarbleMural, r3dBedroomBlush],
    moreTo: "/design-concepts",
    moreTitle: "All 3D designs",
    moreDesc: "Living, bedrooms, kitchens, dining & pooja rooms.",
  },
  {
    label: "Interiors",
    note: "Completed & handed over",
    cards: [
      {
        title: "Backlit TV unit, Pendurthi",
        desc: "Completed · walnut frame, marble inlay and lit display niches.",
        image: realTvUnit,
        to: "/living-rooms",
      },
      {
        title: "Master bedroom, Pendurthi",
        desc: "Completed · floating bed with LED glow and a full-height wardrobe.",
        image: realBedroomLed,
        to: "/bedrooms",
      },
    ],
    more: [buddhaLiving, realDoor, realPooja, kitchenModular],
    moreTo: "/gallery",
    moreTitle: "Full gallery",
    moreDesc: "Kitchens, wardrobes, pooja units, doors & ceilings.",
  },
  {
    label: "Commercial",
    note: "Offices, cafés & salons",
    cards: [
      {
        title: "Corporate reception",
        desc: "3D design · marble-backed front desk with lounge seating.",
        image: r3dOfficeMarble,
        to: "/home-office",
      },
      {
        title: "Restaurant dining hall, Beach Road",
        desc: "Completed · wood-panel walls and café seating.",
        image: restaurant,
        to: "/gallery",
      },
    ],
    more: [r3dOfficeWalnut, salon, officeLounge, r3dOfficeMarble],
    moreTo: "/gallery",
    moreTitle: "More commercial work",
    moreDesc: "Reception, lounges, salons and dining.",
  },
];

function Chip({ text }: { text: string }) {
  return (
    <span className="absolute top-4 right-5 z-10 inline-flex items-center gap-1 text-[0.72rem] font-medium text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
      {text}
      <ArrowUpRight className="h-3.5 w-3.5 text-[#F2B79F]" />
    </span>
  );
}

function AlbumCard({ c }: { c: Card }) {
  return (
    <Link to={c.to} className="group block w-[76vw] shrink-0 snap-start sm:w-auto">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] bg-[#EFE9E1] shadow-[0_24px_50px_-34px_rgba(44,37,33,0.55)]">
        <img
          src={c.image}
          alt={c.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
        />
        <span aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" />
        <Chip text="View Album" />
      </div>
      <h3 className="mt-5 font-sans text-[0.92rem] font-medium text-ink transition-colors group-hover:text-primary">{c.title}</h3>
      <p className="mt-1 line-clamp-2 text-[0.74rem] leading-relaxed text-ink/55">{c.desc}</p>
    </Link>
  );
}

function MosaicCard({ r }: { r: Row }) {
  return (
    <Link to={r.moreTo} className="group block w-[76vw] shrink-0 snap-start sm:w-auto">
      <div className="relative grid aspect-[4/5] grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-[30px] bg-[#EFE5D8] p-2 shadow-[0_24px_50px_-34px_rgba(44,37,33,0.5)]">
        {r.more.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            className="h-full min-h-0 w-full rounded-[20px] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ))}
        <Chip text="View More" />
      </div>
      <h3 className="mt-5 font-sans text-[0.92rem] font-medium text-ink transition-colors group-hover:text-primary">{r.moreTitle}</h3>
      <p className="mt-1 text-[0.74rem] leading-relaxed text-ink/55">{r.moreDesc}</p>
    </Link>
  );
}

/** ROAR-style work rows — two big albums and a "view more" mosaic per category. */
export function WorkAlbums() {
  return (
    <section id="work" className="relative scroll-mt-16 overflow-hidden bg-white pb-16 sm:pb-24">
      {/* thin lines that draw themselves across the albums */}
      <DrawLine
        className="pointer-events-none absolute inset-0 hidden h-full w-full text-primary/55 lg:block"
        viewBox="0 0 1000 1000"
        d="M-10 120 L 40 140 M 470 330 L 560 160 M 640 360 L 760 420 M 760 420 L 1010 470 M 300 520 L 380 620 M 470 690 L 600 610 M 720 700 L 1010 760 M -10 830 L 60 790 M 560 980 L 620 900"
        duration={2600}
      />
      <div className="relative container-x">
        {rows.map((r, idx) => (
          <div key={r.label} className={idx === 0 ? "pt-2" : "pt-14 sm:pt-16"}>
            <Reveal className="font-label flex items-center gap-3 text-[0.6rem] font-medium tracking-[0.3em] uppercase">
              <span aria-hidden className="h-px w-8 bg-primary" />
              <span className="text-ink/80">{r.label}</span>
              <span className="hidden tracking-[0.2em] text-ink/35 sm:inline">· {r.note}</span>
            </Reveal>
            <div className="scrollbar-none -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:gap-x-12 xl:gap-x-24">
              <AlbumCard c={r.cards[0]} />
              <AlbumCard c={r.cards[1]} />
              <MosaicCard r={r} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
