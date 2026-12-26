interface Sample {
  t: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
}

/** Fixed delay behind the newest snapshot. Two 50 ms snapshots fit, so one late packet is not visible. */
const DELAY = 110;

const wrap = (a: number): number => Math.atan2(Math.sin(a), Math.cos(a));

/** Plays back network positions smoothly instead of chasing the latest one. */
export class Interp {
  private buf: Sample[] = [];
  /** Metres per second, for walk animation. */
  speed = 0;

  push(t: number, x: number, y: number, z: number, yaw: number, pitch = 0): void {
    const last = this.buf[this.buf.length - 1];
    // Teleports (blink, rewind, stage start) should not be smeared across the map
    if (last && Math.hypot(x - last.x, z - last.z) > 6) this.buf = [];
    this.buf.push({ t, x, y, z, yaw, pitch });
    if (this.buf.length > 12) this.buf.shift();
  }

  at(now: number): Sample | null {
    const n = this.buf.length;
    if (!n) return null;
    const t = now - DELAY;
    let i = n - 1;
    while (i > 0 && this.buf[i - 1].t > t) i--;
    const b = this.buf[i];
    const a = this.buf[Math.max(0, i - 1)];
    if (a === b || b.t <= t) {
      if (b.t <= t) this.speed *= 0.8;
      return b.t <= t ? this.buf[n - 1] : b;
    }
    const k = Math.min(1, Math.max(0, (t - a.t) / Math.max(1, b.t - a.t)));
    const v = Math.hypot(b.x - a.x, b.z - a.z) / Math.max(0.001, (b.t - a.t) / 1000);
    this.speed += (v - this.speed) * 0.3;
    return {
      t,
      x: a.x + (b.x - a.x) * k,
      y: a.y + (b.y - a.y) * k,
      z: a.z + (b.z - a.z) * k,
      yaw: a.yaw + wrap(b.yaw - a.yaw) * k,
      pitch: a.pitch + (b.pitch - a.pitch) * k
    };
  }
}
