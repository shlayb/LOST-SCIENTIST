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

export class PhysicsWorld {
  colliders: ColliderBox[] = [];
  floors: FloorZone[] = [];
  covers: CoverZone[] = [];
  defaultSurface: 'concrete' | 'dirt' | 'metal' = 'dirt';
  boundsHalfX = 58;
  boundsHalfZ = 78;

  clear(): void {
    this.colliders = [];
    this.floors = [];
    this.covers = [];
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
    return box;
  }

  addFloor(zone: Omit<FloorZone, 'enabled'> & { enabled?: boolean }): FloorZone {
    const f: FloorZone = { ...zone, enabled: zone.enabled ?? true };
    this.floors.push(f);
    return f;
  }

  addCover(cx: number, cz: number, sizeX: number, sizeZ: number): void {
    this.covers.push({
      minX: cx - sizeX / 2,
      maxX: cx + sizeX / 2,
      minZ: cz - sizeZ / 2,
      maxZ: cz + sizeZ / 2
    });
  }

  setColliderEnabled(id: string, enabled: boolean): void {
    for (const c of this.colliders) {
      if (c.id === id) c.enabled = enabled;
    }
  }

  setFloorEnabled(id: string, enabled: boolean): void {
    for (const f of this.floors) {
      if (f.id === id) f.enabled = enabled;
    }
  }

  /**
   * Highest walkable surface at a point. With feetY given, only surfaces the player could step onto
   * count (floors and the tops of low objects), so walking under or beside a ledge does not lift them.
   */
  getGroundInfo(x: number, z: number, feetY = Infinity): { y: number; surface: 'concrete' | 'dirt' | 'metal' } {
    let bestY = 0;
    let surface = this.defaultSurface;
    for (const f of this.floors) {
      if (!f.enabled) continue;
      if (x >= f.minX && x <= f.maxX && z >= f.minZ && z <= f.maxZ) {
        let h = f.yStart;
        if (f.rampAxis === 'z') {
          const t = (z - f.minZ) / Math.max(0.01, f.maxZ - f.minZ);
          h = f.yStart + (f.yEnd - f.yStart) * t;
        } else if (f.rampAxis === 'x') {
          const t = (x - f.minX) / Math.max(0.01, f.maxX - f.minX);
          h = f.yStart + (f.yEnd - f.yStart) * t;
        }
        if (h >= bestY && h <= feetY + 0.6) {
          bestY = h;
          surface = f.surface;
        }
      }
    }
    if (feetY !== Infinity) {
      const r = 0.2;
      for (const b of this.colliders) {
        if (!b.enabled || b.maxY <= bestY || b.maxY > feetY + 0.36) continue;
        if (x + r > b.minX && x - r < b.maxX && z + r > b.minZ && z - r < b.maxZ) {
          bestY = b.maxY;
          surface = 'concrete';
        }
      }
    }
    return { y: bestY, surface };
  }

  resolveMove(oldX: number, oldZ: number, targetX: number, targetZ: number, feetY: number, radius = 0.38): { x: number; z: number } {
    let x = Math.max(-this.boundsHalfX, Math.min(this.boundsHalfX, targetX));
    let z = oldZ;

    // Slide X
    for (const b of this.colliders) {
      if (!b.enabled) continue;
      if (feetY + 1.5 <= b.minY || feetY + 0.35 >= b.maxY) continue;
      if (z + radius > b.minZ && z - radius < b.maxZ && x + radius > b.minX && x - radius < b.maxX) {
        if (oldX <= b.minX) x = b.minX - radius - 0.001;
        else if (oldX >= b.maxX) x = b.maxX + radius + 0.001;
        else x = oldX;
      }
    }

    // Slide Z
    z = Math.max(-this.boundsHalfZ, Math.min(this.boundsHalfZ, targetZ));
    for (const b of this.colliders) {
      if (!b.enabled) continue;
      if (feetY + 1.5 <= b.minY || feetY + 0.35 >= b.maxY) continue;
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

    for (const c of this.colliders) {
      if (!c.enabled || !c.blocksSight) continue;
      let tmin = 0.0;
      let tmax = 1.0;

      const slabs: [number, number, number, number][] = [
        [ax, dx, c.minX, c.maxX],
        [ay, dy, c.minY, c.maxY],
        [az, dz, c.minZ, c.maxZ]
      ];

      let hit = true;
      for (const [origin, dir, minB, maxB] of slabs) {
        if (Math.abs(dir) < 1e-6) {
          if (origin < minB || origin > maxB) {
            hit = false;
            break;
          }
        } else {
          let t1 = (minB - origin) / dir;
          let t2 = (maxB - origin) / dir;
          if (t1 > t2) {
            const tmp = t1;
            t1 = t2;
            t2 = tmp;
          }
          tmin = Math.max(tmin, t1);
          tmax = Math.min(tmax, t2);
          if (tmin > tmax) {
            hit = false;
            break;
          }
        }
      }
      if (hit && tmin < 0.98 && tmax > 0.02) {
        return false;
      }
    }
    return true;
  }

  /**
   * Walkable route between two points on a 1 m grid, or a straight line when there is none.
   * Height matters: a ledge can only be reached by its stairs.
   */
  findPath(ax: number, az: number, bx: number, bz: number): [number, number][] {
    const hx = Math.ceil(this.boundsHalfX);
    const hz = Math.ceil(this.boundsHalfZ);
    const w = hx * 2 + 1;
    const h = hz * 2 + 1;
    const clampCell = (x: number, z: number) =>
      Math.min(h - 1, Math.max(0, Math.round(z) + hz)) * w + Math.min(w - 1, Math.max(0, Math.round(x) + hx));
    const start = clampCell(ax, az);
    const goal = clampCell(bx, bz);

    const ground = new Float32Array(w * h).fill(NaN);
    const solid = new Uint8Array(w * h);
    const visit = (i: number) => {
      if (!Number.isNaN(ground[i])) return;
      const x = (i % w) - hx;
      const z = Math.floor(i / w) - hz;
      const y = this.getGroundInfo(x, z).y;
      ground[i] = y;
      for (const c of this.colliders) {
        if (c.enabled && c.maxY > y + 0.5 && c.minY < y + 1.5 && x > c.minX - 0.4 && x < c.maxX + 0.4 && z > c.minZ - 0.4 && z < c.maxZ + 0.4) {
          solid[i] = 1;
          break;
        }
      }
    };

    const cost = new Float32Array(w * h).fill(Infinity);
    const from = new Int32Array(w * h).fill(-1);
    const heap: [number, number][] = [];
    const push = (f: number, i: number) => {
      heap.push([f, i]);
      let k = heap.length - 1;
      while (k > 0) {
        const p = (k - 1) >> 1;
        if (heap[p][0] <= heap[k][0]) break;
        [heap[p], heap[k]] = [heap[k], heap[p]];
        k = p;
      }
    };
    const pop = (): number => {
      const top = heap[0][1];
      const last = heap.pop()!;
      if (heap.length) {
        heap[0] = last;
        let k = 0;
        for (;;) {
          const l = k * 2 + 1;
          if (l >= heap.length) break;
          const m = l + 1 < heap.length && heap[l + 1][0] < heap[l][0] ? l + 1 : l;
          if (heap[k][0] <= heap[m][0]) break;
          [heap[k], heap[m]] = [heap[m], heap[k]];
          k = m;
        }
      }
      return top;
    };
    const gx = goal % w;
    const gz = Math.floor(goal / w);
    const left = (i: number) => Math.hypot((i % w) - gx, Math.floor(i / w) - gz);

    visit(start);
    cost[start] = 0;
    push(left(start), start);
    while (heap.length) {
      const i = pop();
      if (i === goal) break;
      const cx = i % w;
      const cz = Math.floor(i / w);
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dz) continue;
          const nx = cx + dx;
          const nz = cz + dz;
          if (nx < 0 || nz < 0 || nx >= w || nz >= h) continue;
          const n = nz * w + nx;
          visit(n);
          // Targets often sit inside their own collider, so the last step may enter it
          if ((solid[n] && left(n) > 1.8) || Math.abs(ground[n] - ground[i]) > 0.75) continue;
          if (dx && dz) {
            // No cutting corners
            const s1 = cz * w + nx;
            const s2 = nz * w + cx;
            visit(s1);
            visit(s2);
            if ((solid[s1] || solid[s2]) && left(n) > 1.8) continue;
          }
          const c = cost[i] + (dx && dz ? 1.414 : 1);
          if (c < cost[n]) {
            cost[n] = c;
            from[n] = i;
            push(c + left(n), n);
          }
        }
      }
    }
    if (goal !== start && from[goal] < 0) return [[ax, az], [bx, bz]];
    const out: [number, number][] = [[bx, bz]];
    for (let i = from[goal]; i >= 0 && i !== start; i = from[i]) out.push([(i % w) - hx, Math.floor(i / w) - hz]);
    out.push([ax, az]);
    return out.reverse();
  }

  isInCover(x: number, z: number): boolean {
    for (const c of this.covers) {
      if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) return true;
    }
    return false;
  }
}
