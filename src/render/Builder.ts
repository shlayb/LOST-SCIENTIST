import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { createSurfaceMaterial } from './SurfaceMaterial';
import { getGrassTexture, getLeafTexture } from './ProceduralTextures';

export interface Place {
  rx?: number;
  ry?: number;
  rz?: number;
  s?: number | [number, number, number];
}

/**
 * Collects parts and merges them per material, so a building made of hundreds of pieces costs
 * a handful of draw calls. Texture coordinates are laid out in metres using the material's tile size.
 */
export class Builder {
  private parts = new Map<THREE.Material, THREE.BufferGeometry[]>();

  add(geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0, p: Place = {}): this {
    const s = p.s === undefined ? [1, 1, 1] : typeof p.s === 'number' ? [p.s, p.s, p.s] : p.s;
    const g = layoutUV(geo, (mat.userData.tile as number) ?? 1, s as [number, number, number]);
    g.applyMatrix4(
      new THREE.Matrix4().compose(
        new THREE.Vector3(x, y, z),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0)),
        new THREE.Vector3(s[0], s[1], s[2])
      )
    );
    const list = this.parts.get(mat);
    if (list) list.push(g);
    else this.parts.set(mat, [g]);
    return this;
  }

  box(w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0, p?: Place): this {
    return this.add(new THREE.BoxGeometry(w, h, d), mat, x, y, z, p);
  }

  /** Box with softened edges that catch the light. */
  rbox(w: number, h: number, d: number, r: number, mat: THREE.Material, x = 0, y = 0, z = 0, p?: Place): this {
    return this.add(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), mat, x, y, z, p);
  }

  cyl(rt: number, rb: number, h: number, mat: THREE.Material, x = 0, y = 0, z = 0, p?: Place, seg = 16): this {
    return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z, p);
  }

  sphere(r: number, mat: THREE.Material, x = 0, y = 0, z = 0, p?: Place, seg = 18): this {
    return this.add(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), mat, x, y, z, p);
  }

  lathe(pts: [number, number][], mat: THREE.Material, x = 0, y = 0, z = 0, p?: Place, seg = 20): this {
    return this.add(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r, h)), seg), mat, x, y, z, p);
  }

  /** Tapered limb between two points. */
  limb(a: [number, number, number], b: [number, number, number], ra: number, rb: number, mat: THREE.Material, seg = 10): this {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va);
    const len = dir.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    const e = new THREE.Euler().setFromQuaternion(q);
    const m = va.add(vb).multiplyScalar(0.5);
    return this.add(new THREE.CylinderGeometry(rb, ra, len, seg), mat, m.x, m.y, m.z, { rx: e.x, ry: e.y, rz: e.z });
  }

  tube(pts: [number, number, number][], r: number, mat: THREE.Material, seg = 24): this {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    return this.add(new THREE.TubeGeometry(curve, seg, r, 6), mat);
  }

  /** Hipped roof slab: rectangular eave rising to a smaller rectangle. y is the eave height. */
  hip(w: number, d: number, topW: number, topD: number, h: number, mat: THREE.Material, x = 0, y = 0, z = 0, p?: Place): this {
    return this.add(hipGeometry(w, d, topW, topD, h), mat, x, y, z, p);
  }

  build(shadows = true): THREE.Group {
    const group = new THREE.Group();
    for (const [mat, geos] of this.parts) {
      const mesh = new THREE.Mesh(mergeGeometries(geos, false), mat);
      mesh.castShadow = shadows && !(mat as THREE.MeshBasicMaterial).isMeshBasicMaterial;
      mesh.receiveShadow = shadows;
      group.add(mesh);
      for (const g of geos) g.dispose();
    }
    this.parts.clear();
    return group;
  }
}

function layoutUV(src: THREE.BufferGeometry, tile: number, s: [number, number, number]): THREE.BufferGeometry {
  const g = src.index ? src.toNonIndexed() : src.clone();
  for (const name of Object.keys(g.attributes)) {
    if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
  }
  g.clearGroups?.();
  const pos = g.attributes.position;
  const nor = g.attributes.normal;
  const uv = g.attributes.uv as THREE.BufferAttribute;
  const type = src.type;

  if (src.userData.metricUV) {
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / tile, uv.getY(i) / tile);
  } else if (type === 'CylinderGeometry' || type === 'LatheGeometry' || type === 'SphereGeometry' || type === 'TubeGeometry' || type === 'TorusGeometry' || type === 'ConeGeometry' || type === 'CapsuleGeometry') {
    src.computeBoundingBox();
    const size = src.boundingBox!.getSize(new THREE.Vector3());
    let around = Math.PI * Math.max(size.x, size.z) * s[0];
    let along = Math.max(size.y * s[1], 0.2);
    if (type === 'TubeGeometry' || type === 'TorusGeometry') {
      const pr = (src as THREE.TorusGeometry).parameters as unknown as { tube?: number; radius: number; path?: THREE.Curve<THREE.Vector3> };
      around = pr.path ? pr.path.getLength() : pr.radius * Math.PI * 2;
      along = Math.PI * 2 * (pr.tube ?? pr.radius);
    }
    const ku = Math.max(1, Math.round(around / tile));
    const kv = along / tile;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * ku, uv.getY(i) * kv);
  } else {
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) * s[0];
      const y = pos.getY(i) * s[1];
      const z = pos.getZ(i) * s[2];
      const ax = Math.abs(nor.getX(i));
      const ay = Math.abs(nor.getY(i));
      const az = Math.abs(nor.getZ(i));
      if (ay >= ax && ay >= az) uv.setXY(i, x / tile, -z / tile);
      else if (ax >= az) uv.setXY(i, z / tile, y / tile);
      else uv.setXY(i, x / tile, y / tile);
    }
  }
  return g;
}

function hipGeometry(w: number, d: number, tw: number, td: number, h: number): THREE.BufferGeometry {
  const b = [
    [-w / 2, 0, d / 2],
    [w / 2, 0, d / 2],
    [w / 2, 0, -d / 2],
    [-w / 2, 0, -d / 2]
  ];
  const t = [
    [-tw / 2, h, td / 2],
    [tw / 2, h, td / 2],
    [tw / 2, h, -td / 2],
    [-tw / 2, h, -td / 2]
  ];
  const pos: number[] = [];
  const uv: number[] = [];
  const quad = (a: number[], c: number[], e: number[], f: number[], edge: number, topEdge: number, slope: number) => {
    // a,c = eave left/right; e,f = top right/left
    pos.push(...a, ...c, ...e, ...a, ...e, ...f);
    uv.push(-edge / 2, 0, edge / 2, 0, topEdge / 2, slope, -edge / 2, 0, topEdge / 2, slope, -topEdge / 2, slope);
  };
  const sz = Math.hypot(h, (d - td) / 2);
  const sx = Math.hypot(h, (w - tw) / 2);
  quad(b[0], b[1], t[1], t[0], w, tw, sz);
  quad(b[1], b[2], t[2], t[1], d, td, sx);
  quad(b[2], b[3], t[3], t[2], w, tw, sz);
  quad(b[3], b[0], t[0], t[3], d, td, sx);
  pos.push(...t[0], ...t[1], ...t[2], ...t[0], ...t[2], ...t[3]);
  uv.push(0, 0, tw, 0, tw, td, 0, 0, tw, td, 0, td);
  // Soffit
  pos.push(...b[0], ...b[3], ...b[2], ...b[0], ...b[2], ...b[1]);
  uv.push(0, 0, 0, d, w, d, 0, 0, w, d, w, 0);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  g.userData.metricUV = true;
  return g;
}

export function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pushes vertices about to turn primitives into boulders and rubble. */
export function roughen(geo: THREE.BufferGeometry, amount: number, seed = 1): THREE.BufferGeometry {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const n = Math.sin(x * 5.1 + seed) * Math.cos(y * 4.7 + seed * 2.3) + Math.sin(z * 6.3 + seed * 1.7) * 0.7;
    const k = 1 + n * amount;
    pos.setXYZ(i, x * k, y * k, z * k);
  }
  geo.computeVertexNormals();
  return geo;
}

// ---------------------------------------------------------------------------
// Vegetation
// ---------------------------------------------------------------------------
interface TreeGeo {
  wood: THREE.BufferGeometry;
  leaves: THREE.BufferGeometry;
}
const treeCache = new Map<string, TreeGeo>();

/** Broad campus rain tree (trembesi) or a bare, ash-killed one. */
function treeGeometry(seed: number, foliage: number): TreeGeo {
  const key = `${seed}:${foliage}`;
  const hit = treeCache.get(key);
  if (hit) return hit;
  const r = rng(seed * 977 + 13);
  const wood: THREE.BufferGeometry[] = [];
  const cards: THREE.BufferGeometry[] = [];
  const up = new THREE.Vector3(0, 1, 0);

  const branch = (from: THREE.Vector3, dir: THREE.Vector3, len: number, rad: number, depth: number) => {
    const mid = from.clone().addScaledVector(dir, len * 0.5).add(new THREE.Vector3((r() - 0.5) * len * 0.18, 0, (r() - 0.5) * len * 0.18));
    const end = from.clone().addScaledVector(dir, len);
    const curve = new THREE.CatmullRomCurve3([from, mid, end]);
    const seg = depth === 0 ? 7 : 4;
    const tube = new THREE.TubeGeometry(curve, seg, 1, depth === 0 ? 11 : 6);
    const p = tube.attributes.position;
    const rs = depth === 0 ? 11 : 6;
    for (let i = 0; i <= seg; i++) {
      const c = curve.getPointAt(i / seg);
      const flare = depth === 0 ? 1 + 0.9 * Math.pow(1 - i / seg, 7) : 1;
      for (let j = 0; j <= rs; j++) {
        const k = i * (rs + 1) + j;
        const buttress = depth === 0 ? 1 + 0.22 * Math.sin(j * 2.9 + seed) * Math.pow(1 - i / seg, 3) : 1;
        const R = rad * (1 - 0.42 * (i / seg)) * flare * buttress;
        p.setXYZ(k, c.x + (p.getX(k) - c.x) * R, c.y + (p.getY(k) - c.y) * R, c.z + (p.getZ(k) - c.z) * R);
      }
    }
    tube.computeVertexNormals();
    const uv = tube.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i) * Math.max(1, Math.round(rad * 6)), (uv.getX(i) * len) / 1.6);
    wood.push(tube.toNonIndexed());

    if (depth >= 2) {
      if (foliage > 0) {
        const n = Math.round(9 * foliage);
        for (let i = 0; i < n; i++) {
          const size = 1.25 + r() * 0.95;
          const card = new THREE.PlaneGeometry(size, size);
          card.rotateX((r() - 0.5) * 2.2);
          card.rotateY(r() * Math.PI * 2);
          const cx = end.x + (r() - 0.5) * 2.4;
          const cy = end.y + (r() - 0.35) * 1.1;
          const cz = end.z + (r() - 0.5) * 2.4;
          card.translate(cx, cy, cz);
          // Normals radiate from the crown so clusters shade as one volume.
          const nn = new THREE.Vector3(cx * 0.35, 1.4 + (cy - 5.6) * 0.5, cz * 0.35).normalize();
          const na = card.attributes.normal;
          for (let k = 0; k < na.count; k++) na.setXYZ(k, nn.x, nn.y, nn.z);
          cards.push(card.toNonIndexed());
        }
      }
      return;
    }
    const kids = depth === 0 ? 5 : 3;
    const spin = r() * 6.28;
    for (let i = 0; i < kids; i++) {
      const a = spin + (i / kids) * Math.PI * 2 + (r() - 0.5) * 0.7;
      const spread = depth === 0 ? 0.95 + r() * 0.35 : 0.75 + r() * 0.5;
      const nd = dir.clone().multiplyScalar(0.55).add(new THREE.Vector3(Math.cos(a) * spread, 0.45 + r() * 0.3, Math.sin(a) * spread)).normalize();
      branch(end, nd, len * (depth === 0 ? 0.66 : 0.62) * (0.85 + r() * 0.3), rad * (depth === 0 ? 0.46 : 0.5), depth + 1);
    }
  };
  branch(new THREE.Vector3(0, -0.15, 0), up.clone().add(new THREE.Vector3((r() - 0.5) * 0.16, 0, (r() - 0.5) * 0.16)).normalize(), 3.5, 0.34, 0);

  const out: TreeGeo = { wood: mergeGeometries(wood)!, leaves: cards.length ? mergeGeometries(cards)! : new THREE.BufferGeometry() };
  treeCache.set(key, out);
  return out;
}

const barkMat = () => createSurfaceMaterial({ texture: 'bark', tile: 1, color: 0xd8ccc0, weather: 0.5 });
let leafMat: Map<number, THREE.MeshStandardMaterial> | null = null;
function leafMaterial(tint: number): THREE.MeshStandardMaterial {
  leafMat ??= new Map();
  let m = leafMat.get(tint);
  if (!m) {
    m = createSurfaceMaterial({ map: getLeafTexture(), color: tint, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.85, weather: 0, wind: 0.05 });
    leafMat.set(tint, m);
  }
  return m;
}

export interface TreeSpot {
  x: number;
  z: number;
  scale?: number;
  y?: number;
}

/** Instanced grove: one draw call per bark/leaf pair and variant, however many trees there are. */
export function buildGrove(spots: TreeSpot[], opts: { tint?: number; foliage?: number; seed?: number; shadows?: boolean } = {}): THREE.Group {
  const { tint = 0xffffff, foliage = 1, seed = 1, shadows = true } = opts;
  const g = new THREE.Group();
  const variants = 3;
  const r = rng(seed * 31 + 7);
  for (let v = 0; v < variants; v++) {
    const mine = spots.filter((_, i) => i % variants === v);
    if (!mine.length) continue;
    const geo = treeGeometry(v + 1, foliage);
    const meshes = [new THREE.InstancedMesh(geo.wood, barkMat(), mine.length)];
    if (foliage > 0) meshes.push(new THREE.InstancedMesh(geo.leaves, leafMaterial(tint), mine.length));
    mine.forEach((s, i) => {
      const k = (s.scale ?? 1) * (0.9 + r() * 0.25);
      const m = new THREE.Matrix4().compose(
        new THREE.Vector3(s.x, s.y ?? 0, s.z),
        new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * Math.PI * 2),
        new THREE.Vector3(k, k * (0.92 + r() * 0.2), k)
      );
      for (const im of meshes) im.setMatrixAt(i, m);
    });
    for (const im of meshes) {
      im.castShadow = shadows;
      im.receiveShadow = true;
      im.frustumCulled = false;
      g.add(im);
    }
  }
  return g;
}

let grassMat: Map<number, THREE.MeshStandardMaterial> | null = null;

/** Scatter of dry kunci-grass tufts; keep(x,z) returns false where paving or props sit. */
export function buildGrass(count: number, halfX: number, halfZ: number, keep: (x: number, z: number) => boolean, tint = 0xffffff, height = 0.55): THREE.InstancedMesh {
  grassMat ??= new Map();
  let mat = grassMat.get(tint);
  if (!mat) {
    mat = createSurfaceMaterial({ map: getGrassTexture(), color: tint, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.95, weather: 0, wind: 0.07 });
    grassMat.set(tint, mat);
  }
  const quads: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 3; i++) {
    const q = new THREE.PlaneGeometry(height * 2, height);
    q.translate(0, height / 2 - 0.02, 0);
    q.rotateY((i / 3) * Math.PI);
    const n = q.attributes.normal;
    for (let k = 0; k < n.count; k++) n.setXYZ(k, 0, 1, 0);
    quads.push(q);
  }
  const geo = mergeGeometries(quads)!;
  const r = rng(count + Math.round(halfX * 7));
  const im = new THREE.InstancedMesh(geo, mat, count);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  let n = 0;
  for (let guard = 0; n < count && guard < count * 6; guard++) {
    const x = (r() * 2 - 1) * halfX;
    const z = (r() * 2 - 1) * halfZ;
    const clump = Math.sin(x * 0.21) * Math.cos(z * 0.17) + Math.sin(x * 0.07 + z * 0.11);
    if (clump < r() * 1.4 - 0.7 || !keep(x, z)) continue;
    const s = 0.6 + r() * 0.8;
    m.compose(new THREE.Vector3(x, 0, z), q.setFromAxisAngle(up, r() * 6.28), new THREE.Vector3(s, s * (0.7 + r() * 0.6), s));
    im.setMatrixAt(n++, m);
  }
  im.count = n;
  im.receiveShadow = true;
  im.frustumCulled = false;
  return im;
}
