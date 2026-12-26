import * as THREE from 'three';
import { PhysicsWorld } from '../core/PhysicsAABB';
import { canTake, ITEMS, ItemId } from '../items/ItemDefs';
import { Atmosphere, atmosUniforms } from '../render/Atmosphere';
import { Builder, buildGrove, rng, roughen, TreeSpot } from '../render/Builder';
import { animatePickup, buildPickup } from '../render/ItemModels';
import {
  addStreetLamp,
  buildBalairungColonnade,
  buildBus,
  buildCampusFence,
  buildCrater,
  buildGreenhouse,
  buildGSPBuilding,
  buildPortalRig,
  buildPowerLines,
  buildRopeBridge,
  buildShophouses,
  buildSign,
  buildSkyline,
  buildTuguJogja,
  MAT
} from '../render/Landmarks';
import { createGlowMaterial, createSurfaceMaterial } from '../render/SurfaceMaterial';
import { CHAPTERS } from '../story/Chapters';
import { Flags, MissionEngine } from './MissionEngine';
import { BuiltStage, HostStageHelpers, InteractableItem, makeCapacitorProp, makeCrateProp, makeLogTabletProp, makePylonProp } from './StageTypes';
import type { PlayerNetState } from '../net/protocol';
import { WorldKit } from './WorldKit';

interface ChapterWorld {
  spawn: [number, number][];
  /** Documents: archive id and place. */
  logs: [number, string | [number, number]][];
  crates: [number, number][];
  chargers: [number, number][];
  /** Loose items outside the buildings. */
  items: [ItemId, number, number][];
  range: number;
  bright?: (t: number, f: Flags) => boolean;
  visuals?: (t: number, dt: number, f: Flags, charge: number) => void;
  host?: (dt: number, f: Flags, players: PlayerNetState[], helpers: HostStageHelpers) => { alert?: string; storm?: number };
  interact?: (id: string, player: PlayerNetState, value: string | number | undefined, f: Flags, helpers: HostStageHelpers) => boolean;
  extra?: InteractableItem[];
}

const num = (v: unknown): number => Number(v ?? 0) || 0;

export function buildStageWorld(stage: number, scene: THREE.Scene, physics: PhysicsWorld, atmosphere: Atmosphere): BuiltStage {
  physics.clear();
  const kit = new WorldKit(scene, physics);
  const w = stage === 1 ? campus(kit, false) : stage === 2 ? lembah(kit) : stage === 3 ? basement(kit, atmosphere) : stage === 4 ? tugu(kit) : campus(kit, true);
  const engine = new MissionEngine(CHAPTERS[stage], kit, stage < 5 ? stage + 1 : 'ending');
  const interactables: InteractableItem[] = [...engine.interactables, ...(w.extra ?? [])];
  const pickups: { id: string; mesh: THREE.Object3D }[] = [];
  const r = rng(stage * 4001);

  const addItem = (key: string, item: ItemId, x0: number, z0: number) => {
    const [x, z] = physics.freeSpot(x0, z0);
    const y = physics.getGroundInfo(x, z).y;
    const mesh = buildPickup(item, ITEMS[item].css);
    mesh.position.set(x, y, z);
    kit.add(mesh, x, z, 2, 30);
    pickups.push({ id: key, mesh });
    interactables.push({
      id: key,
      x,
      y: y + 0.5,
      z,
      radius: 2.3,
      kind: 'instant',
      pickup: item,
      mesh,
      getPrompt: (f, me) => (f[key] ? null : canTake(me.inv, item) ? `[E] Ambil ${ITEMS[item].name}` : '[Terkunci — Tas penuh, jatuhkan item dengan G]')
    });
  };
  w.items.forEach(([item, x, z], i) => addItem(`item_o${i}`, item, x, z));
  // Something worth finding in roughly every second room
  let n = 0;
  const table: ItemId[] = ['battery', 'battery', 'battery', 'medkit', 'medkit', 'flare', 'flare', 'emp', 'petasan', 'jamu', 'kopi', 'crystal', 'scanner', 'crowbar'];
  for (const ruin of kit.ruins.values()) {
    ruin.rooms.forEach(([x, z]) => {
      if (r() < 0.52) addItem(`item_r${n++}`, table[Math.floor(r() * table.length)], x + (r() - 0.5) * 1.6, z + (r() - 0.5) * 1.6);
    });
  }

  for (const [id, at] of w.logs) {
    const [x0, z0] = engine.resolve(at);
    const [x, z] = physics.freeSpot(x0 + 0.9, z0 + 0.9);
    const y = physics.getGroundInfo(x, z).y;
    const mesh = makeLogTabletProp();
    mesh.position.set(x, y, z);
    kit.add(mesh, x, z, 2, 60);
    interactables.push({
      id: `log_${id}`,
      x,
      y: y + 0.8,
      z,
      radius: 2.3,
      kind: 'instant',
      logId: id,
      mesh,
      getPrompt: (f) => (f[`log_${id}_read`] ? '[E] Baca ulang dokumen' : '[E] Ambil dokumen arsip')
    });
  }

  const lids: { id: string; lid: THREE.Object3D }[] = [];
  w.crates.forEach(([x0, z0], i) => {
    const [x, z] = physics.freeSpot(x0, z0);
    const id = `crate_${i}`;
    const mesh = makeCrateProp();
    const y = physics.getGroundInfo(x, z).y;
    mesh.position.set(x, y, z);
    kit.add(mesh, x, z, 2, 80);
    physics.addBox(x, z, 1.35, 0.85, y + 0.8);
    lids.push({ id, lid: mesh.userData.lid as THREE.Object3D });
    interactables.push({ id, x, y: y + 0.5, z, radius: 2.5, kind: 'hold', holdSeconds: 2, mesh, getPrompt: (f) => (f[id] ? null : '[Tahan E] Bongkar peti darurat') });
  });
  w.chargers.forEach(([x0, z0], i) => {
    const [x, z] = physics.freeSpot(x0, z0);
    const c = makeCapacitorProp(0x9be08a);
    const y = physics.getGroundInfo(x, z).y;
    c.group.position.set(x, y, z);
    scene.add(c.group);
    kit.lamp(0x9be08a, 6, 7, x, y + 1.8, z);
    interactables.push({ id: `charger_${i}`, x, y: y + 1.1, z, radius: 2.6, kind: 'hold', holdSeconds: 4, mesh: c.group, getPrompt: () => '[Tahan E] Isi baterai (+60, berdengung)' });
  });

  return {
    stageIndex: stage,
    map: kit.map,
    kit,
    ambientBright: w.bright ?? (() => false),
    spawnPoints: w.spawn.map(([x, z]) => [x, physics.getGroundInfo(x, z).y, z]),
    interactables,
    range: w.range,
    updateVisuals(t, dt, flags, charge) {
      engine.updateVisuals(t, dt, flags);
      w.visuals?.(t, dt, flags, charge);
      for (const p of pickups) {
        if (flags[p.id]) p.mesh.scale.setScalar(0);
        else if (p.mesh.visible) animatePickup(p.mesh, t);
      }
      for (const l of lids) l.lid.rotation.x += ((flags[l.id] ? -1.9 : 0) - l.lid.rotation.x) * Math.min(1, dt * 6);
    },
    updateHostLogic(dt, _t, flags, players, monsters, helpers) {
      const s = engine.update(dt, flags, players, monsters, helpers);
      const x = w.host?.(dt, flags, players, helpers);
      return { ...s, alertBanner: x?.alert || s.alertBanner, stormTimer: x?.storm ?? 0 };
    },
    onInteract(id, player, value, flags, _monsters, helpers) {
      if (id.startsWith('log_')) {
        flags[`${id}_read`] = true;
        helpers.collectLog(Number(id.slice(4)));
        return;
      }
      if (id.startsWith('charger_')) {
        helpers.giveBattery(player.id, 60);
        helpers.emitFx('weld', [player.x, player.y + 1.2, player.z]);
        return;
      }
      if (w.interact?.(id, player, value, flags, helpers)) return;
      engine.interact(id, player, value, flags, helpers);
    }
  };
}

/** Random tree positions that keep clear of buildings, paths and anything `keep` rejects. */
function scatter(kit: WorldKit, n: number, seed: number, keep: (x: number, z: number) => boolean, scale = 1.3): TreeSpot[] {
  const r = rng(seed);
  const out: TreeSpot[] = [];
  const hx = kit.physics.boundsHalfX - 3;
  const hz = kit.physics.boundsHalfZ - 3;
  for (let guard = 0; out.length < n && guard < n * 14; guard++) {
    const x = (r() * 2 - 1) * hx;
    const z = (r() * 2 - 1) * hz;
    if (!keep(x, z) || out.some((t) => Math.hypot(t.x - x, t.z - z) < 7)) continue;
    if ([...kit.ruins.values()].some((b) => Math.abs(x - b.x) < b.w / 2 + 4 && Math.abs(z - b.z) < b.d / 2 + 4)) continue;
    if (kit.map.paths.some(([px, pz, w, d]) => Math.abs(x - px) < w / 2 + 1.5 && Math.abs(z - pz) < d / 2 + 1.5)) continue;
    out.push({ x, z, scale: scale * (0.85 + r() * 0.4) });
  }
  return out;
}

function belt(halfX: number, halfZ: number, count: number, seed: number, gap = 5, depth = 18): TreeSpot[] {
  const r = rng(seed);
  return Array.from({ length: count }, () => {
    const along = r() * 2 - 1;
    const off = gap + r() * depth;
    const s = Math.floor(r() * 4);
    const x = s < 2 ? along * (halfX + 10) : (s === 2 ? -1 : 1) * (halfX + off);
    const z = s < 2 ? (s === 0 ? -1 : 1) * (halfZ + off) : along * (halfZ + 10);
    return { x, z, scale: 1 + r() * 0.6 };
  });
}

// ============================================================================
// BAB 1 & 5: KAMPUS BULAKSUMUR
// ============================================================================
function campus(kit: WorldKit, finale: boolean): ChapterWorld {
  const { scene, physics } = kit;
  const HX = 126;
  const HZ = 140;
  physics.defaultSurface = 'dirt';
  physics.boundsHalfX = HX - 1.2;
  physics.boundsHalfZ = HZ - 1.2;
  kit.map.ground = finale ? '#40322f' : '#3d3830';

  kit.ground(createSurfaceMaterial({ texture: 'ashGround', tile: 5, color: finale ? 0xc8b8b0 : 0xffffff }), 620, 620);
  const paving = createSurfaceMaterial({ texture: 'paving', tile: 3.2 });
  for (const [x, z, w, d] of [
    [0, 30, 9, 100], [62, 12, 124, 7], [-22.5, -28, 7, 50], [-7, -39.5, 38, 7], [-42, 48, 76, 6], [-44, -28, 40, 6], [56, 38, 6, 52],
    [-24, 92, 48, 6], [-46, 78, 6, 56], [30, 84, 60, 6], [46, 92, 6, 22], [40, -46, 42, 6], [22.5, -28, 7, 50], [-30, -88, 6, 26], [0, -84, 66, 6], [58, -84, 50, 6], [74, -90, 6, 18]
  ] as [number, number, number, number][]) kit.path(paving, x, z, w, d);

  const tint = 0xf0e4d0;
  kit.ruin({ id: 'perpus', name: 'Perpustakaan Pusat', sub: 'Lantai 1', x: -84, z: 48, w: 38, d: 30, cols: 4, rows: 3, face: 'e', theme: 'library', tint });
  kit.ruin({ id: 'hukum', name: 'Fakultas Hukum', x: -86, z: -28, w: 34, d: 26, cols: 4, rows: 3, face: 'e', theme: 'office', tint: 0xe6ddd0, seed: 2 });
  kit.ruin({ id: 'feb', name: 'Fakultas Ekonomika', x: 84, z: -46, w: 38, d: 26, cols: 4, rows: 3, face: 'w', theme: 'office', tint: 0xf3e6cc, seed: 3 });
  kit.ruin({ id: 'gelanggang', name: 'Gelanggang Mahasiswa', x: 82, z: 64, w: 36, d: 28, cols: 3, rows: 3, face: 'w', theme: 'workshop', tint: 0xdfe0d0, seed: 4 });
  kit.ruin({ id: 'kantin', name: 'Kantin Bonbin', x: -68, z: 106, w: 28, d: 18, cols: 3, rows: 2, face: 'e', theme: 'canteen', tint: 0xf0cdb8, seed: 5 });
  kit.ruin({ id: 'klinik', name: 'Klinik Kampus', x: 46, z: 114, w: 26, d: 18, cols: 3, rows: 2, face: 'n', theme: 'clinic', tint: 0xdce8e2, seed: 6 });
  kit.ruin({ id: 'satpam', name: 'Pos Satpam', x: 104, z: 28, w: 14, d: 9, cols: 2, rows: 1, face: 'n', theme: 'office', seed: 7 });
  kit.ruin({ id: 'filsafat', name: 'Fakultas Filsafat', x: -30, z: -112, w: 32, d: 22, cols: 3, rows: 2, face: 's', theme: 'library', tint: 0xeadfc8, seed: 8 });
  kit.ruin({ id: 'bengkel', name: 'Bengkel Kampus', x: 74, z: -110, w: 28, d: 22, cols: 3, rows: 2, face: 's', theme: 'workshop', tint: 0xd6d8d4, seed: 9 });

  scene.add(buildCampusFence(HX, HZ), buildSkyline(HX, HZ, finale ? 8 : 3));
  scene.add(buildGrove(belt(HX, HZ, 56, 21), { tint: 0xe0b888, foliage: finale ? 0 : 0.7, seed: 4, shadows: false }));

  const open = (x: number, z: number) =>
    !(Math.abs(x) < 24 && z < -8 && z > -78) && Math.hypot(x, z - 22) > 25 && Math.hypot(x - 30, z - 26) > 8 && Math.hypot(x, z - 42) > 5;
  kit.trees(scatter(kit, finale ? 46 : 64, 31, open), { tint: 0xe8c08c, foliage: finale ? 0 : 0.85, seed: 2 });
  const onPath = (x: number, z: number) => kit.map.paths.some(([px, pz, w, d]) => Math.abs(x - px) < w / 2 && Math.abs(z - pz) < d / 2);
  kit.grass(finale ? 0.05 : 0.17, (x, z) => !onPath(x, z) && Math.hypot(x, z - 22) > 11 && !(Math.abs(x) < 20 && z < -11 && z > -74), finale ? 0xb89a80 : 0xe6cf9c);

  // Lamps along the walks
  const lamps = new Builder();
  const lr = rng(12);
  const lampAt = (x: number, z: number) => {
    const lit = lr() > 0.5;
    addStreetLamp(lamps, x, z, lit, lit ? 0 : 0.05);
    physics.addBox(x, z, 0.4, 0.4, 4);
    if (lit) kit.lamp(0xffb067, 14, 13, x, 4, z);
  };
  for (const [x, z] of [[-6, 4], [6, 4], [-6, 44], [6, 44], [24, 8], [48, 16], [72, 8], [96, 16], [-18.6, -34], [-30, 44], [-54, 52], [-40, -24], [-48, 88], [-18, 96], [20, 88], [52, 46], [40, -42], [-24, -84], [22, -80], [60, -80]]) lampAt(x, z);
  scene.add(lamps.build());

  // Wrecks and rubble
  for (const [x, z, ry] of [[14, 9, 1.5], [34, 14.5, 1.7], [58, 26, 0.1], [84, 10, 1.4], [-38, 50.5, 1.6], [-22, 60, 0.4], [-62, -33, 1.2], [28, 60, 0.7], [16, 88, 1.5], [-10, 100, 0.2], [44, -50, 1.7], [54, -20, 0.5], [30, -90, 1.4], [-60, -70, 0.9], [100, -20, 0.2], [-104, 10, 0.3]] as const) kit.car(x, z, ry, Math.round(x + z * 3));
  [[-58, 40, 14, 12], [-60, -20, 16, 12], [60, -34, 14, 14], [60, 70, 10, 14], [10, 120, 24, 14], [100, 100, 26, 24], [-100, -90, 30, 30], [100, -90, 24, 30], [-20, -132, 40, 8]].forEach(([x, z, w, d], i) => kit.rubble(x, z, w, d, 34, 60 + i));

  // Portal crater
  const portal = buildPortalRig();
  portal.group.position.set(0, 0, 22);
  scene.add(portal.group);
  physics.addBox(0, 22, 3.6, 3.6, 4);
  kit.label('Portal', 0, 22);
  const crater = buildCrater(finale ? 8.6 : 7.2, finale ? 91 : 17, (x, z) => !(Math.abs(x) < 5.6 && z > 2) && Math.hypot(x, z) > 5.2 && !(x > 2 && z > 0), finale ? 0xff5a1e : 0xff7a30);
  crater.position.set(0, 0.03, 22);
  scene.add(crater);
  const portalLight = kit.lamp(0x6fd0e6, 24, 20, 0, 3.6, 22);

  // Grha Sabha Pramana
  const gsp = buildGSPBuilding();
  gsp.position.set(0, 0, -24);
  scene.add(gsp);
  kit.label('GSP', 0, -26);
  physics.addBox(0, -26.5, 32, 13, 10);
  physics.addFloor({ minX: -7, maxX: 7, minZ: -13.5, maxZ: -9.5, yStart: 2.0, yEnd: 0, rampAxis: 'z', surface: 'concrete' });
  physics.addFloor({ minX: -19, maxX: 19, minZ: -20, maxZ: -13.5, yStart: 2.0, yEnd: 2.0, surface: 'concrete' });
  physics.addBox(0, -24, 38, 21, 2);
  for (let x = -15; x <= 15; x += 6) physics.addBox(x, -15.8, 1.4, 1.4, 9);
  kit.lamp(0xffa04e, 26, 18, -6, 5, -17.2);

  // Balairung: pillars are separate, so the galleries can be walked through
  const balairung = buildBalairungColonnade();
  balairung.position.set(0, 0, -56);
  scene.add(balairung);
  kit.label('Balairung', 0, -58);
  physics.addBox(0, -74, 36, 6, 8);
  for (const s of [-1, 1]) for (let z = -12; z <= 12; z += 6) physics.addBox(s * 13, -56 + z, 1.4, 1.4, s === 1 && z === 0 ? 3.2 : 7);
  kit.lamp(0xffa04e, 30, 20, 0, 4.6, -67);

  // The crew's camp: appears once it has been pitched, and is still there in the finale
  const camp = new THREE.Group();
  const cb = new Builder();
  const canvas = createSurfaceMaterial({ color: 0x7c8a5a, roughness: 0.95, side: THREE.DoubleSide });
  for (const s of [-1, 1]) cb.box(2.5, 0.05, 3.4, canvas, -15.6 + s * 0.86, 0.98, 35.2, { rz: -s * 0.9 });
  cb.box(0.06, 0.06, 3.6, MAT.wood(), -15.6, 1.96, 35.2);
  for (const z of [33.6, 36.8]) cb.cyl(0.04, 0.04, 2, MAT.wood(), -15.6, 1, z, {}, 8);
  for (const [x, z, c] of [[-14.8, 38.8, 0x7d4a3a], [-8.4, 40.2, 0x3f5f78]] as const) cb.rbox(0.8, 0.12, 1.9, 0.05, createSurfaceMaterial({ color: c, roughness: 0.95 }), x, 0.08, z, { ry: 0.5 });
  for (let i = 0; i < 9; i++) cb.add(roughen(new THREE.DodecahedronGeometry(0.16, 0), 0.2, i), MAT.concrete(), -11.4 + Math.cos(i * 0.7) * 0.62, 0.08, 38 + Math.sin(i * 0.7) * 0.62);
  for (let i = 0; i < 4; i++) cb.limb([-11.4 + Math.cos(i * 1.57) * 0.45, 0.06, 38 + Math.sin(i * 1.57) * 0.45], [-11.4, 0.5, 38], 0.06, 0.05, MAT.darkWood(), 7);
  camp.add(cb.build());
  const flames = Array.from({ length: 5 }, (_, i) => {
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.17 - i * 0.02, 0.7 - i * 0.08, 7), createGlowMaterial(i % 2 ? 0xffc040 : 0xff6a20, 3.4, { transparent: true, opacity: 0.8 }));
    f.position.set(-11.4 + Math.cos(i * 1.3) * 0.13, 0.45, 38 + Math.sin(i * 1.3) * 0.13);
    camp.add(f);
    return f;
  });
  scene.add(camp);
  const fire = kit.lamp(0xff8a3c, 0, 15, -11.4, 1.1, 38);
  const updateCamp = (t: number, on: boolean) => {
    camp.visible = on;
    fire.intensity = on ? 34 + Math.sin(t * 13) * 5 + Math.sin(t * 31) * 3 : 0;
    flames.forEach((f, i) => f.scale.set(1, 0.8 + 0.35 * Math.sin(t * (11 + i * 2.3) + i), 1));
  };

  // East gate to the Lembah
  kit.door('gerbang', 122.6, 12, 8.4, 'z', '', 4.2);
  const frame = new Builder();
  for (const z of [6.6, 17.4]) {
    frame.box(1.6, 6.4, 1.6, MAT.plaster(), 122.6, 3.2, z);
    frame.hip(2.6, 2.6, 0.3, 0.3, 1.3, MAT.genteng(), 122.6, 6.4, z);
  }
  frame.box(1.2, 1.5, 9.4, MAT.plaster(), 122.6, 5.35, 12);
  frame.box(1.4, 0.24, 9.6, MAT.batik(), 122.6, 6.2, 12);
  scene.add(frame.build());
  for (const z of [6.6, 17.4]) physics.addBox(122.6, z, 1.6, 2, 6);
  const sign = buildSign('LEMBAH UGM', 'Jalur timur, zona hutan biologi', 5.2, 1.1);
  sign.position.set(121.9, 5.35, 12);
  sign.rotation.y = -Math.PI / 2;
  scene.add(sign);

  const common = {
    spawn: (finale ? [[0, 52], [2, 53], [-2, 53], [4, 54], [-4, 54]] : [[-2, 33], [2, 33], [-4, 35], [4, 35], [0, 36]]) as [number, number][],
    range: 92
  };
  const items: [ItemId, number, number][] = [
    ['flare', 5, 34], ['medkit', -6.5, 37], ['emp', 30, 34], ['kopi', -4.5, -15.5], ['jamu', 8.5, -48], ['petasan', -30, 20], ['battery', 40, 6], ['flare', -40, 60], ['crystal', 20, 66],
    ['battery', -50, -50], ['flare', 60, 20], ['medkit', 10, -92], ['emp', 60, -60], ['scanner', -96, 80], ['petasan', 110, 60], ['battery', 20, 106], ['kopi', -110, -60], ['flare', 40, -110]
  ];

  if (!finale) {
    return {
      ...common,
      logs: [[1, 'hukum:1'], [2, [9.5, -50]]],
      crates: [[-7, 28], [60, 58], [-64, -50], [0, -96]],
      chargers: [[12, 30], [-9, -66]],
      items,
      visuals(t, _dt, f) {
        portal.update(t, f.t_pasang_inti ? 1 : 0, f.t_kap_3 ? 25 : 0);
        updateCamp(t, Boolean(f.t_kemah_3));
      }
    };
  }

  // Finale: three pylons and the sky beam
  const sky = new THREE.ShaderMaterial({
    uniforms: { uOpacity: { value: 0 }, uTime: atmosUniforms.uTime, uColor: { value: new THREE.Color(0x8fe4f4) } },
    vertexShader: `varying vec2 vUv; varying float vF; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec2 vUv; varying float vF; uniform float uOpacity, uTime; uniform vec3 uColor;
      void main() { float s = 0.75 + 0.25 * sin(vUv.y * 60.0 - uTime * 9.0 + sin(vUv.x * 25.0)); float a = vF * vF * s * uOpacity * smoothstep(1.0, 0.55, vUv.y) * smoothstep(0.0, 0.05, vUv.y); gl_FragColor = vec4(uColor * 2.4 * a, a); }`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 1.7, 90, 32, 1, true), sky);
  beam.position.set(0, 48, 22);
  scene.add(beam);

  const extra: InteractableItem[] = [];
  const pylons = ([['pylon_a', 'barat', -17, 22, 'rakit_1'], ['pylon_b', 'timur', 17, 22, 'rakit_2'], ['pylon_c', 'selatan', 0, 42, 'rakit_3']] as const).map(([id, name, x, z, built]) => {
    const p = makePylonProp();
    p.group.position.set(x, 0, z);
    scene.add(p.group);
    physics.addBox(x, z, 1.3, 1.3, 3);
    extra.push({
      id,
      x,
      y: 1.4,
      z,
      radius: 3,
      kind: 'hold',
      holdSeconds: 3.4,
      fastRole: 'engineer',
      isObjectiveTarget: true,
      mesh: p.group,
      getPrompt: (f) => (f[`${id}_fault`] ? `[Tahan E] Perbaiki pilon ${name}` : null)
    });
    return { id, built, mat: p.coreMat, group: p.group };
  });

  return {
    ...common,
    logs: [],
    crates: [[-7, 34], [8, 36], [60, 58], [-64, -50], [0, -96], [-30, 90]],
    chargers: [[12, 30], [-12, 30], [-9, -66]],
    items: [...items, ['medkit', 14, 34], ['medkit', -14, 34], ['flare', 0, 48], ['emp', 8, 46], ['flare', -8, 46], ['emp', -20, 30]],
    extra,
    visuals(t, _dt, f, charge) {
      updateCamp(t, true);
      const installed = [f.t_pasang_1, f.t_pasang_2, f.t_pasang_3].filter(Boolean).length;
      portal.update(t, installed || (num(f.mi) > 0 ? 3 : 0), charge);
      sky.uniforms.uOpacity.value = charge > 0 ? 0.25 + (charge / 100) * 0.75 : 0;
      portalLight.intensity = 24 + charge * 0.8;
      for (const p of pylons) {
        // Rubble-height stub until the parts have been delivered
        p.group.scale.y = f[`t_${p.built}`] || num(f.mi) > 1 ? 1 : 0.22;
        p.mat.color.setHex(f[`${p.id}_fault`] ? 0xff5038 : charge > 0 ? 0x9be08a : 0x4a5058);
      }
    },
    interact(id, player, value, f, helpers) {
      if (id.startsWith('pylon_')) {
        if (f[`${id}_fault`]) {
          f[`${id}_fault`] = false;
          helpers.emitFx('weld', [player.x, player.y + 1.5, player.z]);
        }
        return true;
      }
      if (id === 'putusan') {
        if (value === 'ENDING_A' || value === 'ENDING_B' || value === '23450') helpers.triggerEnding(value === 'ENDING_A' ? 'A' : value === 'ENDING_B' ? 'B' : 'C');
        return true;
      }
      return false;
    }
  };
}

// ============================================================================
// BAB 2: LEMBAH
// ============================================================================
function lembah(kit: WorldKit): ChapterWorld {
  const { scene, physics } = kit;
  const H = 114;
  physics.defaultSurface = 'dirt';
  physics.boundsHalfX = H - 1.2;
  physics.boundsHalfZ = H - 1.2;
  kit.map.ground = '#2c3a2e';

  const r = rng(77);
  const floorMat = createSurfaceMaterial({ texture: 'forestFloor', tile: 4 });
  const cliffMat = createSurfaceMaterial({ texture: 'bark', tile: 5, color: 0xa89a88 });
  for (const s of [-1, 1]) {
    scene.add(new Builder().box(190, 1, 400, floorMat, s * 104.2, -0.5, 0).build());
    for (let z0 = -140; z0 < 140; z0 += 40) {
      const land = new Builder();
      for (let z = z0; z < z0 + 40; z += 2.6) {
        const k = r();
        land.add(roughen(new THREE.DodecahedronGeometry(1.9 + k * 0.9, 1), 0.1, z), cliffMat, s * (10.7 + k * 0.5), -3.1 - k * 0.8, z, { ry: k * 6, s: [0.75, 1.15, 1] });
        if (r() > 0.5) land.add(roughen(new THREE.DodecahedronGeometry(0.5 + r() * 0.8, 1), 0.14, z), cliffMat, s * (6.5 + r() * 2.5), -6, z + r() * 2);
      }
      kit.add(land.build(), s * 10, z0 + 20, 26);
    }
  }
  const river = new THREE.Mesh(new THREE.PlaneGeometry(22, 320), createSurfaceMaterial({ color: 0x16343a, roughness: 0.08, metalness: 0.35, emissive: 0x0d4a4a, emissiveIntensity: 0.5, weather: 0 }));
  river.rotation.x = -Math.PI / 2;
  river.position.y = -6;
  scene.add(river);
  for (let z = -90; z <= 90; z += 30) kit.lamp(0x4fc2b4, 26, 18, 0, -3.6, z);
  physics.addBox(0, -(H + 2.4) / 2 - 0.1, 17.5, H - 2.2, 8, -4, { blocksSight: false });
  physics.addBox(0, (H + 2.4) / 2 + 0.1, 17.5, H - 2.2, 8, -4, { blocksSight: false });

  // The footbridge is down until planks have been brought
  const bridge = buildRopeBridge(9.4, 3.8);
  scene.add(bridge);
  physics.addFloor({ minX: -9.8, maxX: 9.8, minZ: -2.1, maxZ: 2.1, yStart: 0, yEnd: 0, surface: 'metal' });
  physics.addBox(0, 0, 17.5, 4.4, 8, -4, { id: 'jembatan', enabled: true, blocksSight: false });
  kit.label('Jembatan', 0, 0);
  const post = new Builder();
  for (const z of [-7.4, -4.7]) post.cyl(0.07, 0.08, 2.5, MAT.wood(), -13.6, 1.25, z, {}, 8);
  scene.add(post.build());
  const sb = buildSign('JEMBATAN LEMBAH', 'Jangan berlari. Zona akustik.', 3.2, 0.85, { bg: '#28402f' }, 0.5);
  sb.position.set(-13.68, 2.0, -6.05);
  sb.rotation.y = -Math.PI / 2;
  scene.add(sb);

  const trail = createSurfaceMaterial({ texture: 'ashGround', tile: 4, color: 0x9a9682 });
  for (const [x, z, w, d] of [[-60, 0, 100, 4], [-62, -36, 4, 70], [-68, 38, 4, 74], [-84, 20, 32, 4], [60, 0, 100, 4], [76, -30, 4, 60], [72, 30, 4, 60], [44, 82, 58, 4]] as [number, number, number, number][]) kit.path(trail, x, z, w, d);
  const tint = 0xe2dcc6;
  kit.ruin({ id: 'pondok', name: 'Pondok Penjaga', x: -96, z: 20, w: 16, d: 13, cols: 2, rows: 2, face: 'e', theme: 'workshop', tint });
  kit.ruin({ id: 'sanggar', name: 'Sanggar Pramuka', x: -62, z: -78, w: 28, d: 20, cols: 3, rows: 2, face: 's', theme: 'workshop', tint, seed: 2 });
  kit.ruin({ id: 'kandang', name: 'Kandang Rusa', x: -68, z: 84, w: 30, d: 12, cols: 3, rows: 1, face: 'n', theme: 'shop', tint, seed: 3 });
  kit.ruin({ id: 'biologi', name: 'Fakultas Biologi', x: 76, z: -74, w: 42, d: 28, cols: 4, rows: 3, face: 's', theme: 'lab', tint: 0xdce6d6, seed: 4 });
  kit.ruin({ id: 'herbarium', name: 'Herbarium', x: 76, z: 72, w: 30, d: 20, cols: 3, rows: 2, face: 'n', theme: 'library', tint: 0xdce6d6, seed: 5 });
  kit.ruin({ id: 'pupuk', name: 'Gudang Pupuk', x: 26, z: 88, w: 20, d: 16, cols: 2, rows: 2, face: 'e', theme: 'workshop', tint, seed: 6 });

  const greenhouse = buildGreenhouse();
  greenhouse.position.set(30, 0, -6);
  scene.add(greenhouse);
  kit.label('Rumah Kaca', 30, -6);
  kit.map.paths.push([30, -6, 18, 18]);
  kit.lamp(0xa8f0b8, 34, 17, 30, 4.6, -6);
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.5) / 6) * Math.PI * 2;
    physics.addBox(30 + Math.cos(a) * 6.9, -6 + Math.sin(a) * 6.9, 1.9, 1.9, 0.6);
  }
  const spores = new THREE.Group();
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g2 = c.getContext('2d')!;
  const grad = g2.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255,255,255,0.55)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g2.fillStyle = grad;
  g2.fillRect(0, 0, 128, 128);
  const puff = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), color: 0x8fbf4a, transparent: true, opacity: 0.34, depthWrite: false });
  for (let i = 0; i < 30; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 7.6;
    const s = new THREE.Sprite(puff);
    s.position.set(Math.cos(a) * d, 0.6 + r() * 2.2, Math.sin(a) * d);
    s.scale.setScalar(3.2 + r() * 2.6);
    s.userData.phase = r() * 6.28;
    s.userData.y = s.position.y;
    spores.add(s);
  }
  spores.position.set(30, 0, -6);
  scene.add(spores);

  for (const ry of [0, Math.PI]) {
    const board = buildSign('FORMULA CRYO-COOLANT', '1 Sian   →   2 Sulfur   →   3 Ungu', 4.4, 1.5, { bg: '#23342e', fg: '#eef2e4', accent: '#f0c879' }, 0.55);
    board.position.set(36, 1.95, ry ? 9.94 : 10.06);
    board.rotation.y = ry;
    scene.add(board);
  }
  const stand = new Builder();
  for (const x of [34.1, 37.9]) stand.box(0.09, 2.9, 0.09, MAT.wood(), x, 1.42, 10);
  scene.add(stand.build());

  // Hatch to the service tunnel
  const conc = MAT.darkConcrete();
  const hatch = new Builder();
  for (const s of [-1, 1]) {
    hatch.box(5, 4.6, 1.6, conc, 110.4, 2.3, s * 3);
    hatch.box(6, 2.2, 5, conc, 110.8, 1.1, s * 6.2, { rx: s * 0.12 });
    physics.addBox(110.4, s * 4.4, 5, 4.4, 4.6);
  }
  hatch.box(5.4, 1.2, 7.6, conc, 110.4, 5.0, 0);
  scene.add(hatch.build());
  kit.door('palka', 108.2, 0, 4.4, 'z', '', 4.2);
  const hs = buildSign('TEROWONGAN SEKIP', 'Menuju basement Teknik & FMIPA', 4.6, 0.9);
  hs.position.set(107.6, 4.95, 0);
  hs.rotation.y = -Math.PI / 2;
  scene.add(hs);
  kit.label('Terowongan', 104, 5);
  kit.lamp(0xffb067, 16, 12, 105.4, 4.2, 0);

  const clear = (x: number, z: number) => Math.abs(x) > 14 && Math.hypot(x - 30, z + 6) > 13 && Math.hypot(x - 36, z - 10) > 5 && !(x > 98 && Math.abs(z) < 13) && !(x < -96 && Math.abs(z) < 8);
  const trees = scatter(kit, 120, 9, clear, 1.45);
  kit.trees(trees, { tint: 0x9fc09a, foliage: 1.05, seed: 6 });
  scene.add(buildGrove(belt(H, H, 90, 9, 2, 22).filter((t) => Math.abs(t.x) > 14), { tint: 0x7f9f8a, foliage: 0.9, seed: 8, shadows: false }));
  kit.grass(0.2, (x, z) => Math.abs(x) > 12 && Math.hypot(x - 30, z + 6) > 10 && !kit.map.paths.some(([px, pz, w, d]) => Math.abs(x - px) < w / 2 && Math.abs(z - pz) < d / 2), 0x9cc48a, 0.7);

  // Glowing fungi at the roots
  const capMat = createGlowMaterial(0x66d9c4, 1.7);
  const stemMat = createSurfaceMaterial({ color: 0xb8c4b0, weather: 0 });
  trees.forEach((t, k) => {
    if (k % 2) return;
    const f = new Builder();
    for (let i = 0; i < 6; i++) {
      const a = r() * Math.PI * 2;
      const d = 0.9 + r() * 1.1;
      const h = 0.1 + r() * 0.26;
      const x = t.x + Math.cos(a) * d;
      const z = t.z + Math.sin(a) * d;
      f.cyl(0.018, 0.028, h, stemMat, x, h / 2, z, {}, 6);
      f.add(new THREE.SphereGeometry(0.05 + h * 0.3, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2), capMat, x, h - 0.01, z, { s: [1, 0.7, 1] });
    }
    kit.add(f.build(false), t.x, t.z, 3, 60);
  });
  [[-30, 30, 16, 16], [-90, -60, 20, 20], [50, 30, 14, 12], [96, 40, 18, 18]].forEach(([x, z, w, d], i) => kit.rubble(x, z, w, d, 26, 80 + i, cliffMat));

  return {
    spawn: [[-105, -2], [-105, 2], [-107, 0], [-103, -3], [-103, 3]],
    logs: [[3, [-18, 6]], [4, 'biologi:2']],
    crates: [[-98, 8], [-50, -60], [20, 12], [92, -52], [60, 88]],
    chargers: [[-88, 28], [44, -14]],
    items: [['flare', -90, -6], ['petasan', -33, 6], ['petasan', -18, -8], ['medkit', -40, 40], ['battery', -76, -40], ['kopi', -36, -36], ['medkit', 21, -22], ['emp', 46, 20], ['jamu', 60, -40], ['crystal', 98, -60], ['flare', 16, 9], ['battery', 60, 40], ['petasan', 20, -40], ['petasan', 90, 24], ['battery', 100, 80]],
    range: 74,
    visuals(t, _dt, f) {
      for (const p of spores.children) p.position.y = p.userData.y + Math.sin(t * 0.5 + p.userData.phase) * 0.35;
      spores.visible = !f.ventOn && num(f.sporeNeutralTimer) <= 0;
      bridge.position.y = f.open_jembatan ? 0 : -1.5;
      bridge.rotation.z = f.open_jembatan ? 0 : 0.16;
      physics.setColliderEnabled('jembatan', !f.open_jembatan);
    },
    host(dt, f, players, helpers) {
      f.sporeNeutralTimer = Math.max(0, num(f.sporeNeutralTimer) - dt);
      if (!f.ventOn && !f.sporeNeutralTimer) {
        f.sporeTick = num(f.sporeTick) + dt;
        if (num(f.sporeTick) >= 1) {
          f.sporeTick = 0;
          for (const p of players) if (!p.downed && p.role !== 'biochemist' && Math.hypot(p.x - 30, p.z + 6) < 8.3) helpers.damagePlayer(p.id, 5, 0, 5);
        }
      }
      return {};
    }
  };
}

// ============================================================================
// BAB 3: BASEMENT
// ============================================================================
function basement(kit: WorldKit, atmosphere: Atmosphere): ChapterWorld {
  const { scene, physics } = kit;
  const H = 80;
  physics.defaultSurface = 'concrete';
  physics.boundsHalfX = H - 1.2;
  physics.boundsHalfZ = H - 1.2;
  kit.map.ground = '#33363a';
  const hemi = atmosphere.hemi;
  const base = hemi.intensity;

  const wall = createSurfaceMaterial({ texture: 'plaster', tile: 7, color: 0xd6dccf });
  const skirt = createSurfaceMaterial({ texture: 'labTile', tile: 1.6, color: 0x9fb8a8 });
  const conc = MAT.darkConcrete();
  const iron = MAT.iron();
  const pipe = MAT.metal();
  const shell = new Builder();
  shell.box(H * 2, 0.2, H * 2, createSurfaceMaterial({ texture: 'labTile', tile: 3.2, color: 0xd8d6c8 }), 0, -0.1, 0);
  shell.box(H * 2, 0.2, H * 2, conc, 0, 4.4, 0);
  for (const s of [-1, 1]) {
    shell.box(H * 2, 4.4, 1.5, wall, 0, 2.2, s * H);
    shell.box(1.5, 4.4, H * 2, wall, s * H, 2.2, 0);
  }
  for (let i = -72; i <= 72; i += 12) {
    shell.box(H * 2, 0.42, 0.4, conc, 0, 4.15, i);
    shell.box(0.3, 0.3, H * 2, conc, i, 4.2, 0);
  }
  for (const [x, rad] of [[-22, 0.2], [-22.6, 0.1], [22, 0.24], [22.6, 0.09]] as const) shell.cyl(rad, rad, 156, pipe, x, 3.7, 0, { rx: Math.PI / 2 }, 12);

  // Full-height partitions: a wing can only be entered through its bulkhead
  const part = (x0: number, z0: number, x1: number, z1: number) => {
    const w = Math.abs(x1 - x0) + 0.8;
    const d = Math.abs(z1 - z0) + 0.8;
    const cx = (x0 + x1) / 2;
    const cz = (z0 + z1) / 2;
    shell.box(w, 4.4, d, wall, cx, 2.2, cz);
    shell.box(w + 0.1, 1.2, d + 0.1, skirt, cx, 0.6, cz);
    shell.box(w + 0.18, 0.08, d + 0.18, MAT.darkWood(), cx, 1.24, cz);
    physics.addBox(cx, cz, w, d, 4.4);
  };
  part(-25, -79, -25, -2.6);
  part(-25, 2.6, -25, 79);
  part(25, -79, 25, -2.6);
  part(25, 2.6, 25, 79);
  part(-25, -42, -2.6, -42);
  part(2.6, -42, 25, -42);
  part(-25, -68, -2.6, -68);
  part(2.6, -68, 25, -68);
  kit.door('sekatA', -25, 0, 5.2, 'z', 'SEKAT A', 4.2);
  kit.door('sekatB', 25, 0, 5.2, 'z', 'SEKAT B', 4.2);
  kit.door('sekatC', 0, -42, 5.2, 'x', 'SEKAT C', 4.2);
  kit.door('lift', 0, -68, 5.2, 'x', 'LIFT', 4.2);

  kit.ruin({ id: 'cctv', name: 'Ruang CCTV', x: 0, z: -14, w: 26, d: 24, cols: 2, rows: 2, face: 's', theme: 'office', indoor: true, tint: 0xd6dccf });
  kit.ruin({ id: 'genset', name: 'Ruang Genset', x: 0, z: 34, w: 28, d: 20, cols: 2, rows: 2, face: 's', theme: 'workshop', indoor: true, tint: 0xd6dccf, seed: 2 });
  kit.ruin({ id: 'teknik', name: 'Sayap Teknik', x: -54, z: 0, w: 42, d: 112, cols: 3, rows: 7, face: 'e', theme: 'workshop', indoor: true, tint: 0xcfd4cc, seed: 3 });
  kit.ruin({ id: 'kuantum', name: 'Lab Kuantum', x: 54, z: 0, w: 42, d: 112, cols: 3, rows: 7, face: 'w', theme: 'lab', indoor: true, tint: 0xd8e0e0, seed: 4 });
  kit.label('Lobi', 0, 66);
  kit.label('Lift', 0, -74);
  kit.map.paths.push([0, 66, 48, 26], [0, -55, 48, 24]);
  for (const x of [-12, 12]) for (const z of [54, 66]) {
    shell.rbox(1, 4.4, 1, 0.08, conc, x, 2.2, z);
    physics.addBox(x, z, 1.1, 1.1, 4.4);
  }

  // Dead tubes that strike during the 14 s surge, and amber bulkhead lamps
  const tube = createGlowMaterial(0x33383a, 2.2);
  const amber = createGlowMaterial(0xffa347, 3);
  const surge: { intensity: number }[] = [];
  for (let x = -66; x <= 66; x += 22) {
    for (let z = -66; z <= 66; z += 22) {
      shell.box(2.6, 0.08, 0.5, iron, x, 3.85, z);
      shell.box(2.4, 0.05, 0.08, tube, x, 3.79, z - 0.12);
      shell.box(2.4, 0.05, 0.08, tube, x, 3.79, z + 0.12);
      surge.push(kit.lamp(0xd8f0ff, 0, 26, x, 3.4, z));
    }
  }
  const lampR = rng(9);
  for (const x of [-79, -24.4, 24.4, 79]) for (let z = -70; z <= 70; z += 20) {
    if (lampR() < 0.25) continue;
    const s = x === -79 || x === 24.4 ? 1 : -1;
    shell.sphere(0.13, amber, x + s * 0.1, 3.0, z);
    shell.add(new THREE.TorusGeometry(0.19, 0.03, 6, 20), iron, x + s * 0.1, 3.0, z, { ry: Math.PI / 2 });
    kit.lamp(0xff9a48, 15, 16, x + s * 1.4, 2.9, z);
  }
  for (const ruin of kit.ruins.values()) ruin.rooms.forEach(([x, z], i) => i % 3 === 0 && kit.lamp(0xff9a48, 9, 11, x, 3, z));
  scene.add(shell.build());

  return {
    spawn: [[-2, 70], [2, 70], [-4, 72], [4, 72], [0, 73]],
    logs: [[5, 'teknik:4'], [6, 'genset:0'], [7, 'kuantum:12']],
    crates: [[-8, 60], [18, 10], [-30, 50], [30, -50], [-14, -50]],
    chargers: [[8, 60], [-30, -8], [30, 8], [16, -50]],
    items: [['flare', 4, 62], ['flare', -18, 20], ['battery', 18, 30], ['medkit', -20, -30], ['emp', 20, -34], ['flare', -10, -52], ['medkit', 10, -52]],
    range: 50,
    bright: (t) => t % 14 > 12.2,
    visuals(t) {
      const on = t % 14 > 12.2;
      const strike = on ? (t % 14 < 12.6 ? (Math.sin(t * 70) > 0 ? 1 : 0.15) : 1) : 0;
      hemi.intensity = base + strike * 0.9;
      tube.color.setHex(strike > 0.5 ? 0xdcefff : 0x33383a);
      for (const l of surge) l.intensity = strike * 50;
    }
  };
}

// ============================================================================
// BAB 4: BUNDERAN UGM - TUGU
// ============================================================================
function tugu(kit: WorldKit): ChapterWorld {
  const { scene, physics } = kit;
  const HX = 58;
  const HZ = 186;
  physics.defaultSurface = 'concrete';
  physics.boundsHalfX = HX - 1.2;
  physics.boundsHalfZ = HZ - 1.2;
  kit.map.ground = '#37333f';
  kit.map.paths.push([0, 0, 30, HZ * 2]);

  const road = new Builder();
  const asphalt = createSurfaceMaterial({ texture: 'asphalt', tile: 5 });
  const walk = createSurfaceMaterial({ texture: 'paving', tile: 2.6 });
  const paint = createSurfaceMaterial({ texture: 'plaster', tile: 2, color: 0xf0e6d0 });
  const cliff = MAT.darkConcrete();
  const r = rng(404);
  for (const [z0, z1] of [[14, 220], [-220, 2]]) {
    const len = z1 - z0;
    const mid = (z0 + z1) / 2;
    road.box(30, 3, len, asphalt, 0, -1.5, mid);
    for (const s of [-1, 1]) {
      road.box(90, 3, len, walk, s * 60, -1.4, mid);
      road.box(0.3, 0.16, len, MAT.stone(), s * 15, 0.06, mid);
    }
    for (let z = z0 + 3; z < z1 - 3; z += 5.5) {
      if (r() > 0.88) continue;
      road.box(0.2, 0.012, 2.8, paint, 0, 0.005, z);
      for (const s of [-1, 1]) road.box(0.14, 0.012, 2.8, paint, s * 7.2, 0.005, z);
    }
  }
  for (let x = -12; x <= 12; x += 1.4) road.box(0.7, 0.012, 3.2, paint, x, 0.006, -45);
  for (let i = 0; i < 90; i++) {
    const north = i % 2 === 0;
    const x = (r() - 0.5) * 112;
    if (Math.abs(x) < 3.6) continue;
    road.add(roughen(new THREE.DodecahedronGeometry(0.5 + r() * 0.9, 1), 0.14, i), cliff, x, -0.75 - r() * 1.6, north ? 2.2 + r() * 0.5 : 13.8 - r() * 0.5);
  }
  scene.add(road.build());
  const rift = new THREE.Mesh(new THREE.PlaneGeometry(200, 12.6), createSurfaceMaterial({ color: 0x1a1430, roughness: 0.06, metalness: 0.4, emissive: 0x5a2a7a, emissiveIntensity: 0.8, weather: 0 }));
  rift.rotation.x = -Math.PI / 2;
  rift.position.set(0, -2.9, 8);
  scene.add(rift);
  for (const x of [-40, -14, 0, 14, 40]) kit.lamp(0xb476ff, 26, 15, x, -1.2, 8);
  physics.addBox(-31, 8, 54, 12, 8, -3, { blocksSight: false });
  physics.addBox(31, 8, 54, 12, 8, -3, { blocksSight: false });
  physics.addBox(0, 8, 8.1, 12, 8, -3, { id: 'chasm', enabled: true, blocksSight: false });
  kit.label('Jembatan', 0, 8);

  // Bridge pulled back from before the blast
  const bridge = new THREE.Group();
  const hb = new Builder();
  hb.box(7.2, 0.3, 12.6, MAT.concrete());
  for (const s of [-1, 1]) {
    hb.box(0.4, 0.9, 12.6, MAT.stone(), s * 3.5, 0.6, 0);
    hb.box(0.6, 0.12, 12.6, MAT.stone(), s * 3.5, 1.1, 0);
  }
  bridge.add(hb.build());
  for (const s of [-1, 1]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 12.6), createGlowMaterial(0x8fdcf0, 2.4));
    strip.position.set(s * 3.24, 0.22, 0);
    bridge.add(strip);
  }
  bridge.position.set(0, -0.14, 8);
  scene.add(bridge);

  // Enterable buildings on both sides, shophouses closing the gaps between them
  const T = [0xe6ddd0, 0xf0cdb8, 0xe8cf98, 0xcfe0d4, 0xbfcad6];
  const west = [
    { id: 'hotel', name: 'Hotel Tugu Lama', z: 104, d: 26, cols: 3, rows: 3, theme: 'clinic' as const },
    { id: 'pasar', name: 'Pasar Kranggan', z: 46, d: 32, cols: 3, rows: 4, theme: 'shop' as const },
    { id: 'radio', name: 'Stasiun Radio', z: -30, d: 20, cols: 3, rows: 2, theme: 'office' as const },
    { id: 'gudang', name: 'Gudang Stasiun', z: -112, d: 32, cols: 3, rows: 4, theme: 'workshop' as const }
  ];
  const east = [
    { id: 'bus', name: 'Bengkel Bus', z: 146, d: 22, cols: 3, rows: 2, theme: 'workshop' as const },
    { id: 'apotek', name: 'Apotek Sudirman', z: 84, d: 18, cols: 3, rows: 2, theme: 'clinic' as const },
    { id: 'batik', name: 'Rumah Batik', z: -40, d: 20, cols: 3, rows: 2, theme: 'shop' as const },
    { id: 'losmen', name: 'Losmen Setia', z: -100, d: 24, cols: 3, rows: 3, theme: 'clinic' as const }
  ];
  ([['w', west, -41], ['e', east, 41]] as const).forEach(([side, list, x]) => {
    const s = side === 'w' ? -1 : 1;
    const cuts: [number, number][] = [[1, 15]];
    list.forEach((b, i) => {
      kit.ruin({ id: b.id, name: b.name, x, z: b.z, w: 27, d: b.d, cols: b.cols, rows: b.rows, face: side === 'w' ? 'e' : 'w', theme: b.theme, tint: T[(i + (s > 0 ? 2 : 0)) % 5], seed: i + 3 });
      cuts.push([b.z - b.d / 2 - 2.6, b.z + b.d / 2 + 2.6]);
    });
    cuts.sort((a, b) => a[0] - b[0]);
    let z = -HZ;
    [...cuts, [HZ, HZ] as [number, number]].forEach(([a, b], i) => {
      if (a - z > 6) {
        kit.add(buildShophouses(s * 27, z, a, s < 0 ? 1 : -1, 5 + i * 7 + (s > 0 ? 40 : 0)), s * 30, (z + a) / 2, (a - z) / 2 + 6);
        physics.addBox(s * 31, (z + a) / 2, 8.2, a - z - 0.1, 9);
      }
      z = b;
    });
  });
  kit.label('Tugu', 0, -60);

  scene.add(buildPowerLines(-18.5, [180, 158, 136, 114, 92, 70, 48, 18]), buildPowerLines(-18.5, [-6, -26, -46, -70, -94, -118, -142, -166]));
  const street = new Builder();
  for (let z = 176; z > -182; z -= 13) {
    if (z > -4 && z < 20) continue;
    for (const [x, zz] of [[-15.8, z], [15.8, z - 6]]) {
      const lit = r() > 0.4;
      addStreetLamp(street, x, zz, lit, r() > 0.85 ? 0.08 : 0);
      physics.addBox(x, zz, 0.4, 0.4, 4);
      if (lit) kit.lamp(0xffb067, 22, 16, x - Math.sign(x) * 0.6, 3.9, zz);
    }
  }
  scene.add(street.build());
  const trees: TreeSpot[] = [];
  for (let z = 170; z > -176; z -= 22) if (z > 22 || z < -6) trees.push({ x: -20.8, z, scale: 0.9 }, { x: 20.8, z: z - 9, scale: 0.9 });
  kit.trees(trees, { tint: 0xb89ab0, foliage: 0.75, seed: 12 });

  // Bunderan arch
  const arch = new Builder();
  for (let i = 0; i < 15; i++) {
    if (i === 10) continue;
    const a = ((i + 0.5) / 15) * Math.PI;
    arch.rbox(1.34, 1.5, 1.6, 0.06, MAT.stone(), Math.cos(a) * 6.5, 0.2 + Math.sin(a) * 6.5, 158, { rz: a + (i === 9 ? 0.09 : 0) });
  }
  for (const s of [-1, 1]) {
    arch.box(2.4, 0.7, 2.4, MAT.stone(), s * 6.5, 0.35, 158);
    physics.addBox(s * 6.5, 158, 2.4, 2.4, 5);
  }
  for (const x of [-2.4, 2.4]) arch.limb([x, 4.5, 158.1], [x, 6.0, 158.1], 0.02, 0.02, MAT.iron(), 6);
  scene.add(arch.build());
  const bs = buildSign('BUNDERAN UGM', 'Menuju poros Tugu Yogyakarta', 5.6, 1.15);
  bs.position.set(0, 4.0, 158.1);
  scene.add(bs);
  kit.label('Bunderan', 0, 158);

  // Barricade across the whole street
  kit.door('barikade', 0, 122, 9, 'x', '', 2.6);
  const bar = new Builder();
  for (const s of [-1, 1]) {
    for (let k = 0; k < 7; k++) {
      bar.box(2.6, 1.0, 0.6, MAT.concrete(), s * (6 + k * 2.75), 0.5, 122 + (k % 2) * 0.3);
      bar.box(2.5, 0.9, 0.12, MAT.hazard(), s * (6 + k * 2.75), 1.55, 122 + (k % 2) * 0.3, { rz: (r() - 0.5) * 0.12 });
    }
    physics.addBox(s * 15.8, 122, 22.6, 1.2, 3);
  }
  scene.add(bar.build());

  // Wrecked buses: the shelters against the storm
  const ringMat = createGlowMaterial(0x9be08a, 1.7, { transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  for (const [x, z] of [[-7, 166], [8, 138], [-8, 114], [8, 98], [-7, 78], [7, 56], [-8, 30], [-8, -14], [8, -34], [-9, -84], [9, -118], [-9, -140]]) {
    const bus = buildBus(x * 3 + z);
    bus.position.set(x, 0, z);
    kit.add(bus, x, z, 7);
    physics.addBox(x, z, 3.6, 8.2, 3);
    physics.addCover(x, z, 8.8, 12.2);
    const ring = new THREE.Mesh(new THREE.RingGeometry(4.95, 5.12, 96), ringMat);
    ring.scale.set(0.84, 1.16, 1);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.05, z);
    kit.add(ring, x, z, 6);
  }
  for (const b of kit.ruins.values()) physics.addCover(b.x, b.z, b.w, b.d);
  for (const [x, z, ry] of [[4, 176, 0.3], [-3, 150, 1.4], [3, 110, 0.2], [-2, 88, 1.2], [4, 40, 0.5], [2, -10, 0.1], [-4, -30, 1.3], [-12, -100, 0.2], [2, -130, 0.8]] as const) kit.car(x, z, ry, Math.round(z + 400));

  // The one bus that still runs
  const last = buildBus(1);
  last.position.set(8.4, 0, -150);
  scene.add(last);
  physics.addBox(8.4, -150, 3.4, 8.2, 3);
  kit.lamp(0xffc98a, 20, 14, 5, 2.4, -150);
  kit.label('Bus', 8, -150);

  const t = buildTuguJogja();
  t.group.position.set(0, 0, -60);
  scene.add(t.group);
  physics.addBox(0, -60, 4.2, 4.2, 9);
  physics.addCover(0, -60, 9, 9);
  kit.lamp(0xffb050, 60, 26, 0, 10.6, -57.5);
  for (const [x, z] of [[-4.5, -55.5], [4.5, -55.5]]) kit.lamp(0xffc98a, 26, 14, x, 0.8, z);

  return {
    spawn: [[-2, 176], [2, 178], [-4, 178], [4, 174], [0, 180]],
    logs: [[8, [-3.5, 154]], [9, 'pasar:0'], [10, [3.8, -52]]],
    crates: [[4, 170], [-12, 92], [12, 44], [-12, -40], [12, -130], [-12, -160]],
    chargers: [[-12, 128], [12, 24], [-12, -50]],
    items: [['flare', -2, 162], ['emp', 5, 146], ['kopi', -11, 134], ['medkit', 10, 118], ['petasan', -12, 74], ['battery', 11, 62], ['jamu', 12, 22], ['battery', -11, 20], ['emp', -3, -10], ['flare', 11, -18], ['medkit', -12, -30], ['crystal', 6, -44], ['kopi', -7, -48], ['battery', 12, -72], ['flare', -4, -96], ['medkit', 4, -110], ['emp', -4, -126]],
    range: 96,
    visuals(time, _dt, f) {
      bridge.visible = Boolean(f.open_chasm);
      physics.setColliderEnabled('chasm', !f.open_chasm);
      const taken = Boolean(f.t_kristal) || num(f.mi) > 7;
      const falling = num(f.mi) === 6 ? num(f.prog) : num(f.mi) > 6 ? 1 : 0;
      t.floatingSpire.position.y = 12.7 + Math.sin(time * 2.2) * 0.35;
      t.floatingSpire.rotation.y = time * 0.5;
      t.crystal.visible = !taken && falling < 1;
      t.crystal.position.y = 10.4 - falling * 8.4;
      t.crystal.rotation.y = -time * 2;
    },
    host(dt, f, players, helpers) {
      // Time storm from the Tugu. The siren towers buy a longer warning.
      const warn = f.stormWarn ? 11 : 5.5;
      const prev = num(f.stormClock ?? 45) || 45;
      let next = prev - dt;
      if (prev > warn && next <= warn) helpers.emitFx('storm_horn', [0, 10, -60]);
      if (next <= 0) {
        next = 48;
        helpers.emitFx('storm_hit', [0, 4, 0]);
        for (const p of players) if (!p.downed && !physics.isInCover(p.x, p.z)) helpers.damagePlayer(p.id, 24, 8, 22);
      }
      f.stormClock = next;
      return { storm: next, alert: next <= warn ? `Badai waktu dalam ${next.toFixed(1)} dtk. Masuk ke lingkaran hijau atau ke dalam gedung!` : '' };
    }
  };
}

