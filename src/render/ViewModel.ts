import * as THREE from 'three';
import { ITEMS, ItemId, UseStyle } from '../items/ItemDefs';
import { ROLE_META, ScientistRole } from '../net/protocol';
import { Builder } from './Builder';
import { buildCarryModel, buildItemModel, buildTorchModel, CarryId } from './ItemModels';
import { createGlowMaterial, createSurfaceMaterial } from './SurfaceMaterial';

interface Pose {
  p: [number, number, number];
  r: [number, number, number];
}

const REST: Record<ItemId | 'torch', Pose> = {
  torch: { p: [0.27, -0.26, -0.56], r: [2.0, 0.1, 0.3] },
  battery: { p: [0.28, -0.27, -0.56], r: [-0.25, 0.3, 0.1] },
  medkit: { p: [0.28, -0.19, -0.60], r: [0.1, -0.35, 0.04] },
  jamu: { p: [0.28, -0.28, -0.55], r: [-0.12, 0.2, 0.08] },
  kopi: { p: [0.28, -0.27, -0.54], r: [0.08, -0.5, 0.02] },
  flare: { p: [0.29, -0.28, -0.56], r: [-0.4, 0, 0.25] },
  emp: { p: [0.28, -0.26, -0.55], r: [-0.2, 0.4, 0.1] },
  petasan: { p: [0.28, -0.27, -0.55], r: [-0.25, 0.3, 0.15] },
  crystal: { p: [0.28, -0.27, -0.55], r: [-0.15, 0, 0.12] },
  scanner: { p: [0.26, -0.26, -0.52], r: [-0.42, -0.28, 0.04] },
  crowbar: { p: [0.32, -0.32, -0.56], r: [-0.45, 0.2, 0.22] }
};

/** Seconds until the effect fires, and total animation length. */
export const USE_TIMING: Record<UseStyle, { hit: number; total: number }> = {
  apply: { hit: 0.75, total: 1.0 },
  drink: { hit: 0.85, total: 1.15 },
  throw: { hit: 0.2, total: 0.55 },
  swing: { hit: 0.17, total: 0.5 }
};

const WRIST = new THREE.Vector3(0.05, -0.036, 0.066);
/** Where the elbow sits, out of frame below the shoulder. */
const ELBOW = new THREE.Vector3(0.46, -0.78, -0.12);

/** Closed glove around the Y axis, plus a separate forearm (along +Y) that is aimed at the elbow each frame. */
function buildArm(role: ScientistRole, side: 1 | -1): { group: THREE.Group; forearm: THREE.Group; emitter: THREE.MeshBasicMaterial } {
  const b = new Builder();
  const suit = createSurfaceMaterial({ color: 0xa39c90, roughness: 0.9, weather: 0 });
  const accent = createSurfaceMaterial({ color: ROLE_META[role].colorHex, roughness: 0.55, weather: 0 });
  const glove = createSurfaceMaterial({ color: 0x465260, roughness: 0.72, weather: 0 });
  const pad = createSurfaceMaterial({ color: 0x65727f, roughness: 0.6, weather: 0 });

  // Palm wraps behind the grip, fingers close in front of it
  b.rbox(0.032, 0.088, 0.074, 0.014, glove, side * 0.041, 0, 0.016);
  b.rbox(0.012, 0.066, 0.05, 0.005, pad, side * 0.06, 0.004, 0.016);
  for (let i = 0; i < 4; i++) {
    const y = 0.033 - i * 0.0215;
    const k = 1 - Math.abs(i - 1.2) * 0.05;
    b.tube(
      [
        [side * 0.044, y, -0.014],
        [side * 0.028, y + 0.001, -0.046 * k],
        [-side * 0.012, y, -0.05 * k],
        [-side * 0.038, y - 0.001, -0.026 * k],
        [-side * 0.036, y - 0.002, 0.0]
      ],
      0.0112,
      glove,
      14
    );
    b.sphere(0.0125, pad, side * 0.034, y, -0.041 * k, {}, 10);
  }
  b.tube([[side * 0.034, 0.018, 0.04], [side * 0.008, 0.042, 0.047], [-side * 0.024, 0.05, 0.026], [-side * 0.033, 0.05, 0.002]], 0.0135, glove, 14);

  const group = b.build(false);
  group.add(new THREE.Mesh(new THREE.SphereGeometry(0.034, 16, 12), glove).translateX(side * WRIST.x).translateY(WRIST.y).translateZ(WRIST.z));

  // Cuff and sleeve
  const f = new Builder();
  f.lathe([[0.03, -0.012], [0.034, 0.03], [0.037, 0.055]], glove, 0, 0, 0, {}, 20);
  f.lathe([[0.038, 0.045], [0.045, 0.05], [0.047, 0.085], [0.041, 0.092]], accent, 0, 0, 0, {}, 22);
  f.lathe([[0.04, 0.088], [0.044, 0.13], [0.043, 0.17], [0.05, 0.24], [0.056, 0.34], [0.06, 0.7]], suit, 0, 0, 0, {}, 22);
  for (const y of [0.15, 0.21, 0.28]) f.add(new THREE.TorusGeometry(0.0455 + (y - 0.15) * 0.06, 0.0035, 6, 24), suit, 0, y, 0, { rx: Math.PI / 2 });
  const forearm = f.build(false);

  // Skill emitter on the top of the wrist
  const emitter = createGlowMaterial(ROLE_META[role].colorHex, 1.4);
  const lamp = new THREE.Mesh(new THREE.CapsuleGeometry(0.0065, 0.024, 4, 10), emitter);
  lamp.position.set(-side * 0.012, 0.068, 0.046);
  forearm.add(lamp);
  return { group, forearm, emitter };
}

const UP = new THREE.Vector3(0, 1, 0);
const ease = (t: number) => t * t * (3 - 2 * t);
const bump = (t: number) => Math.sin(Math.min(1, Math.max(0, t)) * Math.PI);

/** First-person hands. Drawn in the nearest slice of the depth range so they never sink into walls. */
export class ViewModel {
  readonly group = new THREE.Group();
  private right = new THREE.Group();
  private left = new THREE.Group();
  private rightItem = new THREE.Group();
  private leftItem = new THREE.Group();
  private arms: { hand: THREE.Group; forearm: THREE.Group; side: 1 | -1 }[] = [];
  private emitters: THREE.MeshBasicMaterial[] = [];
  private torchLens: THREE.MeshBasicMaterial | null = null;
  private roleColor: THREE.Color;
  private cache = new Map<string, THREE.Object3D>();

  private shown: ItemId | 'torch' = 'torch';
  private wanted: ItemId | 'torch' = 'torch';
  private swap = 1;
  private carry: CarryId | null = null;
  private carryIn = 0;
  private use: { style: UseStyle; t: number } | null = null;
  private skillT = 1;
  private phase = 0;
  private sway = new THREE.Vector2();
  private drop = 0;
  private lastYaw = 0;
  private lastPitch = 0;

  constructor(role: ScientistRole) {
    this.roleColor = new THREE.Color(ROLE_META[role].colorHex);
    const r = buildArm(role, 1);
    const l = buildArm(role, -1);
    this.right.add(r.group, this.rightItem);
    this.left.add(l.group, this.leftItem);
    this.emitters.push(r.emitter, l.emitter);
    this.arms.push({ hand: this.right, forearm: r.forearm, side: 1 }, { hand: this.left, forearm: l.forearm, side: -1 });
    this.group.add(this.right, this.left, r.forearm, l.forearm);
    this.mountRight('torch');
  }

  private model(key: string, make: () => THREE.Object3D): THREE.Object3D {
    let m = this.cache.get(key);
    if (!m) {
      m = make();
      this.cache.set(key, m);
    }
    return m;
  }

  private mountRight(id: ItemId | 'torch'): void {
    this.shown = id;
    this.rightItem.clear();
    // The torch points out of the top of an underhand grip
    this.rightItem.rotation.x = id === 'torch' ? Math.PI : 0;
    this.rightItem.add(
      this.model(id, () => {
        if (id !== 'torch') return buildItemModel(id);
        const t = buildTorchModel();
        this.torchLens = t.lens;
        return t.group;
      })
    );
    this.bindDepth();
  }

  private bindDepth(): void {
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh || m.userData.near) return;
      m.userData.near = true;
      m.castShadow = false;
      m.frustumCulled = false;
      m.onBeforeRender = (r) => (r.getContext() as WebGL2RenderingContext).depthRange(0, 0.06);
      m.onAfterRender = (r) => (r.getContext() as WebGL2RenderingContext).depthRange(0, 1);
    });
  }

  setItem(id: ItemId | null): void {
    this.wanted = id ?? 'torch';
  }

  setCarry(id: CarryId | null): void {
    if (id === this.carry) return;
    this.carry = id;
    if (id) {
      this.leftItem.clear();
      this.leftItem.add(this.model(`carry:${id}`, () => buildCarryModel(id)));
      this.bindDepth();
    }
  }

  get busy(): boolean {
    return this.use !== null || this.swap < 1;
  }

  playUse(id: ItemId): void {
    this.use = { style: ITEMS[id].style, t: 0 };
  }

  playSkill(): void {
    this.skillT = 0;
  }

  land(strength: number): void {
    this.drop = Math.min(0.09, strength);
  }

  update(dt: number, cam: THREE.PerspectiveCamera, s: { yaw: number; pitch: number; speed: number; airborne: boolean; torchOn: boolean; hidden: boolean }): void {
    this.group.visible = !s.hidden;
    this.group.position.copy(cam.position);
    this.group.quaternion.copy(cam.quaternion);

    // Swap: lower, exchange the model out of frame, raise
    if (this.wanted !== this.shown && this.swap >= 1 && !this.use) this.swap = 0;
    if (this.swap < 1) {
      const before = this.swap;
      this.swap = Math.min(1, this.swap + dt * 4.2);
      if (before < 0.5 && this.swap >= 0.5) this.mountRight(this.wanted);
    }
    const lowered = this.swap < 1 ? bump(this.swap) : 0;

    // Weight: the hands trail the view and bob with each step
    const k = Math.min(1, dt * 9);
    const dy = THREE.MathUtils.clamp(((s.yaw - this.lastYaw) / Math.max(dt, 0.001)) * 0.012, -0.05, 0.05);
    const dp = THREE.MathUtils.clamp(((s.pitch - this.lastPitch) / Math.max(dt, 0.001)) * 0.012, -0.05, 0.05);
    this.lastYaw = s.yaw;
    this.lastPitch = s.pitch;
    this.sway.x += (dy - this.sway.x) * k;
    this.sway.y += (dp - this.sway.y) * k;
    this.phase += dt * (1.4 + s.speed * 1.9);
    const walk = s.airborne ? 0 : Math.min(1, s.speed / 5);
    const bobX = Math.cos(this.phase) * 0.011 * walk;
    const bobY = -Math.abs(Math.sin(this.phase)) * 0.014 * walk + Math.sin(performance.now() * 0.0016) * 0.0028;
    this.drop += (0 - this.drop) * Math.min(1, dt * 8);
    const air = s.airborne ? 0.018 : 0;

    const pose = REST[this.shown];
    const pos = this.right.position.set(pose.p[0], pose.p[1], pose.p[2]);
    const rot = new THREE.Vector3(...pose.r);

    if (this.use) {
      this.use.t += dt;
      const T = USE_TIMING[this.use.style];
      const t = Math.min(1, this.use.t / T.total);
      if (this.use.style === 'swing') {
        const wind = ease(Math.min(1, t / 0.25));
        const hit = ease(THREE.MathUtils.clamp((t - 0.25) / 0.2, 0, 1));
        const back = ease(THREE.MathUtils.clamp((t - 0.5) / 0.5, 0, 1));
        rot.x += (0.75 * wind - 1.9 * hit) * (1 - back);
        rot.z += (-0.5 * wind + 1.15 * hit) * (1 - back);
        pos.x += (0.05 * wind - 0.26 * hit) * (1 - back);
        pos.y += (0.15 * wind - 0.08 * hit) * (1 - back);
        pos.z += -0.12 * hit * (1 - back);
      } else if (this.use.style === 'throw') {
        const wind = ease(Math.min(1, t / 0.25));
        const go = ease(THREE.MathUtils.clamp((t - 0.25) / 0.2, 0, 1));
        rot.x += 0.9 * wind - 2.0 * go;
        pos.y += 0.14 * wind - 0.12 * go;
        pos.z += 0.12 * wind - 0.3 * go;
        this.rightItem.visible = this.use.t < T.hit;
      } else if (this.use.style === 'drink') {
        const up = ease(Math.min(1, t / 0.35)) * (1 - ease(THREE.MathUtils.clamp((t - 0.78) / 0.22, 0, 1)));
        pos.x += (0.05 - pose.p[0]) * up;
        pos.y += 0.13 * up;
        pos.z += 0.2 * up;
        rot.x += 1.25 * up;
      } else {
        const up = bump(t);
        pos.x -= 0.14 * up;
        pos.y += 0.07 * up;
        pos.z += 0.05 * up;
        rot.y += 0.9 * up;
        rot.x -= 0.25 * Math.sin(t * 22) * up * 0.25;
      }
      if (this.use.t >= T.total) {
        this.use = null;
        this.rightItem.visible = true;
        // Bring the next one up from below
        this.swap = 0.5;
      }
    }

    // Skill cast: the left palm comes up and the wrist emitters flare
    this.skillT = Math.min(1, this.skillT + dt * 1.7);
    const cast = this.skillT < 1 ? bump(Math.pow(this.skillT, 0.6)) : 0;
    for (const e of this.emitters) e.color.copy(this.roleColor).multiplyScalar(0.5 + cast * 3.2);

    const sx = this.sway.x + bobX;
    const sy = bobY - this.sway.y * 0.6 - this.drop - air;
    pos.x += sx;
    pos.y += sy - lowered * 0.34;
    rot.x -= lowered * 0.5;
    this.right.rotation.set(rot.x + this.sway.y, rot.y + this.sway.x * 1.6, rot.z);

    this.carryIn += ((this.carry ? 1 : 0) - this.carryIn) * Math.min(1, dt * 7);
    const show = Math.max(this.carryIn, cast);
    this.left.visible = show > 0.02;
    this.leftItem.visible = this.carryIn > 0.05;
    this.left.position.set(-0.3 + cast * 0.1 + sx, -0.31 - (1 - show) * 0.32 + cast * 0.1 + sy, -0.58 - cast * 0.06);
    this.left.rotation.set(-0.15 - cast * 0.7 + this.sway.y, -0.25 + this.sway.x * 1.6, -0.12);

    for (const a of this.arms) {
      const wrist = WRIST.clone();
      wrist.x *= a.side;
      wrist.applyEuler(a.hand.rotation).add(a.hand.position);
      const elbow = ELBOW.clone();
      elbow.x *= a.side;
      a.forearm.position.copy(wrist);
      a.forearm.quaternion.setFromUnitVectors(UP, elbow.sub(wrist).normalize());
      a.forearm.visible = a.hand.visible;
    }

    this.torchLens?.color.setHex(s.torchOn ? 0xffe6bd : 0x3a3630);
  }

  dispose(): void {
    this.group.traverse((o) => (o as THREE.Mesh).isMesh && (o as THREE.Mesh).geometry.dispose());
    for (const m of this.cache.values()) m.traverse((o) => (o as THREE.Mesh).isMesh && (o as THREE.Mesh).geometry.dispose());
  }
}
