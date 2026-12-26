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

  isInCover(x: number, z: number): boolean {
    for (const c of this.covers) {
      if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) return true;
    }
    return false;
  }
}
