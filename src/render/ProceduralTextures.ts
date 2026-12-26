import * as THREE from 'three';

export type SurfaceName =
  | 'concrete'
  | 'plaster'
  | 'stone'
  | 'paving'
  | 'genteng'
  | 'metal'
  | 'forestFloor'
  | 'ashGround'
  | 'asphalt'
  | 'labTile'
  | 'wood'
  | 'hazard'
  | 'bark'
  | 'batik';

export interface SurfaceMaps {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

const N = 512;
const cache = new Map<SurfaceName, SurfaceMaps>();

// ---------------------------------------------------------------------------
// Tileable noise fields
// ---------------------------------------------------------------------------
function hash2(x: number, y: number, seed: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function valueNoise(x: number, y: number, px: number, py: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const fx = x - xi;
  const fy = y - yi;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const x0 = ((xi % px) + px) % px;
  const x1 = (x0 + 1) % px;
  const y0 = ((yi % py) + py) % py;
  const y1 = (y0 + 1) % py;
  const a = hash2(x0, y0, seed);
  const b = hash2(x1, y0, seed);
  const c = hash2(x0, y1, seed);
  const d = hash2(x1, y1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

const fields = new Map<string, Float32Array>();

/** fbm over the unit tile. perX/perY differ to get streaks and grain. */
function field(perX: number, perY: number, oct: number, seed: number): Float32Array {
  const key = `${perX}:${perY}:${oct}:${seed}`;
  const hit = fields.get(key);
  if (hit) return hit;
  const out = new Float32Array(N * N);
  let amp = 0.5;
  let sum = 0;
  for (let o = 0; o < oct; o++) {
    const px = perX << o;
    const py = perY << o;
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        out[y * N + x] += amp * valueNoise((x / N) * px, (y / N) * py, px, py, seed + o * 17);
      }
    }
    sum += amp;
    amp *= 0.5;
  }
  for (let i = 0; i < out.length; i++) out[i] /= sum;
  fields.set(key, out);
  return out;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type RGB = [number, number, number];
const mixRGB = (a: RGB, b: RGB, t: number): RGB => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

/** One texel: sRGB colour 0..255, height 0..1, roughness 0..1 */
interface Texel {
  c: RGB;
  h: number;
  r: number;
}

type Painter = (x: number, y: number, i: number) => Texel;

/** Distance to the nearest edge of a w×h cell grid (optionally running bond), in texels. */
function cell(x: number, y: number, w: number, h: number, bond = 0): { ix: number; iy: number; edge: number; u: number; v: number } {
  const iy = Math.floor(y / h);
  const xs = (x + (iy % 2) * bond * w) % N;
  const ix = Math.floor(xs / w);
  const u = xs - ix * w;
  const v = y - iy * h;
  return { ix, iy, edge: Math.min(u, w - u, v, h - v), u: u / w, v: v / h };
}

function painterFor(name: SurfaceName): { paint: Painter; bump: number } {
  const cloud = field(4, 4, 5, 3);
  const cloud2 = field(3, 3, 5, 91);
  const fine = field(48, 48, 3, 21);
  const streak = field(40, 3, 4, 55);
  const crackAt = (i: number, w = 0.012) => {
    const a = Math.abs(cloud2[i] - 0.5);
    return (1 - smooth(0, w, a)) * smooth(0.5, 0.62, cloud[i]);
  };

  switch (name) {
    case 'concrete':
      return {
        bump: 2.2,
        paint: (x, y, i) => {
          const g = cell(x, y, 256, 256);
          const joint = 1 - smooth(1.5, 4, g.edge);
          const hole = [32, 224].some((hx) => Math.hypot((x % 256) - hx, (y % 256) - 128) < 6) ? 1 : 0;
          const crack = crackAt(i);
          const stain = smooth(0.5, 0.75, streak[i]) * 0.55;
          let c: RGB = mixRGB([142, 137, 130], [176, 170, 160], cloud[i] * 1.3 - 0.2);
          c = mixRGB(c, [84, 78, 74], stain * 0.6);
          c = mixRGB(c, [52, 47, 44], Math.max(joint * 0.6, crack * 0.85, hole * 0.6));
          const k = 0.92 + fine[i] * 0.16;
          return { c: [c[0] * k, c[1] * k, c[2] * k], h: 0.6 + fine[i] * 0.12 + cloud[i] * 0.15 - joint * 0.35 - crack * 0.4 - hole * 0.4, r: 0.82 + fine[i] * 0.14 };
        }
      };
    case 'plaster':
      return {
        bump: 2.0,
        paint: (x, y, i) => {
          const peel = smooth(0.7, 0.722, cloud2[i] * 0.7 + fine[i] * 0.12 + cloud[i] * 0.24);
          const b = cell(x, y, 64, 25.6, 0.5);
          const mortar = 1 - smooth(1, 2.6, b.edge);
          const tone = hash2(b.ix, b.iy, 7);
          const brick = mixRGB(mixRGB([146, 100, 78], [168, 124, 98], tone), [158, 146, 130], mortar);
          let c: RGB = mixRGB([224, 214, 196], [202, 188, 166], cloud[i]);
          c = mixRGB(c, [128, 112, 96], smooth(0.52, 0.8, streak[i]) * 0.5);
          c = mixRGB(c, brick, peel);
          const crack = crackAt(i, 0.007) * (1 - peel);
          c = mixRGB(c, [92, 80, 70], crack * 0.8);
          return { c, h: mix(0.75 + fine[i] * 0.05, 0.45 - mortar * 0.15, peel) - crack * 0.25, r: 0.86 + peel * 0.08 };
        }
      };
    case 'stone':
      return {
        bump: 2.4,
        paint: (x, y, i) => {
          const g = cell(x, y, 256, 128, 0.5);
          const joint = 1 - smooth(1, 4, g.edge);
          const t = hash2(g.ix, g.iy, 13);
          let c: RGB = mixRGB([196, 188, 174], [222, 214, 198], t * 0.7 + cloud[i] * 0.3);
          c = mixRGB(c, [140, 128, 112], smooth(0.5, 0.8, streak[i]) * 0.45);
          c = mixRGB(c, [96, 88, 78], joint * 0.75);
          return { c, h: 0.65 + t * 0.06 + fine[i] * 0.08 - joint * 0.4, r: 0.7 + fine[i] * 0.2 };
        }
      };
    case 'paving':
      return {
        bump: 3.0,
        paint: (x, y, i) => {
          const g = cell(x, y, 64, 64, 0.5);
          const joint = 1 - smooth(1.5, 5, g.edge + fine[i] * 3 - 1.5);
          const t = hash2(g.ix, g.iy, 29);
          const lost = t > 0.93 ? 1 : 0;
          let c: RGB = mixRGB([132, 122, 114], [168, 154, 140], t);
          c = mixRGB(c, [104, 78, 62], hash2(g.ix, g.iy, 5) > 0.8 ? 0.45 : 0);
          c = mixRGB(c, [74, 72, 52], Math.max(joint, lost * 0.8));
          const k = 0.86 + cloud[i] * 0.28;
          return { c: [c[0] * k, c[1] * k, c[2] * k], h: 0.6 + t * 0.12 - joint * 0.4 - lost * 0.3 + fine[i] * 0.08, r: 0.8 + fine[i] * 0.16 };
        }
      };
    case 'genteng':
      return {
        bump: 5.0,
        paint: (x, y, i) => {
          const w = 64;
          const h = 64;
          const row = Math.floor(y / h);
          const xs = (x + (row % 2) * (w / 2)) % N;
          const col = Math.floor(xs / w);
          const u = (xs % w) / w;
          const v = (y % h) / h;
          const t = hash2(col, row, 41);
          const arch = Math.sin(u * Math.PI);
          let c: RGB = mixRGB([142, 70, 48], [186, 102, 68], t * 0.75 + cloud[i] * 0.25);
          c = mixRGB(c, [70, 54, 48], smooth(0.52, 0.76, cloud2[i]) * 0.65);
          const k = (0.5 + 0.5 * smooth(0, 0.22, v)) * (0.62 + 0.38 * smooth(0, 0.3, arch));
          return { c: [c[0] * k, c[1] * k, c[2] * k], h: arch * 0.45 + v * 0.45, r: 0.78 + fine[i] * 0.18 };
        }
      };
    case 'metal':
      return {
        bump: 1.6,
        paint: (x, y, i) => {
          const g = cell(x, y, 256, 256);
          const seam = 1 - smooth(1.5, 4, g.edge);
          const rx = Math.min(g.u, 1 - g.u) * 256;
          const ry = Math.min(g.v, 1 - g.v) * 256;
          const rivet = Math.hypot(rx - 16, (ry % 56) - 16) < 5 || Math.hypot(ry - 16, (rx % 56) - 16) < 5 ? 1 : 0;
          const rust = smooth(0.54, 0.64, cloud[i] * 0.75 + fine[i] * 0.16 + seam * 0.12 + streak[i] * 0.12);
          let c: RGB = mixRGB([150, 152, 150], [172, 172, 166], cloud2[i]);
          c = mixRGB(c, mixRGB([108, 58, 34], [150, 88, 48], fine[i]), rust * 0.9);
          c = mixRGB(c, [36, 34, 34], seam * 0.8);
          return { c, h: 0.55 + rivet * 0.3 - seam * 0.4 + rust * fine[i] * 0.16, r: mix(0.42 + fine[i] * 0.12, 0.92, rust) };
        }
      };
    case 'forestFloor':
      return {
        bump: 3.0,
        paint: (x, y, i) => {
          const g = cell(x, y, 16, 16);
          const lh = hash2(g.ix, g.iy, 77);
          const ang = lh * 6.28;
          const lx = (g.u - 0.5) * Math.cos(ang) + (g.v - 0.5) * Math.sin(ang);
          const ly = -(g.u - 0.5) * Math.sin(ang) + (g.v - 0.5) * Math.cos(ang);
          const leaf = lh > 0.45 && Math.abs(lx) / 0.44 + Math.abs(ly) / 0.2 < 1 ? 1 : 0;
          const moss = smooth(0.46, 0.6, cloud[i] + (fine[i] - 0.5) * 0.25);
          let c: RGB = mixRGB([104, 86, 66], [134, 114, 86], cloud2[i]);
          c = mixRGB(c, mixRGB([84, 106, 60], [126, 146, 84], fine[i]), moss);
          c = mixRGB(c, mixRGB([164, 122, 72], [128, 108, 66], hash2(g.ix, g.iy, 8)), leaf * (1 - moss * 0.6));
          return { c, h: 0.4 + leaf * 0.09 + moss * 0.18 + fine[i] * 0.3, r: 0.94 };
        }
      };
    case 'ashGround':
      return {
        bump: 2.6,
        paint: (x, y, i) => {
          const g = cell(x, y, 32, 32);
          const s = hash2(g.ix, g.iy, 61);
          const px = 0.3 + 0.4 * hash2(g.ix, g.iy, 62);
          const py = 0.3 + 0.4 * hash2(g.ix, g.iy, 63);
          const rad = 0.08 + s * 0.16;
          const peb = s > 0.74 ? 1 - smooth(rad * 0.6, rad, Math.hypot(g.u - px, g.v - py)) : 0;
          const grass = smooth(0.5, 0.66, cloud[i] + (fine[i] - 0.5) * 0.3);
          let c: RGB = mixRGB([126, 114, 102], [152, 140, 126], cloud2[i]);
          c = mixRGB(c, mixRGB([112, 104, 62], [142, 126, 76], fine[i]), grass * 0.8);
          c = mixRGB(c, [150, 144, 138], peb * 0.7);
          const k = 0.88 + fine[i] * 0.24;
          return { c: [c[0] * k, c[1] * k, c[2] * k], h: 0.35 + fine[i] * 0.3 + peb * 0.22 + cloud[i] * 0.15, r: 0.95 };
        }
      };
    case 'asphalt':
      return {
        bump: 1.8,
        paint: (_x, _y, i) => {
          const crack = crackAt(i, 0.01);
          const patch = smooth(0.6, 0.615, cloud2[i]);
          let c: RGB = mixRGB([78, 77, 80], [102, 100, 100], fine[i] * 0.8 + cloud[i] * 0.2);
          c = mixRGB(c, [58, 57, 60], patch * 0.7);
          c = mixRGB(c, [30, 28, 28], crack * 0.9);
          return { c, h: 0.5 + fine[i] * 0.35 - crack * 0.6 + patch * 0.08, r: mix(0.86, 0.5, patch * 0.6) };
        }
      };
    case 'labTile':
      return {
        bump: 1.4,
        paint: (x, y, i) => {
          const g = cell(x, y, 128, 128);
          const joint = 1 - smooth(1, 3, g.edge);
          const t = hash2(g.ix, g.iy, 19);
          const chip = t > 0.93 ? smooth(0.5, 0.52, fine[i] * 0.4 + cloud2[i] * 0.6) : 0;
          let c: RGB = mixRGB([176, 182, 176], [198, 202, 192], t);
          c = mixRGB(c, [112, 104, 88], smooth(0.5, 0.72, cloud[i]) * 0.55);
          c = mixRGB(c, [70, 66, 60], Math.max(joint * 0.85, chip * 0.8));
          return { c, h: 0.7 - joint * 0.4 - chip * 0.35, r: mix(0.24 + smooth(0.45, 0.72, cloud[i]) * 0.5, 0.9, Math.max(joint, chip)) };
        }
      };
    case 'wood': {
      const grain = field(4, 64, 4, 71);
      return {
        bump: 2.0,
        paint: (x, y, i) => {
          const g = cell(x, y, 512, 85.34);
          const gap = 1 - smooth(1, 4, Math.min(g.v, 1 - g.v) * 85.34);
          const t = hash2(0, g.iy, 33);
          let c: RGB = mixRGB([112, 82, 56], [152, 118, 84], grain[i] * 0.8 + t * 0.35 - 0.1);
          c = mixRGB(c, [120, 114, 104], smooth(0.45, 0.7, cloud[i]) * 0.5);
          c = mixRGB(c, [26, 20, 16], gap);
          return { c, h: 0.55 + grain[i] * 0.3 + t * 0.08 - gap * 0.6, r: 0.82 + grain[i] * 0.1 };
        }
      };
    }
    case 'hazard':
      return {
        bump: 1.2,
        paint: (x, y, i) => {
          const s = ((x + y) % 128) / 128;
          const yellow = smooth(0.0, 0.015, s) * (1 - smooth(0.5, 0.515, s));
          const worn = smooth(0.55, 0.62, cloud[i] * 0.7 + fine[i] * 0.3);
          let c: RGB = mixRGB([46, 44, 44], [214, 152, 48], yellow);
          c = mixRGB(c, mixRGB([104, 74, 54], [130, 122, 114], cloud2[i]), worn * 0.85);
          return { c, h: 0.6 - worn * 0.14 + fine[i] * 0.05, r: mix(0.5, 0.86, worn) };
        }
      };
    case 'bark': {
      const rib = field(16, 3, 5, 83);
      return {
        bump: 4.0,
        paint: (_x, _y, i) => {
          const r = Math.abs(rib[i] - 0.5) * 2;
          const furrow = 1 - smooth(0.0, 0.22, r);
          let c: RGB = mixRGB([96, 78, 64], [134, 114, 94], fine[i] * 0.5 + r * 0.6);
          c = mixRGB(c, [84, 98, 62], smooth(0.52, 0.7, cloud[i]) * 0.55);
          c = mixRGB(c, [40, 31, 26], furrow * 0.8);
          return { c, h: 0.7 - furrow * 0.55 + fine[i] * 0.1, r: 0.94 };
        }
      };
    }
    case 'batik':
      // Kawung: four-petal lattice, gold on deep brown. Used for friezes and trims.
      return {
        bump: 1.6,
        paint: (x, y, i) => {
          const s = 128;
          const u = (x % s) / s - 0.5;
          const v = (y % s) / s - 0.5;
          const petal = (cx: number, cy: number, ang: number) => {
            const dx = u - cx;
            const dy = v - cy;
            const a = dx * Math.cos(ang) + dy * Math.sin(ang);
            const b = -dx * Math.sin(ang) + dy * Math.cos(ang);
            return Math.hypot(a / 0.3, b / 0.155);
          };
          const q = Math.PI / 4;
          const d = Math.min(petal(-0.25, -0.25, q), petal(0.25, 0.25, q), petal(0.25, -0.25, -q), petal(-0.25, 0.25, -q));
          const body = 1 - smooth(0.86, 0.94, d);
          const inner = (1 - smooth(0.36, 0.44, d)) * smooth(0.1, 0.2, d);
          const dot = 1 - smooth(0.03, 0.045, Math.hypot(u, v));
          const on = Math.max(body - inner, dot);
          const worn = smooth(0.6, 0.72, cloud[i]);
          let c: RGB = mixRGB([74, 44, 30], [214, 164, 92], on);
          c = mixRGB(c, [120, 100, 82], worn * 0.6);
          return { c, h: 0.4 + on * 0.4, r: mix(0.78, 0.46, on * (1 - worn)) };
        }
      };
  }
}

function toTexture(canvas: HTMLCanvasElement, srgb: boolean): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function getSurfaceMaps(name: SurfaceName): SurfaceMaps {
  const hit = cache.get(name);
  if (hit) return hit;

  const { paint, bump } = painterFor(name);
  const mk = () => {
    const c = document.createElement('canvas');
    c.width = c.height = N;
    const ctx = c.getContext('2d')!;
    return { c, ctx, img: ctx.createImageData(N, N) };
  };
  const col = mk();
  const nrm = mk();
  const rgh = mk();
  const height = new Float32Array(N * N);

  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const i = y * N + x;
      const t = paint(x, y, i);
      height[i] = t.h;
      const o = i * 4;
      col.img.data[o] = t.c[0];
      col.img.data[o + 1] = t.c[1];
      col.img.data[o + 2] = t.c[2];
      col.img.data[o + 3] = 255;
      const r = clamp01(t.r) * 255;
      rgh.img.data[o] = 255;
      rgh.img.data[o + 1] = r;
      rgh.img.data[o + 2] = 0;
      rgh.img.data[o + 3] = 255;
    }
  }
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const at = (dx: number, dy: number) => height[((y + dy + N) % N) * N + ((x + dx + N) % N)];
      const nx = (at(-1, 0) - at(1, 0)) * bump;
      const ny = (at(0, 1) - at(0, -1)) * bump;
      const l = 1 / Math.hypot(nx, ny, 1);
      const o = (y * N + x) * 4;
      nrm.img.data[o] = (nx * l * 0.5 + 0.5) * 255;
      nrm.img.data[o + 1] = (ny * l * 0.5 + 0.5) * 255;
      nrm.img.data[o + 2] = (l * 0.5 + 0.5) * 255;
      nrm.img.data[o + 3] = 255;
    }
  }
  for (const t of [col, nrm, rgh]) t.ctx.putImageData(t.img, 0, 0);

  const maps: SurfaceMaps = { map: toTexture(col.c, true), normalMap: toTexture(nrm.c, false), roughnessMap: toTexture(rgh.c, false) };
  cache.set(name, maps);
  return maps;
}

// ---------------------------------------------------------------------------
// Foliage cards
// ---------------------------------------------------------------------------
let leafTex: THREE.CanvasTexture | null = null;
export function getLeafTexture(): THREE.CanvasTexture {
  if (leafTex) return leafTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = 'rgba(92,112,58,0)';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 95; i++) {
    const a = hash2(i, 1, 5) * Math.PI * 2;
    const r = Math.sqrt(hash2(i, 2, 5)) * 100;
    const x = 128 + Math.cos(a) * r;
    const y = 128 + Math.sin(a) * r;
    const l = 15 + hash2(i, 3, 5) * 12;
    const t = hash2(i, 4, 5);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a + (hash2(i, 6, 5) - 0.5) * 2);
    ctx.fillStyle = `rgb(${88 + t * 74},${108 + t * 58},${54 + t * 30})`;
    ctx.beginPath();
    ctx.moveTo(-l, 0);
    ctx.quadraticCurveTo(0, -l * 0.6, l, 0);
    ctx.quadraticCurveTo(0, l * 0.6, -l, 0);
    ctx.fill();
    ctx.restore();
  }
  leafTex = new THREE.CanvasTexture(c);
  leafTex.colorSpace = THREE.SRGBColorSpace;
  leafTex.anisotropy = 4;
  return leafTex;
}

let grassTex: THREE.CanvasTexture | null = null;
export function getGrassTexture(): THREE.CanvasTexture {
  if (grassTex) return grassTex;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  for (let i = 0; i < 46; i++) {
    const x = 18 + hash2(i, 1, 9) * 220;
    const hgt = 46 + hash2(i, 2, 9) * 76;
    const lean = (hash2(i, 3, 9) - 0.5) * 56;
    const w = 2.4 + hash2(i, 4, 9) * 2.6;
    const t = hash2(i, 5, 9);
    ctx.fillStyle = `rgb(${132 + t * 64},${124 + t * 46},${72 + t * 34})`;
    ctx.beginPath();
    ctx.moveTo(x - w, 128);
    ctx.quadraticCurveTo(x + lean * 0.3, 128 - hgt * 0.6, x + lean, 128 - hgt);
    ctx.quadraticCurveTo(x + lean * 0.3 + w, 128 - hgt * 0.6, x + w, 128);
    ctx.fill();
  }
  grassTex = new THREE.CanvasTexture(c);
  grassTex.colorSpace = THREE.SRGBColorSpace;
  return grassTex;
}

// ---------------------------------------------------------------------------
// Signage
// ---------------------------------------------------------------------------
const signCache = new Map<string, THREE.CanvasTexture>();

export interface SignStyle {
  bg?: string;
  fg?: string;
  accent?: string;
  aspect?: number;
}

/** Enamel campus sign, typeset large enough to be read at walking distance. */
export function makeSignTexture(title: string, subtitle = '', style: SignStyle = {}): THREE.CanvasTexture {
  const { bg = '#1f3b4d', fg = '#f6ecdc', accent = '#f0b46c', aspect = 4 } = style;
  const key = [title, subtitle, bg, fg, accent, aspect].join('|');
  const hit = signCache.get(key);
  if (hit) return hit;

  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = Math.round(1024 / aspect);
  const ctx = c.getContext('2d')!;
  const H = c.height;

  const draw = () => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, H);
    ctx.fillStyle = accent;
    ctx.fillRect(0, H - H * 0.045, 1024, H * 0.045);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    const fit = (text: string, weight: number, max: number) => {
      let s = max;
      do {
        ctx.font = `${weight} ${s}px 'Archivo Variable', 'Helvetica Neue', Arial, sans-serif`;
        s -= 2;
      } while (ctx.measureText(text).width > 920 && s > 12);
    };
    ctx.fillStyle = fg;
    fit(title, 700, H * 0.36);
    ctx.fillText(title, 52, subtitle ? H * 0.38 : H * 0.5);
    if (subtitle) {
      ctx.fillStyle = accent;
      fit(subtitle, 500, H * 0.2);
      ctx.fillText(subtitle, 52, H * 0.7);
    }
    // Grime and chipped enamel
    for (let i = 0; i < 260; i++) {
      const t = hash2(i, 1, 3);
      ctx.fillStyle = t > 0.8 ? 'rgba(120,72,44,0.5)' : 'rgba(30,24,20,0.10)';
      const ex = hash2(i, 2, 3);
      const x = t > 0.8 ? (ex > 0.5 ? 1024 - Math.pow(hash2(i, 5, 3), 3) * 90 : Math.pow(hash2(i, 5, 3), 3) * 90) : ex * 1024;
      ctx.beginPath();
      ctx.ellipse(x, hash2(i, 3, 3) * H, 2 + hash2(i, 4, 3) * 10, 2 + hash2(i, 6, 3) * 6, t * 6, 0, 7);
      ctx.fill();
    }
  };
  draw();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  // Repaint once the bundled typeface is available.
  document.fonts?.load("700 40px 'Archivo Variable'").then(() => {
    draw();
    tex.needsUpdate = true;
  });
  signCache.set(key, tex);
  return tex;
}
