export interface ColliderBox {
  id?: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  minY: number;
  maxY: number;
  enabled: boolean;
  blocksSight: boolean;
}

export interface FloorZone {
  id?: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  yStart: number;
  yEnd: number;
  rampAxis?: 'x' | 'z';
  surface: 'concrete' | 'dirt' | 'metal';
  enabled: boolean;
}

export interface CoverZone {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

const CELL = 8;

/** Axis-aligned collision world with a spatial index, sized for maps a few hundred metres across. */
export class PhysicsWorld {
  colliders: ColliderBox[] = [];
  floors: FloorZone[] = [];
  covers: CoverZone[] = [];
  defaultSurface: 'concrete' | 'dirt' | 'metal' = 'dirt';
  boundsHalfX = 58;
  boundsHalfZ = 78;

  private index = new Map<number, ColliderBox[]>();
  private nav: { w: number; h: number; hx: number; hz: number; ground: Float32Array; solid: Uint8Array } | null = null;

  clear(): void {
    this.colliders = [];
    this.floors = [];
    this.covers = [];
    this.index.clear();
    this.nav = null;
  }

  private key(cx: number, cz: number): number {
    return (cx + 512) * 1024 + (cz + 512);
  }

  addBox(
    cx: number,
    cz: number,
    sizeX: number,
    sizeZ: number,
    height = 5,
    minY = 0,
    opts: { id?: string; enabled?: boolean; blocksSight?: boolean } = {}
  ): ColliderBox {
    const box: ColliderBox = {
      id: opts.id,
      minX: cx - sizeX / 2,
      maxX: cx + sizeX / 2,
      minZ: cz - sizeZ / 2,
      maxZ: cz + sizeZ / 2,
      minY,
      maxY: minY + height,
      enabled: opts.enabled ?? true,
      blocksSight: opts.blocksSight ?? true
    };
    this.colliders.push(box);
    this.nav = null;
    // One metre of slack covers the widest query radius
    for (let gx = Math.floor((box.minX - 1) / CELL); gx <= Math.floor((box.maxX + 1) / CELL); gx++) {
      for (let gz = Math.floor((box.minZ - 1) / CELL); gz <= Math.floor((box.maxZ + 1) / CELL); gz++) {
        const k = this.key(gx, gz);
        const list = this.index.get(k);
        if (list) list.push(box);
        else this.index.set(k, [box]);
      }
    }
    return box;
  }

  private near(x: number, z: number): ColliderBox[] {
    return this.index.get(this.key(Math.floor(x / CELL), Math.floor(z / CELL))) ?? [];
  }

  addFloor(zone: Omit<FloorZone, 'enabled'> & { enabled?: boolean }): FloorZone {
    const f: FloorZone = { ...zone, enabled: zone.enabled ?? true };
    this.floors.push(f);
    this.nav = null;
    return f;
  }

  addCover(cx: number, cz: number, sizeX: number, sizeZ: number): void {
    this.covers.push({ minX: cx - sizeX / 2, maxX: cx + sizeX / 2, minZ: cz - sizeZ / 2, maxZ: cz + sizeZ / 2 });
  }

  setColliderEnabled(id: string, enabled: boolean): void {
    for (const c of this.colliders) {
      if (c.id === id && c.enabled !== enabled) {
        c.enabled = enabled;
        this.nav = null;
      }
    }
  }

  isEnabled(id: string): boolean {
    return this.colliders.some((c) => c.id === id && c.enabled);
  }

  /**
   * Highest walkable surface at a point. With feetY given, only surfaces the player could step onto
   * count (floors and the tops of low objects), so walking under or beside a ledge does not lift them.
   */
  getGroundInfo(x: number, z: number, feetY = Infinity): { y: number; surface: 'concrete' | 'dirt' | 'metal' } {
    let bestY = 0;
    let surface = this.defaultSurface;
    for (const f of this.floors) {
      if (!f.enabled || x < f.minX || x > f.maxX || z < f.minZ || z > f.maxZ) continue;
      let h = f.yStart;
      if (f.rampAxis === 'z') h += (f.yEnd - f.yStart) * ((z - f.minZ) / Math.max(0.01, f.maxZ - f.minZ));
      else if (f.rampAxis === 'x') h += (f.yEnd - f.yStart) * ((x - f.minX) / Math.max(0.01, f.maxX - f.minX));
      if (h >= bestY && h <= feetY + 0.6) {
        bestY = h;
        surface = f.surface;
      }
    }
    if (feetY !== Infinity) {
      const r = 0.2;
      for (const b of this.near(x, z)) {
        if (!b.enabled || b.maxY <= bestY || b.maxY > feetY + 0.36) continue;
        if (x + r > b.minX && x - r < b.maxX && z + r > b.minZ && z - r < b.maxZ) {
          bestY = b.maxY;
          surface = 'concrete';
        }
      }
    }
    return { y: bestY, surface };
  }

  /** Slides along walls. Long moves are split up so nothing tunnels through at low frame rates. */
  resolveMove(oldX: number, oldZ: number, targetX: number, targetZ: number, feetY: number, radius = 0.38): { x: number; z: number } {
    const steps = Math.max(1, Math.ceil(Math.hypot(targetX - oldX, targetZ - oldZ) / 0.3));
    const dx = (targetX - oldX) / steps;
    const dz = (targetZ - oldZ) / steps;
    let x = oldX;
    let z = oldZ;
    for (let i = 0; i < steps; i++) {
      const p = this.slide(x, z, x + dx, z + dz, feetY, radius);
      x = p.x;
      z = p.z;
    }
    return { x, z };
  }

  private slide(oldX: number, oldZ: number, targetX: number, targetZ: number, feetY: number, radius: number): { x: number; z: number } {
    let x = Math.max(-this.boundsHalfX, Math.min(this.boundsHalfX, targetX));
    let z = oldZ;
    for (const b of this.near(x, z)) {
      if (!b.enabled || feetY + 1.5 <= b.minY || feetY + 0.35 >= b.maxY) continue;
      if (z + radius > b.minZ && z - radius < b.maxZ && x + radius > b.minX && x - radius < b.maxX) {
        if (oldX <= b.minX) x = b.minX - radius - 0.001;
        else if (oldX >= b.maxX) x = b.maxX + radius + 0.001;
        else x = oldX;
      }
    }
    z = Math.max(-this.boundsHalfZ, Math.min(this.boundsHalfZ, targetZ));
    for (const b of this.near(x, z)) {
      if (!b.enabled || feetY + 1.5 <= b.minY || feetY + 0.35 >= b.maxY) continue;
      if (x + radius > b.minX && x - radius < b.maxX && z + radius > b.minZ && z - radius < b.maxZ) {
        if (oldZ <= b.minZ) z = b.minZ - radius - 0.001;
        else if (oldZ >= b.maxZ) z = b.maxZ + radius + 0.001;
        else z = oldZ;
      }
    }
    return { x, z };
  }

  hasLineOfSight(ax: number, ay: number, az: number, bx: number, by: number, bz: number): boolean {
    const dx = bx - ax;
    const dy = by - ay;
    const dz = bz - az;
    const loX = Math.min(ax, bx);
    const hiX = Math.max(ax, bx);
    const loZ = Math.min(az, bz);
    const hiZ = Math.max(az, bz);
    for (const c of this.colliders) {
      if (!c.enabled || !c.blocksSight || c.minX > hiX || c.maxX < loX || c.minZ > hiZ || c.maxZ < loZ) continue;
      let t0 = 0;
      let t1 = 1;
      const clip = (o: number, d: number, lo: number, hi: number): boolean => {
        if (Math.abs(d) < 1e-6) return o >= lo && o <= hi;
        const a = (lo - o) / d;
        const b = (hi - o) / d;
        t0 = Math.max(t0, Math.min(a, b));
        t1 = Math.min(t1, Math.max(a, b));
        return t0 <= t1;
      };
      if (clip(ax, dx, c.minX, c.maxX) && clip(ay, dy, c.minY, c.maxY) && clip(az, dz, c.minZ, c.maxZ) && t0 < 0.98 && t1 > 0.02) return false;
    }
    return true;
  }

  /** Walkability on a 1 m grid. Built on demand and dropped whenever a door or bridge changes. */
  private navGrid() {
    if (this.nav) return this.nav;
    const hx = Math.ceil(this.boundsHalfX);
    const hz = Math.ceil(this.boundsHalfZ);
    const w = hx * 2 + 1;
    const h = hz * 2 + 1;
    const ground = new Float32Array(w * h);
    const solid = new Uint8Array(w * h);
    for (const f of this.floors) {
      if (!f.enabled) continue;
      for (let z = Math.max(-hz, Math.ceil(f.minZ)); z <= Math.min(hz, Math.floor(f.maxZ)); z++) {
        for (let x = Math.max(-hx, Math.ceil(f.minX)); x <= Math.min(hx, Math.floor(f.maxX)); x++) {
          ground[(z + hz) * w + x + hx] = this.getGroundInfo(x, z).y;
        }
      }
    }
    for (const c of this.colliders) {
      if (!c.enabled) continue;
      for (let z = Math.max(-hz, Math.ceil(c.minZ - 0.4)); z <= Math.min(hz, Math.floor(c.maxZ + 0.4)); z++) {
        for (let x = Math.max(-hx, Math.ceil(c.minX - 0.4)); x <= Math.min(hx, Math.floor(c.maxX + 0.4)); x++) {
          const i = (z + hz) * w + x + hx;
          if (c.maxY > ground[i] + 0.5 && c.minY < ground[i] + 1.5) solid[i] = 1;
        }
      }
    }
    this.nav = { w, h, hx, hz, ground, solid };
    return this.nav;
  }

  /**
   * Walkable route between two points, or a straight line when there is none.
   * Height matters: a ledge can only be reached by its stairs. `limit` caps the cells searched.
   */
  findPath(ax: number, az: number, bx: number, bz: number, limit = Infinity): [number, number][] {
    const { w, h, hx, hz, ground, solid } = this.navGrid();
    const cellOf = (x: number, z: number) => Math.min(h - 1, Math.max(0, Math.round(z) + hz)) * w + Math.min(w - 1, Math.max(0, Math.round(x) + hx));
    const start = cellOf(ax, az);
    const goal = cellOf(bx, bz);
    const cost = new Map<number, number>([[start, 0]]);
    const from = new Map<number, number>();
    const heapF: number[] = [];
    const heapI: number[] = [];
    const push = (f: number, i: number) => {
      let k = heapF.length;
      heapF.push(f);
      heapI.push(i);
      while (k > 0) {
        const p = (k - 1) >> 1;
        if (heapF[p] <= f) break;
        heapF[k] = heapF[p];
        heapI[k] = heapI[p];
        k = p;
      }
      heapF[k] = f;
      heapI[k] = i;
    };
    const pop = (): number => {
      const top = heapI[0];
      const f = heapF.pop()!;
      const i = heapI.pop()!;
      const n = heapF.length;
      if (n) {
        let k = 0;
        for (;;) {
          let c = k * 2 + 1;
          if (c >= n) break;
          if (c + 1 < n && heapF[c + 1] < heapF[c]) c++;
          if (heapF[c] >= f) break;
          heapF[k] = heapF[c];
          heapI[k] = heapI[c];
          k = c;
        }
        heapF[k] = f;
        heapI[k] = i;
      }
      return top;
    };
    const gx = goal % w;
    const gz = Math.floor(goal / w);
    const left = (i: number) => Math.hypot((i % w) - gx, Math.floor(i / w) - gz);

    push(left(start), start);
    let found = start === goal;
    for (let n = 0; heapF.length && n < limit && !found; n++) {
      const i = pop();
      if (i === goal) {
        found = true;
        break;
      }
      const ci = cost.get(i)!;
      const cx = i % w;
      const cz = Math.floor(i / w);
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dz) continue;
          const nx = cx + dx;
          const nz = cz + dz;
          if (nx < 0 || nz < 0 || nx >= w || nz >= h) continue;
          const k = nz * w + nx;
          // Targets often sit inside their own collider, so the last step may enter it
          const loose = left(k) <= 1.8 || Math.hypot(nx - (start % w), nz - Math.floor(start / w)) <= 1.8;
          if ((solid[k] && !loose) || Math.abs(ground[k] - ground[i]) > 0.75) continue;
          if (dx && dz && !loose && (solid[cz * w + nx] || solid[nz * w + cx])) continue;
          const c = ci + (dx && dz ? 1.414 : 1);
          if (c < (cost.get(k) ?? Infinity)) {
            cost.set(k, c);
            from.set(k, i);
            push(c + left(k), k);
          }
        }
      }
    }
    if (!found) return [[ax, az], [bx, bz]];
    const out: [number, number][] = [[bx, bz]];
    for (let i = from.get(goal); i !== undefined && i !== start; i = from.get(i)) out.push([(i % w) - hx, Math.floor(i / w) - hz]);
    out.push([ax, az]);
    return out.reverse();
  }

  /** Nearest open cell, for spawning things without placing them inside a wall. */
  freeSpot(x: number, z: number): [number, number] {
    const { w, h, hx, hz, solid } = this.navGrid();
    for (let r = 0; r < 14; r++) {
      for (let a = 0; a < Math.max(1, r * 8); a++) {
        const t = (a / Math.max(1, r * 8)) * Math.PI * 2;
        const gx = Math.round(x + Math.cos(t) * r) + hx;
        const gz = Math.round(z + Math.sin(t) * r) + hz;
        if (gx > 0 && gz > 0 && gx < w - 1 && gz < h - 1 && !solid[gz * w + gx]) return r === 0 ? [x, z] : [gx - hx, gz - hz];
      }
    }
    return [x, z];
  }

  isInCover(x: number, z: number): boolean {
    for (const c of this.covers) {
      if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) return true;
    }
    return false;
  }
}
