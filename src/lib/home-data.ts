// Content for the homepage. Everything here is MNS Interiors' own material:
// real site photographs are marked "completed", design drawings and renders
// are marked as such. Nothing is invented.
import heroTvWall from "@/assets/portfolio/tv-wall-fluted-panel.webp";
import heroKitchen from "@/assets/portfolio/kitchen-modular-3.webp";
import heroRestaurant from "@/assets/portfolio/restaurant-desert-mural-wide.webp";
import heroFoyer from "@/assets/portfolio/entrance-hexagon.webp";
import heroLiving from "@/assets/portfolio/living-room-tv.webp";

import realTvUnit from "@/assets/premium/real-tv-unit-backlit-marble.webp";
import realBedroom from "@/assets/premium/real-bedroom-led-floating-bed.webp";
import realPooja from "@/assets/premium/real-pooja-backlit-circle.webp";
import kitchenUshape from "@/assets/portfolio/kitchen-gray-white-ushape.webp";
import restaurantDining from "@/assets/portfolio/restaurant-meet-eat-dining.webp";
import wardrobeWide from "@/assets/portfolio/wardrobe-wood-sliding-wide.webp";
import tvMarbleWood from "@/assets/portfolio/tv-unit-marble-wood-wall.webp";

import sketchWalnut from "@/assets/home/tv-wall-walnut-sketch.webp";
import renderWalnut from "@/assets/premium/3d-tv-unit-walnut-brass.webp";
import sketchA from "@/assets/home/hero-living-sketch-1600.webp";
import renderA from "@/assets/home/hero-living-3d-1600.webp";
import sketchB from "@/assets/home/render-living-sketch.webp";
import renderB from "@/assets/home/render-living-3d.webp";

import sunilPhoto from "@/assets/founders/venkata-sunil-fullbody.webp";
import manoharPhoto from "@/assets/founders/manohar.webp";

export type HeroSlide = {
  image: string;
  title: string;
  space: string;
  position?: string;
};

/** Completed projects, photographed after handover. */
export const heroSlides: HeroSlide[] = [
  {
    image: heroTvWall,
    title: "Fluted-panel TV wall with marble inlay",
    space: "Living room",
    position: "50% 55%",
  },
  {
    image: heroKitchen,
    title: "Charcoal L-shaped kitchen with cove lighting",
    space: "Modular kitchen",
    position: "55% 60%",
  },
  {
    image: heroFoyer,
    title: "Hexagon-panel foyer under a wood-strip ceiling",
    space: "Foyer & living",
    position: "40% 50%",
  },
  {
    image: heroRestaurant,
    title: "Restaurant with CNC screens and pendant lights",
    space: "Commercial interiors",
    position: "50% 45%",
  },
  {
    image: heroLiving,
    title: "Living room with wall-to-wall TV unit",
    space: "Living room",
    position: "45% 55%",
  },
];

export const achievements = [
  {
    value: "200",
    suffix: "+",
    label: "Projects completed",
    note: "Homes, restaurants, clinics and offices across Vizag & North Andhra",
  },
  {
    value: "6",
    suffix: "+",
    label: "Years of experience",
    note: "One studio, from consultation to handover",
  },
  {
    value: "24",
    suffix: "",
    label: "Interior services",
    note: "Kitchens and wardrobes to electrical, plumbing and ceilings",
  },
];

export type Featured = {
  image: string;
  title: string;
  space: string;
  location?: string;
  to: string;
};

export const featuredProjects: Featured[] = [
  {
    image: realTvUnit,
    title: "Backlit TV unit with marble inlay",
    space: "Living room",
    location: "Pendurthi",
    to: "/gallery",
  },
  {
    image: kitchenUshape,
    title: "Grey and white U-shaped kitchen",
    space: "Modular kitchen",
    to: "/gallery",
  },
  {
    image: realBedroom,
    title: "Master bedroom with LED floating bed",
    space: "Bedroom",
    location: "Pendurthi",
    to: "/gallery",
  },
  {
    image: restaurantDining,
    title: "Restaurant dining hall with wood-panel walls",
    space: "Commercial",
    location: "Beach Road",
    to: "/gallery",
  },
  {
    image: realPooja,
    title: "Backlit circular pooja niche",
    space: "Pooja unit",
    to: "/gallery",
  },
  {
    image: wardrobeWide,
    title: "Full-wall sliding wardrobe in two wood tones",
    space: "Wardrobe",
    to: "/gallery",
  },
];

/** Step 4 of the design journey: real living rooms MNS has built. */
export const executionPhotos = [
  {
    image: heroLiving,
    title: "Living room with wall-to-wall TV unit",
    w: 1267,
    h: 741,
  },
  {
    image: realTvUnit,
    title: "Backlit TV unit with marble inlay, Pendurthi",
    w: 1350,
    h: 1800,
  },
  {
    image: tvMarbleWood,
    title: "Marble and wood TV wall with sliding panel",
    w: 1600,
    h: 1200,
  },
];

/** The same room as a pencil sketch and as the 3D render (same view). */
export const comparePairs = [
  {
    id: "living-walnut",
    label: "Walnut & gold TV wall",
    before: sketchWalnut,
    after: renderWalnut,
    w: 1800,
    h: 1013,
  },
  {
    id: "living-a",
    label: "Living room · marble TV wall",
    before: sketchA,
    after: renderA,
    w: 1600,
    h: 900,
  },
  {
    id: "living-b",
    label: "Living room · panelled walls",
    before: sketchB,
    after: renderB,
    w: 1280,
    h: 720,
  },
];

export const factoryPoints = [
  {
    title: "Built in-house",
    text: "Kitchens, wardrobes and units are made in our own factory, so quality, price and timelines stay with one team.",
  },
  {
    title: "Made to last",
    text: "BWP-grade ply, moisture-sealed edges and soft-close hardware for modular kitchens.",
  },
  {
    title: "Fitted by our crews",
    text: "Supervised installation with dust sheeting, daily site cleaning and a final quality check.",
  },
  {
    title: "Backed in writing",
    text: "Fixed itemised pricing before booking, a contractual handover date and a 10-year warranty on modular products.",
  },
];

export const founders = [
  {
    name: "Venkata Sunil E.",
    role: "Founder & Principal Designer",
    meta: "Diploma & B.Tech Civil",
    photo: sunilPhoto,
    w: 1200,
    h: 1800,
    bio: "A civil engineer by training and a designer by calling, Venkata Sunil founded MNS Interiors in Visakhapatnam on a simple belief — a home should work as beautifully as it looks. He leads every project through the studio's seven-step process, and every room is visualised in 2D and 3D before a single wall is touched.",
  },
  {
    name: "T.M.S. Manohar",
    role: "Co-Founder & Managing Partner",
    meta: "MBA",
    photo: manoharPhoto,
    w: 900,
    h: 900,
    bio: "Manohar runs the studio's delivery — making sure every project is handed over with quality, care and a focus on customer satisfaction.",
  },
];
