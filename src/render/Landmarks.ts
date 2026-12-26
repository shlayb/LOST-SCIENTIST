import * as THREE from 'three';
import { atmosUniforms } from './Atmosphere';
import { Builder, rng, roughen } from './Builder';
import { makeSignTexture, SignStyle } from './ProceduralTextures';
import { createGlowMaterial, createSurfaceMaterial } from './SurfaceMaterial';

// ---------------------------------------------------------------------------
// Shared material palette
// ---------------------------------------------------------------------------
export const MAT = {
  plaster: () => createSurfaceMaterial({ texture: 'plaster', tile: 7 }),
  plasterTint: (hex: number) => createSurfaceMaterial({ texture: 'plaster', tile: 7, color: hex }),
  stone: () => createSurfaceMaterial({ texture: 'stone', tile: 3 }),
  concrete: () => createSurfaceMaterial({ texture: 'concrete', tile: 5 }),
  darkConcrete: () => createSurfaceMaterial({ texture: 'concrete', tile: 5, color: 0x8a8480 }),
  genteng: () => createSurfaceMaterial({ texture: 'genteng', tile: 2.2 }),
  metal: () => createSurfaceMaterial({ texture: 'metal', tile: 2.2, metalness: 0.55, color: 0x9a9ea2 }),
  darkMetal: () => createSurfaceMaterial({ texture: 'metal', tile: 1.6, metalness: 0.6, color: 0x4c5054 }),
  iron: () => createSurfaceMaterial({ color: 0x2c2b2c, roughness: 0.62, metalness: 0.6, weather: 0.3 }),
  wood: () => createSurfaceMaterial({ texture: 'wood', tile: 1.8 }),
  darkWood: () => createSurfaceMaterial({ texture: 'wood', tile: 2.4, color: 0x7a5a44 }),
  gold: () => createSurfaceMaterial({ color: 0xd9a24a, roughness: 0.34, metalness: 0.85, weather: 0.35 }),
  batik: () => createSurfaceMaterial({ texture: 'batik', tile: 1.1, metalness: 0.15 }),
  glass: () => createSurfaceMaterial({ color: 0x1a242c, roughness: 0.12, metalness: 0.4, weather: 0.25 }),
  litWindow: () => createSurfaceMaterial({ color: 0x3a2616, roughness: 0.4, emissive: 0xff8a38, emissiveIntensity: 0.8, weather: 0 }),
  white: () => createSurfaceMaterial({ color: 0xf3ead9, roughness: 0.72, weather: 0.8 }),
  hazard: () => createSurfaceMaterial({ texture: 'hazard', tile: 1.2, metalness: 0.2 })
};

/** Enamel sign that stays legible in shade without glowing like a screen. */
export function buildSign(title: string, subtitle: string, w: number, h: number, style: SignStyle = {}, legibility = 0.42): THREE.Group {
  const g = new THREE.Group();
  const tex = makeSignTexture(title, subtitle, { aspect: w / h, ...style });
  const mat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: legibility, roughness: 0.45 });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  face.position.z = 0.055;
  face.receiveShadow = true;
  g.add(face, new Builder().rbox(w + 0.14, h + 0.14, 0.1, 0.03, MAT.iron()).build());
  return g;
}

// ---------------------------------------------------------------------------
// Grha Sabha Pramana
// ---------------------------------------------------------------------------
export function buildGSPBuilding(): THREE.Group {
  const b = new Builder();
  const plaster = MAT.plaster();
  const stone = MAT.stone();
  const roof = MAT.genteng();
  const trim = MAT.darkWood();
  const glass = MAT.glass();
  const lit = MAT.litWindow();
  const batik = MAT.batik();
  const gold = MAT.gold();
  const r = rng(12);

  // Podium with plinth and capping course
  b.box(38.4, 0.5, 22.4, stone, 0, 0.25, 0);
  b.box(37.6, 1.3, 21.6, plaster, 0, 1.1, 0);
  b.box(38.2, 0.26, 22.2, stone, 0, 1.87, 0);

  // Grand stair, matched to the walkable ramp (z 10.5 -> 14.5, 2 m drop)
  for (let i = 0; i < 10; i++) {
    b.box(14, 0.2 * (i + 1), 0.42, stone, 0, 0.1 * (i + 1), 14.3 - i * 0.4);
  }
  for (const s of [-1, 1]) {
    b.box(1.1, 2.35, 3.2, stone, s * 7.6, 1.17, 12.2);
    b.box(1.35, 0.2, 3.45, stone, s * 7.6, 2.42, 12.2);
    b.box(1.1, 1.1, 1.3, stone, s * 7.6, 0.55, 14.4);
    b.box(1.35, 0.18, 1.55, stone, s * 7.6, 1.18, 14.4);
    b.lathe([[0, 0], [0.38, 0.02], [0.3, 0.18], [0.5, 0.55], [0.56, 0.8], [0.46, 0.84], [0, 0.8]], stone, s * 7.6, 2.5, 12.6);
  }

  // Hall
  b.box(32, 9.2, 13, plaster, 0, 6.6, -2.5);
  b.box(32.5, 0.9, 13.5, stone, 0, 2.45, -2.5);
  b.box(32.4, 1.1, 13.4, batik, 0, 9.7, -2.5);
  b.box(32.7, 0.22, 13.7, stone, 0, 10.35, -2.5);
  b.box(32.7, 0.18, 13.7, stone, 0, 9.05, -2.5);
  for (const x of [-12, -6, 0, 6, 12]) {
    const door = Math.abs(x) < 7;
    const h = door ? 5.6 : 4.4;
    const y = door ? 2 + h / 2 : 3.5 + h / 2;
    b.box(3.7, h + 0.35, 0.34, stone, x, y + 0.1, 4.1);
    b.box(3.2, h, 0.2, x === -6 || x === 12 ? lit : glass, x, y, 4.22);
    for (const mx of [-1.6, -0.55, 0.55, 1.6]) b.box(0.14, h, 0.16, trim, x + mx, y, 4.34);
    for (let k = 0; k <= 4; k++) b.box(3.3, 0.12, 0.16, trim, x, y - h / 2 + (k / 4) * h, 4.34);
  }
  for (const s of [-1, 1]) {
    for (const z of [-6.5, -2.5, 1.5]) {
      b.box(0.3, 4.6, 2.5, stone, s * 16.05, 5.6, z);
      b.box(0.2, 4.2, 2.1, glass, s * 16.15, 5.6, z);
      for (const k of [-0.7, 0, 0.7]) b.box(0.16, 4.2, 0.12, trim, s * 16.24, 5.6, z + k);
    }
  }

  // Front colonnade; the eastern pillar has snapped
  for (let x = -15; x <= 15; x += 6) {
    const broken = x === 15;
    const h = broken ? 3.7 : 8.1;
    b.box(1.7, 0.3, 1.7, stone, x, 2.15, 8.2);
    b.box(1.42, 0.45, 1.42, stone, x, 2.5, 8.2);
    b.rbox(1.02, h, 1.02, 0.09, plaster, x, 2.7 + h / 2, 8.2, broken ? { rz: -0.07 } : {});
    if (broken) {
      b.add(roughen(new THREE.DodecahedronGeometry(0.62, 1), 0.14, 3), plaster, x + 0.05, 2.7 + h, 8.2);
      b.rbox(1, 1.7, 1, 0.1, plaster, x + 2.1, 2.4, 9.3, { rz: 1.2, ry: 0.5 });
    } else {
      b.box(1.34, 0.26, 1.34, batik, x, 10.45, 8.2);
      b.box(1.66, 0.3, 1.66, stone, x, 10.72, 8.2);
    }
  }
  b.box(32.6, 1.15, 1.5, plaster, -0.6, 11.4, 8.2);
  b.box(33, 0.2, 1.8, stone, -0.6, 12.0, 8.2);
  b.box(32, 0.35, 5.6, trim, -0.4, 11.75, 5.4);

  // Three-tier joglo: broad shallow skirts, then the steep brunjung on top
  const tier = (w: number, d: number, tw: number, td: number, h: number, y: number, x: number, rz = 0) => {
    b.hip(w, d, tw, td, h, roof, x, y, -0.6, { rz });
    b.box(w - 0.1, 0.06, d - 0.1, trim, x, y - 0.03, -0.6, { rz });
    b.box(w + 0.1, 0.34, 0.22, trim, x, y + 0.02, -0.6 + d / 2, { rz });
    b.box(w + 0.1, 0.34, 0.22, trim, x, y + 0.02, -0.6 - d / 2, { rz });
    b.box(0.22, 0.34, d, trim, x - w / 2, y + 0.02 - Math.sin(rz) * (w / 2), -0.6);
    b.box(0.22, 0.34, d, trim, x + w / 2, y + 0.02 + Math.sin(rz) * (w / 2), -0.6);
    // Hip ridges
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        b.limb([x + (sx * w) / 2, y + 0.06, -0.6 + (sz * d) / 2], [x + (sx * tw) / 2, y + h + 0.05, -0.6 + (sz * td) / 2], 0.2, 0.17, roof, 6);
      }
    }
  };
  tier(42, 26, 24, 11, 3.4, 11.95, 0);
  b.box(23.4, 1.5, 10.4, trim, 0, 15.7, -0.6);
  for (let x = -11; x <= 11; x += 1.1) b.box(0.5, 0.9, 10.55, glass, x, 15.75, -0.6);
  tier(29, 15.6, 14.4, 5.4, 3.6, 16.25, -0.1);
  b.box(13.8, 1.1, 4.9, trim, -0.15, 20.2, -0.6);
  tier(18.4, 9.2, 8.2, 0.4, 4.4, 20.6, -0.3, 0.035);
  b.limb([-4.6, 24.9, -0.6], [4.1, 25.2, -0.6], 0.26, 0.26, roof, 8);
  for (const x of [-4.6, 4.1]) {
    b.lathe([[0, 0], [0.4, 0.05], [0.26, 0.3], [0.48, 0.62], [0.2, 1.0], [0.1, 1.5], [0, 1.9]], gold, x, 25, -0.6);
  }

  // Fallen roof tiles and masonry around the foot
  for (let i = 0; i < 46; i++) {
    const x = (r() - 0.5) * 38;
    if (Math.abs(x) < 9) continue;
    b.add(roughen(new THREE.DodecahedronGeometry(0.12 + r() * 0.38, 0), 0.2, i), r() > 0.5 ? roof : plaster, x, 0.08, 11.6 + r() * 3.4, { ry: r() * 6 });
  }

  const g = b.build();
  const sign = buildSign('GRHA SABHA PRAMANA', 'Universitas Gadjah Mada', 9.8, 1.55, { bg: '#3a2417', fg: '#f7e6c8', accent: '#e8b25e' });
  sign.position.set(-0.6, 11.42, 9.02);
  g.add(sign);
  return g;
}

// ---------------------------------------------------------------------------
// Balairung
// ---------------------------------------------------------------------------
export function buildBalairungColonnade(): THREE.Group {
  const b = new Builder();
  const stone = MAT.stone();
  const plaster = MAT.plaster();
  const roof = MAT.genteng();
  const wood = MAT.darkWood();
  const glass = MAT.glass();
  const lit = MAT.litWindow();
  const batik = MAT.batik();
  const pave = createSurfaceMaterial({ texture: 'paving', tile: 3.2 });

  b.box(33, 0.08, 32, pave, 0, 0.04, 0);

  // North block: two storeys behind a deep portico
  b.box(36, 6.8, 1.2, plaster, 0, 3.4, -16);
  b.box(36.4, 0.9, 1.5, stone, 0, 0.45, -16);
  b.box(31, 5.4, 5, plaster, 0, 9.4, -17.6);
  b.box(31.5, 0.7, 5.4, batik, 0, 11.6, -17.6);
  b.box(36.6, 0.3, 6.4, stone, 0, 6.9, -16.4);
  for (let i = -3; i <= 3; i++) {
    const x = i * 4.6;
    // Arched doorway
    b.box(2.7, 4.2, 0.3, stone, x, 2.1, -15.35);
    b.add(new THREE.CylinderGeometry(1.35, 1.35, 0.3, 24, 1, false, -Math.PI / 2, Math.PI), stone, x, 4.2, -15.35, { rx: -Math.PI / 2 });
    b.box(2.1, 4.1, 0.2, wood, x, 2.05, -15.24);
    b.add(new THREE.CylinderGeometry(1.05, 1.05, 0.2, 24, 1, false, -Math.PI / 2, Math.PI), i === 0 ? lit : glass, x, 4.15, -15.24, { rx: -Math.PI / 2 });
    b.box(0.1, 4, 0.12, MAT.iron(), x, 2, -15.1);
    // Shuttered windows upstairs
    b.box(1.9, 2.7, 0.3, stone, x, 9.4, -15.1);
    b.box(1.5, 2.3, 0.2, i === -2 ? lit : wood, x, 9.4, -14.98);
    for (let k = 0; k < 8; k++) b.box(1.4, 0.08, 0.1, wood, x, 8.45 + k * 0.27, -14.86, { rx: 0.5 });
  }
  b.hip(38, 11, 26, 1, 4.2, roof, 0, 12, -17.4);
  b.box(38.2, 0.3, 0.22, wood, 0, 12.02, -11.9);

  // Portico beam
  b.box(34, 1.5, 1.4, plaster, 0, 7.6, -13.1);
  b.box(34.5, 0.25, 2, stone, 0, 8.45, -13.1);
  b.box(34.2, 0.35, 1.5, batik, 0, 7.02, -13.1);

  // Side galleries
  for (const side of [-1, 1]) {
    for (let z = -12; z <= 12; z += 6) {
      const snapped = side === 1 && z === 0;
      const h = snapped ? 2.5 : 5.7;
      b.box(1.5, 0.45, 1.5, stone, side * 13, 0.22, z);
      b.box(1.25, 0.3, 1.25, stone, side * 13, 0.6, z);
      b.rbox(0.92, h, 0.92, 0.1, plaster, side * 13, 0.7 + h / 2, z);
      if (snapped) {
        b.add(roughen(new THREE.DodecahedronGeometry(0.55, 1), 0.15, 9), plaster, 13, 0.7 + h, z);
        b.rbox(0.9, 3.1, 0.9, 0.1, plaster, 10.4, 0.5, z + 0.9, { rz: Math.PI / 2 + 0.06, ry: 0.25 });
        for (let k = 0; k < 9; k++) b.add(roughen(new THREE.DodecahedronGeometry(0.14 + (k % 4) * 0.09, 0), 0.2, k), plaster, 11.4 + Math.sin(k * 2.2) * 1.4, 0.12, z + 1 + Math.cos(k * 1.7) * 1.5);
      } else {
        b.box(1.2, 0.2, 1.2, batik, side * 13, 6.32, z);
        b.box(1.5, 0.24, 1.5, stone, side * 13, 6.5, z);
      }
    }
    b.box(1.3, 0.7, 28, plaster, side * 13, 6.95, 0);
    b.hip(5.4, 30, 0.6, 25, 1.9, roof, side * 13, 7.25, 0);
  }

  const g = b.build();
  const sign = buildSign('BALAIRUNG UGM', 'Gedung Pusat, Bulaksumur', 7.6, 1.2, { bg: '#24404a', fg: '#f7ecd8', accent: '#e8b25e' });
  sign.position.set(0, 7.68, -12.3);
  g.add(sign);
  return g;
}

// ---------------------------------------------------------------------------
// Portal MK-IV
// ---------------------------------------------------------------------------
export interface PortalRigHandle {
  group: THREE.Group;
  update(timeSec: number, installedCount: number, chargePct: number): void;
}

export function buildPortalRig(): PortalRigHandle {
  const group = new THREE.Group();
  const metal = MAT.metal();
  const dark = MAT.darkMetal();
  const stone = MAT.concrete();
  const b = new Builder();

  b.cyl(4.5, 4.9, 0.24, stone, 0, 0.12, 0, {}, 48);
  b.cyl(3.9, 4.1, 0.2, dark, 0, 0.32, 0, {}, 48);
  b.add(new THREE.TorusGeometry(4.0, 0.1, 8, 64), MAT.hazard(), 0, 0.36, 0, { rx: Math.PI / 2 });
  // Cradle holding the ring
  for (const s of [-1, 1]) {
    b.limb([s * 3.5, 0.3, 0.9], [s * 2.85, 2.5, 0], 0.24, 0.16, metal, 8);
    b.limb([s * 3.5, 0.3, -0.9], [s * 2.85, 2.5, 0], 0.24, 0.16, metal, 8);
    b.rbox(0.9, 1.0, 1.0, 0.08, dark, s * 2.9, 1.0, 0, { rz: s * 0.5 });
    b.tube([[s * 3.5, 0.3, 0.6], [s * 4.6, 0.35, 1.6], [s * 5.4, 0.08, 0.6], [s * 7.2, 0.06, 1.8]], 0.075, MAT.iron());
    b.tube([[s * 3.4, 0.4, -0.5], [s * 4.8, 0.3, -1.4], [s * 6.0, 0.08, -2.4], [s * 6.6, 0.05, -4.2]], 0.06, MAT.iron());
  }

  // Three component sockets facing the approach
  const socketMats: THREE.MeshBasicMaterial[] = [];
  const socketMeshes: THREE.Mesh[] = [];
  [-Math.PI / 3, 0, Math.PI / 3].forEach((a) => {
    const sx = Math.sin(a) * 3.4;
    const sz = Math.cos(a) * 3.4;
    b.lathe([[0.42, 0], [0.42, 0.12], [0.26, 0.24], [0.22, 0.85], [0.36, 1.0], [0.36, 1.08], [0, 1.08]], metal, sx, 0.36, sz);
    const m = createGlowMaterial(0x3a4048, 2.4);
    const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), m);
    orb.position.set(sx, 1.72, sz);
    group.add(orb);
    socketMats.push(m);
    socketMeshes.push(orb);
  });
  group.add(b.build());

  // Main ring: segmented housing around a bright conductor
  const rb = new Builder();
  rb.add(new THREE.TorusGeometry(3.1, 0.26, 14, 80), dark);
  rb.add(new THREE.TorusGeometry(3.38, 0.07, 8, 80), metal, 0, 0, 0.12);
  rb.add(new THREE.TorusGeometry(3.38, 0.07, 8, 80), metal, 0, 0, -0.12);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const big = i % 4 === 0;
    rb.rbox(big ? 0.95 : 0.5, big ? 0.85 : 0.66, big ? 0.86 : 0.7, 0.06, metal, Math.cos(a) * 3.14, Math.sin(a) * 3.14, 0, { rz: a + Math.PI / 2 });
  }
  const ring = rb.build();
  const conductorMat = createGlowMaterial(0x7fd8e6, 2.2);
  ring.add(new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.045, 8, 96), conductorMat));
  ring.position.y = 3.72;
  ring.rotation.z = 0.14;
  group.add(ring);

  const inner = new THREE.Group();
  inner.position.y = 3.72;
  const tickGeo = new THREE.BoxGeometry(0.05, 0.22, 0.05);
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const t = new THREE.Mesh(tickGeo, conductorMat);
    t.position.set(Math.cos(a) * 2.58, Math.sin(a) * 2.58, 0);
    t.rotation.z = a + Math.PI / 2;
    if (i % 3 === 0) t.scale.y = 1.7;
    inner.add(t);
  }
  group.add(inner);

  const vortex = new THREE.ShaderMaterial({
    uniforms: { uTime: atmosUniforms.uTime, uPower: { value: 0.2 }, uA: { value: new THREE.Color(0x2a8fb8) }, uB: { value: new THREE.Color(0xd8fbff) } },
    vertexShader: `varying vec2 vP; void main() { vP = position.xy / 2.75; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      varying vec2 vP; uniform float uTime, uPower; uniform vec3 uA, uB;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
      void main() {
        float r = length(vP);
        if (r > 1.0) discard;
        float t = uTime * (0.25 + uPower);
        float a = log(r + 0.08) * 2.6 + t;
        mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
        vec2 q = m * vP * 3.2;
        float n = noise(q * 1.6 + t) * 0.6 + noise(q * 4.3 - t) * 0.4;
        float veil = smoothstep(0.38, 0.9, n + (1.0 - r) * 0.18);
        float rim = smoothstep(0.7, 1.0, r);
        float core = exp(-r * r * 7.0) * uPower;
        vec3 c = mix(uA, uB, veil * 0.7 + core) * (0.35 + veil * 1.8 + rim * 1.2 + core * 4.0) * (0.35 + uPower * 1.5);
        gl_FragColor = vec4(c, clamp(0.14 + veil * 0.5 + rim * 0.35 + core, 0.0, 1.0) * (0.35 + 0.65 * uPower));
      }`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(2.75, 64), vortex);
  disc.position.y = 3.72;
  group.add(disc);

  const cyan = new THREE.Color(0x2a8fb8);
  const amber = new THREE.Color(0xe08a2a);
  const colors = [0x6fe0ee, 0xc9a2ff, 0xffc861];
  return {
    group,
    update(timeSec, installedCount, chargePct) {
      const k = chargePct / 100;
      inner.rotation.z = timeSec * (0.25 + installedCount * 0.25 + k * 2.2);
      vortex.uniforms.uPower.value = 0.16 + installedCount * 0.13 + k * 0.6;
      vortex.uniforms.uA.value.copy(chargePct >= 100 ? amber : cyan);
      conductorMat.color.setHex(chargePct >= 100 ? 0xffc861 : installedCount > 0 ? 0x7fd8e6 : 0x2e5963);
      socketMats.forEach((m, i) => {
        m.color.setHex(i < installedCount ? colors[i] : 0x2a2f36);
        socketMeshes[i].rotation.y = timeSec * 1.4;
        socketMeshes[i].position.y = 1.72 + Math.sin(timeSec * 1.6 + i) * 0.04;
      });
    }
  };
}

/** Scorched crater around the portal: ejected slabs, rubble and cooling fissures. */
export function buildCrater(radius: number, seed: number, keep: (x: number, z: number) => boolean, glow = 0xff7a30): THREE.Group {
  const b = new Builder();
  const r = rng(seed);
  const slab = MAT.darkConcrete();
  const rock = createSurfaceMaterial({ texture: 'concrete', tile: 2, color: 0x6e625a });
  const n = 90;
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2;
    const d = radius * (0.72 + r() * 0.5);
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    if (!keep(x, z)) continue;
    if (r() > 0.72) {
      b.box(0.9 + r() * 1.5, 0.16, 0.7 + r() * 1.1, slab, x, 0.12 + r() * 0.16, z, { ry: -a + r() * 0.6, rz: 0.18 + r() * 0.4, rx: (r() - 0.5) * 0.3 });
    } else {
      b.add(roughen(new THREE.DodecahedronGeometry(0.12 + r() * r() * 0.6, 1), 0.16, i), rock, x, 0.05, z, { ry: r() * 6, rx: r() * 6 });
    }
  }
  const g = b.build();

  const decal = new THREE.Mesh(
    new THREE.CircleGeometry(radius * 1.5, 64),
    new THREE.ShaderMaterial({
      uniforms: { uGlow: { value: new THREE.Color(glow) }, uTime: atmosUniforms.uTime },
      vertexShader: `varying vec2 vP; void main() { vP = position.xy / ${(radius * 1.5).toFixed(2)}; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `
        varying vec2 vP; uniform vec3 uGlow; uniform float uTime;
        float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p) { return noise(p) * 0.55 + noise(p * 2.1 + 3.0) * 0.28 + noise(p * 4.3 + 9.0) * 0.17; }
        void main() {
          float r = length(vP);
          float a = atan(vP.y, vP.x);
          float edge = r + (fbm(vP * 5.0) - 0.5) * 0.35;
          float burn = smoothstep(0.95, 0.3, edge);
          float crack = abs(fbm(vec2(a * 2.6, 0.0) + vP * 3.4) - 0.5);
          float line = smoothstep(0.009, 0.0, crack) * smoothstep(0.85, 0.4, edge) * smoothstep(0.2, 0.4, r) * smoothstep(0.42, 0.62, noise(vP * 7.0 + 20.0));
          float pulse = 0.65 + 0.35 * sin(uTime * 0.8 + r * 9.0);
          vec3 c = vec3(0.018, 0.014, 0.013) + uGlow * line * 2.6 * pulse;
          gl_FragColor = vec4(c, max(burn * 0.78, line));
        }`,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2
    })
  );
  decal.rotation.x = -Math.PI / 2;
  decal.position.y = 0.015;
  g.add(decal);
  return g;
}

// ---------------------------------------------------------------------------
// Tugu Pal Putih
// ---------------------------------------------------------------------------
export function buildTuguJogja(): { group: THREE.Group; floatingSpire: THREE.Object3D; crystal: THREE.Mesh } {
  const b = new Builder();
  const white = MAT.white();
  const gold = MAT.gold();
  const stone = MAT.stone();

  // Stepped base
  b.box(5.6, 0.26, 5.6, stone, 0, 0.13, 0);
  b.box(4.9, 0.28, 4.9, stone, 0, 0.4, 0);
  b.box(4.2, 0.34, 4.2, white, 0, 0.71, 0);
  b.box(3.5, 0.34, 3.5, white, 0, 1.05, 0);

  const block = (w: number, h: number, y: number) => {
    b.box(w, h, w, white, 0, y + h / 2, 0);
    // Gold-framed recess on each face
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const put = (pw: number, ph: number, px: number, py: number, d: number, m: THREE.Material) =>
        b.box(pw, ph, d, m, Math.sin(a) * (w / 2) + Math.cos(a) * px, y + py, Math.cos(a) * (w / 2) - Math.sin(a) * px, { ry: a });
      const iw = w * 0.68;
      const ih = h * 0.72;
      put(iw, 0.07, 0, h / 2 + ih / 2, 0.08, gold);
      put(iw, 0.07, 0, h / 2 - ih / 2, 0.08, gold);
      put(0.07, ih, iw / 2, h / 2, 0.08, gold);
      put(0.07, ih, -iw / 2, h / 2, 0.08, gold);
      const px = Math.sin(a) * (w / 2 + 0.03);
      const pz = Math.cos(a) * (w / 2 + 0.03);
      b.add(new THREE.CylinderGeometry(iw * 0.2, iw * 0.2, 0.08, 8).rotateX(Math.PI / 2), gold, px, y + h / 2, pz, { ry: a });
    }
  };
  const cornice = (w: number, y: number) => {
    b.box(w + 0.5, 0.14, w + 0.5, white, 0, y + 0.07, 0);
    b.box(w + 0.74, 0.12, w + 0.74, gold, 0, y + 0.2, 0);
    b.box(w + 0.4, 0.16, w + 0.4, white, 0, y + 0.34, 0);
  };
  block(2.7, 2.1, 1.22);
  cornice(2.7, 3.32);
  block(2.2, 2.6, 3.74);
  cornice(2.2, 6.34);
  block(1.75, 1.7, 6.76);
  cornice(1.75, 8.46);
  // Leaf crest (praba) at each corner
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    b.add(new THREE.ConeGeometry(0.2, 0.7, 4), gold, sx * 0.95, 9.2, sz * 0.95, { ry: Math.PI / 4 });
    b.add(new THREE.ConeGeometry(0.16, 0.5, 4), gold, sx * 1.2, 7.0, sz * 1.2, { ry: Math.PI / 4 });
  }
  b.cyl(0.75, 0.95, 0.4, white, 0, 9.05, 0, {}, 8);
  b.add(roughen(new THREE.CylinderGeometry(0.62, 0.74, 0.4, 14, 2), 0.09, 4), white, 0, 9.4, 0);
  const group = b.build();

  // Golong-gilig: the twisted cone and sphere, torn loose and drifting
  const s = new Builder();
  const cone = new THREE.CylinderGeometry(0.16, 0.86, 3.0, 48, 60);
  const p = cone.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const z = p.getZ(i);
    const y = p.getY(i);
    const a = Math.atan2(z, x);
    const k = 1 + 0.13 * Math.pow(Math.abs(Math.sin(a * 2 + y * 2.8)), 0.7);
    p.setX(i, x * k);
    p.setZ(i, z * k);
  }
  cone.computeVertexNormals();
  s.add(cone, white);
  s.cyl(1.02, 0.7, 0.28, gold, 0, -1.6, 0, {}, 24);
  s.add(roughen(new THREE.DodecahedronGeometry(0.62, 2), 0.12, 6), white, 0, -1.85, 0, { s: [1, 0.55, 1] });
  s.cyl(0.26, 0.2, 0.14, gold, 0, 1.55, 0);
  s.sphere(0.27, gold, 0, 1.82, 0);
  s.cyl(0.015, 0.06, 0.6, gold, 0, 2.3, 0);
  const floatingSpire = s.build();
  floatingSpire.position.y = 12.8;

  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), createGlowMaterial(0xffa53c, 3.4));
  crystal.scale.y = 1.6;
  crystal.position.y = 10.4;

  const sign = buildSign('TUGU PAL PUTIH', 'Poros Sumbu Filosofis', 1.7, 0.46, { bg: '#2d1d12', fg: '#f7e6c8', accent: '#e8b25e' });
  sign.position.set(0, 1.62, 1.42);
  group.add(floatingSpire, crystal, sign);
  return { group, floatingSpire, crystal };
}

// ---------------------------------------------------------------------------
// Surroundings
// ---------------------------------------------------------------------------

/** Low campus wall with iron railing, so the horizon and Merapi stay in view. */
export function buildCampusFence(halfX: number, halfZ: number): THREE.Group {
  const b = new Builder();
  const plaster = MAT.plaster();
  const stone = MAT.stone();
  const iron = MAT.iron();
  const r = rng(5);
  const side = (len: number, place: (t: number) => [number, number], ry: number) => {
    const bays = Math.round(len / 6);
    const step = len / bays;
    for (let i = 0; i <= bays; i++) {
      const [px, pz] = place(-len / 2 + i * step);
      b.box(0.8, 2.5, 0.8, plaster, px, 1.25, pz, { ry });
      b.box(1.05, 0.2, 1.05, stone, px, 2.6, pz, { ry });
      if (i === bays) break;
      const [mx, mz] = place(-len / 2 + (i + 0.5) * step);
      b.box(step - 0.8, 0.95, 0.42, plaster, mx, 0.47, mz, { ry });
      b.box(step - 0.8, 0.12, 0.56, stone, mx, 1.0, mz, { ry });
      if (r() > 0.86) continue; // missing panel
      const lean = r() > 0.85 ? 0.16 : 0;
      for (const y of [1.25, 2.15]) b.box(step - 0.8, 0.06, 0.05, iron, mx, y, mz, { ry, rx: lean });
      for (let k = 1; k < 16; k++) {
        const [vx, vz] = place(-len / 2 + (i + k / 16) * step);
        b.box(0.035, 1.35, 0.035, iron, vx, 1.72, vz, { ry });
      }
    }
  };
  side(halfX * 2, (t) => [t, -halfZ], 0);
  side(halfX * 2, (t) => [t, halfZ], 0);
  side(halfZ * 2, (t) => [-halfX, t], Math.PI / 2);
  side(halfZ * 2, (t) => [halfX, t], Math.PI / 2);
  return b.build();
}

/** Faculty blocks beyond the fence: fogged shapes that give the campus depth. */
export function buildSkyline(halfX: number, halfZ: number, seed = 3): THREE.Group {
  const b = new Builder();
  const r = rng(seed);
  const wall = MAT.plaster();
  const roof = MAT.genteng();
  const glass = MAT.glass();
  const lit = MAT.litWindow();
  const place = (x: number, z: number, ry: number) => {
    const w = 18 + r() * 18;
    const d = 10 + r() * 6;
    const floors = 2 + Math.floor(r() * 3);
    const h = floors * 3.8;
    const c = Math.cos(ry);
    const s = Math.sin(ry);
    const at = (lx: number, lz: number): [number, number] => [x + lx * c + lz * s, z - lx * s + lz * c];
    b.box(w, h, d, wall, x, h / 2, z, { ry });
    b.hip(w + 3, d + 3, w * 0.62, 0.6, 4.4, roof, x, h, z, { ry });
    for (let f = 0; f < floors; f++) {
      for (let k = -w / 2 + 2; k < w / 2 - 1; k += 3) {
        const [wx, wz] = at(k, d / 2 + 0.03);
        b.box(1.7, 1.9, 0.1, r() > 0.94 ? lit : glass, wx, f * 3.8 + 2.1, wz, { ry });
      }
    }
  };
  for (let i = 0; i < 4; i++) place(-halfX - 24 - r() * 22, -halfZ + 14 + i * ((halfZ * 2 - 10) / 3), Math.PI / 2);
  for (let i = 0; i < 4; i++) place(halfX + 24 + r() * 22, -halfZ + 14 + i * ((halfZ * 2 - 10) / 3), -Math.PI / 2);
  for (const x of [-0.8, 0.7]) place(x * halfX, -halfZ - 30 - r() * 14, 0);
  return b.build(false);
}

/** Decorative Jogja street lamp. Returns the lantern position for optional lights. */
export function addStreetLamp(b: Builder, x: number, z: number, lit: boolean, lean = 0): void {
  const iron = createSurfaceMaterial({ color: 0x24443c, roughness: 0.5, metalness: 0.5, weather: 0.3 });
  const gold = MAT.gold();
  const p = { rz: lean };
  b.lathe([[0.22, 0], [0.22, 0.16], [0.12, 0.2], [0.13, 0.7], [0.16, 0.74], [0.075, 0.9], [0.07, 4.1], [0.12, 4.2], [0.05, 4.35]], iron, x, 0, z, p, 10);
  for (const s of [-1, 1]) {
    b.tube([[x - lean * 4 , 4.0, z], [x - lean * 4 + s * 0.45, 4.42, z], [x - lean * 4 + s * 0.85, 4.15, z]], 0.035, iron, 10);
    b.lathe([[0.05, 0.62], [0.24, 0.5], [0.2, 0.44]], gold, x - lean * 4 + s * 0.85, 3.62, z, {}, 6);
    b.lathe([[0.1, 0], [0.2, 0.44]], lit ? LANTERN : MAT.glass(), x - lean * 4 + s * 0.85, 3.62, z, {}, 6);
  }
}
const LANTERN = createGlowMaterial(0xffc27a, 3.2);

/** Burnt-out TransJogja bus. */
export function buildBus(seed: number): THREE.Group {
  const b = new Builder();
  const r = rng(seed * 71);
  const body = createSurfaceMaterial({ texture: 'metal', tile: 3.4, color: 0x5f9f8a, metalness: 0.3 });
  const band = createSurfaceMaterial({ texture: 'metal', tile: 3, color: 0xe3b04c, metalness: 0.3 });
  const dark = MAT.iron();
  const glass = MAT.glass();
  const tyre = createSurfaceMaterial({ color: 0x1c1b1b, roughness: 0.95 });
  const W = 3.1;
  const L = 8.6;
  b.rbox(W, 1.25, L, 0.14, body, 0, 1.02, 0);
  b.box(W + 0.03, 0.26, L - 0.3, band, 0, 1.34, 0);
  b.rbox(W, 0.42, L, 0.18, body, 0, 3.0, 0);
  b.box(W - 0.24, 1.3, L - 0.24, glass, 0, 2.2, 0);
  for (let i = 0; i <= 6; i++) {
    const z = -L / 2 + 0.16 + (i / 6) * (L - 0.32);
    for (const s of [-1, 1]) b.box(0.12, 1.3, 0.2, body, s * (W / 2 - 0.07), 2.2, z);
  }
  for (const s of [-1, 1]) {
    b.box(0.14, 1.3, 0.16, body, s * (W / 2 - 0.1), 2.2, L / 2 - 0.08);
    for (const z of [-2.7, 2.5]) {
      b.cyl(0.52, 0.52, 0.34, tyre, s * (W / 2 - 0.16), 0.5, z, { rz: Math.PI / 2 }, 20);
      b.cyl(0.24, 0.24, 0.36, MAT.metal(), s * (W / 2 - 0.15), 0.5, z, { rz: Math.PI / 2 }, 12);
    }
    b.cyl(0.13, 0.13, 0.06, glass, s * 1.1, 0.95, L / 2 + 0.01, { rx: Math.PI / 2 });
  }
  b.box(W - 0.5, 0.24, 0.16, dark, 0, 0.52, L / 2 + 0.03);
  b.box(1.5, 0.1, 2.4, body, 0.2, 3.28, -1);
  // Folded door and spilled panels on the kerb side
  b.box(0.08, 2.1, 0.9, dark, W / 2 + 0.03, 1.7, 1.1, { ry: 0.25 });
  for (let i = 0; i < 5; i++) b.box(0.4 + r() * 0.7, 0.05, 0.3 + r() * 0.5, r() > 0.5 ? body : dark, -W / 2 - 0.5 - r() * 0.9, 0.05, (r() - 0.5) * L, { ry: r() * 6, rz: r() * 0.15 });
  const g = new THREE.Group();
  const shell = b.build();
  shell.rotation.z = (r() - 0.5) * 0.07;
  shell.rotation.x = (r() - 0.5) * 0.03;
  g.add(shell);
  const board = buildSign('TRANS JOGJA', 'Koridor Malioboro – Tugu', 2.0, 0.34, { bg: '#141414', fg: '#ffb648', accent: '#ff9a3c' }, 0.7);
  board.position.set(0, 3.0, L / 2 + 0.03);
  shell.add(board);
  return g;
}

/** Row of old Jogja shophouses along the street. face = +1 looks toward +X. */
export function buildShophouses(x: number, z0: number, z1: number, face: 1 | -1, seed: number): THREE.Group {
  const b = new Builder();
  const r = rng(seed);
  const tints = [0xfff4e0, 0xcfe0d4, 0xf0cdb8, 0xe8cf98, 0xbfcad6, 0xe6ddd0];
  const stone = MAT.stone();
  const roof = MAT.genteng();
  const wood = MAT.darkWood();
  const glass = MAT.glass();
  const lit = MAT.litWindow();
  const shutterMat = createSurfaceMaterial({ texture: 'metal', tile: 2, color: 0x8b8f90, metalness: 0.35 });
  const signs: [string, string][] = [
    ['BATIK SEKAR JAGAD', 'Grosir & Eceran'],
    ['GUDEG BU MARNI', 'Buka 24 Jam'],
    ['BAKPIA 75 TUGU', 'Oleh-oleh Khas Jogja'],
    ['ANGKRINGAN LIK DAR', 'Kopi Joss'],
    ['TOKO BUKU SUDIRMAN', 'Kitab & Alat Tulis'],
    ['BENGKEL SEPEDA ONTHEL', 'Servis & Onderdil'],
    ['FOTO KOPI CERIA', 'Jilid, Cetak, Laminasi']
  ];
  const g = new THREE.Group();
  let z = z0;
  let idx = Math.floor(r() * signs.length);
  while (z < z1 - 3) {
    const w = Math.min(5.5 + r() * 4, z1 - z);
    const floors = 2 + (r() > 0.55 ? 1 : 0);
    const h = 0.6 + floors * 3.5;
    const cz = z + w / 2;
    const wall = MAT.plasterTint(tints[Math.floor(r() * tints.length)]);
    const depth = 8;
    const fx = (d: number) => x + face * d;
    b.box(depth, h, w - 0.06, wall, fx(-depth / 2), h / 2, cz);
    b.box(depth + 0.2, 0.6, w, stone, fx(-depth / 2 + 0.1), 0.3, cz);
    // Ground floor: roller shutter under an awning
    b.box(0.16, 2.7, w - 1.6, shutterMat, fx(0.02), 1.95, cz);
    for (let k = 0; k < 12; k++) b.box(0.05, 0.05, w - 1.7, wood, fx(0.12), 0.75 + k * 0.22, cz);
    b.box(1.7, 0.12, w - 0.7, roof, fx(0.75), 3.62, cz, { rz: -face * 0.24 });
    for (const s of [-1, 1]) b.limb([fx(0.05), 2.9, cz + s * (w / 2 - 0.6)], [fx(1.4), 3.42, cz + s * (w / 2 - 0.6)], 0.035, 0.035, wood, 6);
    // Upper floors
    const cols = Math.max(2, Math.round(w / 2.4));
    for (let f = 1; f < floors; f++) {
      const y = 0.6 + f * 3.5 + 1.75;
      b.box(0.24, 0.18, w, stone, fx(0.06), y - 1.7, cz);
      for (let k = 0; k < cols; k++) {
        const wz = cz + ((k + 0.5) / cols - 0.5) * (w - 0.6);
        b.box(0.16, 2.0, 1.2, stone, fx(0.02), y, wz);
        b.box(0.14, 1.7, 0.92, r() > 0.86 ? lit : glass, fx(0.06), y, wz);
        const open = r() > 0.4 ? 0.5 : 0;
        for (const s of [-1, 1]) b.box(0.06, 1.75, 0.46, wood, fx(0.14 + open * 0.2), y, wz + s * (0.24 + open * 0.42), { ry: s * open * face });
      }
    }
    if (r() > 0.45) {
      b.hip(depth + 1.4, w + 0.9, 0.5, Math.max(0.6, w - 5), 2.4, roof, fx(-depth / 2 + 0.2), h, cz);
    } else {
      b.box(0.4, 1.1, w, wall, fx(-0.2), h + 0.5, cz);
      b.box(0.6, 0.18, w + 0.1, stone, fx(-0.2), h + 1.1, cz);
      b.box(0.44, 0.9, w * 0.4, wall, fx(-0.2), h + 1.5, cz);
    }
    const [t, sub] = signs[idx++ % signs.length];
    const sw = Math.min(w - 1.4, 4.6);
    const sign = buildSign(t, sub, sw, 0.95, { bg: ['#6e2a20', '#1f3b4d', '#2f4a34', '#4a2f52'][idx % 4] }, 0.22);
    sign.position.set(fx(0.2), 4.35, cz);
    sign.rotation.y = (face * Math.PI) / 2;
    g.add(sign);
    z += w;
  }
  g.add(b.build());
  return g;
}

/** Utility poles with sagging cable bundles. */
export function buildPowerLines(x: number, zs: number[]): THREE.Group {
  const b = new Builder();
  const pole = MAT.concrete();
  const iron = MAT.iron();
  zs.forEach((z, i) => {
    b.cyl(0.12, 0.19, 8.6, pole, x, 4.3, z, { rz: i % 2 ? 0.02 : -0.03 }, 10);
    b.box(1.9, 0.12, 0.12, iron, x, 7.9, z);
    b.box(1.4, 0.1, 0.1, iron, x, 7.3, z);
    const next = zs[i + 1];
    if (next === undefined) return;
    for (const [dx, y, sag] of [[-0.85, 7.95, 0.9], [0, 7.95, 1.1], [0.85, 7.95, 0.8], [-0.6, 7.35, 1.4], [0.6, 7.35, 1.6]]) {
      b.tube([[x + dx, y, z], [x + dx, y - sag, (z + next) / 2], [x + dx, y, next]], 0.022, iron, 14);
    }
  });
  return b.build();
}

/** Planked footbridge with rope rails across the Lembah ravine. */
export function buildRopeBridge(halfLen: number, width: number): THREE.Group {
  const b = new Builder();
  const wood = MAT.wood();
  const rope = createSurfaceMaterial({ color: 0x8a6c4a, roughness: 0.95, weather: 0.3 });
  const r = rng(44);
  for (let x = -halfLen; x < halfLen; x += 0.34) {
    if (r() > 0.94) continue;
    b.box(0.27, 0.07, width - r() * 0.3, wood, x + 0.16, -0.035 + (r() - 0.5) * 0.025, (r() - 0.5) * 0.14, { ry: (r() - 0.5) * 0.05, rx: (r() - 0.5) * 0.02 });
  }
  for (const s of [-1, 1]) {
    const z = (s * width) / 2;
    b.limb([-halfLen, -0.12, z * 0.8], [halfLen, -0.12, z * 0.8], 0.07, 0.07, rope, 6);
    for (const x of [-halfLen, halfLen]) {
      b.cyl(0.16, 0.2, 2.6, wood, x, 1.2, z, {}, 10);
      b.cyl(0.21, 0.21, 0.12, rope, x, 1.75, z, {}, 10);
      b.limb([x, 2.2, z], [x + Math.sign(x) * 2.6, 0, z * 1.25], 0.04, 0.04, rope, 6);
    }
    for (const [top, sag] of [[1.95, 0.85], [1.2, 0.55]]) {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        pts.push([-halfLen + t * halfLen * 2, top - sag * 4 * t * (1 - t), z]);
      }
      b.tube(pts, 0.04, rope, 40);
    }
    for (let i = 1; i < 14; i++) {
      const t = i / 14;
      const x = -halfLen + t * halfLen * 2;
      b.limb([x, -0.1, z], [x, 1.95 - 0.85 * 4 * t * (1 - t), z], 0.018, 0.018, rope, 5);
    }
  }
  return b.build();
}

/** Hexagonal Biology greenhouse: iron ribs, clouded panes, vines. */
export function buildGreenhouse(): THREE.Group {
  const b = new Builder();
  const frame = createSurfaceMaterial({ texture: 'metal', tile: 1.6, color: 0xdfe6dc, metalness: 0.35 });
  const pane = createSurfaceMaterial({ color: 0xbfe6d6, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.2, side: THREE.DoubleSide, weather: 0 });
  const vine = createSurfaceMaterial({ color: 0x4d6a3a, roughness: 0.9, weather: 0.2 });
  const r = rng(8);
  const sides = 12;
  const R = 9.1;
  const P = (a: number, rad: number, y: number): [number, number, number] => [Math.cos(a) * rad, y, Math.sin(a) * rad];
  const rings: [number, number][] = [[R, 0], [R, 3.2], [7.4, 5.4], [4.2, 7.0], [1.1, 7.7]];
  const glassGeo: number[] = [];
  for (let i = 0; i < sides; i++) {
    const a0 = (i / sides) * Math.PI * 2;
    const a1 = ((i + 1) / sides) * Math.PI * 2;
    for (let k = 0; k < rings.length; k++) {
      const [rad, y] = rings[k];
      if (k > 0) b.limb(P(a0, rad, y), P(a1, rad, y), 0.055, 0.055, frame, 6);
      if (k < rings.length - 1) {
        const [r2, y2] = rings[k + 1];
        b.limb(P(a0, rad, y), P(a0, r2, y2), 0.075, 0.075, frame, 6);
        // Lower panes are smashed out, so the walls read as open to walk through
        if (k > 0 && r() > 0.22) {
          const q = [P(a0, rad, y), P(a1, rad, y), P(a1, r2, y2), P(a0, r2, y2)];
          glassGeo.push(...q[0], ...q[1], ...q[2], ...q[0], ...q[2], ...q[3]);
        }
      }
    }
    if (r() > 0.35) {
      const pts: [number, number, number][] = [];
      for (let k = 0; k <= 8; k++) pts.push(P(a0 + Math.sin(k * 1.4 + i) * 0.05, R + 0.05 - Math.max(0, k - 4) * 0.42, k * 0.78 * (k > 4 ? 0.94 : 0.95)));
      b.tube(pts, 0.045, vine, 26);
    }
  }
  b.lathe([[0, 0], [1.2, 0], [0.9, 0.35], [0.3, 0.6], [0.08, 1.4], [0, 1.5]], frame, 0, 7.65, 0, {}, 12);
  const floor = createSurfaceMaterial({ texture: 'labTile', tile: 2.4, color: 0xe6ece0 });
  b.cyl(R + 0.25, R + 0.4, 0.12, floor, 0, 0.0, 0, {}, sides);

  // Planter beds around the rim
  const soil = createSurfaceMaterial({ texture: 'forestFloor', tile: 1.5 });
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.5) / 6) * Math.PI * 2;
    b.box(3.0, 0.55, 0.9, MAT.wood(), Math.cos(a) * 6.9, 0.28, Math.sin(a) * 6.9, { ry: -a + Math.PI / 2 });
    b.box(2.8, 0.1, 0.72, soil, Math.cos(a) * 6.9, 0.56, Math.sin(a) * 6.9, { ry: -a + Math.PI / 2 });
  }
  const g = b.build();
  const gg = new THREE.BufferGeometry();
  gg.setAttribute('position', new THREE.Float32BufferAttribute(glassGeo, 3));
  gg.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((glassGeo.length / 3) * 2), 2));
  gg.computeVertexNormals();
  g.add(new THREE.Mesh(gg, pane));
  return g;
}
