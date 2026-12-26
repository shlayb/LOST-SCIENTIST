import type { PhysicsWorld } from '../core/PhysicsAABB';
import type { TrackTarget } from '../items/Tracking';

const S = 7; // static layer resolution, pixels per metre

interface StageMap {
  ground: string;
  paths: [number, number, number, number][];
  labels: [string, number, number][];
}

/** Paved areas (centre and size) and landmark names, matching the stage geometry. */
const MAPS: Record<number, StageMap> = {
  1: {
    ground: '#3d3830',
    paths: [[0, 18.5, 9, 62], [23, 12, 40, 7], [-22.5, -28, 7, 50], [-7, -39.5, 38, 7], [0, -56, 33, 32]],
    labels: [['GSP', 0, -26], ['Balairung', 0, -58], ['Portal', 0, 22], ['Gerbang Lembah', 40, 5]]
  },
  2: { ground: '#2c3a2e', paths: [[30, -6, 18, 18]], labels: [['Rumah Kaca', 30, -6], ['Lembah', 0, 30], ['Terowongan', 44, 5]] },
  3: { ground: '#33363a', paths: [], labels: [['CCTV', 0, 0], ['Teknik', -30, -26], ['Lab Kuantum', 30, -26], ['Keluar', 0, -36]] },
  4: { ground: '#37333f', paths: [[0, 0, 30, 172]], labels: [['Bunderan', 0, 72], ['Jembatan', 0, 8], ['Tugu', 0, -60]] },
  5: { ground: '#40322f', paths: [[0, 6, 42, 34]], labels: [['GSP', 0, -34], ['Portal', 0, 4]] }
};

export interface MapFrame {
  x: number;
  z: number;
  yaw: number;
  color: string;
  mates: { x: number; z: number; yaw: number; color: string; name: string; downed: boolean }[];
  targets: TrackTarget[];
  /** Items close enough to have been noticed without any skill. */
  nearby: { x: number; z: number; css: string }[];
  pings: { x: number; z: number; css: string }[];
  path: [number, number][];
}

export class MapView {
  private layer: HTMLCanvasElement | null = null;
  private hx = 1;
  private hz = 1;
  private stage = 1;
  private physics: PhysicsWorld | null = null;
  private icons = new Map<string, HTMLImageElement>();

  setIcons(items: Record<string, string>): void {
    for (const [id, src] of Object.entries(items)) {
      const img = new Image();
      img.src = src;
      this.icons.set(id, img);
    }
  }

  /** Bakes the floor plan from the collision world, so the map can never disagree with the level. */
  load(stage: number, physics: PhysicsWorld): void {
    this.stage = stage;
    this.physics = physics;
    this.hx = physics.boundsHalfX + 1.2;
    this.hz = physics.boundsHalfZ + 1.2;
    const c = document.createElement('canvas');
    c.width = this.hx * 2 * S;
    c.height = this.hz * 2 * S;
    const g = c.getContext('2d')!;
    const map = MAPS[stage] ?? MAPS[1];
    const rect = (cx: number, cz: number, w: number, d: number) => g.fillRect((cx - w / 2 + this.hx) * S, (cz - d / 2 + this.hz) * S, w * S, d * S);

    g.fillStyle = map.ground;
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = 'rgba(251,241,226,0.13)';
    for (const [x, z, w, d] of map.paths) rect(x, z, w, d);

    const boxes = physics.colliders.filter((b) => !b.id);
    // Chasms reach below ground level
    g.fillStyle = '#17394a';
    for (const b of boxes) if (b.minY < 0) g.fillRect((b.minX + this.hx) * S, (b.minZ + this.hz) * S, (b.maxX - b.minX) * S, (b.maxZ - b.minZ) * S);
    for (const f of physics.floors) {
      g.fillStyle = f.rampAxis ? 'rgba(251,241,226,0.3)' : f.surface === 'metal' ? '#a98a63' : 'rgba(251,241,226,0.2)';
      g.fillRect((f.minX + this.hx) * S, (f.minZ + this.hz) * S, (f.maxX - f.minX) * S, (f.maxZ - f.minZ) * S);
    }
    for (const b of boxes) {
      if (b.minY < 0) continue;
      const w = b.maxX - b.minX;
      const d = b.maxZ - b.minZ;
      const x = (b.minX + this.hx) * S;
      const z = (b.minZ + this.hz) * S;
      if (w < 1.35 && Math.abs(w - d) < 0.1 && b.maxY >= 5) {
        g.fillStyle = 'rgba(130,160,96,0.6)';
        g.beginPath();
        g.arc(x + (w / 2) * S, z + (d / 2) * S, 2 * S, 0, 7);
        g.fill();
        continue;
      }
      if (b.maxY < 1) g.fillStyle = 'rgba(251,241,226,0.28)';
      else if (b.maxY <= 2.1) g.fillStyle = 'rgba(251,241,226,0.1)';
      else g.fillStyle = '#b9a58c';
      g.fillRect(x, z, w * S, d * S);
    }
    g.strokeStyle = 'rgba(251,241,226,0.55)';
    g.lineWidth = S * 0.7;
    g.strokeRect(S * 0.35, S * 0.35, c.width - S * 0.7, c.height - S * 0.7);
    this.layer = c;
  }

  /** Turning, player-centred map for the corner of the screen. */
  drawMini(canvas: HTMLCanvasElement, f: MapFrame, t: number): void {
    const range = this.stage === 3 ? 24 : 32;
    this.draw(canvas, f, t, canvas.width / 2, canvas.height * 0.58, canvas.width / 2 / range, f.yaw, f.x, f.z, true);
  }

  /** Whole stage, north up. */
  drawFull(canvas: HTMLCanvasElement, f: MapFrame, t: number): void {
    const k = Math.min(canvas.width / (this.hx * 2), canvas.height / (this.hz * 2)) * 0.97;
    this.draw(canvas, f, t, canvas.width / 2, canvas.height / 2, k, 0, 0, 0, false);
  }

  private draw(canvas: HTMLCanvasElement, f: MapFrame, t: number, cx: number, cy: number, k: number, turn: number, ox: number, oz: number, mini: boolean): void {
    const g = canvas.getContext('2d')!;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    if (!this.layer) return;
    const cos = Math.cos(turn);
    const sin = Math.sin(turn);
    const at = (x: number, z: number): [number, number] => {
      const dx = (x - ox) * k;
      const dz = (z - oz) * k;
      return [cx + dx * cos - dz * sin, cy + dx * sin + dz * cos];
    };

    g.save();
    g.translate(cx, cy);
    g.rotate(turn);
    g.translate(-ox * k, -oz * k);
    g.drawImage(this.layer, -this.hx * k, -this.hz * k, this.hx * 2 * k, this.hz * 2 * k);
    // Doors and bridges change while playing
    for (const c of this.physics?.colliders ?? []) {
      if (!c.id) continue;
      if (c.id.startsWith('door')) {
        g.fillStyle = c.enabled ? '#ffb066' : 'rgba(166,224,124,0.55)';
        g.fillRect(c.minX * k, (c.minZ - 0.3) * k, (c.maxX - c.minX) * k, (c.maxZ - c.minZ + 0.6) * k);
      } else {
        g.fillStyle = c.enabled ? '#17394a' : '#8fc8d6';
        g.fillRect(c.minX * k, c.minZ * k, (c.maxX - c.minX) * k, (c.maxZ - c.minZ) * k);
      }
    }
    g.restore();

    if (f.path.length > 1) {
      g.strokeStyle = f.color;
      g.lineWidth = mini ? 5 : 4;
      g.lineJoin = 'round';
      g.setLineDash([12, 9]);
      g.lineDashOffset = -t * 40;
      g.beginPath();
      f.path.forEach(([x, z], i) => (i ? g.lineTo(...at(x, z)) : g.moveTo(...at(x, z))));
      g.stroke();
      g.setLineDash([]);
    }

    if (!mini) {
      g.textAlign = 'center';
      g.font = "700 21px 'Archivo Variable', sans-serif";
      g.lineWidth = 5;
      g.strokeStyle = 'rgba(17,18,29,0.75)';
      g.fillStyle = 'rgba(251,241,226,0.92)';
      for (const [name, x, z] of (MAPS[this.stage] ?? MAPS[1]).labels) {
        const [px, py] = at(x, z);
        g.strokeText(name, px, py + 7);
        g.fillText(name, px, py + 7);
      }
    }

    for (const n of f.nearby) {
      const [px, py] = at(n.x, n.z);
      g.fillStyle = n.css;
      g.beginPath();
      g.arc(px, py, mini ? 6 : 5, 0, 7);
      g.fill();
    }

    const pad = 17;
    const pin = (x: number, z: number): [number, number, boolean] => {
      const [px, py] = at(x, z);
      if (!mini) return [px, py, false];
      const qx = Math.min(canvas.width - pad, Math.max(pad, px));
      const qy = Math.min(canvas.height - pad, Math.max(pad, py));
      return [qx, qy, qx !== px || qy !== py];
    };
    // Mission targets last, so they sit on top
    for (const o of [...f.targets].sort((a, b) => Number(a.kind === 'mission') - Number(b.kind === 'mission'))) {
      const [px, py, edge] = pin(o.x, o.z);
      if (edge && o.kind === 'item') continue;
      if (o.kind === 'mission') {
        const r = (edge ? 11 : 13) + Math.sin(t * 5) * 2;
        g.fillStyle = '#ffb066';
        g.strokeStyle = '#14151f';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(px, py - r);
        g.lineTo(px + r, py);
        g.lineTo(px, py + r);
        g.lineTo(px - r, py);
        g.closePath();
        g.fill();
        g.stroke();
      } else if (o.kind === 'monster') {
        g.fillStyle = '#ff5a45';
        g.beginPath();
        g.moveTo(px, py + 9);
        g.lineTo(px - 10, py - 8);
        g.lineTo(px + 10, py - 8);
        g.fill();
      } else {
        const img = o.item ? this.icons.get(o.item) : undefined;
        g.fillStyle = 'rgba(17,18,29,0.85)';
        g.strokeStyle = o.css;
        g.lineWidth = 2.5;
        g.beginPath();
        g.arc(px, py, 17, 0, 7);
        g.fill();
        g.stroke();
        if (img?.complete) g.drawImage(img, px - 14, py - 14, 28, 28);
        else {
          g.fillStyle = o.css;
          if (o.kind === 'log') g.fillRect(px - 6, py - 8, 12, 16);
          else g.fillRect(px - 9, py - 6, 18, 12);
        }
      }
    }
    for (const p of f.pings) {
      const [px, py] = pin(p.x, p.z);
      g.fillStyle = g.strokeStyle = p.css;
      g.beginPath();
      g.arc(px, py, 6, 0, 7);
      g.fill();
      g.lineWidth = 3;
      g.beginPath();
      g.arc(px, py, 7 + ((t * 22) % 16), 0, 7);
      g.stroke();
    }

    const arrow = (px: number, py: number, a: number, color: string, r: number) => {
      g.save();
      g.translate(px, py);
      g.rotate(a);
      g.fillStyle = color;
      g.strokeStyle = '#14151f';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(0, -r);
      g.lineTo(r * 0.72, r * 0.8);
      g.lineTo(0, r * 0.42);
      g.lineTo(-r * 0.72, r * 0.8);
      g.closePath();
      g.stroke();
      g.fill();
      g.restore();
    };
    for (const m of f.mates) {
      const [px, py] = pin(m.x, m.z);
      arrow(px, py, turn - m.yaw, m.downed ? '#ff5a45' : m.color, 11);
    }
    const [px, py] = at(f.x, f.z);
    arrow(px, py, turn - f.yaw, '#fbf1e2', mini ? 14 : 13);

    if (mini) {
      // North marker on the rim
      const a = turn - Math.PI / 2;
      const r = Math.min(cx, canvas.height - cy) - 4;
      const nx = Math.min(canvas.width - 14, Math.max(14, cx + Math.cos(a) * r * 1.5));
      const ny = Math.min(canvas.height - 12, Math.max(16, cy + Math.sin(a) * r * 1.5));
      g.font = "800 20px 'Archivo Variable', sans-serif";
      g.textAlign = 'center';
      g.lineWidth = 5;
      g.strokeStyle = 'rgba(17,18,29,0.9)';
      g.strokeText('U', nx, ny + 6);
      g.fillStyle = '#fbf1e2';
      g.fillText('U', nx, ny + 6);
    }
  }
}
