import * as THREE from 'three';
import { PhysicsWorld } from '../core/PhysicsAABB';
import { Builder, buildGrass, buildGrove, rng, roughen, TreeSpot } from '../render/Builder';
import { buildSign, MAT } from '../render/Landmarks';
import { createGlowMaterial, createSurfaceMaterial } from '../render/SurfaceMaterial';

/** A light that exists only as data. A few real lights are moved to whichever ones are closest. */
export interface Lamp {
  color: THREE.Color;
  intensity: number;
  distance: number;
  position: THREE.Vector3;
}

export interface MapInfo {
  ground: string;
  /** Centre and size of paved areas. */
  paths: [number, number, number, number][];
  labels: [string, number, number][];
}

export interface Ruin {
  id: string;
  name: string;
  x: number;
  z: number;
  w: number;
  d: number;
  /** One clear corner per room, for mission props and loot. */
  spots: [number, number][];
  rooms: [number, number][];
  door: [number, number];
}

type Theme = 'library' | 'office' | 'lab' | 'canteen' | 'shop' | 'clinic' | 'workshop';

export interface RuinSpec {
  id: string;
  name: string;
  sub?: string;
  x: number;
  z: number;
  w: number;
  d: number;
  cols: number;
  rows: number;
  face: 'n' | 's' | 'e' | 'w';
  theme: Theme;
  tint?: number;
  seed?: number;
  lit?: boolean;
  /** Underground block: no windows, breaches or roofline. */
  indoor?: boolean;
}

/** Everything a chapter needs while it is being put together. */
export class WorldKit {
  readonly lamps: Lamp[] = [];
  readonly culled: { obj: THREE.Object3D; x: number; z: number; r: number; range?: number }[] = [];
  readonly ruins = new Map<string, Ruin>();
  readonly doors: { id: string; mesh: THREE.Object3D; y: number }[] = [];
  readonly map: MapInfo = { ground: '#3d3830', paths: [], labels: [] };

  constructor(readonly scene: THREE.Scene, readonly physics: PhysicsWorld) {}

  lamp(hex: number, intensity: number, distance: number, x: number, y: number, z: number): Lamp {
    const l = { color: new THREE.Color(hex), intensity, distance, position: new THREE.Vector3(x, y, z) };
    this.lamps.push(l);
    return l;
  }

  /** Adds scenery that disappears once it is deep in the haze. */
  add(obj: THREE.Object3D, x: number, z: number, r: number, range?: number): void {
    this.scene.add(obj);
    this.culled.push({ obj, x, z, r, range });
  }

  updateCulling(px: number, pz: number, range: number): void {
    for (const c of this.culled) c.obj.visible = Math.hypot(c.x - px, c.z - pz) < (c.range ?? range) + c.r;
  }

  ground(mat: THREE.Material, w: number, d: number, x = 0, y = 0, z = 0): void {
    const g = new Builder().add(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), mat, x, y, z).build();
    g.children.forEach((c) => (c.castShadow = false));
    this.scene.add(g);
  }

  path(mat: THREE.Material, x: number, z: number, w: number, d: number, y = 0.02): void {
    this.ground(mat, w, d, x, y + (this.map.paths.length % 7) * 0.0025, z);
    this.map.paths.push([x, z, w, d]);
  }

  /** Grass in tiles, so only what is around the player is drawn. */
  grass(density: number, keep: (x: number, z: number) => boolean, tint: number, height = 0.6): void {
    const T = 30;
    const hx = this.physics.boundsHalfX;
    const hz = this.physics.boundsHalfZ;
    for (let x = -hx + T / 2; x < hx; x += T) {
      for (let z = -hz + T / 2; z < hz; z += T) {
        const inside = (a: number, b: number) =>
          Math.abs(a) < hx && Math.abs(b) < hz && keep(a, b) && ![...this.ruins.values()].some((r) => Math.abs(a - r.x) < r.w / 2 + 1 && Math.abs(b - r.z) < r.d / 2 + 1);
        const g = buildGrass(Math.round(density * T * T), T / 2, T / 2, inside, tint, height, x, z);
        if (g.count > 0) this.add(g, x, z, T * 0.7, 34);
      }
    }
  }

  label(name: string, x: number, z: number): void {
    this.map.labels.push([name, x, z]);
  }

  trees(spots: TreeSpot[], opts: Parameters<typeof buildGrove>[1], solid = true): void {
    // Grouped by area, so whole groves can be culled
    const cells = new Map<string, TreeSpot[]>();
    for (const s of spots) {
      if (solid) this.physics.addBox(s.x, s.z, 1.2, 1.2, 5);
      const k = `${Math.floor(s.x / 50)}:${Math.floor(s.z / 50)}`;
      cells.set(k, [...(cells.get(k) ?? []), s]);
    }
    let i = 0;
    for (const [k, list] of cells) {
      const [cx, cz] = k.split(':').map((v) => Number(v) * 50 + 25);
      this.add(buildGrove(list, { ...opts, seed: (opts?.seed ?? 1) + i++ }), cx, cz, 42);
    }
  }

  /** Solid gate or shutter that slides up when its flag is set. `axis` is the direction it spans. */
  door(id: string, x: number, z: number, width: number, axis: 'x' | 'z', label = '', height = 4): void {
    const b = new Builder();
    const box = (w: number, h: number, d: number, m: THREE.Material, a: number, y: number, o: number) =>
      axis === 'x' ? b.box(w, h, d, m, a, y, o) : b.box(d, h, w, m, o, y, a);
    box(width, height, 0.4, MAT.metal(), 0, 0, 0);
    for (const s of [-1, 1]) {
      box(width, 0.45, 0.52, MAT.hazard(), 0, s * (height / 2 - 0.35), 0);
      for (let k = -2; k <= 2; k++) box(0.2, height * 0.68, 0.14, MAT.darkMetal(), (k * width) / 5.4, 0, s * 0.26);
    }
    const g = b.build();
    if (label) {
      for (const s of [0, 1]) {
        const sign = buildSign(label, '', Math.min(2.6, width * 0.5), 0.6, { bg: '#d99a3a', fg: '#241a10', accent: '#241a10' }, 0.35);
        const o = s ? -0.36 : 0.36;
        sign.position.set(axis === 'x' ? 0 : o, 0.6, axis === 'x' ? o : 0);
        sign.rotation.y = axis === 'x' ? (s ? Math.PI : 0) : s ? -Math.PI / 2 : Math.PI / 2;
        g.add(sign);
      }
    }
    g.position.set(x, height / 2, z);
    this.scene.add(g);
    this.physics.addBox(x, z, axis === 'x' ? width : 0.6, axis === 'x' ? 0.6 : width, height, 0, { id, enabled: true });
    this.doors.push({ id, mesh: g, y: height / 2 });
  }

  /** Follows the synced flags: `open_<id>` lifts the door and frees the way for everyone. */
  updateDoors(flags: Record<string, unknown>, dt: number): void {
    for (const d of this.doors) {
      const open = Boolean(flags[`open_${d.id}`]);
      this.physics.setColliderEnabled(d.id, !open);
      const to = open ? d.y * 3 - 0.3 : d.y;
      d.mesh.position.y += (to - d.mesh.position.y) * Math.min(1, dt * 1.8);
      d.mesh.visible = d.mesh.position.y < d.y * 2.94;
    }
  }

  /** Straight wall with a collider. */
  wall(b: Builder, mat: THREE.Material, x0: number, z0: number, x1: number, z1: number, h: number, t = 0.35): void {
    const w = Math.abs(x1 - x0) + t;
    const d = Math.abs(z1 - z0) + t;
    const cx = (x0 + x1) / 2;
    const cz = (z0 + z1) / 2;
    b.box(w, h, d, mat, cx, h / 2, cz);
    this.physics.addBox(cx, cz, w, d, h);
  }

  rubble(cx: number, cz: number, w: number, d: number, n: number, seed: number, mat: THREE.Material = MAT.plaster()): void {
    const b = new Builder();
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const s = 0.12 + r() * r() * 0.7;
      b.add(roughen(new THREE.DodecahedronGeometry(s, s > 0.4 ? 1 : 0), 0.18, i + seed), mat, cx + (r() - 0.5) * w, s * 0.2, cz + (r() - 0.5) * d, { ry: r() * 6, rx: r() * 6 });
    }
    this.add(b.build(), cx, cz, Math.max(w, d));
  }

  /** Abandoned car or minibus; solid, and good to hide behind. */
  car(x: number, z: number, ry: number, seed: number): void {
    const r = rng(seed * 13 + 5);
    const b = new Builder();
    const tint = [0x8f3a30, 0x3f5f78, 0xc9c2b2, 0x4c5a48, 0xb58a3c][Math.floor(r() * 5)];
    const body = createSurfaceMaterial({ texture: 'metal', tile: 2.6, color: tint, metalness: 0.35 });
    const glass = MAT.glass();
    const tyre = createSurfaceMaterial({ color: 0x1c1b1b, roughness: 0.95 });
    b.rbox(1.75, 0.62, 4.1, 0.16, body, 0, 0.66, 0);
    b.rbox(1.55, 0.6, 2.1, 0.2, glass, 0, 1.2, 0.15);
    b.rbox(1.5, 0.08, 1.7, 0.03, body, 0, 1.5, 0.18);
    for (const s of [-1, 1]) {
      for (const k of [-0.82, 0.12, 1.12]) b.box(0.07, 0.56, 0.09, body, s * 0.74, 1.2, k);
      for (const k of [-1.3, 1.3]) if (r() > 0.15) b.cyl(0.33, 0.33, 0.22, tyre, s * 0.8, 0.33, k, { rz: Math.PI / 2 }, 16);
    }
    const g = b.build();
    g.position.set(x, 0, z);
    g.rotation.set((r() - 0.5) * 0.06, ry, (r() - 0.5) * 0.07);
    this.add(g, x, z, 4);
    const side = Math.abs(Math.sin(ry)) > 0.7;
    this.physics.addBox(x, z, side ? 4 : 1.9, side ? 1.9 : 4, 1.5);
  }

  /** Enterable single-storey ruin with rooms, furniture and the stumps of an upper floor. */
  ruin(spec: RuinSpec): Ruin {
    const { x, z, w, d, cols, rows } = spec;
    const r = rng((spec.seed ?? 1) * 7919 + Math.round(x * 3 + z));
    const b = new Builder();
    const wall = spec.tint ? MAT.plasterTint(spec.tint) : MAT.plaster();
    const stone = MAT.stone();
    const conc = MAT.darkConcrete();
    const wood = MAT.darkWood();
    const H = 3.7;
    const x0 = x - w / 2;
    const z0 = z - d / 2;
    const cw = w / cols;
    const cd = d / rows;
    const GAP = 2.5;

    const floorMat = spec.theme === 'lab' || spec.theme === 'clinic' ? createSurfaceMaterial({ texture: 'labTile', tile: 2.4, color: 0xe2e0d2 }) : createSurfaceMaterial({ texture: 'labTile', tile: 3, color: 0xc8ae92 });
    b.box(w + 0.8, 0.1, d + 0.8, floorMat, x, 0.0, z);

    /** Wall along x or z, optionally with a doorway (gap) or a window in the middle. */
    const span = (ax: 'x' | 'z', a0: number, a1: number, fixed: number, open: 'door' | 'window' | 'none' | 'breach', outer: boolean) => {
      const seg = (s0: number, s1: number, y0: number, y1: number, solid: boolean) => {
        if (s1 - s0 < 0.05) return;
        const len = s1 - s0;
        const mid = (s0 + s1) / 2;
        const t = outer ? 0.38 : 0.26;
        const m = wall;
        if (ax === 'x') b.box(len, y1 - y0, t, m, mid, (y0 + y1) / 2, fixed);
        else b.box(t, y1 - y0, len, m, fixed, (y0 + y1) / 2, mid);
        if (solid) this.physics.addBox(ax === 'x' ? mid : fixed, ax === 'x' ? fixed : mid, ax === 'x' ? len : t, ax === 'x' ? t : len, y1, 0);
      };
      const mid = (a0 + a1) / 2;
      const trim = (len: number, h: number, y: number) =>
        ax === 'x' ? b.box(len, h, 0.5, stone, mid, y, fixed) : b.box(0.5, h, len, stone, fixed, y, mid);
      if (open === 'none') seg(a0, a1, 0, H, true);
      else if (open === 'window') {
        const ww = Math.min(2.4, (a1 - a0) * 0.45);
        seg(a0, mid - ww / 2, 0, H, false);
        seg(mid + ww / 2, a1, 0, H, false);
        seg(mid - ww / 2, mid + ww / 2, 0, 1.0, false);
        seg(mid - ww / 2, mid + ww / 2, 2.6, H, false);
        trim(ww + 0.3, 0.12, 1.04);
        // One collider for the whole wall; the opening only lets light and glances through
        this.physics.addBox(ax === 'x' ? mid : fixed, ax === 'x' ? fixed : mid, ax === 'x' ? a1 - a0 : 0.38, ax === 'x' ? 0.38 : a1 - a0, H);
      } else {
        const gap = open === 'breach' ? GAP + 1.1 : GAP;
        seg(a0, mid - gap / 2, 0, H, true);
        seg(mid + gap / 2, a1, 0, H, true);
        if (open === 'door') {
          seg(mid - gap / 2, mid + gap / 2, 2.6, H, false);
          trim(gap + 0.4, 0.14, 2.6);
        }
      }
    };

    // Spanning tree over the rooms, so every room can be reached
    const joined = new Set<string>();
    const seen = new Set<number>([0]);
    const stack = [0];
    while (stack.length) {
      const c = stack[stack.length - 1];
      const cx = c % cols;
      const cz = Math.floor(c / cols);
      const next = [[1, 0], [-1, 0], [0, 1], [0, -1]]
        .map(([dx, dz]) => [cx + dx, cz + dz])
        .filter(([a, e]) => a >= 0 && e >= 0 && a < cols && e < rows && !seen.has(e * cols + a));
      if (!next.length) {
        stack.pop();
        continue;
      }
      const [nx, nz] = next[Math.floor(r() * next.length)];
      const n = nz * cols + nx;
      seen.add(n);
      joined.add(`${Math.min(c, n)}-${Math.max(c, n)}`);
      stack.push(n);
    }
    const linked = (a: number, e: number) => joined.has(`${a}-${e}`) || r() < 0.3;

    const door: [number, number] =
      spec.face === 's' ? [x0 + cw * (Math.floor(cols / 2) + 0.5), z + d / 2] : spec.face === 'n' ? [x0 + cw * (Math.floor(cols / 2) + 0.5), z - d / 2] : spec.face === 'e' ? [x + w / 2, z0 + cd * (Math.floor(rows / 2) + 0.5)] : [x - w / 2, z0 + cd * (Math.floor(rows / 2) + 0.5)];
    const outerKind = (side: 'n' | 's' | 'e' | 'w', i: number, n: number): 'door' | 'window' | 'none' | 'breach' => {
      if (side === spec.face && i === Math.floor(n / 2)) return 'door';
      if (spec.indoor) return 'none';
      const v = r();
      return v > 0.9 ? 'breach' : v > 0.3 ? 'window' : 'none';
    };
    for (let i = 0; i < cols; i++) {
      span('x', x0 + i * cw, x0 + (i + 1) * cw, z0, outerKind('n', i, cols), true);
      span('x', x0 + i * cw, x0 + (i + 1) * cw, z0 + d, outerKind('s', i, cols), true);
    }
    for (let j = 0; j < rows; j++) {
      span('z', z0 + j * cd, z0 + (j + 1) * cd, x0, outerKind('w', j, rows), true);
      span('z', z0 + j * cd, z0 + (j + 1) * cd, x0 + w, outerKind('e', j, rows), true);
    }
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const c = j * cols + i;
        if (i < cols - 1) span('z', z0 + j * cd, z0 + (j + 1) * cd, x0 + (i + 1) * cw, linked(c, c + 1) ? 'door' : 'none', false);
        if (j < rows - 1) span('x', x0 + i * cw, x0 + (i + 1) * cw, z0 + (j + 1) * cd, linked(c, c + cols) ? 'door' : 'none', false);
      }
    }

    // Ceiling slabs with some fallen in, and jagged remains of the floor above
    const spots: [number, number][] = [];
    const rooms: [number, number][] = [];
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const rx = x0 + (i + 0.5) * cw;
        const rz = z0 + (j + 0.5) * cd;
        rooms.push([rx, rz]);
        if (spec.indoor) {
          // The level's own ceiling covers these rooms
        } else if (r() > 0.28) {
          b.box(cw + 0.2, 0.28, cd + 0.2, conc, rx, H + 0.14, rz);
        } else {
          b.box(cw * 0.42, 0.26, cd + 0.2, conc, rx - cw * 0.29, H + 0.1, rz, { rz: -0.05 });
          b.box(cw * 0.5, 0.22, cd * 0.5, conc, rx + cw * 0.12, 0.42, rz - cd * 0.12, { rz: 0.24, ry: r() });
          this.physics.addBox(rx + cw * 0.12, rz - cd * 0.12, cw * 0.36, cd * 0.36, 0.33);
        }
        this.furnish(b, spec.theme, rx, rz, cw, cd, r, spots);
      }
    }
    if (!spec.indoor) {
    const step = 2.2;
    const stump = (sx: number, sz: number, along: 'x' | 'z') => {
      const h = Math.max(0, r() * 3.6 - 0.9);
      if (h < 0.3) return;
      if (along === 'x') b.box(step, h, 0.36, wall, sx, H + 0.28 + h / 2, sz);
      else b.box(0.36, h, step, wall, sx, H + 0.28 + h / 2, sz);
    };
    for (let a = x0 + step / 2; a < x0 + w; a += step) {
      stump(a, z0, 'x');
      stump(a, z0 + d, 'x');
    }
    for (let a = z0 + step / 2; a < z0 + d; a += step) {
      stump(x0, a, 'z');
      stump(x0 + w, a, 'z');
    }
    b.box(w + 1.1, 0.24, 0.7, stone, x, H + 0.1, z0 - 0.15);
    b.box(w + 1.1, 0.24, 0.7, stone, x, H + 0.1, z0 + d + 0.15);

    }

    // Entrance canopy
    const out = spec.face === 's' ? [0, 1] : spec.face === 'n' ? [0, -1] : spec.face === 'e' ? [1, 0] : [-1, 0];
    const [dx, dz] = door;
    if (!spec.indoor) b.box(out[0] ? 2.4 : 4.4, 0.18, out[0] ? 4.4 : 2.4, MAT.genteng(), dx + out[0] * 1.2, 2.95, dz + out[1] * 1.2);
    for (const s of spec.indoor ? [] : [-1.9, 1.9]) {
      const px = dx + out[0] * 2.2 + (out[0] ? 0 : s);
      const pz = dz + out[1] * 2.2 + (out[0] ? s : 0);
      b.cyl(0.11, 0.13, 2.9, wood, px, 1.45, pz, {}, 10);
    }
    const g = b.build();
    const sign = buildSign(spec.name.toUpperCase(), spec.sub ?? '', Math.min(6, w * 0.4), 0.95, { bg: '#24404a', accent: '#e8b25e' }, 0.3);
    sign.position.set(dx + out[0] * 0.3, spec.indoor ? 3.1 : 3.8, dz + out[1] * 0.3);
    sign.rotation.y = spec.face === 's' ? 0 : spec.face === 'n' ? Math.PI : spec.face === 'e' ? Math.PI / 2 : -Math.PI / 2;
    g.add(sign);
    this.add(g, x, z, Math.max(w, d) * 0.7);
    if (spec.lit !== false) this.lamp(0xffb067, 16, 13, dx + out[0] * 1.4, 2.7, dz + out[1] * 1.4);
    const ruin: Ruin = { id: spec.id, name: spec.name, x, z, w, d, spots, rooms, door: [dx + out[0] * 2, dz + out[1] * 2] };
    this.ruins.set(spec.id, ruin);
    this.label(spec.name, x, z);
    return ruin;
  }

  private furnish(b: Builder, theme: Theme, rx: number, rz: number, cw: number, cd: number, r: () => number, spots: [number, number][]): void {
    const wood = MAT.wood();
    const dark = MAT.darkWood();
    const metal = MAT.metal();
    const iron = MAT.iron();
    const white = createSurfaceMaterial({ color: 0xd8d6cc, roughness: 0.6 });
    const books = [0x7a3a30, 0x35566a, 0x8a7a42, 0x4a5a40, 0xb8a888].map((c) => createSurfaceMaterial({ color: c, roughness: 0.9 }));
    const cx = cw / 2 - 0.85;
    const cz = cd / 2 - 0.85;
    const corners: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const free = Math.floor(r() * 4);
    spots.push([rx + corners[free][0] * (cx - 0.35), rz + corners[free][1] * (cz - 0.35)]);
    corners.forEach(([sx, sz], i) => {
      if (i === free || r() < 0.22) return;
      const px = rx + sx * cx;
      const pz = rz + sz * cz;
      const solid = (w: number, d: number, h: number) => this.physics.addBox(px, pz, w, d, h);
      switch (theme) {
        case 'library': {
          b.box(1.5, 2.2, 0.42, dark, px, 1.1, pz);
          for (let s = 0; s < 4; s++) for (let k = 0; k < 7; k++) if (r() > 0.3) b.box(0.13, 0.3 + r() * 0.12, 0.3, books[Math.floor(r() * 5)], px - 0.58 + k * 0.19, 0.38 + s * 0.5, pz - sz * 0.1);
          solid(1.5, 0.5, 2.2);
          break;
        }
        case 'office':
          b.rbox(1.5, 0.07, 0.75, 0.02, wood, px, 0.76, pz);
          for (const lx of [-0.65, 0.65]) b.box(0.06, 0.74, 0.66, iron, px + lx, 0.37, pz);
          b.rbox(0.5, 0.36, 0.05, 0.02, iron, px, 1.02, pz + sz * 0.15, { rx: 0.1 });
          b.rbox(0.45, 0.5, 0.45, 0.04, metal, px + 0.4, 0.3, pz);
          solid(1.5, 0.8, 0.8);
          break;
        case 'lab':
          b.box(1.6, 0.86, 0.7, white, px, 0.43, pz);
          b.box(1.7, 0.06, 0.78, iron, px, 0.89, pz);
          for (let k = 0; k < 4; k++) b.lathe([[0, 0], [0.06, 0], [0.06, 0.06], [0.02, 0.14], [0.02, 0.2]], MAT.glass(), px - 0.5 + k * 0.3, 0.92, pz, {}, 10);
          solid(1.7, 0.8, 0.95);
          break;
        case 'canteen':
          b.cyl(0.55, 0.55, 0.05, wood, px, 0.74, pz, {}, 18);
          b.cyl(0.05, 0.05, 0.72, iron, px, 0.37, pz);
          for (let k = 0; k < 3; k++) b.cyl(0.17, 0.17, 0.42, createSurfaceMaterial({ color: 0xa8443a }), px + Math.cos(k * 2.1) * 0.8, 0.21, pz + Math.sin(k * 2.1) * 0.8, k === 1 ? { rz: 1.5 } : {}, 12);
          solid(1.1, 1.1, 0.76);
          break;
        case 'shop':
          b.box(1.4, 1.6, 0.5, wood, px, 0.8, pz);
          for (let s = 0; s < 3; s++) for (let k = 0; k < 4; k++) if (r() > 0.35) b.rbox(0.24, 0.26, 0.3, 0.02, books[Math.floor(r() * 5)], px - 0.45 + k * 0.3, 0.4 + s * 0.5, pz - sz * 0.14);
          solid(1.4, 0.55, 1.6);
          break;
        case 'clinic':
          b.rbox(0.9, 0.2, 1.7, 0.05, white, px, 0.62, pz);
          for (const lx of [-0.4, 0.4]) for (const lz of [-0.75, 0.75]) b.box(0.04, 0.54, 0.04, metal, px + lx, 0.27, pz + lz);
          b.cyl(0.015, 0.015, 1.7, metal, px + 0.55, 0.85, pz);
          solid(0.95, 1.75, 0.75);
          break;
        case 'workshop':
          if (r() > 0.5) {
            for (const [ox, oz] of [[0, 0], [0.62, 0.1], [0.25, 0.58]]) b.cyl(0.29, 0.29, 0.86, createSurfaceMaterial({ texture: 'metal', tile: 1.4, color: r() > 0.5 ? 0x4a6f86 : 0xa85a32, metalness: 0.4 }), px + ox - 0.3, 0.43, pz + oz - 0.25, {}, 16);
            solid(1.2, 1.2, 0.86);
          } else {
            b.box(1.6, 0.9, 0.7, dark, px, 0.45, pz);
            b.rbox(0.4, 0.28, 0.3, 0.04, metal, px + 0.4, 1.04, pz);
            solid(1.6, 0.75, 0.9);
          }
          break;
      }
    });
    // Papers and grit
    const paper = createSurfaceMaterial({ color: 0xd9cdb4, weather: 0.4 });
    for (let k = 0; k < 5; k++) b.box(0.3, 0.005, 0.21, paper, rx + (r() - 0.5) * cw * 0.7, 0.056, rz + (r() - 0.5) * cd * 0.7, { ry: r() * 6 });
  }
}

export const glowDot = (hex: number, s = 2.6) => createGlowMaterial(hex, s);
