import * as THREE from 'three';
import { MonsterKind, ROLE_META, ScientistRole } from '../net/protocol';
import type { ItemId } from '../items/ItemDefs';
import { Builder, roughen } from './Builder';
import { buildItemModel } from './ItemModels';
import { MAT } from './Landmarks';
import { createGhostMaterial, createGlowMaterial, createSurfaceMaterial, GhostMaterial } from './SurfaceMaterial';

/** Pivot at the joint, so rotating the group swings the limb naturally. */
function jointed(build: (b: Builder) => void, x: number, y: number, z: number): THREE.Group {
  const b = new Builder();
  build(b);
  const g = b.build();
  g.position.set(x, y, z);
  return g;
}

// ---------------------------------------------------------------------------
// Expedition crew
// ---------------------------------------------------------------------------
export interface ScientistAvatarRig {
  root: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Object3D;
  rightArm: THREE.Object3D;
  leftLeg: THREE.Object3D;
  rightLeg: THREE.Object3D;
  spotLight: THREE.SpotLight;
  spotTarget: THREE.Object3D;
  beamCone: THREE.Mesh;
  batteryMat: THREE.MeshBasicMaterial;
  walkPhase: number;
  hand: THREE.Group;
  heldId: ItemId | null;
  bubble: THREE.Mesh | null;
}

export function buildScientistAvatarMesh(role: ScientistRole): ScientistAvatarRig {
  const root = new THREE.Group();
  const suit = createSurfaceMaterial({ color: 0xd9d2c4, roughness: 0.82, weather: 0.25 });
  const accent = createSurfaceMaterial({ color: ROLE_META[role].colorHex, roughness: 0.6, weather: 0.25 });
  const dark = createSurfaceMaterial({ color: 0x34343a, roughness: 0.75, weather: 0.2 });
  const metal = createSurfaceMaterial({ color: 0x8f949a, roughness: 0.4, metalness: 0.7, weather: 0.2 });
  const visor = createSurfaceMaterial({ color: 0x2a1c12, roughness: 0.08, metalness: 0.9, emissive: 0xffa04a, emissiveIntensity: 0.18, weather: 0 });

  const cap = (r: number, l: number) => new THREE.CapsuleGeometry(r, l, 5, 12);

  const leg = (side: number) =>
    jointed(
      (b) => {
        b.add(cap(0.095, 0.24), suit, 0, -0.18, 0);
        b.rbox(0.17, 0.12, 0.12, 0.04, accent, 0, -0.38, -0.05);
        b.add(cap(0.082, 0.22), suit, 0, -0.55, 0.01);
        b.rbox(0.17, 0.14, 0.29, 0.05, dark, 0, -0.77, -0.04);
      },
      side * 0.12,
      0.84,
      0
    );
  const arm = (side: number) =>
    jointed(
      (b) => {
        b.sphere(0.115, accent, 0, 0, 0);
        b.add(cap(0.072, 0.2), suit, side * 0.03, -0.16, 0);
        b.add(cap(0.064, 0.2), suit, side * 0.045, -0.4, -0.05, { rx: 0.25 });
        b.rbox(0.13, 0.08, 0.13, 0.03, accent, side * 0.05, -0.49, -0.08);
        b.sphere(0.075, dark, side * 0.05, -0.58, -0.1);
      },
      side * 0.29,
      1.3,
      0
    );
  const leftLeg = leg(-1);
  const rightLeg = leg(1);
  const leftArm = arm(-1);
  const rightArm = arm(1);

  const t = new Builder();
  t.lathe([[0, 0], [0.19, 0.02], [0.2, 0.12], [0.17, 0.22], [0.22, 0.42], [0.225, 0.52], [0.13, 0.62], [0, 0.64]], suit, 0, 0.78, 0, { s: [1.05, 1, 0.78] });
  t.rbox(0.4, 0.09, 0.3, 0.03, dark, 0, 0.9, 0);
  t.rbox(0.28, 0.2, 0.08, 0.03, accent, 0, 1.18, -0.16);
  t.rbox(0.12, 0.08, 0.05, 0.02, metal, 0.05, 1.19, -0.21);
  t.add(new THREE.TorusGeometry(0.15, 0.035, 8, 24), metal, 0, 1.4, 0, { rx: Math.PI / 2 });
  t.rbox(0.36, 0.5, 0.17, 0.05, dark, 0, 1.12, 0.22);
  for (const s of [-1, 1]) {
    t.add(cap(0.065, 0.3), metal, s * 0.1, 1.14, 0.33);
    t.tube([[s * 0.13, 1.36, 0.28], [s * 0.24, 1.45, 0.12], [s * 0.13, 1.42, -0.08]], 0.018, dark, 12);
    t.rbox(0.05, 0.42, 0.02, 0.01, accent, s * 0.12, 1.2, -0.185);
  }
  root.add(t.build(), leftLeg, rightLeg, leftArm, rightArm);

  const hand = new THREE.Group();
  hand.position.set(0.05, -0.58, -0.12);
  hand.rotation.x = -1.1;
  rightArm.add(hand);

  const batteryMat = createGlowMaterial(0x8fd694, 2.4);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.02), batteryMat);
  bar.position.set(0, 1.14, 0.41);
  root.add(bar);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.54, 0);
  const h = new Builder();
  h.sphere(0.195, suit, 0, 0.02, 0, { s: [1, 1.05, 1.05] }, 24);
  h.sphere(0.165, visor, 0, 0.02, -0.062, { s: [1, 0.78, 0.98] }, 24);
  h.add(new THREE.TorusGeometry(0.15, 0.02, 8, 28), accent, 0, 0.02, -0.115, { s: [1.06, 0.82, 1] });
  h.rbox(0.07, 0.07, 0.15, 0.02, metal, 0.19, 0.08, -0.06);
  h.cyl(0.006, 0.006, 0.22, metal, -0.17, 0.22, 0.05);
  headGroup.add(h.build());
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.028, 12), createGlowMaterial(0xffe6bd, 5));
  lens.position.set(0.19, 0.08, -0.137);
  lens.rotation.y = Math.PI;
  headGroup.add(lens);

  const spotLight = new THREE.SpotLight(0xffe9c8, 18, 27, Math.PI / 6, 0.65, 0.9);
  spotLight.position.set(0.19, 0.08, -0.15);
  const spotTarget = new THREE.Object3D();
  spotTarget.position.set(0.16, 0.05, -10);
  headGroup.add(spotLight, spotTarget);
  spotLight.target = spotTarget;

  const coneGeo = new THREE.ConeGeometry(2.6, 8, 32, 1, true);
  coneGeo.rotateX(Math.PI / 2);
  coneGeo.translate(0.19, 0.08, -4.12);
  const beamCone = new THREE.Mesh(
    coneGeo,
    new THREE.ShaderMaterial({
      vertexShader: `varying float vD; varying float vF;
        void main() {
          vD = clamp(-position.z / 8.0, 0.0, 1.0);
          vec3 n = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vF = abs(dot(n, normalize(-mv.xyz)));
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `varying float vD; varying float vF;
        void main() { float a = pow(max(1.0 - vD, 0.0), 2.2) * vF * vF * 0.2; gl_FragColor = vec4(vec3(1.0, 0.86, 0.66) * a, a); }`,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  headGroup.add(beamCone);
  root.add(headGroup);

  return { root, headGroup, leftArm, rightArm, leftLeg, rightLeg, spotLight, spotTarget, beamCone, batteryMat, walkPhase: 0, hand, heldId: null, bubble: null };
}

export function updateScientistAvatarPose(
  rig: ScientistAvatarRig,
  dt: number,
  moving: boolean,
  crouching: boolean,
  downed: boolean,
  yaw: number,
  pitch: number,
  flashlightOn: boolean,
  batteryPct: number
): void {
  rig.root.rotation.y = yaw;
  rig.headGroup.rotation.x = pitch;

  if (downed) {
    rig.root.rotation.z = 1.35;
    rig.spotLight.color.setHex(0xff5a3c);
    rig.spotLight.intensity = 5 + 4 * Math.sin(performance.now() * 0.006);
    rig.beamCone.visible = false;
  } else {
    rig.root.rotation.z = 0;
    rig.spotLight.color.setHex(0xffe9c8);
    rig.spotLight.intensity = flashlightOn ? 18 : 0;
    rig.beamCone.visible = flashlightOn;
  }
  rig.root.scale.y = crouching && !downed ? 0.74 : 1;

  if (moving && !downed) rig.walkPhase += dt * 9.5;
  else rig.walkPhase = 0;
  const swing = Math.sin(rig.walkPhase) * 0.55;
  rig.leftLeg.rotation.x = swing;
  rig.rightLeg.rotation.x = -swing;
  rig.leftArm.rotation.x = 0.12 - swing * 0.8;
  rig.rightArm.rotation.x = 0.12 + swing * 0.8;

  rig.batteryMat.color.setHex(batteryPct > 55 ? 0x8fd694 : batteryPct > 25 ? 0xffb347 : 0xff5038);
}

export function setHeldItem(rig: ScientistAvatarRig, id: ItemId | null): void {
  if (id !== rig.heldId) {
    rig.heldId = id;
    rig.hand.clear();
    if (id) rig.hand.add(buildItemModel(id));
  }
  // Raise the forearm to show what is carried
  if (id) rig.rightArm.rotation.x = 0.95 + rig.rightArm.rotation.x * 0.25;
}

export function setStatusFx(rig: ScientistAvatarRig, timeSec: number, shield: boolean, cloak: boolean): void {
  if (!shield && !cloak) {
    if (rig.bubble) rig.bubble.visible = false;
    return;
  }
  if (!rig.bubble) {
    rig.bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 24), createGhostMaterial(0xffffff, 2.6, 0.03));
    rig.bubble.position.y = 0.95;
    rig.root.add(rig.bubble);
  }
  rig.bubble.visible = true;
  rig.bubble.scale.set(0.95, 1.15, 0.95).multiplyScalar(1 + Math.sin(timeSec * 5) * 0.02);
  (rig.bubble.material as GhostMaterial).uniforms.uColor.value.setHex(shield ? 0xff8a5a : 0x7fd89a);
}

// ---------------------------------------------------------------------------
// Anomalies
// ---------------------------------------------------------------------------
export interface MonsterAvatarRig {
  root: THREE.Group;
  body: THREE.Group;
  coreMat: THREE.MeshBasicMaterial | null;
  ghostMat: GhostMaterial | null;
  leftLimb?: THREE.Object3D;
  rightLimb?: THREE.Object3D;
  legs: THREE.Object3D[];
  kind: MonsterKind;
}

/** Time-Echo: a student caught mid-stride, reduced to light. */
function buildEcho(rig: MonsterAvatarRig): void {
  const m = createGhostMaterial(0x9fd8e8, 1.7, 0.1);
  rig.ghostMat = m;
  const b = new Builder();
  b.lathe([[0, 0], [0.15, 0.02], [0.17, 0.14], [0.13, 0.28], [0.19, 0.5], [0.17, 0.58], [0.06, 0.64], [0.055, 0.7]], m, 0, 0.86, 0, { s: [1.1, 1, 0.75] });
  b.sphere(0.115, m, 0, 1.68, -0.02, { s: [0.92, 1.15, 1] });
  // Satchel
  b.rbox(0.28, 0.24, 0.1, 0.04, m, 0.2, 0.92, 0.1);
  const g = b.build(false);
  const legGeo = (side: number) =>
    jointed((l) => { l.limb([0, 0, 0], [0, -0.42, -0.03], 0.085, 0.065, m); l.limb([0, -0.42, -0.03], [0, -0.84, 0.04], 0.062, 0.045, m); }, side * 0.09, 0.88, 0);
  const armGeo = (side: number) =>
    jointed((l) => { l.limb([0, 0, 0], [side * 0.05, -0.28, 0.02], 0.05, 0.042, m); l.limb([side * 0.05, -0.28, 0.02], [side * 0.03, -0.54, -0.1], 0.04, 0.03, m); }, side * 0.2, 1.38, 0);
  const l = legGeo(-1);
  const r = legGeo(1);
  rig.leftLimb = armGeo(-1);
  rig.rightLimb = armGeo(1);
  rig.legs = [l, r];
  rig.body.add(g, l, r, rig.leftLimb, rig.rightLimb);
}

/** Siren Lembah: strangler-fig limbs, a hollow ribcage and a flower where the face should be. */
function buildSiren(rig: MonsterAvatarRig): void {
  const bark = createSurfaceMaterial({ texture: 'bark', tile: 0.7, color: 0x9c8a7a, weather: 0.2 });
  const flesh = createSurfaceMaterial({ color: 0x5a1c1c, roughness: 0.5, weather: 0 });
  const petal = createSurfaceMaterial({ color: 0x5a1a20, roughness: 0.5, side: THREE.DoubleSide, weather: 0, emissive: 0x2a0406, emissiveIntensity: 0.8 });
  const core = createGlowMaterial(0xc2281e, 3);
  rig.coreMat = core;

  const b = new Builder();
  b.limb([0, 1.15, 0.05], [0.03, 1.55, 0.12], 0.13, 0.1, bark);
  b.limb([0.03, 1.55, 0.12], [0, 2.08, 0.02], 0.09, 0.1, bark);
  for (let i = 0; i < 6; i++) {
    const y = 1.46 + i * 0.1;
    const w = 0.2 + Math.sin((i / 5) * Math.PI) * 0.1;
    for (const s of [-1, 1]) b.tube([[0, y + 0.05, 0.13], [s * w, y + 0.03, 0.04], [s * w * 0.75, y - 0.05, -0.17], [s * 0.05, y - 0.07, -0.2]], 0.02, bark, 10);
  }
  b.sphere(0.11, core, 0, 1.72, -0.03, { s: [0.8, 1.3, 0.8] });
  b.limb([-0.4, 2.0, 0], [0.4, 2.0, 0], 0.07, 0.07, bark);
  b.limb([0, 2.05, 0.02], [0, 2.36, -0.1], 0.07, 0.055, bark);
  for (let i = 0; i < 6; i++) {
    const a = i * 1.1;
    b.tube([[Math.cos(a) * 0.05, 2.1, Math.sin(a) * 0.05], [Math.cos(a) * 0.12, 1.7, 0.12 + Math.sin(a) * 0.08], [Math.cos(a) * 0.2, 1.05, 0.12 + Math.sin(a) * 0.14]], 0.014, bark, 12);
  }
  // Flower head
  const head: [number, number, number] = [0, 2.42, -0.14];
  b.sphere(0.1, flesh, ...head);
  b.sphere(0.065, core, 0, 2.42, -0.22);
  for (const [n, len, open, off] of [[6, 0.44, 0.95, 0], [6, 0.32, 0.5, 0.52]] as const) {
    for (let i = 0; i < n; i++) {
      const pg = new THREE.SphereGeometry(1, 10, 8);
      pg.scale(len * 0.24, len * 0.5, 0.022);
      const pp = pg.attributes.position;
      for (let k = 0; k < pp.count; k++) {
        // Taper to a torn, curling tip
        const t = pp.getY(k) / len + 0.5;
        pp.setX(k, pp.getX(k) * (1.25 - t * t * 0.95));
        pp.setZ(k, pp.getZ(k) + t * t * len * 0.24);
      }
      pg.computeVertexNormals();
      pg.translate(0, len * 0.5, 0);
      pg.rotateX(-Math.PI / 2 + open);
      pg.rotateZ((i / n) * Math.PI * 2 + off);
      b.add(pg, petal, ...head);
    }
  }
  const arm = (s: number) =>
    jointed(
      (l) => {
        l.limb([0, 0, 0], [s * 0.14, -0.66, 0.08], 0.062, 0.045, bark);
        l.limb([s * 0.14, -0.66, 0.08], [s * 0.06, -1.42, -0.16], 0.045, 0.03, bark);
        for (let i = -1; i <= 1; i++) l.tube([[s * 0.06, -1.4, -0.16], [s * 0.06 + i * 0.06, -1.6, -0.24], [s * 0.05 + i * 0.09, -1.86, -0.2]], 0.014, bark, 8);
      },
      s * 0.4,
      2.02,
      0
    );
  const leg = (s: number) =>
    jointed(
      (l) => {
        l.limb([0, 0, 0], [s * 0.08, -0.58, -0.16], 0.09, 0.055, bark);
        l.limb([s * 0.08, -0.58, -0.16], [s * 0.05, -1.14, 0.06], 0.055, 0.04, bark);
        for (let i = -1; i <= 1; i++) l.limb([s * 0.05, -1.12, 0.06], [s * 0.05 + i * 0.12, -1.19, -0.16], 0.035, 0.012, bark, 6);
      },
      s * 0.13,
      1.2,
      0.04
    );
  rig.leftLimb = arm(-1);
  rig.rightLimb = arm(1);
  rig.legs = [leg(-1), leg(1)];
  rig.body.add(b.build(), rig.leftLimb, rig.rightLimb, ...rig.legs);
}

/** Chrono-Stalker: a temple dwarapala of andesite that only moves unseen. */
function buildStalker(rig: MonsterAvatarRig): void {
  const stone = createSurfaceMaterial({ texture: 'concrete', tile: 1.5, color: 0x64676a, bump: 1.8, weather: 0.6 });
  const core = createGlowMaterial(0xd070ff, 3.4);
  rig.coreMat = core;
  const b = new Builder();
  // Draped kain and sash
  b.lathe([[0, 0], [0.42, 0], [0.44, 0.08], [0.36, 0.14], [0.31, 0.5], [0.34, 0.86], [0.29, 1.02], [0, 1.04]], stone, 0, 0, 0, { s: [1.05, 1, 0.85] }, 22);
  for (let i = 0; i < 9; i++) b.limb([-0.2 + i * 0.05, 0.98, -0.27], [-0.26 + i * 0.065, 0.1, -0.34], 0.022, 0.03, stone, 6);
  b.add(new THREE.TorusGeometry(0.3, 0.055, 8, 24), stone, 0, 1.0, 0, { rx: Math.PI / 2, s: [1, 0.85, 1] });
  b.rbox(0.18, 0.55, 0.08, 0.03, stone, 0, 0.75, -0.31);
  // Torso, necklace, shoulders
  b.add(roughen(new THREE.SphereGeometry(0.36, 20, 14), 0.02, 2), stone, 0, 1.36, 0, { s: [1.05, 1.05, 0.78] });
  b.add(new THREE.TorusGeometry(0.21, 0.04, 8, 24), stone, 0, 1.6, -0.06, { rx: 1.25 });
  for (const s of [-1, 1]) {
    b.sphere(0.17, stone, s * 0.42, 1.58, 0);
    b.add(new THREE.ConeGeometry(0.1, 0.24, 8), stone, s * 0.5, 1.74, 0, { rz: -s * 0.5 });
  }
  // Head: bulging eyes, fangs, tiered crown
  b.sphere(0.21, stone, 0, 1.9, -0.02, { s: [1, 1.08, 0.95] });
  b.rbox(0.3, 0.05, 0.1, 0.02, stone, 0, 1.99, -0.18);
  b.rbox(0.09, 0.09, 0.09, 0.03, stone, 0, 1.89, -0.23);
  b.rbox(0.2, 0.05, 0.08, 0.02, stone, 0, 1.79, -0.2);
  for (const s of [-1, 1]) {
    b.sphere(0.062, stone, s * 0.082, 1.93, -0.185);
    b.sphere(0.03, core, s * 0.082, 1.93, -0.235);
    b.add(new THREE.ConeGeometry(0.018, 0.08, 6), stone, s * 0.07, 1.8, -0.25, { rx: 0.1 });
    b.rbox(0.06, 0.26, 0.1, 0.03, stone, s * 0.23, 1.86, 0.02);
  }
  b.lathe([[0.23, 0], [0.25, 0.05], [0.21, 0.09], [0.2, 0.16], [0.22, 0.19], [0.15, 0.23], [0.14, 0.31], [0.16, 0.34], [0.09, 0.38], [0.07, 0.5], [0.03, 0.6], [0, 0.62]], stone, 0, 2.03, 0);
  // Violet light leaking from fractures
  b.tube([[0.12, 1.62, -0.24], [0.04, 1.5, -0.3], [0.1, 1.38, -0.3], [-0.03, 1.26, -0.29], [0.02, 1.14, -0.27]], 0.012, core, 20);
  b.tube([[0.04, 1.5, -0.3], [-0.12, 1.44, -0.27], [-0.2, 1.33, -0.24]], 0.008, core, 12);

  const arm = (s: number) =>
    jointed(
      (l) => {
        l.limb([0, 0, 0], [s * 0.1, -0.36, -0.06], 0.13, 0.105, stone, 12);
        l.add(new THREE.TorusGeometry(0.12, 0.028, 6, 16), stone, s * 0.06, -0.2, -0.03, { rx: Math.PI / 2 });
        l.limb([s * 0.1, -0.36, -0.06], [s * 0.04, -0.52, -0.48], 0.1, 0.08, stone, 12);
        l.sphere(0.1, stone, s * 0.04, -0.52, -0.52);
        for (let i = -1; i <= 2; i++) l.add(new THREE.ConeGeometry(0.03, 0.26, 6), stone, s * 0.04 + (i - 0.5) * 0.055, -0.5, -0.7, { rx: -Math.PI / 2 - 0.15 });
      },
      s * 0.45,
      1.55,
      0
    );
  rig.leftLimb = arm(-1);
  rig.rightLimb = arm(1);
  rig.body.add(b.build(), rig.leftLimb, rig.rightLimb);
}

/** Void Hound: starved ajag with a spine of burning shards. */
function buildHound(rig: MonsterAvatarRig): void {
  const hide = createSurfaceMaterial({ color: 0x2b2029, roughness: 0.55, weather: 0 });
  const bone = createSurfaceMaterial({ color: 0x8a7a72, roughness: 0.7, weather: 0 });
  const core = createGlowMaterial(0xff6a4a, 3);
  rig.coreMat = core;
  const b = new Builder();
  b.add(new THREE.SphereGeometry(0.25, 18, 12), hide, 0, 0.74, -0.24, { s: [0.86, 1.08, 1.3] });
  b.add(new THREE.SphereGeometry(0.18, 16, 10), hide, 0, 0.76, 0.18, { s: [0.75, 0.9, 1.5] });
  b.add(new THREE.SphereGeometry(0.2, 16, 10), hide, 0, 0.76, 0.46, { s: [0.85, 1, 1] });
  for (let i = 0; i < 5; i++) {
    for (const s of [-1, 1]) b.tube([[0, 0.94, -0.3 + i * 0.12], [s * 0.21, 0.78, -0.32 + i * 0.12], [s * 0.1, 0.55, -0.34 + i * 0.1]], 0.012, bone, 8);
  }
  b.limb([0, 0.86, -0.44], [0, 1.0, -0.72], 0.14, 0.1, hide);
  b.add(new THREE.SphereGeometry(0.13, 14, 10), hide, 0, 1.02, -0.78, { s: [0.95, 0.9, 1.15] });
  b.limb([0, 1.01, -0.84], [0, 0.95, -1.14], 0.085, 0.045, hide);
  b.limb([0, 0.93, -0.82], [0, 0.82, -1.06], 0.055, 0.03, hide);
  for (const s of [-1, 1]) {
    b.add(new THREE.ConeGeometry(0.045, 0.2, 5), hide, s * 0.08, 1.17, -0.7, { rx: 0.4, rz: -s * 0.25 });
    b.sphere(0.022, core, s * 0.062, 1.05, -0.89);
    for (let i = 0; i < 4; i++) b.add(new THREE.ConeGeometry(0.01, 0.055, 5), bone, s * 0.035, 0.91, -0.94 - i * 0.055, { rx: Math.PI });
  }
  for (let i = 0; i < 9; i++) {
    const z = -0.5 + i * 0.13;
    const h = 0.12 + Math.sin((i / 8) * Math.PI) * 0.17;
    b.add(new THREE.ConeGeometry(0.026, h, 4), i % 2 ? core : hide, 0, 0.96 + h * 0.35 - Math.abs(i - 3) * 0.012, z, { rx: 0.55 });
  }
  b.tube([[0, 0.82, 0.62], [0, 0.78, 0.9], [0, 0.55, 1.12], [0, 0.6, 1.3]], 0.024, hide, 14);
  const leg = (x: number, z: number, back: boolean) =>
    jointed(
      (l) => {
        const k = back ? 1 : -1;
        l.limb([0, 0, 0], [0, -0.28, -0.06 * k], 0.09, 0.05, hide);
        l.limb([0, -0.28, -0.06 * k], [0, -0.5, 0.09 * k], 0.046, 0.03, hide);
        l.limb([0, -0.5, 0.09 * k], [0, -0.7, 0.0], 0.03, 0.03, hide);
        l.rbox(0.09, 0.05, 0.15, 0.02, hide, 0, -0.7, -0.04);
      },
      x,
      0.73,
      z
    );
  rig.legs = [leg(-0.15, -0.34, false), leg(0.15, -0.34, false), leg(-0.14, 0.46, true), leg(0.14, 0.46, true)];
  rig.body.add(b.build(), ...rig.legs);
}

export function buildMonsterAvatarMesh(kind: MonsterKind): MonsterAvatarRig {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const rig: MonsterAvatarRig = { root, body, coreMat: null, ghostMat: null, legs: [], kind };
  if (kind === 'echo') buildEcho(rig);
  else if (kind === 'siren') buildSiren(rig);
  else if (kind === 'stalker') buildStalker(rig);
  else buildHound(rig);
  return rig;
}

export function updateMonsterAvatarAnim(rig: MonsterAvatarRig, timeSec: number, aiState: string, stunned: boolean): void {
  const setCore = (hex: number) => {
    rig.coreMat?.color.setHex(hex);
    rig.ghostMat?.uniforms.uColor.value.setHex(hex);
  };
  if (stunned) {
    setCore(0x8fc6ff);
    rig.body.rotation.z = Math.sin(timeSec * 28) * 0.07;
    return;
  }
  rig.body.rotation.z = 0;

  const stride = (rate: number, amp: number) => {
    const s = Math.sin(timeSec * rate) * amp;
    rig.legs.forEach((l, i) => (l.rotation.x = i % 2 ? -s : s));
    return s;
  };

  if (rig.kind === 'echo') {
    const angry = aiState === 'SHRIEK';
    setCore(angry ? 0xff5a48 : 0x9fd8e8);
    rig.body.position.y = 0.06 + Math.sin(timeSec * 2) * 0.03;
    const s = stride(4.5, 0.45);
    if (rig.leftLimb && rig.rightLimb) {
      rig.leftLimb.rotation.x = angry ? 2.6 : -s;
      rig.rightLimb.rotation.x = angry ? 2.6 : s;
    }
  } else if (rig.kind === 'siren') {
    const hunting = aiState === 'HUNT';
    setCore(hunting ? 0xff3a22 : 0x9c2018);
    const s = stride(hunting ? 9 : 3, hunting ? 0.6 : 0.26);
    rig.body.rotation.x = hunting ? -0.24 : -0.06;
    if (rig.leftLimb && rig.rightLimb) {
      rig.leftLimb.rotation.x = (hunting ? 1.1 : 0.1) - s;
      rig.rightLimb.rotation.x = (hunting ? 1.1 : 0.1) + s;
    }
  } else if (rig.kind === 'stalker') {
    const locked = aiState === 'QUANTUM_LOCKED';
    setCore(locked ? 0x3a2246 : 0xd070ff);
    if (!locked) {
      rig.body.rotation.x = -0.2;
      if (rig.leftLimb && rig.rightLimb) {
        rig.leftLimb.rotation.x = 0.75 + Math.sin(timeSec * 13) * 0.35;
        rig.rightLimb.rotation.x = 0.75 - Math.sin(timeSec * 13) * 0.35;
      }
    }
  } else {
    const s = Math.sin(timeSec * 13);
    rig.legs.forEach((l, i) => (l.rotation.x = (i < 2 ? s : -s) * 0.7 + (i % 2) * 0.18));
    rig.body.position.y = Math.abs(s) * 0.06;
    rig.body.rotation.x = s * 0.05;
  }
}
