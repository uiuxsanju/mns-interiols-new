import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { swatchOf, type Finishes } from "./room-finishes";

/**
 * A small living-room "dollhouse" — two walls cut away, drawn like an
 * architect's sketch that fills in with colour. Built only from simple
 * shapes so it stays light (no model files to download).
 *
 * Room footprint: x 0→6, z 0→5 (metres-ish), back wall on z=0, left wall on x=0.
 */

export type RoomAnchor = { id: string; position: THREE.Vector3 };
export type RoomView = "plan" | "model";

export type RoomScene = {
  /** Screen positions (0–1 of the canvas) of the labelled parts, refreshed every frame. */
  anchors: () => { id: string; x: number; y: number }[];
  setDrag: (deg: number | null) => void;
  /** "plan": top-down line drawing (the 2D floor plan); "model": the furnished 3D room. */
  setView: (v: RoomView) => void;
  /** Re-finish the room (wall paint, laminate, marble, sofa, floor, cove light). */
  setFinishes: (f: Finishes) => void;
  resize: () => void;
  dispose: () => void;
  onFrame: (cb: () => void) => void;
};

const INK = 0x2c2521;

const C = {
  wall: 0xf4eee6,
  wallSide: 0xe6ddd1,
  floorEdge: 0xb98d62,
  walnut: 0x7a4a2c,
  walnutLight: 0x9b6a45,
  oak: 0xc9a27a,
  cream: 0xf7f2ea,
  sofa: 0xc9b49a,
  sofaDeep: 0xb59c80,
  rust: 0xb45f3c,
  sage: 0x8fa58a,
  black: 0x24201d,
  brass: 0xc8a25a,
  terracotta: 0xb8673f,
  leaf: 0x5f7f52,
  leafDark: 0x4a6a40,
  rug: 0xd8cbb8,
  glass: 0xcfe0e6,
  glow: 0xffd28a,
};

function canvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  draw(g);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Canvas textures are painted in plain sRGB, so read hex values directly
// (THREE.Color would convert them to linear and make them too dark).
function rgbOf(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
}

function shade(hex: string, k: number) {
  const [r, g, b] = rgbOf(hex);
  return `rgb(${Math.round(Math.min(255, r * k))},${Math.round(Math.min(255, g * k))},${Math.round(Math.min(255, b * k))})`;
}

function woodFloorTexture(base = "#C9A076") {
  return canvasTexture(1024, 1024, (g) => {
    const r = rand(7);
    const plankW = 1024 / 9;
    for (let i = 0; i < 9; i++) {
      let y = -r() * 400;
      while (y < 1024) {
        const len = 260 + r() * 360;
        g.fillStyle = shade(base, 0.9 + r() * 0.16);
        g.fillRect(i * plankW, y, plankW, len);
        g.strokeStyle = "rgba(60,40,25,0.10)";
        for (let k = 0; k < 6; k++) {
          g.beginPath();
          const x = i * plankW + 8 + r() * (plankW - 16);
          g.moveTo(x, y);
          g.bezierCurveTo(x + 6, y + len * 0.3, x - 6, y + len * 0.6, x + 3, y + len);
          g.stroke();
        }
        g.fillStyle = "rgba(60,40,25,0.32)";
        g.fillRect(i * plankW, y, plankW, 2);
        y += len;
      }
      g.fillStyle = "rgba(60,40,25,0.32)";
      g.fillRect(i * plankW, 0, 2, 1024);
    }
  });
}

function veins(
  g: CanvasRenderingContext2D,
  size: number,
  vein: string,
  seed: number,
  count: number,
) {
  const r = rand(seed);
  const [vr, vg, vb] = rgbOf(vein);
  for (let i = 0; i < count; i++) {
    g.strokeStyle = `rgba(${vr},${vg},${vb},${0.15 + r() * 0.45})`;
    g.lineWidth = 0.6 + r() * 2.2;
    g.beginPath();
    let x = r() * size;
    let y = -20;
    g.moveTo(x, y);
    while (y < size + 20) {
      x += (r() - 0.45) * (size / 8.5);
      y += size / 17 + r() * (size / 10);
      g.lineTo(x, y);
    }
    g.stroke();
  }
}

function marbleTexture(base = "#F3F0EC", vein = "#8C8781") {
  return canvasTexture(512, 512, (g) => {
    g.fillStyle = base;
    g.fillRect(0, 0, 512, 512);
    veins(g, 512, vein, 11, 26);
  });
}

function tileFloorTexture(base: string, vein: string) {
  return canvasTexture(1024, 1024, (g) => {
    g.fillStyle = base;
    g.fillRect(0, 0, 1024, 1024);
    veins(g, 1024, vein, 5, 40);
    g.strokeStyle = "rgba(90,80,70,0.35)";
    g.lineWidth = 3;
    for (let i = 0; i <= 4; i++) {
      g.beginPath();
      g.moveTo(i * 256, 0);
      g.lineTo(i * 256, 1024);
      g.moveTo(0, i * 256);
      g.lineTo(1024, i * 256);
      g.stroke();
    }
  });
}

function rugTexture() {
  return canvasTexture(512, 360, (g) => {
    g.fillStyle = "#d9ccb8";
    g.fillRect(0, 0, 512, 360);
    g.strokeStyle = "#b7a588";
    g.lineWidth = 10;
    g.strokeRect(22, 22, 468, 316);
    g.lineWidth = 2;
    g.strokeRect(42, 42, 428, 276);
    g.strokeStyle = "rgba(180,95,60,0.55)";
    g.lineWidth = 3;
    for (let i = 0; i < 7; i++) {
      g.beginPath();
      g.arc(256, 180, 30 + i * 22, Math.PI * 0.15, Math.PI * 0.85);
      g.stroke();
    }
  });
}

/** Edge lines that overshoot their corners a little, like a pencil sketch. */
function sketchEdges(
  geo: THREE.BufferGeometry,
  mat: THREE.LineBasicMaterial,
  threshold = 28,
  overshoot = 0.06,
) {
  const edges = new THREE.EdgesGeometry(geo, threshold);
  const p = edges.getAttribute("position") as THREE.BufferAttribute;
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const d = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 2) {
    a.fromBufferAttribute(p, i);
    b.fromBufferAttribute(p, i + 1);
    const len = a.distanceTo(b);
    if (len < 0.25) continue;
    d.subVectors(b, a)
      .normalize()
      .multiplyScalar(Math.min(overshoot, len * 0.08));
    a.sub(d);
    b.add(d);
    p.setXYZ(i, a.x, a.y, a.z);
    p.setXYZ(i + 1, b.x, b.y, b.z);
  }
  return new THREE.LineSegments(edges, mat);
}

export function createRoomScene(
  canvas: HTMLCanvasElement,
  opts: { reducedMotion: boolean; introDelay: number; initialView?: RoomView },
): RoomScene {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: false,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const room = new THREE.Group();
  scene.add(room);

  // ── materials ──────────────────────────────────────────────────────
  const fills: THREE.Material[] = [];
  const std = (color: number, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) => {
    const m = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.82,
      metalness: 0,
      transparent: true,
      opacity: 0,
      ...extra,
    });
    fills.push(m);
    return m;
  };
  const glowMat = (color: number) => {
    const m = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0,
    });
    fills.push(m);
    glowMats.push(m);
    return m;
  };
  const lineMat = new THREE.LineBasicMaterial({
    color: INK,
    transparent: true,
    opacity: 0,
  });
  const lineMatSoft = new THREE.LineBasicMaterial({
    color: INK,
    transparent: true,
    opacity: 0,
  });

  let floorTex = woodFloorTexture();
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(1.4, 1.2);
  let marbleTex = marbleTexture();
  const rugTex = rugTexture();

  // Parts that hide in the top-down plan (the false ceiling would cover the walls).
  let collect: THREE.Object3D[] | null = null;
  const ceilingParts: THREE.Object3D[] = [];
  const add = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material | THREE.Material[],
    pos: [number, number, number],
    o: {
      edges?: boolean;
      soft?: boolean;
      cast?: boolean;
      receive?: boolean;
      rotY?: number;
      threshold?: number;
    } = {},
  ) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    if (o.rotY) mesh.rotation.y = o.rotY;
    mesh.castShadow = o.cast ?? true;
    mesh.receiveShadow = o.receive ?? true;
    room.add(mesh);
    collect?.push(mesh);
    if (o.edges !== false) {
      const l = sketchEdges(geo, o.soft ? lineMatSoft : lineMat, o.threshold);
      l.position.copy(mesh.position);
      l.rotation.copy(mesh.rotation);
      room.add(l);
      collect?.push(l);
    }
    return mesh;
  };
  const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
  const rbox = (w: number, h: number, d: number, r = 0.06) => new RoundedBoxGeometry(w, h, d, 3, r);

  // ── shell ──────────────────────────────────────────────────────────
  const floorTop = std(0xffffff, { map: floorTex, roughness: 0.6 });
  const floorEdge = std(C.floorEdge);
  const floorMats = [floorEdge, floorEdge, floorTop, floorEdge, floorEdge, floorEdge];
  add(box(6.15, 0.14, 5.15), floorMats, [2.925, -0.07, 2.425], { cast: false });

  const wallMat = std(C.wall);
  const wallSideMat = std(C.wallSide);
  const wallMats = [wallSideMat, wallMat, wallSideMat, wallMat, wallMat, wallMat];
  // Laminate (TV wall slats, console, display unit, skirting) share these two.
  const woodMat = std(C.walnut, { roughness: 0.7 });
  const woodLightMat = std(C.walnutLight, { roughness: 0.7 });
  const glowMats: THREE.MeshBasicMaterial[] = [];
  add(box(6.15, 3, 0.15), wallMats, [2.925, 1.5, -0.075], { cast: false });
  add(box(0.15, 3, 5), wallMats, [-0.075, 1.5, 2.5], { cast: false });
  // skirting
  add(box(6, 0.08, 0.02), woodMat, [3, 0.04, 0.01], { edges: false });
  add(box(0.02, 0.08, 5), woodMat, [0.01, 0.04, 2.5], { edges: false });

  // ── false ceiling band with warm cove glow ─────────────────────────
  const ceilMat = std(0xfbf8f3);
  collect = ceilingParts;
  add(box(6, 0.12, 0.62), ceilMat, [3, 2.86, 0.31], { cast: false });
  add(box(0.62, 0.12, 4.38), ceilMat, [0.31, 2.86, 2.81], { cast: false });
  add(box(5.38, 0.025, 0.03), glowMat(C.glow), [3.31, 2.79, 0.63], {
    edges: false,
    cast: false,
  });
  add(box(0.03, 0.025, 4.38), glowMat(C.glow), [0.63, 2.79, 2.81], {
    edges: false,
    cast: false,
  });
  // downlights
  for (const x of [1.6, 3, 4.4])
    add(new THREE.CylinderGeometry(0.05, 0.05, 0.01, 16), glowMat(0xfff2d6), [x, 2.795, 0.31], {
      edges: false,
      cast: false,
    });
  collect = null;

  // ── TV wall: walnut slats + marble panel + floating console ────────
  const slatMat = woodMat;
  for (const [x0, x1] of [
    [1.05, 1.85],
    [3.95, 4.75],
  ] as const) {
    for (let x = x0; x < x1; x += 0.09)
      add(box(0.05, 2.62, 0.05), slatMat, [x + 0.025, 1.31, 0.03], {
        soft: true,
        cast: false,
      });
  }
  const marbleMat = std(0xffffff, { map: marbleTex, roughness: 0.35 });
  add(box(2.1, 2.3, 0.04), marbleMat, [2.9, 1.4, 0.02], { cast: false });
  add(box(1.35, 0.78, 0.05), std(C.black, { roughness: 0.3, metalness: 0.2 }), [2.9, 1.55, 0.065]);
  add(
    rbox(2.8, 0.34, 0.46, 0.03),
    [woodMat, woodMat, std(C.cream), woodMat, woodLightMat, woodMat],
    [2.9, 0.5, 0.25],
  );
  add(box(2.6, 0.02, 0.02), glowMat(C.glow), [2.9, 0.32, 0.46], {
    edges: false,
    cast: false,
  });
  add(new THREE.CylinderGeometry(0.06, 0.08, 0.26, 18), std(C.cream), [2.2, 0.8, 0.25]);
  add(
    new THREE.SphereGeometry(0.09, 16, 12),
    std(C.brass, { metalness: 0.5, roughness: 0.35 }),
    [3.6, 0.76, 0.25],
  );

  // ── display unit with backlit shelves on the left wall ─────────────
  const du = { z0: 0.35, z1: 1.75 };
  const duW = du.z1 - du.z0;
  const duZ = (du.z0 + du.z1) / 2;
  const duMat = woodMat;
  add(box(0.03, 2.3, duW - 0.08), std(C.oak), [0.03, 1.4, duZ], {
    soft: true,
    cast: false,
  });
  add(box(0.46, 0.06, duW), duMat, [0.23, 2.55, duZ]);
  add(
    rbox(0.46, 0.34, duW, 0.02),
    [duMat, duMat, duMat, duMat, woodLightMat, duMat],
    [0.23, 0.17, duZ],
  );
  for (const z of [du.z0 + 0.025, du.z1 - 0.025])
    add(box(0.46, 2.58, 0.05), duMat, [0.23, 1.29, z]);
  for (const y of [0.85, 1.35, 1.85]) {
    add(box(0.42, 0.035, duW - 0.1), std(C.oak), [0.22, y, duZ], {
      soft: true,
    });
    add(box(0.02, 0.015, duW - 0.14), glowMat(C.glow), [0.41, y - 0.03, duZ], {
      edges: false,
      cast: false,
    });
  }
  add(new THREE.CylinderGeometry(0.06, 0.07, 0.26, 14), std(C.terracotta), [0.22, 1.0, 0.7], {
    threshold: 50,
  });
  add(box(0.2, 0.22, 0.05), std(C.sage), [0.18, 1.48, 1.35]);
  add(
    new THREE.SphereGeometry(0.08, 14, 10),
    std(C.brass, { metalness: 0.5, roughness: 0.35 }),
    [0.22, 1.95, 0.85],
    { soft: true, threshold: 50 },
  );
  add(box(0.18, 0.1, 0.3), std(C.cream), [0.2, 1.92, 1.4], { soft: true });

  // ── window + sheer curtain on the left wall ────────────────────────
  add(box(0.06, 1.55, 1.7), std(C.black), [0.02, 1.62, 3.55], { cast: false });
  add(
    box(0.02, 1.43, 1.58),
    std(C.glass, {
      roughness: 0.1,
      emissive: new THREE.Color(0xdbe9ef),
      emissiveIntensity: 0.35,
    }),
    [0.055, 1.62, 3.55],
    { edges: false, cast: false },
  );
  add(box(0.03, 1.43, 0.03), std(C.black), [0.07, 1.62, 3.55], {
    edges: false,
  });
  const curtainGeo = new THREE.PlaneGeometry(0.62, 2.55, 24, 1);
  const cp = curtainGeo.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < cp.count; i++)
    cp.setZ(i, Math.sin((cp.getX(i) / 0.62) * Math.PI * 7) * 0.035);
  curtainGeo.computeVertexNormals();
  const curtainMat = std(0xf6f1e8, { side: THREE.DoubleSide, roughness: 0.95 });
  for (const z of [2.55, 4.55])
    add(curtainGeo, curtainMat, [0.16, 1.39, z], {
      rotY: Math.PI / 2,
      soft: true,
      threshold: 60,
    });

  // ── rug, sofa, coffee table, lamp, plants ──────────────────────────
  add(box(3.3, 0.02, 2.3), std(0xffffff, { map: rugTex, roughness: 1 }), [3.05, 0.01, 2.55], {
    cast: false,
    soft: true,
  });

  const sofa = std(C.sofa, { roughness: 0.95 });
  const sofaDeep = std(C.sofaDeep, { roughness: 0.95 });
  // main run (faces the TV)
  add(rbox(3.0, 0.36, 0.95, 0.08), sofaDeep, [2.75, 0.22, 4.05]);
  add(rbox(3.0, 0.5, 0.25, 0.08), sofa, [2.75, 0.62, 4.42]);
  for (const x of [1.75, 2.75, 3.75]) add(rbox(0.96, 0.14, 0.68, 0.06), sofa, [x, 0.46, 3.95]);
  // chaise return
  add(rbox(0.95, 0.36, 1.6, 0.08), sofaDeep, [4.7, 0.22, 3.25]);
  add(rbox(0.25, 0.5, 2.35, 0.08), sofa, [5.07, 0.62, 3.6]);
  add(rbox(0.68, 0.14, 1.5, 0.06), sofa, [4.62, 0.46, 3.2]);
  add(rbox(0.22, 0.48, 0.95, 0.08), sofa, [1.17, 0.42, 4.05]);
  // cushions
  add(rbox(0.42, 0.38, 0.12, 0.05), std(C.rust), [1.7, 0.74, 4.22]);
  add(rbox(0.42, 0.38, 0.12, 0.05), std(C.sage), [2.2, 0.74, 4.24]);
  add(rbox(0.12, 0.38, 0.42, 0.05), std(C.rust), [4.88, 0.74, 3.0]);

  // round marble coffee table
  const tableTopMat = std(0xffffff, { map: marbleTex, roughness: 0.3 });
  add(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 40), tableTopMat, [3.0, 0.42, 2.55], {
    threshold: 50,
  });
  add(new THREE.CylinderGeometry(0.07, 0.16, 0.38, 24), std(C.black), [3.0, 0.2, 2.55], {
    soft: true,
    threshold: 50,
  });
  add(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 16), std(C.sage), [3.15, 0.5, 2.45], {
    soft: true,
    threshold: 50,
  });
  add(box(0.32, 0.04, 0.24), std(C.rust), [2.85, 0.465, 2.65], { soft: true });

  // arc floor lamp
  const lampMat = std(C.brass, { metalness: 0.6, roughness: 0.3 });
  add(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 24), std(C.black), [5.35, 0.02, 4.7], {
    soft: true,
    threshold: 50,
  });
  const arc = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 1.7, 0),
      new THREE.Vector3(-0.35, 2.15, -0.35),
      new THREE.Vector3(-0.85, 1.95, -0.85),
    ]),
    40,
    0.018,
    8,
  );
  add(arc, lampMat, [5.35, 0.03, 4.7], { edges: false });
  add(
    new THREE.SphereGeometry(0.17, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    std(C.brass, { metalness: 0.5, roughness: 0.35, side: THREE.DoubleSide }),
    [4.5, 1.86, 3.85],
    { soft: true, threshold: 50 },
  );
  add(new THREE.SphereGeometry(0.08, 12, 8), glowMat(C.glow), [4.5, 1.84, 3.85], {
    edges: false,
    cast: false,
  });

  // plants
  const plant = (x: number, z: number, s: number, seed: number) => {
    const r = rand(seed);
    add(
      new THREE.CylinderGeometry(0.2 * s, 0.15 * s, 0.42 * s, 24),
      std(C.terracotta),
      [x, 0.21 * s, z],
      { threshold: 50 },
    );
    for (let i = 0; i < 9; i++) {
      const a = r() * Math.PI * 2;
      const h = 0.55 + r() * 0.75;
      const leaf = new THREE.SphereGeometry(0.11 * s, 10, 8);
      leaf.scale(0.7, 2.4, 0.35);
      const m = add(
        leaf,
        std(i % 2 ? C.leaf : C.leafDark),
        [x + Math.cos(a) * 0.14 * s, (0.42 + h * 0.55) * s, z + Math.sin(a) * 0.14 * s],
        { soft: true, threshold: 60 },
      );
      m.rotation.set(Math.sin(a) * 0.5, a, Math.cos(a) * 0.5);
      (room.children[room.children.length - 1] as THREE.Object3D).rotation.copy(m.rotation);
    }
  };
  plant(0.62, 2.15, 1.05, 3);
  plant(5.45, 0.55, 1.2, 9);

  // wall art on the back wall's right side
  add(box(0.75, 0.95, 0.03), std(C.black), [5.35, 1.7, 0.02], { soft: true });
  add(box(0.65, 0.85, 0.02), std(0xe9dccb), [5.35, 1.7, 0.04], {
    edges: false,
  });
  add(new THREE.CircleGeometry(0.2, 32), std(C.rust), [5.35, 1.78, 0.055], {
    edges: false,
    cast: false,
  });

  // ── plan-only outlines (soft furniture reads poorly from above) ───
  const planLineMat = new THREE.LineBasicMaterial({
    color: INK,
    transparent: true,
    opacity: 0,
  });
  const planOutline = (pts: [number, number][], closed = true) => {
    const v: number[] = [];
    const n = closed ? pts.length : pts.length - 1;
    for (let i = 0; i < n; i++) {
      const a = pts[i]!;
      const b = pts[(i + 1) % pts.length]!;
      v.push(a[0], 3.05, a[1], b[0], 3.05, b[1]);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    const l = new THREE.LineSegments(g, planLineMat);
    l.visible = false;
    room.add(l);
    planParts.push(l);
  };
  const planParts: THREE.LineSegments[] = [];
  // L-sofa outline, back cushions and seat splits
  planOutline([
    [1.06, 3.57],
    [4.22, 3.57],
    [4.22, 2.43],
    [5.2, 2.43],
    [5.2, 4.78],
    [4.25, 4.78],
    [4.25, 4.55],
    [1.06, 4.55],
  ]);
  planOutline(
    [
      [1.28, 4.3],
      [4.95, 4.3],
      [4.95, 2.43],
    ],
    false,
  );
  for (const x of [2.25, 3.25])
    planOutline(
      [
        [x, 3.57],
        [x, 4.3],
      ],
      false,
    );
  planOutline(
    [
      [4.22, 3.3],
      [4.95, 3.3],
    ],
    false,
  );
  // TV console and marble panel line
  planOutline([
    [1.5, 0.03],
    [4.3, 0.03],
    [4.3, 0.48],
    [1.5, 0.48],
  ]);
  planOutline(
    [
      [1.85, 0.06],
      [3.95, 0.06],
    ],
    false,
  );

  // ── lights ─────────────────────────────────────────────────────────
  scene.add(new THREE.HemisphereLight(0xfffaf2, 0xd8c8b4, 1.55));
  const sun = new THREE.DirectionalLight(0xfff1de, 2.1);
  sun.position.set(7, 9, 6);
  sun.target.position.set(3, 0, 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -6;
  sun.shadow.camera.right = 6;
  sun.shadow.camera.top = 6;
  sun.shadow.camera.bottom = -6;
  sun.shadow.radius = 4;
  sun.shadow.bias = -0.0008;
  scene.add(sun, sun.target);

  // centre the room on the origin so it turns about its middle
  room.position.set(-3, 0, -2.5);
  const pivot = new THREE.Group();
  scene.remove(room);
  pivot.add(room);
  scene.add(pivot);

  // ── finishes (the room designer) ───────────────────────────────────
  type Tinted = THREE.Material & { color: THREE.Color };
  const colorTargets = new Map<Tinted, THREE.Color>();
  const tint = (m: Tinted, hex: string, k = 1) => {
    const c = new THREE.Color(hex);
    if (k !== 1) c.multiplyScalar(k);
    colorTargets.set(m, c);
  };
  let current: Finishes | null = null;
  const setFinishes = (f: Finishes) => {
    const prev = current;
    current = { ...f };
    const wall = swatchOf("wall", f.wall);
    tint(wallMat, wall.color);
    tint(wallSideMat, wall.color, 0.92);
    const wood = swatchOf("wood", f.wood);
    tint(woodMat, wood.color);
    tint(woodLightMat, wood.color, f.wood === "white" ? 0.96 : 1.22);
    const sofaSw = swatchOf("sofa", f.sofa);
    tint(sofa, sofaSw.color);
    tint(sofaDeep, sofaSw.color, 0.86);
    const light = swatchOf("light", f.light);
    for (const g of glowMats) tint(g, light.color);
    if (!prev || prev.marble !== f.marble) {
      const m = swatchOf("marble", f.marble);
      const old = marbleTex;
      marbleTex = marbleTexture(m.color, m.vein);
      marbleMat.map = marbleTex;
      tableTopMat.map = marbleTex;
      marbleMat.needsUpdate = tableTopMat.needsUpdate = true;
      old.dispose();
    }
    if (!prev || prev.floor !== f.floor) {
      const fl = swatchOf("floor", f.floor);
      const old = floorTex;
      floorTex =
        fl.kind === "tile"
          ? tileFloorTexture(fl.color, fl.vein ?? "#B9B2A9")
          : woodFloorTexture(fl.color);
      floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
      floorTex.repeat.set(fl.kind === "tile" ? 1.5 : 1.4, fl.kind === "tile" ? 1.25 : 1.2);
      floorTop.map = floorTex;
      floorTop.needsUpdate = true;
      tint(floorEdge, fl.color, 0.8);
      old.dispose();
    }
  };

  // ── camera (isometric-ish orthographic) ────────────────────────────
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  // Two views: the isometric model and a straight-down plan (back wall at the top).
  const isoDir = new THREE.Vector3(1, 0.86, 1.08).normalize();
  const planDir = new THREE.Vector3(0, 1, 0.0001).normalize();
  const isoUp = new THREE.Vector3(0, 1, 0);
  const planUp = new THREE.Vector3(0, 0, -1);
  const isoLook = new THREE.Vector3(0, 1.3, 0);
  const planLook = new THREE.Vector3(0, 0, 0);
  let viewTarget = opts.initialView === "plan" ? 0 : 1;
  let viewK = viewTarget;
  let aspect = 1;
  const dir = new THREE.Vector3();
  const up = new THREE.Vector3();
  const look = new THREE.Vector3();

  const placeCamera = () => {
    const k = viewK * viewK * (3 - 2 * viewK); // smoothstep
    dir.copy(planDir).lerp(isoDir, k).normalize();
    up.copy(planUp).lerp(isoUp, k).normalize();
    look.copy(planLook).lerp(isoLook, k);
    camera.up.copy(up);
    camera.position.copy(look).addScaledVector(dir, 30);
    camera.lookAt(look);
    const isoHalf = Math.max(7.6 / 2, 9.2 / aspect / 2);
    const planHalf = Math.max(6.6 / 2, 7.8 / aspect / 2);
    const halfH = planHalf + (isoHalf - planHalf) * k;
    camera.left = -halfH * aspect;
    camera.right = halfH * aspect;
    camera.top = halfH;
    camera.bottom = -halfH;
    camera.updateProjectionMatrix();
  };

  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    aspect = w / h;
    placeCamera();
  };
  resize();

  const anchorsDef: RoomAnchor[] = [
    { id: "ceiling", position: new THREE.Vector3(0.31, 2.92, 3.4) },
    { id: "tv", position: new THREE.Vector3(4.75, 2.62, 0.06) },
    { id: "display", position: new THREE.Vector3(0.42, 1.6, 1.05) },
    { id: "sofa", position: new THREE.Vector3(1.6, 0.85, 4.5) },
    // plan call-outs (floor level)
    { id: "plan-width", position: new THREE.Vector3(3, 0, -0.55) },
    { id: "plan-depth", position: new THREE.Vector3(-0.55, 0, 2.5) },
    { id: "plan-tv", position: new THREE.Vector3(2.9, 0, 0.75) },
    { id: "plan-display", position: new THREE.Vector3(0.75, 0, 1.05) },
    { id: "plan-window", position: new THREE.Vector3(0.75, 0, 3.55) },
    { id: "plan-sofa", position: new THREE.Vector3(2.75, 0, 4.85) },
    { id: "plan-table", position: new THREE.Vector3(3.0, 0, 3.25) },
  ];

  const tmp = new THREE.Vector3();
  const anchors = () =>
    anchorsDef.map((a) => {
      tmp.copy(a.position);
      room.localToWorld(tmp);
      tmp.project(camera);
      return { id: a.id, x: (tmp.x + 1) / 2, y: (1 - tmp.y) / 2 };
    });

  // ── animation ──────────────────────────────────────────────────────
  let drag: number | null = null;
  let angle = 0;
  let raf = 0;
  let visible = false;
  // The sketch-to-colour intro starts the first time the room scrolls into view.
  let start: number | null = null;
  const frameCbs: (() => void)[] = [];
  const BASE = 0;

  const ease = (k: number) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.pow(1 - k, 3));
  let solid = false;

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    if (!visible) return;
    if (start === null) start = now + opts.introDelay;
    const t = (now - start) / 1000;
    // sketch first, then colour
    const lineK = opts.reducedMotion ? 1 : ease(t / 0.9);
    const fillK = opts.reducedMotion ? 1 : ease((t - 0.7) / 1.3);
    const prevView = viewK;
    viewK = opts.reducedMotion ? viewTarget : viewK + (viewTarget - viewK) * 0.075;
    if (Math.abs(viewTarget - viewK) < 0.002) viewK = viewTarget;
    if (viewK !== prevView) placeCamera();
    const plan = 1 - viewK;
    lineMat.opacity = (0.62 * lineK - 0.22 * fillK) * viewK + 0.9 * lineK * plan;
    lineMatSoft.opacity = (0.32 * lineK - 0.12 * fillK) * viewK + 0.5 * lineK * plan;
    const showCeiling = viewK > 0.55;
    planLineMat.opacity = 0.85 * lineK * Math.max(0, (plan - 0.4) / 0.6);
    const showPlan = plan > 0.4;
    if (planParts[0] && planParts[0].visible !== showPlan)
      for (const o of planParts) o.visible = showPlan;
    if (ceilingParts[0] && ceilingParts[0].visible !== showCeiling)
      for (const o of ceilingParts) o.visible = showCeiling;
    const fillOpacity = fillK * Math.max(0, (viewK - 0.25) / 0.75);
    const wantSolid = fillOpacity >= 0.999;
    if (wantSolid !== solid) {
      for (const m of fills) {
        m.transparent = !wantSolid;
        m.needsUpdate = true;
      }
      solid = wantSolid;
    }
    if (!solid) for (const m of fills) m.opacity = fillOpacity;
    else for (const m of fills) m.opacity = 1;
    const sway = opts.reducedMotion ? BASE : BASE + Math.sin(Math.max(0, t) * 0.32) * 14;
    const target = viewTarget === 0 ? 0 : (drag ?? sway);
    angle += (target - angle) * (drag === null || viewTarget === 0 ? 0.05 : 0.2);
    for (const [m, c] of colorTargets) {
      m.color.lerp(c, 0.14);
      if (
        Math.abs(m.color.r - c.r) + Math.abs(m.color.g - c.g) + Math.abs(m.color.b - c.b) <
        0.003
      ) {
        m.color.copy(c);
        colorTargets.delete(m);
      }
    }
    pivot.rotation.y = THREE.MathUtils.degToRad(angle);
    renderer.render(scene, camera);
    for (const cb of frameCbs) cb();
  };
  raf = requestAnimationFrame(tick);

  const io = new IntersectionObserver((e) => {
    visible = e.some((x) => x.isIntersecting);
  });
  io.observe(canvas);

  return {
    anchors,
    setFinishes,
    setDrag: (deg) => {
      drag = deg === null ? null : Math.max(-70, Math.min(70, deg));
    },
    setView: (v) => {
      viewTarget = v === "plan" ? 0 : 1;
    },
    resize,
    onFrame: (cb) => frameCbs.push(cb),
    dispose: () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      renderer.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
      });
      for (const m of fills) m.dispose();
      floorTex.dispose();
      marbleTex.dispose();
      rugTex.dispose();
    },
  };
}
