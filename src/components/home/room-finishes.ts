// Finish choices for the 3D room designer. Shared by the UI (swatches) and the
// three.js scene, so this file must not import three.

export type Swatch = { id: string; label: string; color: string; vein?: string; kind?: "wood" | "tile" };

export const finishGroups = {
  wall: {
    label: "Wall paint",
    options: [
      { id: "cream", label: "Ivory cream", color: "#F4EEE6" },
      { id: "greige", label: "Greige", color: "#DDD3C6" },
      { id: "sage", label: "Sage", color: "#C9D4C1" },
      { id: "blush", label: "Blush", color: "#EBD5CC" },
      { id: "charcoal", label: "Charcoal", color: "#5E5954" },
    ],
  },
  wood: {
    label: "TV wall & storage laminate",
    options: [
      { id: "walnut", label: "Walnut", color: "#7A4A2C" },
      { id: "oak", label: "Natural oak", color: "#C39B6E" },
      { id: "wenge", label: "Wenge", color: "#3D2B21" },
      { id: "white", label: "Frosty white", color: "#ECE8E2" },
    ],
  },
  marble: {
    label: "TV panel marble",
    options: [
      { id: "statuario", label: "Statuario white", color: "#F2EFEB", vein: "#8C8781" },
      { id: "grey", label: "Grey Emperador", color: "#8E857C", vein: "#ECE5DC" },
      { id: "marquina", label: "Black Marquina", color: "#2A2725", vein: "#E8E3DC" },
      { id: "onyx", label: "Honey onyx", color: "#E0BE88", vein: "#A06A33" },
    ],
  },
  sofa: {
    label: "Sofa fabric",
    options: [
      { id: "sand", label: "Sand", color: "#C9B49A" },
      { id: "terracotta", label: "Terracotta", color: "#B4603D" },
      { id: "emerald", label: "Emerald", color: "#2F6B57" },
      { id: "navy", label: "Navy", color: "#2E3D5A" },
      { id: "ash", label: "Ash grey", color: "#9C9894" },
    ],
  },
  floor: {
    label: "Flooring",
    options: [
      { id: "oak", label: "Oak planks", color: "#C9A076", kind: "wood" },
      { id: "walnut", label: "Walnut planks", color: "#8A5A3A", kind: "wood" },
      { id: "greywood", label: "Grey wood", color: "#A69E95", kind: "wood" },
      { id: "marble", label: "Marble tiles", color: "#EDE9E3", vein: "#B9B2A9", kind: "tile" },
    ],
  },
  light: {
    label: "Cove light",
    options: [
      { id: "warm", label: "Warm 3000K", color: "#FFC872" },
      { id: "neutral", label: "Neutral 4000K", color: "#FFEFD2" },
      { id: "cool", label: "Cool 6000K", color: "#D9E8FF" },
    ],
  },
} satisfies Record<string, { label: string; options: Swatch[] }>;

export type FinishKey = keyof typeof finishGroups;
export type Finishes = Record<FinishKey, string>;

export const defaultFinishes: Finishes = {
  wall: "cream",
  wood: "walnut",
  marble: "statuario",
  sofa: "sand",
  floor: "oak",
  light: "warm",
};

export const presets: { id: string; label: string; finishes: Finishes }[] = [
  { id: "classic", label: "Warm classic", finishes: defaultFinishes },
  {
    id: "luxe",
    label: "Dark luxe",
    finishes: { wall: "charcoal", wood: "wenge", marble: "marquina", sofa: "sand", floor: "marble", light: "warm" },
  },
  {
    id: "calm",
    label: "Calm sage",
    finishes: { wall: "sage", wood: "oak", marble: "statuario", sofa: "ash", floor: "oak", light: "neutral" },
  },
  {
    id: "boutique",
    label: "Blush boutique",
    finishes: { wall: "blush", wood: "white", marble: "onyx", sofa: "terracotta", floor: "greywood", light: "warm" },
  },
];

export function swatchOf(key: FinishKey, id: string): Swatch {
  const opts: Swatch[] = finishGroups[key].options;
  return opts.find((o) => o.id === id) ?? opts[0]!;
}
