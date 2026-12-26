import * as THREE from 'three';
import type { ItemId } from '../items/ItemDefs';
import { Builder, roughen } from './Builder';
import { MAT } from './Landmarks';
import { createGlowMaterial, createSurfaceMaterial } from './SurfaceMaterial';

/** Mission parts the local player is carrying, shown in the left hand. */
export type CarryId =
  | 'core'
  | 'coolant'
  | 'keycard'
  | 'coil'
  | 'jerigen'
  | 'papan'
  | 'jamur'
  | 'pita'
  | 'dongkrak'
  | 'batu'
  | 'kristal'
  | 'aki'
  | 'ban'
  | 'pilon'
  | 'hitam'
  | 'bekal'
  | 'kenangan';

const plain = (color: number, roughness = 0.55, metalness = 0) => createSurfaceMaterial({ color, roughness, metalness, weather: 0 });
const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  return m;
};

/**
 * Real-world-sized item models. The origin is where the fist closes and +Y runs along the grip,
 * so one model serves the first-person hand, teammates' hands, world pickups and inventory icons.
 */
export function buildItemModel(id: ItemId): THREE.Group {
  const b = new Builder();
  const steel = plain(0xaab0b4, 0.32, 0.85);
  const dark = plain(0x2d2c30, 0.6, 0.3);
  const glows: THREE.Mesh[] = [];

  switch (id) {
    case 'battery':
      b.cyl(0.036, 0.036, 0.05, steel, 0, -0.075, 0, {}, 20);
      b.cyl(0.036, 0.036, 0.03, steel, 0, 0.088, 0, {}, 20);
      b.cyl(0.014, 0.014, 0.02, steel, 0, 0.112, 0, {}, 12);
      for (const a of [0, 2.1, 4.2]) b.box(0.01, 0.15, 0.01, dark, Math.cos(a) * 0.036, 0, Math.sin(a) * 0.036);
      glows.push(mesh(new THREE.CylinderGeometry(0.031, 0.031, 0.135, 20), createGlowMaterial(0x9be06a, 1.8), 0, 0.008, 0));
      break;
    case 'medkit': {
      const red = plain(0xc9382c);
      const white = plain(0xf4ede0);
      b.rbox(0.25, 0.17, 0.085, 0.022, red, 0, -0.125, 0);
      b.box(0.252, 0.008, 0.087, dark, 0, -0.095, 0);
      for (const s of [-1, 1]) {
        b.box(0.034, 0.1, 0.003, white, 0, -0.135, s * 0.0435);
        b.box(0.1, 0.034, 0.003, white, 0, -0.135, s * 0.0435);
        b.rbox(0.03, 0.03, 0.012, 0.004, steel, s * 0.075, -0.095, 0.046);
      }
      b.tube([[-0.07, -0.045, 0], [-0.06, 0, 0], [0.06, 0, 0], [0.07, -0.045, 0]], 0.012, dark, 16);
      break;
    }
    case 'jamu': {
      const glass = createSurfaceMaterial({ color: 0xe08a12, roughness: 0.12, metalness: 0.1, emissive: 0xc86a00, emissiveIntensity: 0.35, weather: 0 });
      b.lathe([[0, -0.1], [0.036, -0.1], [0.039, -0.09], [0.039, 0.02], [0.034, 0.05], [0.014, 0.085], [0.014, 0.125], [0, 0.125]], glass, 0, 0, 0, {}, 22);
      b.cyl(0.0165, 0.0165, 0.028, plain(0xa9814f, 0.9), 0, 0.135, 0, {}, 14);
      b.cyl(0.0398, 0.0398, 0.062, plain(0xf1e4c6, 0.9), 0, -0.035, 0, {}, 22);
      b.cyl(0.0402, 0.0402, 0.014, plain(0x4d7a3a, 0.9), 0, -0.012, 0, {}, 22);
      break;
    }
    case 'kopi': {
      const mug = plain(0xe8e2d4, 0.4);
      b.lathe([[0, -0.05], [0.034, -0.05], [0.041, 0.05], [0.037, 0.05], [0.032, -0.04], [0, -0.04]], mug, 0, 0, 0, {}, 24);
      for (const y of [0.034, -0.03]) b.add(new THREE.TorusGeometry(y > 0 ? 0.0402 : 0.0355, 0.0022, 6, 28), plain(0x3f6f8f), 0, y, 0, { rx: Math.PI / 2 });
      b.add(new THREE.TorusGeometry(0.024, 0.006, 8, 20), mug, 0.05, 0, 0);
      b.cyl(0.0365, 0.0365, 0.003, plain(0x24140c, 0.2), 0, 0.034, 0, {}, 22);
      // The glowing charcoal that makes it "joss"
      glows.push(mesh(new THREE.DodecahedronGeometry(0.013, 0), createGlowMaterial(0xff6a24, 3), 0.008, 0.04, 0.004));
      break;
    }
    case 'flare':
      b.cyl(0.018, 0.018, 0.2, plain(0xc23a26, 0.7), 0, 0, 0, {}, 16);
      b.cyl(0.0195, 0.0195, 0.03, steel, 0, -0.095, 0, {}, 16);
      b.cyl(0.0188, 0.0188, 0.05, plain(0xf1e4c6, 0.9), 0, 0.02, 0, {}, 16);
      b.cyl(0.014, 0.0185, 0.03, dark, 0, 0.112, 0, {}, 16);
      glows.push(mesh(new THREE.SphereGeometry(0.009, 10, 8), createGlowMaterial(0xff5a30, 4), 0, 0.13, 0));
      break;
    case 'emp':
      b.sphere(0.047, plain(0x3f5560, 0.4, 0.6), 0, 0, 0, { s: [1, 1.12, 1] }, 22);
      for (const y of [-0.028, 0.028]) b.add(new THREE.TorusGeometry(0.043, 0.005, 8, 26), steel, 0, y, 0, { rx: Math.PI / 2 });
      b.cyl(0.018, 0.022, 0.035, steel, 0, 0.062, 0, {}, 14);
      b.rbox(0.014, 0.075, 0.01, 0.004, steel, 0.03, 0.05, 0, { rz: 0.35 });
      b.add(new THREE.TorusGeometry(0.015, 0.0025, 6, 18), steel, -0.03, 0.075, 0);
      glows.push(mesh(new THREE.TorusGeometry(0.0485, 0.0045, 8, 30).rotateX(Math.PI / 2), createGlowMaterial(0x6ec6ff, 3)));
      break;
    case 'petasan': {
      const reds = [0xd23a2e, 0xe0a52e, 0xc9304e];
      for (let i = 0; i < 7; i++) {
        const a = (i / 6) * Math.PI * 2;
        const r = i === 6 ? 0 : 0.026;
        b.cyl(0.0125, 0.0125, 0.105, plain(reds[i % 3], 0.8), Math.cos(a) * r, 0, Math.sin(a) * r, {}, 12);
      }
      b.cyl(0.0405, 0.0405, 0.018, plain(0xf1e4c6, 0.9), 0, 0, 0, {}, 20);
      b.tube([[0, 0.05, 0], [0.01, 0.075, 0.004], [-0.008, 0.095, 0], [0.012, 0.118, 0]], 0.0028, plain(0xb7a27a, 0.9), 12);
      glows.push(mesh(new THREE.SphereGeometry(0.006, 8, 6), createGlowMaterial(0xffb050, 4), 0.012, 0.12, 0));
      break;
    }
    case 'crystal': {
      const m = createSurfaceMaterial({ color: 0x9b6be8, roughness: 0.1, metalness: 0.2, emissive: 0x7a3ce0, emissiveIntensity: 0.9, weather: 0 });
      const shard = (h: number, r: number, x: number, z: number, rz: number, rx: number) => {
        b.add(new THREE.ConeGeometry(r, h * 0.4, 6), m, x - rz * h * 0.55, h * 0.62, z + rx * h * 0.55, { rz, rx });
        b.cyl(r, r * 0.8, h * 0.5, m, x - rz * h * 0.16, h * 0.18, z + rx * h * 0.16, { rz, rx }, 6);
      };
      shard(0.2, 0.025, 0, 0, 0.04, 0);
      shard(0.13, 0.018, 0.028, 0.005, -0.4, 0.1);
      shard(0.11, 0.016, -0.026, 0.008, 0.48, -0.1);
      b.cyl(0.032, 0.026, 0.05, dark, 0, -0.045, 0, {}, 12);
      glows.push(mesh(new THREE.TorusGeometry(0.031, 0.004, 8, 24).rotateX(Math.PI / 2), createGlowMaterial(0xc79bff, 3), 0, -0.02, 0));
      break;
    }
    case 'scanner': {
      b.rbox(0.085, 0.15, 0.03, 0.012, plain(0x3d4a4a, 0.5, 0.2), 0, 0.03, 0);
      b.rbox(0.05, 0.08, 0.034, 0.012, dark, 0, -0.07, 0);
      b.cyl(0.004, 0.005, 0.07, steel, 0.032, 0.135, 0, {}, 8);
      for (let i = 0; i < 3; i++) b.cyl(0.0065, 0.0065, 0.006, plain(0xe0a03a), -0.022 + i * 0.022, -0.022, 0.017, { rx: Math.PI / 2 }, 12);
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const g = c.getContext('2d')!;
      g.fillStyle = '#0a2220';
      g.fillRect(0, 0, 128, 128);
      g.strokeStyle = '#8ff5e6';
      g.lineWidth = 3;
      for (const r of [16, 34, 52]) {
        g.beginPath();
        g.arc(64, 64, r, 0, 7);
        g.stroke();
      }
      g.fillStyle = '#ffb45c';
      for (const [x, y] of [[84, 40], [40, 78], [92, 88]]) g.fillRect(x, y, 9, 9);
      const mat = createGlowMaterial(0xffffff, 1.3, { map: new THREE.CanvasTexture(c) });
      mat.map!.colorSpace = THREE.SRGBColorSpace;
      glows.push(mesh(new THREE.PlaneGeometry(0.068, 0.07), mat, 0, 0.055, 0.0158));
      break;
    }
    case 'crowbar': {
      const iron = plain(0x9a3b2a, 0.45, 0.5);
      b.cyl(0.0125, 0.0125, 0.44, iron, 0, 0.12, 0, {}, 8);
      b.tube([[0, 0.33, 0], [0, 0.375, 0], [0, 0.405, -0.025], [0, 0.4, -0.07], [0, 0.375, -0.098]], 0.0125, iron, 18);
      for (const s of [-1, 1]) b.box(0.008, 0.008, 0.045, steel, s * 0.007, 0.36, -0.115, { rx: -0.65, ry: s * 0.1 });
      b.box(0.026, 0.05, 0.007, steel, 0, -0.12, 0, { rx: 0.16 });
      b.cyl(0.0165, 0.0165, 0.12, dark, 0, 0, 0, {}, 12);
      break;
    }
  }
  const g = b.build(false);
  for (const m of glows) g.add(m);
  return g;
}

/** Hand torch for the empty slot: +Y is the direction it shines. */
export function buildTorchModel(): { group: THREE.Group; lens: THREE.MeshBasicMaterial } {
  const b = new Builder();
  const body = plain(0x33363a, 0.45, 0.55);
  b.cyl(0.02, 0.02, 0.17, body, 0, 0, 0, {}, 18);
  for (let i = 0; i < 6; i++) b.add(new THREE.TorusGeometry(0.0202, 0.0018, 6, 22), plain(0x1f2022), 0, -0.06 + i * 0.018, 0, { rx: Math.PI / 2 });
  b.lathe([[0.02, 0], [0.034, 0.04], [0.036, 0.075], [0.032, 0.078], [0.03, 0.066]], body, 0, 0.08, 0, {}, 22);
  b.rbox(0.01, 0.022, 0.012, 0.003, plain(0xe0803a), 0.02, 0.05, 0);
  const group = b.build(false);
  const lens = createGlowMaterial(0xffe6bd, 4);
  group.add(mesh(new THREE.CircleGeometry(0.031, 22).rotateX(-Math.PI / 2), lens, 0, 0.15, 0));
  return { group, lens };
}

const dark2 = () => plain(0x33302c, 0.9);

export function buildCarryModel(id: CarryId): THREE.Group {
  const b = new Builder();
  const steel = plain(0xaab0b4, 0.32, 0.85);
  const glows: THREE.Mesh[] = [];
  if (id === 'core') {
    b.add(new THREE.TorusGeometry(0.1, 0.014, 10, 32), steel, 0, 0.12, 0);
    b.add(new THREE.TorusGeometry(0.1, 0.011, 10, 32), MAT.darkMetal(), 0, 0.12, 0, { ry: Math.PI / 2 });
    b.cyl(0.03, 0.036, 0.04, steel, 0, 0.0, 0);
    glows.push(mesh(new THREE.IcosahedronGeometry(0.048, 1), createGlowMaterial(0x7fe4f0, 2.6), 0, 0.12, 0));
  } else if (id === 'coolant') {
    for (const y of [-0.06, 0.13]) b.cyl(0.042, 0.042, 0.03, steel, 0, y, 0, {}, 20);
    for (const a of [0, 1.57, 3.14, 4.71]) b.cyl(0.004, 0.004, 0.17, steel, Math.cos(a) * 0.036, 0.035, Math.sin(a) * 0.036, {}, 6);
    glows.push(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.16, 20), createGlowMaterial(0x7fd0ff, 1.5), 0, 0.035, 0));
  } else if (id === 'keycard') {
    b.rbox(0.09, 0.058, 0.005, 0.004, plain(0xf1ead8, 0.4), 0, 0.05, 0);
    b.box(0.09, 0.014, 0.006, plain(0x2f6f8f), 0, 0.068, 0);
    glows.push(mesh(new THREE.BoxGeometry(0.016, 0.012, 0.007), createGlowMaterial(0xffc266, 2.4), -0.028, 0.045, 0));
  } else if (id === 'jerigen') {
    const red = plain(0xb5432c, 0.6);
    b.rbox(0.2, 0.25, 0.1, 0.02, red, 0, -0.15, 0);
    b.tube([[-0.06, -0.03, 0], [-0.05, 0.005, 0], [0.05, 0.005, 0], [0.06, -0.03, 0]], 0.012, red, 12);
    b.cyl(0.018, 0.018, 0.03, MAT.darkMetal(), 0.075, -0.012, 0);
  } else if (id === 'papan') {
    for (let i = 0; i < 4; i++) b.box(0.075, 0.5, 0.02, MAT.wood(), -0.02 + (i % 2) * 0.05, 0.1, -0.03 + i * 0.022, { rz: (i - 1.5) * 0.03 });
    for (const y of [-0.05, 0.22]) b.add(new THREE.TorusGeometry(0.075, 0.006, 6, 18), plain(0x8a6c4a, 0.95), 0.005, y, 0, { rx: Math.PI / 2, s: [1, 0.7, 1] });
  } else if (id === 'jamur') {
    const stem = plain(0xc8d4c0, 0.8);
    for (const [x, h, z] of [[0, 0.13, 0], [0.03, 0.09, 0.01], [-0.028, 0.08, -0.01]]) {
      b.cyl(0.007, 0.01, h, stem, x, h / 2 - 0.02, z, {}, 8);
      const cap = mesh(new THREE.SphereGeometry(0.028, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), createGlowMaterial(0x66d9c4, 1.8), x, h - 0.025, z);
      cap.scale.y = 0.7;
      glows.push(cap);
    }
  } else if (id === 'pita') {
    b.rbox(0.12, 0.076, 0.016, 0.004, plain(0x2d2c30, 0.5), 0, 0.05, 0);
    b.box(0.09, 0.034, 0.018, plain(0xe8d9b4, 0.8), 0, 0.058, 0);
    for (const x of [-0.024, 0.024]) b.cyl(0.009, 0.009, 0.02, steel, x, 0.052, 0, { rx: Math.PI / 2 }, 12);
  } else if (id === 'dongkrak') {
    b.box(0.13, 0.025, 0.09, plain(0xb5432c, 0.5, 0.3), 0, -0.1, 0);
    b.cyl(0.03, 0.036, 0.12, plain(0xb5432c, 0.5, 0.3), 0, -0.03, 0);
    b.cyl(0.016, 0.016, 0.1, steel, 0, 0.07, 0);
    b.cyl(0.008, 0.008, 0.26, steel, 0.09, 0.0, 0, { rz: 0.9 });
  } else if (id === 'batu') {
    b.add(roughen(new THREE.BoxGeometry(0.13, 0.13, 0.13, 3, 3, 3), 0.03, 5), createSurfaceMaterial({ texture: 'concrete', tile: 0.5, color: 0x77777c, weather: 0 }), 0, 0.05, 0);
    glows.push(mesh(new THREE.TorusGeometry(0.034, 0.005, 8, 24), createGlowMaterial(0xffb050, 2.6), 0, 0.05, -0.067));
  } else if (id === 'kristal') {
    b.lathe([[0, -0.05], [0.045, -0.04], [0.05, 0], [0.034, 0.02], [0, 0.02]], MAT.gold(), 0, 0, 0, {}, 8);
    const c = mesh(new THREE.OctahedronGeometry(0.052, 0), createGlowMaterial(0xffa53c, 3), 0, 0.1, 0);
    c.scale.y = 1.9;
    glows.push(c);
  } else if (id === 'aki') {
    b.rbox(0.2, 0.13, 0.11, 0.012, plain(0x26262a, 0.55), 0, -0.07, 0);
    for (const x of [-0.065, 0.065]) b.cyl(0.013, 0.013, 0.02, x < 0 ? plain(0xc23a26) : steel, x, 0.005, 0.03);
    b.tube([[-0.07, -0.01, 0], [-0.05, 0.03, 0], [0.05, 0.03, 0], [0.07, -0.01, 0]], 0.009, plain(0x55555a), 12);
  } else if (id === 'ban') {
    b.add(new THREE.TorusGeometry(0.13, 0.05, 12, 30), plain(0x1d1c1d, 0.95), 0, 0.06, 0, { ry: 0.5 });
    b.cyl(0.08, 0.08, 0.05, steel, 0, 0.06, 0, { rx: Math.PI / 2, ry: 0.5 });
  } else if (id === 'pilon') {
    b.cyl(0.03, 0.045, 0.34, MAT.darkMetal(), 0, 0.06, 0, {}, 12);
    for (const y of [-0.03, 0.06, 0.15]) b.add(new THREE.TorusGeometry(0.05, 0.009, 8, 24), steel, 0, y, 0, { rx: Math.PI / 2 });
    glows.push(mesh(new THREE.OctahedronGeometry(0.035, 0), createGlowMaterial(0x7fd8e6, 2.6), 0, 0.27, 0));
  } else if (id === 'bekal') {
    const cloth = plain(0x6d7a4c, 0.95);
    b.rbox(0.2, 0.24, 0.12, 0.045, cloth, 0, -0.1, 0);
    b.rbox(0.15, 0.1, 0.05, 0.02, cloth, 0, -0.14, 0.075);
    b.cyl(0.045, 0.045, 0.2, plain(0xb5673c, 0.95), 0, 0.045, 0, { rz: Math.PI / 2 });
    b.tube([[-0.05, 0.03, -0.02], [-0.04, 0.09, -0.02], [0.04, 0.09, -0.02], [0.05, 0.03, -0.02]], 0.01, dark2(), 12);
  } else if (id === 'kenangan') {
    b.rbox(0.13, 0.17, 0.014, 0.004, MAT.darkWood(), 0, 0.07, 0);
    b.box(0.1, 0.14, 0.016, plain(0xefe2c4, 0.8), 0, 0.07, 0);
    b.box(0.08, 0.07, 0.018, plain(0x7f97a0, 0.7), 0, 0.09, 0);
    for (const x of [-0.02, 0.005, 0.028]) b.sphere(0.009, plain(0x3a2a20), x, 0.085, 0.009, {}, 8);
  } else if (id === 'hitam') {
    b.rbox(0.15, 0.09, 0.09, 0.015, plain(0x202126, 0.4, 0.4), 0, 0.04, 0);
    b.box(0.154, 0.018, 0.094, plain(0xd97a2a), 0, 0.055, 0);
    glows.push(mesh(new THREE.SphereGeometry(0.007, 10, 8), createGlowMaterial(0xff5038, 4), 0.055, 0.09, 0.02));
  } else {
    const copper = plain(0xc87b4a, 0.28, 0.9);
    b.add(new THREE.TorusGeometry(0.085, 0.016, 10, 32), steel, 0, 0.1, 0);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      b.add(new THREE.TorusGeometry(0.02, 0.0035, 6, 12), copper, Math.cos(a) * 0.085, 0.1 + Math.sin(a) * 0.085, 0, { rx: Math.PI / 2, ry: a });
    }
    glows.push(mesh(new THREE.TorusGeometry(0.058, 0.004, 8, 32), createGlowMaterial(0xc9a2ff, 3), 0, 0.1, 0));
  }
  const g = b.build(false);
  for (const m of glows) g.add(m);
  return g;
}

export const CARRY_NAME: Record<CarryId, string> = {
  core: 'Rangka inti',
  coolant: 'Bio-coolant',
  keycard: 'Kartu akses',
  coil: 'Kumparan',
  jerigen: 'Jeriken solar',
  papan: 'Papan jembatan',
  jamur: 'Jamur bercahaya',
  pita: 'Pita rekaman',
  dongkrak: 'Dongkrak',
  batu: 'Batu penjuru',
  kristal: 'Kristal vulkanik',
  aki: 'Aki',
  ban: 'Ban',
  pilon: 'Bagian pilon',
  hitam: 'Kotak hitam',
  bekal: 'Perbekalan',
  kenangan: 'Barang kenangan'
};

/** Too heavy to run with. */
export const HEAVY: ReadonlySet<CarryId> = new Set<CarryId>(['jerigen', 'papan', 'dongkrak', 'batu', 'aki', 'ban', 'pilon', 'coil', 'core']);

/** Mission part lying in the world. */
export function buildCarryPickup(id: CarryId): THREE.Group {
  const g = new THREE.Group();
  const item = buildCarryModel(id);
  item.scale.setScalar(2.1);
  item.position.y = 0.52;
  item.traverse((o) => ((o as THREE.Mesh).castShadow = true));
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.47, 40).rotateX(-Math.PI / 2),
    createGlowMaterial(0xffb066, 2, { transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false })
  );
  ring.position.y = 0.07;
  g.add(item, ring);
  g.userData.item = item;
  g.userData.phase = 0;
  return g;
}

/** Floating, slowly turning world pickup with a ground ring in the item's colour. */
export function buildPickup(id: ItemId, css: string): THREE.Group {
  const g = new THREE.Group();
  const item = buildItemModel(id);
  item.scale.setScalar(id === 'crowbar' ? 1.5 : 2.3);
  item.rotation.z = id === 'crowbar' ? 0.9 : 0.16;
  item.position.y = 0.52;
  item.traverse((o) => ((o as THREE.Mesh).castShadow = true));
  const col = new THREE.Color(css);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.27, 0.3, 40).rotateX(-Math.PI / 2),
    createGlowMaterial(col.getHex(), 1.6, { transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false })
  );
  ring.position.y = 0.035;
  g.add(item, ring);
  g.userData.item = item;
  g.userData.phase = Math.random() * 6;
  return g;
}

export function animatePickup(g: THREE.Object3D, timeSec: number): void {
  const item = g.userData.item as THREE.Object3D | undefined;
  if (!item) return;
  item.rotation.y = timeSec * 0.9 + g.userData.phase;
  item.position.y = 0.52 + Math.sin(timeSec * 1.8 + g.userData.phase) * 0.05;
}
