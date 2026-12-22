// The 24 services in three groups, in the order the site lists them.
export const serviceGroups: { id: string; label: string; slugs: string[] }[] = [
  {
    id: "design",
    label: "Design & joinery",
    slugs: [
      "2d-3d-design",
      "modular-kitchen",
      "wardrobes",
      "tv-units-panelling-framing",
      "modular-semi-modular",
      "customised-sofas-beds",
      "gypsum-pvc-vox-ceiling",
      "house-renovation",
    ],
  },
  {
    id: "civil",
    label: "Civil & technical",
    slugs: [
      "painting-putty",
      "electrical",
      "plumbing",
      "tile-granite",
      "stone-wall-claddings",
      "glass-works",
      "upvc-aluminium",
      "home-automation-security",
    ],
  },
  {
    id: "finishes",
    label: "Finishes & décor",
    slugs: [
      "2d-3d-customised-wallpapers",
      "customised-window-blinds",
      "wood-flooring",
      "glass-films",
      "customised-curtains",
      "cushion-works",
      "balcony-designs",
      "artificial-grass",
    ],
  },
];
