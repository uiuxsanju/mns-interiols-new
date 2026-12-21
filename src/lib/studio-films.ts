// Short real project clips from recently completed MNS Interiors homes in Visakhapatnam.
// Videos and posters live in /public/videos/studio-films/ (served as static
// files, not bundled) so they can be lazy-loaded and played natively.
export type StudioFilm = {
  id: string;
  title: string;
  room: string;
  video: string;
  poster: string;
};

export const studioFilms: StudioFilm[] = [
  {
    id: "pooja-unit-cove-passage",
    title: "Pooja unit with sliding wardrobe and cove-lit passage",
    room: "Full Home",
    video: "/videos/studio-films/studio-pooja-unit-cove-passage.mp4",
    poster: "/videos/studio-films/posters/studio-pooja-unit-cove-passage.jpg",
  },
  {
    id: "tv-unit-display-ceiling",
    title: "TV unit with glass display cabinets and linear ceiling lights",
    room: "Living Room",
    video: "/videos/studio-films/studio-tv-unit-display-ceiling.mp4",
    poster: "/videos/studio-films/posters/studio-tv-unit-display-ceiling.jpg",
  },
  {
    id: "display-unit-wardrobe-cove",
    title: "Crockery unit and wardrobes under a cove ceiling",
    room: "Dining",
    video: "/videos/studio-films/studio-display-unit-wardrobe-cove.mp4",
    poster: "/videos/studio-films/posters/studio-display-unit-wardrobe-cove.jpg",
  },
  {
    id: "modular-kitchen",
    title: "Modular kitchen with curved wood-finish counter",
    room: "Kitchen",
    video: "/videos/studio-films/studio-modular-kitchen.mp4",
    poster: "/videos/studio-films/posters/studio-modular-kitchen.jpg",
  },
  {
    id: "final-look-walkthrough",
    title: "The final look: handover walkthrough",
    room: "Full Home",
    video: "/videos/studio-films/studio-final-look-walkthrough.mp4",
    poster: "/videos/studio-films/posters/studio-final-look-walkthrough.jpg",
  },
];
