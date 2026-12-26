import * as THREE from 'three';
import { PhysicsWorld } from '../core/PhysicsAABB';
import { createHostMonster, HostMonster } from '../entities/MonsterAI';
import { Atmosphere, atmosUniforms } from '../render/Atmosphere';
import { Builder, buildGrass, buildGrove, rng, roughen, TreeSpot } from '../render/Builder';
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
import { canTake, ITEM_SPAWNS, ITEMS, ItemId } from '../items/ItemDefs';
import { animatePickup, buildPickup } from '../render/ItemModels';
import {
  BuiltStage,
  InteractableItem,
  makeCapacitorProp,
  makeConsoleProp,
  makeCrateProp,
  makeLogTabletProp,
  makePylonProp
} from './StageTypes';

function setBounds(physics: PhysicsWorld, halfX: number, halfZ: number): void {
  physics.boundsHalfX = halfX - 1.2;
  physics.boundsHalfZ = halfZ - 1.2;
}

/** Flat ground with texture coordinates in metres. */
function addGround(scene: THREE.Scene, mat: THREE.Material, w: number, d: number, x = 0, y = 0, z = 0): void {
  const g = new Builder().add(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), mat, x, y, z).build();
  g.children.forEach((c) => (c.castShadow = false));
  scene.add(g);
}

/** Ring of trees standing outside the playable bounds. */
function treeBelt(halfX: number, halfZ: number, count: number, seed: number, gap = 5, depth = 16): TreeSpot[] {
  const r = rng(seed);
  const out: TreeSpot[] = [];
  for (let i = 0; i < count; i++) {
    const along = r() * 2 - 1;
    const off = gap + r() * depth;
    const s = Math.floor(r() * 4);
    const x = s < 2 ? along * (halfX + 10) : (s === 2 ? -1 : 1) * (halfX + off);
    const z = s < 2 ? (s === 0 ? -1 : 1) * (halfZ + off) : along * (halfZ + 10);
    out.push({ x, z, scale: 0.9 + r() * 0.6 });
  }
  return out;
}

function pointLight(scene: THREE.Scene, hex: number, intensity: number, dist: number, x: number, y: number, z: number): THREE.PointLight {
  const l = new THREE.PointLight(hex, intensity, dist, 1.6);
  l.position.set(x, y, z);
  scene.add(l);
  return l;
}

/** An inventory item lying in the world. The host hands it out; `key` marks it as taken for everyone. */
function addItemPickup(scene: THREE.Scene, interactables: InteractableItem[], key: string, item: ItemId, x: number, y: number, z: number): THREE.Group {
  const mesh = buildPickup(item, ITEMS[item].css);
  mesh.position.set(x, y, z);
  scene.add(mesh);
  interactables.push({
    id: key,
    x,
    y: y + 0.5,
    z,
    radius: 2.3,
    kind: 'instant',
    pickup: item,
    mesh,
    getPrompt: (flags, me) => (flags[key] ? null : canTake(me.inv, item) ? `[E] Ambil ${ITEMS[item].name}` : `[Terkunci — Tas penuh, jatuhkan item dengan G]`)
  });
  return mesh;
}

function addSharedPickups(
  scene: THREE.Scene,
  physics: PhysicsWorld,
  interactables: InteractableItem[],
  logs: { id: number; x: number; y: number; z: number }[],
  batteries: { key: string; x: number; y: number; z: number }[],
  cratePos: [number, number, number]
): THREE.Object3D[] {
  const PickupsToHide: { flag: string; mesh: THREE.Object3D }[] = [];

  for (const l of logs) {
    const mesh = makeLogTabletProp();
    mesh.position.set(l.x, l.y, l.z);
    scene.add(mesh);
    interactables.push({
      id: `log_${l.id}`,
      x: l.x,
      y: l.y + 0.8,
      z: l.z,
      radius: 2.3,
      kind: 'instant',
      logId: l.id,
      mesh,
      getPrompt: (flags) => (flags[`log_${l.id}_read`] ? '[E] Baca Ulang Arsip UGM' : `[E] Ambil Dokumen Arsip #0${l.id}`)
    });
  }

  for (const b of batteries) PickupsToHide.push({ flag: b.key, mesh: addItemPickup(scene, interactables, b.key, 'battery', b.x, b.y, b.z) });

  const crate = makeCrateProp();
  crate.position.set(cratePos[0], cratePos[1], cratePos[2]);
  crate.name = 'supply_crate';
  scene.add(crate);
  physics.addBox(cratePos[0], cratePos[2], 1.35, 0.85, 0.8);
  interactables.push({
    id: 'supply_crate',
    x: cratePos[0],
    y: cratePos[1] + 0.5,
    z: cratePos[2],
    radius: 2.5,
    kind: 'hold',
    holdSeconds: 1.1,
    mesh: crate,
    getPrompt: (f) => (f.supply_crate ? null : '[Tahan E] Bongkar peti darurat')
  });

  return PickupsToHide.map((p) => {
    p.mesh.userData.hideFlag = p.flag;
    return p.mesh;
  });
}

export function buildStageWorld(
  stageIndex: number,
  scene: THREE.Scene,
  physics: PhysicsWorld,
  playerCount: number,
  atmosphere: Atmosphere
): BuiltStage {
  physics.clear();

  const built =
    stageIndex === 1
      ? buildStage1GSP(scene, physics, playerCount)
      : stageIndex === 2
        ? buildStage2Lembah(scene, physics, playerCount)
        : stageIndex === 3
          ? buildStage3MIPA(scene, physics, playerCount, atmosphere)
          : stageIndex === 4
            ? buildStage4Tugu(scene, physics, playerCount)
            : buildStage5Finale(scene, physics, playerCount);

  (ITEM_SPAWNS[stageIndex] ?? []).forEach(([item, x, z], i) => {
    addItemPickup(scene, built.interactables, `item_s${stageIndex}_${i}`, item, x, physics.getGroundInfo(x, z).y, z);
  });

  const pickups = built.interactables.filter((it) => it.pickup);
  const lid = scene.getObjectByName('supply_crate')?.userData.lid as THREE.Object3D | undefined;
  const stageVisuals = built.updateVisuals;
  built.updateVisuals = (timeSec, dt, flags, charge) => {
    stageVisuals(timeSec, dt, flags, charge);
    for (const p of pickups) {
      p.mesh.visible = !flags[p.id];
      if (p.mesh.visible) animatePickup(p.mesh, timeSec);
    }
    if (lid) lid.rotation.x += ((flags.supply_crate ? -1.9 : 0) - lid.rotation.x) * Math.min(1, dt * 6);
  };
  return built;
}

// ============================================================================
// STAGE 1: KAWAH LAPANGAN GSP & BALAIRUNG UGM
// ============================================================================
function buildStage1GSP(scene: THREE.Scene, physics: PhysicsWorld, playerCount: number): BuiltStage {
  physics.defaultSurface = 'dirt';
  setBounds(physics, 52, 74);

  // Lapangan GSP: ash-dusted lawn crossed by the old boulevard
  addGround(scene, createSurfaceMaterial({ texture: 'ashGround', tile: 5 }), 420, 420);
  const paving = createSurfaceMaterial({ texture: 'paving', tile: 3.2 });
  addGround(scene, paving, 9, 62, 0, 0.02, 18.5);
  addGround(scene, paving, 40, 7, 23, 0.018, 12);
  addGround(scene, paving, 7, 50, -22.5, 0.018, -28);
  addGround(scene, paving, 38, 7, -7, 0.022, -39.5);
  scene.add(buildCampusFence(52, 74), buildSkyline(52, 74));
  scene.add(buildGrove(treeBelt(52, 74, 46, 21), { tint: 0xe0b888, foliage: 0.7, seed: 4, shadows: false }));
  const onPath = (x: number, z: number) =>
    (Math.abs(x) < 5 && z > -13 && z < 50) || (x > 2 && Math.abs(z - 12) < 4) || Math.hypot(x, z - 22) < 11 || (Math.abs(x) < 20 && z < -11 && z > -74) || Math.abs(x + 22.5) < 4;
  scene.add(buildGrass(2600, 51, 73, (x, z) => !onPath(x, z), 0xe6cf9c));
  const lamps = new Builder();
  for (const [lx, lz, lit] of [[-6, 4, 1], [6, 4, 0], [-6, 40, 0], [6, 40, 1], [24, 8, 0], [38, 8, 1], [-18.6, -34, 1]] as const) addStreetLamp(lamps, lx, lz, lit === 1, lit ? 0 : 0.05);
  scene.add(lamps.build());
  pointLight(scene, 0xffb067, 14, 13, -6, 4, 4);
  pointLight(scene, 0xffb067, 14, 13, 38, 4, 8);

  // Central Portal Crater
  const portal = buildPortalRig();
  portal.group.position.set(0, 0, 22);
  scene.add(portal.group);
  physics.addBox(0, 22, 3.6, 3.6, 4);

  const crater = buildCrater(7.2, 17, (x, z) => !(Math.abs(x) < 5.4 && z > 2) && Math.hypot(x, z) > 5.2 && !(x > 2 && z > 0));
  crater.position.set(0, 0.025, 22);
  scene.add(crater);
  pointLight(scene, 0x6fd0e6, 22, 16, 0, 3.4, 22);

  // GSP Building (-24 Z) + Stairs Ramp & Porch Floor
  const gsp = buildGSPBuilding();
  gsp.position.set(0, 0, -24);
  scene.add(gsp);
  // Solid Hall behind porch
  physics.addBox(0, -26.5, 32, 13, 10);
  // Walkable stairs & porch (y = 0 -> 2.0)
  physics.addFloor({ minX: -7, maxX: 7, minZ: -13.5, maxZ: -9.5, yStart: 2.0, yEnd: 0, rampAxis: 'z', surface: 'concrete' });
  physics.addFloor({ minX: -19, maxX: 19, minZ: -20, maxZ: -13.5, yStart: 2.0, yEnd: 2.0, surface: 'concrete' });
  physics.addBox(0, -24, 38, 21, 2);

  // Balairung Colonnade (-56 Z)
  const balairung = buildBalairungColonnade();
  balairung.position.set(0, 0, -56);
  scene.add(balairung);
  physics.addBox(0, -72, 34, 2, 8);
  physics.addBox(-13, -56, 2.2, 26, 7);
  physics.addBox(13, -56, 2.2, 26, 7);

  // Scattered campus trees along edges
  const trees = [[-28, 10], [-32, -10], [28, 24], [32, -18], [-26, 42], [24, 46]];
  scene.add(buildGrove(trees.map(([x, z]) => ({ x, z, scale: 1.25 })), { tint: 0xe8c08c, foliage: 0.85, seed: 2 }));
  for (const [tx, tz] of trees) physics.addBox(tx, tz, 1.2, 1.2, 5);

  // Warm light still burning inside the two landmark halls
  pointLight(scene, 0xffa04e, 26, 18, -6, 5, -17.2);
  pointLight(scene, 0xffa04e, 30, 20, 0, 4.6, -67);

  // East Gate to Lembah UGM (+46, 0, 12)
  const gate = new Builder();
  gate.box(0.5, 4.2, 7.2, MAT.darkMetal());
  for (let k = -3; k <= 3; k++) gate.box(0.66, 4.3, 0.16, MAT.metal(), 0, 0, k * 1.1);
  for (const y of [-1.9, 0, 1.9]) gate.box(0.7, 0.2, 7.3, MAT.metal(), 0, y, 0);
  gate.box(0.72, 0.5, 7.1, MAT.hazard(), 0, -1.4, 0);
  const gateMesh = gate.build();
  gateMesh.position.set(46, 2.25, 12);
  const gateFrame = new Builder();
  for (const z of [7.6, 16.4]) {
    gateFrame.box(1.5, 6.4, 1.3, MAT.plaster(), 46, 3.2, z);
    gateFrame.box(1.8, 0.6, 1.6, MAT.stone(), 46, 0.3, z);
    gateFrame.hip(2.4, 2.2, 0.3, 0.2, 1.3, MAT.genteng(), 46, 6.4, z);
  }
  gateFrame.box(1.2, 1.5, 7.6, MAT.plaster(), 46, 5.35, 12);
  gateFrame.box(1.4, 0.24, 7.8, MAT.batik(), 46, 6.2, 12);
  for (const s of [-1, 1]) {
    for (let k = 0; k < 9; k++) {
      const z = 12 + s * (7.8 + k * 1.05);
      gateFrame.box(0.6, 2.8, 1.02, MAT.plaster(), 46.2, 1.4, z);
      gateFrame.box(0.8, 0.16, 1.06, MAT.stone(), 46.2, 2.85, z);
    }
  }
  scene.add(gateFrame.build());
  const gateSign = buildSign('LEMBAH UGM', 'Jalur timur, zona hutan biologi', 5.2, 1.1);
  gateSign.position.set(45.32, 5.35, 12);
  gateSign.rotation.y = -Math.PI / 2;
  scene.add(gateMesh, gateSign);

  const interactables: InteractableItem[] = [];

  // 1. Core Housing Pickup on GSP Steps
  const coreBuild = new Builder();
  coreBuild.add(new THREE.TorusGeometry(0.42, 0.06, 10, 32), MAT.metal());
  coreBuild.add(new THREE.TorusGeometry(0.42, 0.045, 10, 32), MAT.darkMetal(), 0, 0, 0, { ry: Math.PI / 2 });
  for (const y of [-0.42, 0.42]) coreBuild.cyl(0.13, 0.13, 0.12, MAT.metal(), 0, y, 0);
  const coreMesh = coreBuild.build();
  coreMesh.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 1), createGlowMaterial(0x7fe4f0, 3)));
  coreMesh.position.set(0, 1.3, -11.5);
  scene.add(coreMesh);
  interactables.push({
    id: 'core_pickup',
    x: 0,
    y: 1.3,
    z: -11.5,
    radius: 2.6,
    kind: 'instant',
    isObjectiveTarget: true,
    mesh: coreMesh,
    getPrompt: (f) => (f.coreTaken ? null : '[E] Ambil Rangka Inti Portal yang Terpental')
  });

  // 2. Install Core at Portal Crater
  const portalConsole = makeConsoleProp(0x7fc4e6);
  portalConsole.group.position.set(0, 0, 26.2);
  scene.add(portalConsole.group);
  interactables.push({
    id: 'portal_mount',
    x: 0,
    y: 1.1,
    z: 26.2,
    radius: 2.8,
    kind: 'hold',
    holdSeconds: 2.5,
    fastRole: 'engineer',
    isObjectiveTarget: true,
    mesh: portalConsole.group,
    getPrompt: (f) => {
      if (!f.coreTaken) return '[Terkunci] Cari Rangka Inti di Tangga GSP Dulu';
      if (!f.coreInstalled) return '[Tahan E] Pasang Rangka Inti Portal';
      return null;
    }
  });

  // 3. Three Emergency Capacitors
  const capLocations: [string, string, number, number, number][] = [
    ['cap_1', 'Kapasitor Serambi GSP', -11, 2.0, -16],
    ['cap_2', 'Kapasitor Pilar Balairung', -9.5, 0, -56],
    ['cap_3', 'Kapasitor Pos Jaga Timur', 34, 0, 14]
  ];
  const capBulbs: { key: string; mat: THREE.MeshBasicMaterial }[] = [];
  for (const [id, label, cx, cy, cz] of capLocations) {
    const c = makeCapacitorProp(0xff5038);
    c.group.position.set(cx, cy, cz);
    scene.add(c.group);
    capBulbs.push({ key: id, mat: c.bulbMat });
    interactables.push({
      id,
      x: cx,
      y: cy + 1.0,
      z: cz,
      radius: 2.6,
      kind: 'hold',
      holdSeconds: 2.8,
      fastRole: 'engineer',
      isObjectiveTarget: true,
      mesh: c.group,
      getPrompt: (f) => {
        if (!f.coreInstalled) return null;
        return f[id] ? null : `[Tahan E] Nyalakan ${label}`;
      }
    });
  }

  // 4. Dual Co-op Sync Consoles (Balairung Altar & GSP Crater)
  const syncA = makeConsoleProp(0xffb347);
  syncA.group.position.set(0, 0, -64);
  const syncB = makeConsoleProp(0xffb347);
  syncB.group.position.set(4.2, 0, 24);
  scene.add(syncA.group, syncB.group);

  interactables.push(
    {
      id: 'sync_a',
      x: 0,
      y: 1,
      z: -64,
      radius: 2.6,
      kind: 'instant',
      isObjectiveTarget: true,
      mesh: syncA.group,
      getPrompt: (f) => {
        if (!(f.cap_1 && f.cap_2 && f.cap_3) || f.radarSynced) return null;
        return '[E] Kunci Sinyal Frekuensi Balairung (1/2)';
      }
    },
    {
      id: 'sync_b',
      x: 4.2,
      y: 1,
      z: 24,
      radius: 2.6,
      kind: 'instant',
      isObjectiveTarget: true,
      mesh: syncB.group,
      getPrompt: (f) => {
        if (!(f.cap_1 && f.cap_2 && f.cap_3) || f.radarSynced) return null;
        return '[E] Kunci Sinyal Frekuensi Kawah GSP (2/2)';
      }
    }
  );

  // 5. East Exit Gate Trigger
  interactables.push({
    id: 'exit_stage_1',
    x: 44.5,
    y: 1.5,
    z: 12,
    radius: 3.4,
    kind: 'instant',
    isObjectiveTarget: true,
    mesh: gateMesh,
    getPrompt: (f) => (f.radarSynced ? '[E] Masuk ke Hutan Lembah UGM (Stage 2) >>' : '[Gerbang Terkunci — Sinkronkan Radar Portal]')
  });

  const hideables = addSharedPickups(
    scene,
    physics,
    interactables,
    [
      { id: 1, x: 5.5, y: 0, z: -8.5 },
      { id: 2, x: 9.5, y: 0, z: -50 }
    ],
    [
      { key: 'bat_s1_1', x: 12, y: 2.0, z: -16 },
      { key: 'bat_s1_2', x: -20, y: 0, z: 26 }
    ],
    [-4.5, 0, 25]
  );

  const initialMonsters: HostMonster[] = [
    createHostMonster('echo_1', 'echo', [[-6, -44], [-6, -62], [6, -62], [6, -44]]),
    createHostMonster('echo_2', 'echo', [[16, 4], [28, 12], [18, 22]]),
    createHostMonster('echo_3', 'echo', [[-18, -4], [-8, -10], [-18, -18]])
  ];

  return {
    stageIndex: 1,
    ambientBright: () => false,
    spawnPoints: [[-2, 0, 32], [2, 0, 32], [-4, 0, 34], [4, 0, 34], [0, 0, 35]],
    interactables,
    initialMonsters,
    updateVisuals(timeSec, _dt, flags) {
      coreMesh.visible = !flags.coreTaken;
      coreMesh.rotation.y = timeSec * 2.2;
      portal.update(timeSec, flags.coreInstalled ? 1 : 0, flags.radarSynced ? 35 : 0);
      for (const b of capBulbs) {
        b.mat.color.setHex(flags[b.key] ? 0x9be08a : 0xff5038);
      }
      gateMesh.position.y += ((flags.radarSynced ? 6.9 : 2.25) - gateMesh.position.y) * Math.min(1, _dt * 1.6);
      for (const h of hideables) {
        h.visible = !flags[h.userData.hideFlag as string];
      }
    },
    updateHostLogic(dt, _timeSec, flags) {
      // Handle Sync Window timer
      if (typeof flags.syncTimerA === 'number' && flags.syncTimerA > 0) {
        flags.syncTimerA = Math.max(0, (flags.syncTimerA as number) - dt);
      }
      if (typeof flags.syncTimerB === 'number' && flags.syncTimerB > 0) {
        flags.syncTimerB = Math.max(0, (flags.syncTimerB as number) - dt);
      }

      let objective = 'Ambil Rangka Inti Portal di tangga depan Gedung GSP';
      let sub = 'Hati-hati dengan siluet Time-Echoes biru: jangan sentuh atau sorot terlalu lama!';
      let alert = '';

      if (flags.coreTaken && !flags.coreInstalled) {
        objective = 'Pasang Rangka Inti kembali ke mesin Portal di tengah Kawah GSP';
      } else if (flags.coreInstalled && !(flags.cap_1 && flags.cap_2 && flags.cap_3)) {
        const count = (flags.cap_1 ? 1 : 0) + (flags.cap_2 ? 1 : 0) + (flags.cap_3 ? 1 : 0);
        objective = `Nyalakan 3 Kapasitor Darurat Kampus (${count}/3)`;
        sub = 'Lokasi: Serambi Atas GSP, Lorong Pilar Balairung, dan Pos Jaga Timur.';
      } else if (flags.coreInstalled && !flags.radarSynced) {
        const windowSec = playerCount >= 2 ? 9 : 18;
        objective = `Sinkronkan Konsol Balairung & Konsol Kawah dalam selisih < ${windowSec} detik!`;
        const tA = Number(flags.syncTimerA || 0);
        const tB = Number(flags.syncTimerB || 0);
        if (tA > 0 || tB > 0) {
          alert = `Sinyal terkunci ${Math.max(tA, tB).toFixed(1)} dtk lagi. Tekan konsol kedua!`;
        }
      } else if (flags.radarSynced) {
        objective = 'Gerbang Timur Terbuka! Berkumpul & masuk ke Hutan Lembah UGM >>';
        sub = 'Radar mendeteksi 3 komponen: Lembah Biologi, Basement MIPA, dan Tugu Jogja.';
      }

      return { objective, subObjective: sub, alertBanner: alert, stormTimer: 0, portalCharge: 0 };
    },
    onInteract(id, player, _val, flags, _monsters, helpers) {
      if (id.startsWith('log_')) {
        const lid = Number(id.replace('log_', ''));
        flags[`${id}_read`] = true;
        helpers.collectLog(lid);
        return;
      }
      if (id === 'core_pickup' && !flags.coreTaken) {
        flags.coreTaken = true;
        flags.carrier = player.id;
        helpers.emitFx('puzzle_ok', [0, 1.3, -11.5]);
        helpers.broadcastRadio(player.name, 'Rangka Inti ditemukan! Ayo kembali ke kawah GSP.');
      } else if (id === 'portal_mount' && flags.coreTaken && !flags.coreInstalled) {
        flags.coreInstalled = true;
        helpers.emitFx('puzzle_ok', [0, 1.5, 22]);
        helpers.broadcastRadio('SISTEM', 'Inti terpasang. Daya kritis: aktifkan 3 Kapasitor Darurat!', true);
      } else if ((id === 'cap_1' || id === 'cap_2' || id === 'cap_3') && flags.coreInstalled && !flags[id]) {
        flags[id] = true;
        helpers.emitFx('weld', [player.x, player.y + 1, player.z]);
        const count = (flags.cap_1 ? 1 : 0) + (flags.cap_2 ? 1 : 0) + (flags.cap_3 ? 1 : 0);
        helpers.broadcastRadio(player.name, `Kapasitor menyala (${count}/3)!`);
      } else if (id === 'sync_a' && flags.cap_1 && flags.cap_2 && flags.cap_3 && !flags.radarSynced) {
        const win = playerCount >= 2 ? 9 : 18;
        flags.syncTimerA = win;
        if (Number(flags.syncTimerB || 0) > 0) {
          flags.radarSynced = true;
          helpers.emitFx('puzzle_ok', [0, 2, 0]);
          helpers.broadcastRadio('SISTEM', 'Sinkronisasi Radar Berhasil! Gerbang Timur Lembah terbuka.', true);
        } else {
          helpers.broadcastRadio(player.name, `Konsol Balairung dikunci! Cepat tekan Konsol Kawah dalam ${win} detik!`);
        }
      } else if (id === 'sync_b' && flags.cap_1 && flags.cap_2 && flags.cap_3 && !flags.radarSynced) {
        const win = playerCount >= 2 ? 9 : 18;
        flags.syncTimerB = win;
        if (Number(flags.syncTimerA || 0) > 0) {
          flags.radarSynced = true;
          helpers.emitFx('puzzle_ok', [0, 2, 22]);
          helpers.broadcastRadio('SISTEM', 'Sinkronisasi Radar Berhasil! Gerbang Timur Lembah terbuka.', true);
        } else {
          helpers.broadcastRadio(player.name, `Konsol Kawah dikunci! Cepat tekan Konsol Balairung dalam ${win} detik!`);
        }
      } else if (id === 'exit_stage_1' && flags.radarSynced) {
        helpers.advanceToStage(2);
      }
    }
  };
}

// ============================================================================
// STAGE 2: HUTAN SPORA LEMBAH UGM & RUMAH KACA BIOLOGI
// ============================================================================
function buildStage2Lembah(scene: THREE.Scene, physics: PhysicsWorld, playerCount: number): BuiltStage {
  physics.defaultSurface = 'dirt';
  setBounds(physics, 54, 54);

  // West Forest Bank (-54..-9) & East Biology Bank (+9..+54) separated by Ravine (-9..+9)
  const floorMat = createSurfaceMaterial({ texture: 'forestFloor', tile: 4 });
  const cliffMat = createSurfaceMaterial({ texture: 'bark', tile: 5, color: 0xa89a88 });
  const land = new Builder();
  const r = rng(77);
  for (const s of [-1, 1]) {
    land.box(150, 1, 260, floorMat, s * 84.2, -0.5, 0);
    // Eroded cliff face
    for (let z = -70; z < 70; z += 2.6) {
      const k = r();
      land.add(roughen(new THREE.DodecahedronGeometry(1.9 + k * 0.9, 1), 0.1, z), cliffMat, s * (10.7 + k * 0.5), -3.1 - k * 0.8, z, { ry: k * 6, s: [0.75, 1.15, 1] });
      if (r() > 0.5) land.add(roughen(new THREE.DodecahedronGeometry(0.5 + r() * 0.8, 1), 0.14, z), cliffMat, s * (6.5 + r() * 2.5), -6, z + r() * 2);
    }
  }
  scene.add(land.build());

  // Kali Code tributary, glowing faintly with spores
  const river = new THREE.Mesh(
    new THREE.PlaneGeometry(22, 160),
    createSurfaceMaterial({ color: 0x16343a, roughness: 0.08, metalness: 0.35, emissive: 0x0d4a4a, emissiveIntensity: 0.5, weather: 0 })
  );
  river.rotation.x = -Math.PI / 2;
  river.position.y = -6;
  scene.add(river);
  for (const z of [-22, 6, 30]) pointLight(scene, 0x4fc2b4, 26, 18, 0, -3.6, z);

  // Ravine Blocking Colliders (except across Suspension Bridge z = -2.2..+2.2!)
  physics.addBox(0, -28, 17.5, 51, 8, -4, { blocksSight: false });
  physics.addBox(0, 28, 17.5, 51, 8, -4, { blocksSight: false });

  // Suspension Bridge across Ravine (x = -9.5..+9.5, z = -2..+2)
  scene.add(buildRopeBridge(9.4, 3.8));
  physics.addFloor({ minX: -9.8, maxX: 9.8, minZ: -2.1, maxZ: 2.1, yStart: 0, yEnd: 0, surface: 'metal' });

  const signPost = new Builder();
  for (const z of [-5.4, -2.7]) signPost.cyl(0.07, 0.08, 2.5, MAT.wood(), -10.6, 1.25, z, {}, 8);
  scene.add(signPost.build());
  const signLembah = buildSign('JEMBATAN LEMBAH', 'Jangan berlari. Zona akustik.', 3.2, 0.85, { bg: '#28402f' }, 0.5);
  signLembah.position.set(-10.68, 2.0, -4.05);
  signLembah.rotation.y = -Math.PI / 2;
  scene.add(signLembah);

  // Dense Mutated Forest Trees
  const treeCoords: [number, number][] = [
    [-38, -22], [-26, -30], [-18, -15], [-34, 14], [-20, 26], [-42, 32],
    [16, 24], [26, 36], [42, 22], [18, -32], [44, -28]
  ];
  scene.add(buildGrove(treeCoords.map(([x, z]) => ({ x, z, scale: 1.45 })), { tint: 0x9fc09a, foliage: 1.1, seed: 6 }));
  for (const [tx, tz] of treeCoords) physics.addBox(tx, tz, 1.3, 1.3, 5);
  scene.add(buildGrove(treeBelt(54, 54, 80, 9, 2, 22).filter((t) => Math.abs(t.x) > 14), { tint: 0x7f9f8a, foliage: 0.9, seed: 8, shadows: false }));
  const inGreenhouse = (x: number, z: number) => Math.hypot(x - 30, z + 6) < 10;
  scene.add(buildGrass(3000, 53, 53, (x, z) => Math.abs(x) > 11.5 && !inGreenhouse(x, z) && !(Math.abs(z) < 1.8 && x < 0), 0x9cc48a, 0.7));

  // Bioluminescent fungi colonising the roots
  const capMat = createGlowMaterial(0x66d9c4, 1.7);
  const stemMat = createSurfaceMaterial({ color: 0xb8c4b0, weather: 0 });
  const fungi = new Builder();
  for (const [tx, tz] of treeCoords) {
    for (let i = 0; i < 7; i++) {
      const a = r() * Math.PI * 2;
      const d = 0.8 + r() * 1.1;
      const h = 0.1 + r() * 0.26;
      const fx = tx + Math.cos(a) * d;
      const fz = tz + Math.sin(a) * d;
      fungi.cyl(0.018, 0.028, h, stemMat, fx, h / 2, fz, {}, 6);
      fungi.add(new THREE.SphereGeometry(0.05 + h * 0.3, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), capMat, fx, h - 0.01, fz, { s: [1, 0.7, 1] });
    }
  }
  scene.add(fungi.build());

  // Biology Greenhouse Main Dome (+30, 0, -6)
  const greenhouse = buildGreenhouse();
  greenhouse.position.set(30, 0, -6);
  scene.add(greenhouse);
  pointLight(scene, 0xa8f0b8, 34, 17, 30, 4.6, -6);
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.5) / 6) * Math.PI * 2;
    physics.addBox(30 + Math.cos(a) * 6.9, -6 + Math.sin(a) * 6.9, 1.9, 1.9, 0.6);
  }

  // Toxic spore haze: soft drifting puffs rather than a solid shell
  const sporeCloud = new THREE.Group();
  const puffCanvas = document.createElement('canvas');
  puffCanvas.width = puffCanvas.height = 128;
  const pctx = puffCanvas.getContext('2d')!;
  const grad = pctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255,255,255,0.55)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  pctx.fillStyle = grad;
  pctx.fillRect(0, 0, 128, 128);
  const puffMat = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(puffCanvas), color: 0x8fbf4a, transparent: true, opacity: 0.34, depthWrite: false });
  for (let i = 0; i < 30; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 7.6;
    const s = new THREE.Sprite(puffMat);
    s.position.set(Math.cos(a) * d, 0.6 + r() * 2.2, Math.sin(a) * d);
    s.scale.setScalar(3.2 + r() * 2.6);
    s.userData.phase = r() * 6.28;
    s.userData.y = s.position.y;
    sporeCloud.add(s);
  }
  sporeCloud.position.set(30, 0, -6);
  scene.add(sporeCloud);

  // Clue Whiteboard inside Greenhouse Annex (+23, 0, 14)
  const board = buildSign('FORMULA CRYO-COOLANT', '1 Sian   →   2 Sulfur   →   3 Ungu', 4.4, 1.5, { bg: '#23342e', fg: '#eef2e4', accent: '#f0c879' }, 0.55);
  board.position.set(24, 1.95, 14);
  board.rotation.y = Math.PI;
  const boardStand = new Builder();
  for (const x of [22.1, 25.9]) {
    boardStand.box(0.09, 2.9, 0.09, MAT.wood(), x, 1.42, 14.1);
    boardStand.limb([x, 1.9, 14.12], [x, 0, 15], 0.035, 0.035, MAT.wood(), 6);
  }
  scene.add(board, boardStand.build());
  const boardBack = board.clone();
  boardBack.rotation.y = 0;
  boardBack.position.z = 14.12;
  scene.add(boardBack);

  const interactables: InteractableItem[] = [];

  // 1. Exterior Ventilation Fan Switch (+28, 0, -20)
  const fanSwitch = makeCapacitorProp(0xffb347);
  fanSwitch.group.position.set(28, 0, -20);
  scene.add(fanSwitch.group);
  interactables.push({
    id: 'vent_fan',
    x: 28,
    y: 1.0,
    z: -20,
    radius: 2.7,
    kind: 'hold',
    holdSeconds: 3.0,
    fastRole: 'engineer',
    isObjectiveTarget: true,
    mesh: fanSwitch.group,
    getPrompt: (f) => (f.ventOn ? null : '[Tahan E] Nyalakan Kipas Ekstraktor Spora rumah kaca (berisik!)')
  });

  // 2. Bio-Coolant Synthesis Console inside Dome (+30, 0, -6)
  const synthConsole = makeConsoleProp(0x22c55e);
  synthConsole.group.position.set(30, 0, -6);
  scene.add(synthConsole.group);
  interactables.push({
    id: 'bio_synth',
    x: 30,
    y: 1.1,
    z: -6,
    radius: 2.7,
    kind: 'modal',
    modalType: 'reagent',
    isObjectiveTarget: true,
    mesh: synthConsole.group,
    getPrompt: (f) => (f.coolantReady ? null : '[E] Meja Sintesis Isotop Cryo Bio-Coolant')
  });

  // 3. Exit Hatch to MIPA Underground Tunnel (+45, 0, 0)
  const portalFrame = new Builder();
  const conc = MAT.darkConcrete();
  for (const s of [-1, 1]) portalFrame.box(5, 4.6, 1.2, conc, 48.4, 2.3, s * 2.7);
  portalFrame.box(5.4, 1.2, 6.9, conc, 48.4, 5.0, 0);
  portalFrame.box(0.4, 0.3, 7.1, MAT.batik(), 45.75, 5.5, 0);
  for (const s of [-1, 1]) portalFrame.box(6, 2.2, 5, conc, 48.8, 1.1, s * 5.7, { rx: s * 0.12 });
  scene.add(portalFrame.build());
  const hatchBuild = new Builder();
  hatchBuild.box(0.5, 4.2, 4.2, MAT.metal(), 0, 0.2, 0);
  hatchBuild.box(0.6, 0.5, 4.2, MAT.hazard(), 0, -1.2, 0);
  hatchBuild.add(new THREE.TorusGeometry(0.42, 0.05, 8, 28), MAT.iron(), -0.36, 0, 0, { ry: Math.PI / 2 });
  for (let i = 0; i < 3; i++) hatchBuild.box(0.06, 0.82, 0.06, MAT.iron(), -0.36, 0, 0, { rx: (i * Math.PI) / 3 });
  const hatch = hatchBuild.build();
  hatch.position.set(47, 1.8, 0);
  scene.add(hatch);
  const hatchSign = buildSign('TEROWONGAN SEKIP', 'Menuju basement Teknik & FMIPA', 4.6, 0.9);
  hatchSign.position.set(45.62, 4.85, 0);
  hatchSign.rotation.y = -Math.PI / 2;
  scene.add(hatchSign);
  pointLight(scene, 0xffb067, 16, 12, 44.4, 4.2, 0);

  interactables.push({
    id: 'exit_stage_2',
    x: 45,
    y: 1.5,
    z: 0,
    radius: 3.2,
    kind: 'instant',
    isObjectiveTarget: true,
    mesh: hatch,
    getPrompt: (f) => (f.coolantReady ? '[E] Turun ke Labirin Basement Teknik/MIPA (Stage 3) >>' : '[Terkunci — Ambil Cryo Bio-Coolant Dulu]')
  });

  const hideables = addSharedPickups(
    scene,
    physics,
    interactables,
    [
      { id: 3, x: -14, y: 0, z: 4.5 },
      { id: 4, x: 24, y: 0, z: 12.5 }
    ],
    [
      { key: 'bat_s2_1', x: -24, y: 0, z: -12 },
      { key: 'bat_s2_2', x: 36, y: 0, z: 16 }
    ],
    [-42, 0, 4]
  );

  // Siren Lembah patrolling the Eastern Biology woods & near bridge!
  const initialMonsters: HostMonster[] = [
    createHostMonster('siren_1', 'siren', [
      [18, -14],
      [16, 12],
      [34, 16],
      [38, -16]
    ])
  ];
  if (playerCount >= 4) {
    initialMonsters.push(createHostMonster('siren_2', 'siren', [[-24, -22], [-18, 18], [-34, 16]]));
  }

  return {
    stageIndex: 2,
    ambientBright: () => false,
    spawnPoints: [[-45, 0, -2], [-45, 0, 2], [-47, 0, 0], [-43, 0, -3], [-43, 0, 3]],
    interactables,
    initialMonsters,
    updateVisuals(timeSec, _dt, flags) {
      for (const p of sporeCloud.children) p.position.y = p.userData.y + Math.sin(timeSec * 0.5 + p.userData.phase) * 0.35;
      const clear = Boolean(flags.ventOn) || Number(flags.sporeNeutralTimer || 0) > 0;
      sporeCloud.visible = !clear;
      fanSwitch.bulbMat.color.setHex(flags.ventOn ? 0x9be08a : 0xffb347);
      for (const h of hideables) {
        h.visible = !flags[h.userData.hideFlag as string];
      }
    },
    updateHostLogic(dt, _timeSec, flags, players, _monsters, helpers) {
      if (Number(flags.sporeNeutralTimer || 0) > 0) {
        flags.sporeNeutralTimer = Math.max(0, Number(flags.sporeNeutralTimer) - dt);
      }

      // Toxic spore cloud damage inside dome if vent not on and not neutralized
      if (!flags.ventOn && Number(flags.sporeNeutralTimer || 0) <= 0) {
        flags.sporeTick = Number(flags.sporeTick || 0) + dt;
        if (Number(flags.sporeTick) >= 1.0) {
          flags.sporeTick = 0;
          for (const p of players) {
            if (!p.downed && p.role !== 'biochemist' && Math.hypot(p.x - 30, p.z - -6) < 8.3) {
              helpers.damagePlayer(p.id, 6, 0, 5);
            }
          }
        }
      }

      let objective = 'Seberangi Jembatan Lembah dengan mengendap (Ctrl/C) menuju Rumah Kaca Biologi';
      let sub = 'Siren Lembah buta terhadap senter, tetapi langsung mengejar suara lari & mesin!';
      let alert = '';

      if (!flags.ventOn && !flags.coolantReady) {
        objective = 'Nyalakan Kipas Ekstraktor di luar Rumah Kaca, lalu racik Cryo Bio-Coolant';
        sub = 'Petunjuk urutan warna reagen tertulis di papan tulis Kubah Selatan.';
      } else if (!flags.coolantReady) {
        objective = 'Kipas menyala! Racik Cryo Bio-Coolant di konsol tengah Rumah Kaca';
      } else {
        objective = 'Cryo Bio-Coolant didapat! Masuk ke Pintu Terowongan Timur menuju MIPA >>';
        alert = 'Komponen 1 dari 3 aman: Bio-Coolant';
      }

      return { objective, subObjective: sub, alertBanner: alert, stormTimer: 0, portalCharge: 0 };
    },
    onInteract(id, player, value, flags, monsters, helpers) {
      if (id.startsWith('log_')) {
        flags[`${id}_read`] = true;
        helpers.collectLog(Number(id.replace('log_', '')));
        return;
      }
      if (id === 'vent_fan' && !flags.ventOn) {
        flags.ventOn = true;
        helpers.emitFx('weld', [28, 1.2, -20]);
        helpers.broadcastRadio('SISTEM', 'Kipas Ekstraktor aktif! Spora Rumah Kaca bersih—AWAS suara kipas memancing Siren!', true);
        for (const m of monsters) {
          if (m.type === 'siren') {
            m.investigateTarget = [28, -20];
            m.investigateTimer = 8.0;
          }
        }
      } else if (id === 'bio_synth' && !flags.coolantReady) {
        if (value === 'CYAN-SULFUR-VIOLET') {
          flags.coolantReady = true;
          flags.carrier = player.id;
          helpers.emitFx('puzzle_ok', [30, 1.4, -6]);
          helpers.broadcastRadio(player.name, 'Sintesis Cryo Bio-Coolant berhasil! Ayo turun ke terowongan MIPA!');
        } else {
          helpers.damagePlayer(player.id, 10, 5, 10);
          helpers.broadcastRadio('SISTEM', 'Reaksi isotop gagal! Cek urutan warna di papan tulis Kubah Selatan.', true);
        }
      } else if (id === 'exit_stage_2' && flags.coolantReady) {
        helpers.advanceToStage(3);
      }
    }
  };
}

// ============================================================================
// STAGE 3: BASEMENT TEKNIK & FMIPA (CCTV BULKHEADS + QUANTUM STALKER)
// ============================================================================
function buildStage3MIPA(scene: THREE.Scene, physics: PhysicsWorld, playerCount: number, atmosphere: Atmosphere): BuiltStage {
  const hemi = atmosphere.hemi;
  const hemiBase = hemi.intensity;

  physics.defaultSurface = 'concrete';
  setBounds(physics, 42, 42);

  const shell = new Builder();
  const wallMat = createSurfaceMaterial({ texture: 'plaster', tile: 5, color: 0xd6dccf });
  const wainscot = createSurfaceMaterial({ texture: 'labTile', tile: 1.6, color: 0x9fb8a8 });
  const conc = MAT.darkConcrete();
  const iron = MAT.iron();
  const pipe = MAT.metal();
  shell.box(84, 0.2, 84, createSurfaceMaterial({ texture: 'labTile', tile: 3.2, color: 0xd8d6c8 }), 0, -0.1, 0);
  shell.box(84, 0.2, 84, conc, 0, 4.2, 0);
  for (const s of [-1, 1]) {
    shell.box(84, 4.2, 1.5, wallMat, 0, 2.05, s * 42);
    shell.box(1.5, 4.2, 84, wallMat, s * 42, 2.05, 0);
    shell.box(82, 1.2, 0.1, wainscot, 0, 0.6, s * 41.2);
    shell.box(0.1, 1.2, 82, wainscot, s * 41.2, 0.6, 0);
  }
  // Coffered beams, ducts and conduits overhead
  for (let i = -36; i <= 36; i += 8) {
    shell.box(83, 0.42, 0.4, conc, 0, 3.95, i);
    shell.box(0.3, 0.3, 83, conc, i, 4.0, 0);
  }
  for (const [x, rad] of [[-11.4, 0.2], [-11.95, 0.1], [11.5, 0.24], [12.1, 0.09]] as const) {
    shell.cyl(rad, rad, 82, pipe, x, 3.42, 0, { rx: Math.PI / 2 }, 14);
    for (let z = -38; z <= 38; z += 6) shell.cyl(rad + 0.05, rad + 0.05, 0.14, iron, x, 3.42, z, { rx: Math.PI / 2 }, 14);
  }
  shell.box(1.1, 0.55, 40, pipe, -4.8, 3.5, 21);
  shell.box(40, 0.55, 1.1, pipe, 22, 3.5, -11);

  // Interior Maze Walls dividing Central CCTV Hub, West Tech Wing, East Quantum Physics Wing, North Exit
  const wallSpecs: [number, number, number, number][] = [
    // Central CCTV Safe Hub walls (with doorway South z=+8 and windows)
    [-9, 0, 1.4, 16],
    [9, 0, 1.4, 16],
    [0, -8, 18, 1.4],
    // West Corridor dividers (leaving Bulkhead Door A gap at x=-9..19, z=-14)
    [-25, -8, 18, 1.4],
    [-18, 14, 1.4, 22],
    // East Corridor dividers (leaving Bulkhead Door B gap at x=+18, z=14..22)
    [25, 8, 18, 1.4],
    [18, -14, 1.4, 22]
  ];
  for (const [wx, wz, sx, sz] of wallSpecs) {
    shell.box(sx, 4.1, sz, wallMat, wx, 2.05, wz);
    shell.box(sx + 0.08, 1.2, sz + 0.08, wainscot, wx, 0.6, wz);
    shell.box(sx + 0.16, 0.08, sz + 0.16, MAT.darkWood(), wx, 1.24, wz);
    physics.addBox(wx, wz, sx, sz, 4.1);
  }

  // 3 Remotely Controlled Bulkhead Steel Doors (A: West Tech Wing, B: East Quantum Lab, C: North Exit Hall)
  const makeDoor = (w: number, letter: string): THREE.Group => {
    const d = new Builder();
    d.box(w, 3.9, 0.5, MAT.metal());
    for (const s of [-1, 1]) {
      d.box(w, 0.5, 0.6, MAT.hazard(), 0, s * 1.65, 0);
      for (let k = -2; k <= 2; k++) d.rbox(0.22, 2.7, 0.18, 0.04, MAT.darkMetal(), (k * w) / 5.4, 0, s * 0.3);
    }
    const g = d.build();
    for (const s of [0, Math.PI]) {
      const sign = buildSign(`SEKAT ${letter}`, '', 1.7, 0.6, { bg: '#d99a3a', fg: '#241a10', accent: '#241a10' }, 0.35);
      sign.position.set(0, 0.7, s === 0 ? 0.42 : -0.42);
      sign.rotation.y = s;
      g.add(sign);
    }
    return g;
  };
  const doorA = makeDoor(7.2, 'A');
  doorA.position.set(-12.6, 1.95, -8);
  physics.addBox(-12.6, -8, 7.2, 0.9, 4, 0, { id: 'doorA', enabled: true });

  const doorB = makeDoor(7.2, 'B');
  doorB.position.set(12.6, 1.95, 8);
  physics.addBox(12.6, 8, 7.2, 0.9, 4, 0, { id: 'doorB', enabled: true });

  const doorC = makeDoor(8.5, 'C');
  doorC.position.set(0, 1.95, -26);
  physics.addBox(0, -26, 8.5, 0.9, 4, 0, { id: 'doorC', enabled: true });

  scene.add(doorA, doorB, doorC);

  const floating: THREE.Object3D[] = [];
  const dr = rng(31);
  // Gravity-Tilted Floating Desks in East Quantum Physics Lab (+28, -22)
  const deskTop = MAT.wood();
  for (let i = 0; i < 4; i++) {
    const db = new Builder();
    db.rbox(2.2, 0.08, 1.1, 0.03, deskTop);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) db.box(0.05, 0.75, 0.05, iron, sx * 1.0, -0.41, sz * 0.48);
    db.rbox(0.5, 0.36, 0.06, 0.02, MAT.darkMetal(), 0.3, 0.26, -0.2, { rx: -0.1 });
    const desk = db.build();
    desk.position.set(25 + (i % 2) * 5, 1.4 + i * 0.35, -18 - i * 3);
    desk.rotation.set(0.45, i * 0.5, 0.32);
    desk.userData.y = desk.position.y;
    floating.push(desk);
    scene.add(desk);
  }

  // Lab furniture kept flush to walls, clear of the walking lines
  const locker = createSurfaceMaterial({ texture: 'metal', tile: 1.8, color: 0x7f9a98, metalness: 0.4 });
  const lockers = (x: number, z: number, n: number, ry: number) => {
    for (let i = 0; i < n; i++) {
      const o = (i - (n - 1) / 2) * 0.62;
      const px = x + Math.cos(ry) * o;
      const pz = z - Math.sin(ry) * o;
      shell.rbox(0.58, 2.1, 0.5, 0.03, locker, px, 1.05, pz, { ry });
      for (let k = 0; k < 4; k++) shell.box(0.34, 0.025, 0.52, iron, px, 1.62 + k * 0.08, pz, { ry });
    }
  };
  lockers(-40.8, 26, 9, Math.PI / 2);
  lockers(-24, 40.8, 11, 0);
  lockers(24, 40.8, 11, 0);
  lockers(40.8, 24, 9, Math.PI / 2);
  // High-voltage racks (west) and dewars (east)
  const rackLed = createGlowMaterial(0xffa04a, 2);
  for (let i = 0; i < 6; i++) {
    shell.rbox(1.0, 2.5, 2.0, 0.05, MAT.darkMetal(), -40.5, 1.25, -14 - i * 2.4);
    for (let k = 0; k < 5; k++) shell.box(0.02, 0.05, 0.9, k % 2 ? rackLed : iron, -39.98, 0.6 + k * 0.36, -14 - i * 2.4);
    shell.cyl(0.52, 0.52, 1.9, MAT.metal(), 40.2, 1.05, -13 - i * 2.6, {}, 20);
    shell.sphere(0.52, MAT.metal(), 40.2, 2.0, -13 - i * 2.6, { s: [1, 0.5, 1] });
    shell.tube([[40.2, 2.2, -13 - i * 2.6], [40.2, 3.0, -13 - i * 2.6], [41, 3.3, -13 - i * 2.6]], 0.05, iron, 10);
  }
  // Debris
  for (let i = 0; i < 60; i++) {
    const x = (dr() - 0.5) * 80;
    const z = (dr() - 0.5) * 80;
    shell.add(roughen(new THREE.DodecahedronGeometry(0.05 + dr() * 0.13, 0), 0.2, i), conc, x, 0.03, z, { ry: dr() * 6 });
    if (i % 3 === 0) shell.box(0.3, 0.004, 0.21, createSurfaceMaterial({ color: 0xd9cdb4, weather: 0.4 }), x + 1, 0.008, z, { ry: dr() * 6 });
  }

  // Dead fluorescents that only strike during the 14 s surge, and amber emergency bulkheads
  const tubeMat = createGlowMaterial(0x33383a, 2.2);
  const emergency = createGlowMaterial(0xffa347, 3);
  const surge: THREE.PointLight[] = [];
  for (const [x, z] of [[0, 2], [0, 22], [-26, 4], [26, 2], [-26, -22], [26, -22], [0, -18], [0, -34]]) {
    shell.box(2.6, 0.08, 0.5, iron, x, 3.7, z);
    shell.box(2.4, 0.05, 0.08, tubeMat, x, 3.64, z - 0.12);
    shell.box(2.4, 0.05, 0.08, tubeMat, x, 3.64, z + 0.12);
  }
  for (const [x, z] of [[0, 4], [-26, -2], [26, -6]]) surge.push(pointLight(scene, 0xd8f0ff, 0, 34, x, 3.4, z));
  for (const [x, z, lx, lz] of [[-8.2, 5, -7.2, 5], [8.2, -3, 7.2, -3], [0, 41.1, 0, 39.5], [-41.1, -20, -39, -20], [-41.1, 14, -39, 14], [41.1, -20, 39, -20], [41.1, 14, 39, 14], [0, -8.85, 0, -10]]) {
    shell.sphere(0.13, emergency, x, 2.9, z);
    shell.add(new THREE.TorusGeometry(0.19, 0.03, 6, 20), iron, x, 2.9, z, { ry: Math.abs(x) > 5 ? Math.PI / 2 : 0 });
    pointLight(scene, 0xff9a48, 15, 17, lx, 2.8, lz);
  }
  scene.add(shell.build());

  const signMipa = buildSign('RUANG KONTROL CCTV', 'Kendali pintu sekat A, B, C', 4.8, 1.05);
  signMipa.position.set(0, 2.75, -7.2);
  scene.add(signMipa);

  const interactables: InteractableItem[] = [];

  // 1. Central CCTV Terminal (0, 0, -5.5)
  const cctvDesk = makeConsoleProp(0x9be08a);
  cctvDesk.group.position.set(0, 0, -5.5);
  scene.add(cctvDesk.group);
  interactables.push({
    id: 'cctv_terminal',
    x: 0,
    y: 1.1,
    z: -5.5,
    radius: 2.8,
    kind: 'modal',
    modalType: 'cctv',
    isObjectiveTarget: true,
    mesh: cctvDesk.group,
    getPrompt: () => '[E] Buka Monitor Radar CCTV & Saklar Sekat Pintu A/B/C'
  });

  // 2. Dean's Keycard in West High-Voltage Tech Wing (-30, 0, -24)
  const card = new Builder();
  card.rbox(0.46, 0.3, 0.025, 0.02, createSurfaceMaterial({ color: 0xf1ead8, roughness: 0.4, weather: 0 }));
  card.box(0.46, 0.07, 0.03, createSurfaceMaterial({ color: 0x2f6f8f, weather: 0 }), 0, 0.1, 0);
  const keycardMesh = card.build();
  keycardMesh.add(new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 0.035), createGlowMaterial(0xffc266, 2.6)));
  keycardMesh.position.set(-30, 1.1, -24);
  scene.add(keycardMesh);
  interactables.push({
    id: 'dean_keycard',
    x: -30,
    y: 1.1,
    z: -24,
    radius: 2.6,
    kind: 'instant',
    isObjectiveTarget: true,
    mesh: keycardMesh,
    getPrompt: (f) => (f.hasKeycard ? null : '[E] Ambil Kartu Akses Kepala Lab Kuantum (Sayap Teknik)')
  });

  // 3. Wall Battery Charger in West Corridor (-28, 0, 18)
  const wallCharger = makeCapacitorProp(0x9be08a);
  wallCharger.group.position.set(-28, 0, 18);
  scene.add(wallCharger.group);
  interactables.push({
    id: 'wall_charger',
    x: -28,
    y: 1.1,
    z: 18,
    radius: 2.6,
    kind: 'hold',
    holdSeconds: 3.2,
    mesh: wallCharger.group,
    getPrompt: () => '[Tahan E] Isi Daya Baterai Kostum (+50% — Berdengung)'
  });

  // 4. Superconductor Coil in East Gravity Lab (+30, 0, -24)
  const coil = new Builder();
  const copper = createSurfaceMaterial({ color: 0xc87b4a, roughness: 0.28, metalness: 0.9, weather: 0 });
  coil.add(new THREE.TorusGeometry(0.55, 0.1, 10, 40), MAT.metal());
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    coil.add(new THREE.TorusGeometry(0.13, 0.022, 6, 14), copper, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0, { rx: Math.PI / 2, ry: a, rz: 0 });
  }
  const coilMesh = coil.build();
  coilMesh.add(new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.018, 8, 40), createGlowMaterial(0xc9a2ff, 3)));
  coilMesh.position.set(30, 1.4, -24);
  scene.add(coilMesh);
  interactables.push({
    id: 'superconductor_coil',
    x: 30,
    y: 1.3,
    z: -24,
    radius: 2.8,
    kind: 'hold',
    holdSeconds: 2.8,
    fastRole: 'archivist',
    isObjectiveTarget: true,
    mesh: coilMesh,
    getPrompt: (f) => {
      if (f.coilTaken) return null;
      if (!f.hasKeycard) return '[Terkunci] Butuh Kartu Akses dari Sayap Teknik Barat';
      return '[Tahan E] Cabut Kumparan Superkonduktor (2/3)';
    }
  });

  // 5. North Stairwell Exit to Bunderan UGM (0, 0, -38)
  const ex = new Builder();
  ex.box(3.6, 3.5, 0.3, MAT.metal());
  ex.box(4.4, 0.35, 0.8, MAT.hazard(), 0, 1.85, 0);
  for (const s of [-1, 1]) {
    ex.box(0.35, 3.8, 0.8, MAT.hazard(), s * 2.0, 0, 0);
    ex.rbox(1.0, 0.09, 0.09, 0.03, MAT.iron(), s * 0.8, -0.1, 0.24);
    ex.box(1.1, 0.8, 0.06, MAT.glass(), s * 0.85, 0.85, 0.16);
  }
  ex.box(0.05, 3.5, 0.34, MAT.iron());
  const exitDoor = ex.build();
  const exitSign = buildSign('KELUAR', 'Bunderan UGM', 1.9, 0.6, { bg: '#1f6a4a', fg: '#f4f6ea', accent: '#bfe6a8' }, 1.1);
  exitSign.position.set(0, 1.62, 0.46);
  exitDoor.add(exitSign);
  exitDoor.position.set(0, 1.9, -40.5);
  scene.add(exitDoor);
  interactables.push({
    id: 'exit_stage_3',
    x: 0,
    y: 1.5,
    z: -39,
    radius: 3.2,
    kind: 'instant',
    isObjectiveTarget: true,
    mesh: exitDoor,
    getPrompt: (f) => (f.coilTaken ? '[E] Naik Tangga Darurat ke Bunderan UGM (Stage 4) >>' : '[Terkunci — Ambil Kumparan Superkonduktor Dulu]')
  });

  const hideables = addSharedPickups(
    scene,
    physics,
    interactables,
    [
      { id: 5, x: -6, y: 0, z: 18 },
      { id: 6, x: 4.5, y: 0, z: -4.5 },
      { id: 7, x: 26, y: 0, z: -26 }
    ],
    [
      { key: 'bat_s3_1', x: 6, y: 0, z: 22 },
      { key: 'bat_s3_2', x: 28, y: 0, z: 18 }
    ],
    [0, 0, 26]
  );

  // Quantum Chrono-Stalkers scaled to player count!
  const initialMonsters: HostMonster[] = [
    createHostMonster('stalker_1', 'stalker', [[-24, -18]])
  ];
  if (playerCount >= 3) {
    initialMonsters.push(createHostMonster('stalker_2', 'stalker', [[26, -10]]));
  }
  if (playerCount >= 5) {
    initialMonsters.push(createHostMonster('stalker_3', 'stalker', [[0, -18]]));
  }
  initialMonsters.push(createHostMonster('echo_mipa', 'echo', [[-14, 4], [-14, 24]]));

  return {
    stageIndex: 3,
    ambientBright: (timeSec) => (timeSec % 14) > 12.2, // Emergency neon flicker every 14s!
    spawnPoints: [[-2, 0, 32], [2, 0, 32], [-4, 0, 34], [4, 0, 34], [0, 0, 30]],
    interactables,
    initialMonsters,
    updateVisuals(timeSec, _dt, flags) {
      const flickerOn = (timeSec % 14) > 12.2;
      // Tubes stutter as they strike, then hold
      const strike = flickerOn ? (timeSec % 14 < 12.6 ? (Math.sin(timeSec * 70) > 0 ? 1 : 0.15) : 1) : 0;
      hemi.intensity = hemiBase + strike * 0.9;
      tubeMat.color.setHex(strike > 0.5 ? 0xdcefff : 0x33383a);
      for (const l of surge) l.intensity = strike * 60;
      floating.forEach((d, i) => (d.position.y = d.userData.y + Math.sin(timeSec * 0.6 + i * 1.7) * 0.12));

      const openA = Boolean(flags.doorA_open);
      const openB = Boolean(flags.doorB_open);
      const openC = Boolean(flags.doorC_open);

      const slide = Math.min(1, _dt * 3.5);
      doorA.position.y += ((openA ? 5.75 : 1.95) - doorA.position.y) * slide;
      doorB.position.y += ((openB ? 5.75 : 1.95) - doorB.position.y) * slide;
      doorC.position.y += ((openC ? 5.75 : 1.95) - doorC.position.y) * slide;

      physics.setColliderEnabled('doorA', !openA);
      physics.setColliderEnabled('doorB', !openB);
      physics.setColliderEnabled('doorC', !openC);

      keycardMesh.visible = !flags.hasKeycard;
      keycardMesh.rotation.y = timeSec * 2.5;
      coilMesh.visible = !flags.coilTaken;
      coilMesh.rotation.y = timeSec * 3.0;

      for (const h of hideables) {
        h.visible = !flags[h.userData.hideFlag as string];
      }
    },
    updateHostLogic(_dt, _timeSec, flags) {
      physics.setColliderEnabled('doorA', !flags.doorA_open);
      physics.setColliderEnabled('doorB', !flags.doorB_open);
      physics.setColliderEnabled('doorC', !flags.doorC_open);

      let objective = 'Gunakan Terminal Ruang CCTV (tengah) untuk membuka Sekat A menuju Sayap Teknik';
      let sub = 'PENTING: Sorot & tatap Chrono-Stalker agar membeku menjadi batu!';
      let alert = '';

      if (flags.doorA_open && !flags.hasKeycard) {
        objective = 'Ambil Kartu Akses Kepala Lab di ujung Sayap Teknik Barat';
      } else if (flags.hasKeycard && !flags.coilTaken) {
        objective = 'Buka Sekat B dari Ruang CCTV, lalu ambil Kumparan Superkonduktor di Lab Fisika Timur!';
      } else if (flags.coilTaken) {
        objective = 'Buka Sekat C (Utara) dan mundur bersama menyorot Stalker menuju Tangga Keluar >>';
        alert = 'Semua sekat terbuka. Jangan lepas pandangan dari Stalker!';
      }

      return { objective, subObjective: sub, alertBanner: alert, stormTimer: 0, portalCharge: 0 };
    },
    onInteract(id, player, value, flags, _monsters, helpers) {
      if (id.startsWith('log_')) {
        flags[`${id}_read`] = true;
        helpers.collectLog(Number(id.replace('log_', '')));
        return;
      }
      if (id === 'wall_charger') {
        helpers.giveBattery(player.id, 50);
        helpers.emitFx('weld', [-28, 1.2, 18]);
        return;
      }
      if (id === 'cctv_terminal' && typeof value === 'string') {
        if (value === 'TOGGLE_A' || value === 'TOGGLE_B' || value === 'TOGGLE_C') {
          const key = value === 'TOGGLE_A' ? 'doorA_open' : value === 'TOGGLE_B' ? 'doorB_open' : 'doorC_open';
          flags[key] = !flags[key];
          const label = value.replace('TOGGLE_', 'SEKAT ');
          helpers.broadcastRadio(player.name, `${label} ${flags[key] ? 'DIBUKA' : 'DIKUNCI'} dari Ruang CCTV!`);
        }
      } else if (id === 'dean_keycard' && !flags.hasKeycard) {
        flags.hasKeycard = true;
        flags.carrier = player.id;
        helpers.emitFx('puzzle_ok', [-30, 1.2, -24]);
        helpers.broadcastRadio(player.name, 'Kartu Akses Kepala Lab didapat! Buka Sekat B ke Lab Kuantum Timur!');
      } else if (id === 'superconductor_coil' && flags.hasKeycard && !flags.coilTaken) {
        flags.coilTaken = true;
        flags.carrier = player.id;
        flags.doorA_open = true;
        flags.doorB_open = true;
        flags.doorC_open = true;
        helpers.emitFx('puzzle_ok', [30, 1.4, -24]);
        helpers.broadcastRadio('SISTEM', 'Kumparan Superkonduktor dicabut! Pintu Darurat Sekat C Utara terbuka!', true);
      } else if (id === 'exit_stage_3' && flags.coilTaken) {
        helpers.advanceToStage(4);
      }
    }
  };
}

// ============================================================================
// STAGE 4: BUNDERAN UGM -> JEMBATAN WAKTU -> TUGU PAL PUTIH JOGJA
// ============================================================================
function buildStage4Tugu(scene: THREE.Scene, physics: PhysicsWorld, playerCount: number): BuiltStage {
  physics.defaultSurface = 'concrete';
  setBounds(physics, 26, 86);

  // North & South Road Halves separated by River Chasm (z = +2..+14)
  const road = new Builder();
  const asphalt = createSurfaceMaterial({ texture: 'asphalt', tile: 5 });
  const pavement = createSurfaceMaterial({ texture: 'paving', tile: 2.6 });
  const kerb = MAT.stone();
  const paint = createSurfaceMaterial({ texture: 'plaster', tile: 2, color: 0xf0e6d0 });
  const cliff = MAT.darkConcrete();
  const r = rng(404);
  for (const [z0, z1] of [[14, 110], [-150, 2]]) {
    const len = z1 - z0;
    const mid = (z0 + z1) / 2;
    road.box(30, 3, len, asphalt, 0, -1.5, mid);
    for (const s of [-1, 1]) {
      road.box(60, 3, len, pavement, s * 45, -1.4, mid);
      road.box(0.3, 0.16, len, kerb, s * 15, 0.06, mid);
    }
    for (let z = z0 + 3; z < z1 - 3; z += 5.5) {
      if (r() > 0.88) continue;
      road.box(0.2, 0.012, 2.8, paint, 0, 0.005, z);
      for (const s of [-1, 1]) road.box(0.14, 0.012, 2.8, paint, s * 7.2, 0.005, z);
    }
  }
  // Zebra crossing before the Tugu
  for (let x = -12; x <= 12; x += 1.4) road.box(0.7, 0.012, 3.2, paint, x, 0.006, -47);
  // Torn edges and rebar at the chasm
  for (let i = 0; i < 70; i++) {
    const north = i % 2 === 0;
    const x = (r() - 0.5) * 56;
    const z = north ? 2.2 + r() * 0.5 : 13.8 - r() * 0.5;
    if (Math.abs(x) < 3.6) continue;
    road.add(roughen(new THREE.DodecahedronGeometry(0.5 + r() * 0.9, 1), 0.14, i), cliff, x, -0.75 - r() * 1.6, z);
    if (i % 4 === 0) road.limb([x, -0.4, z], [x + r() - 0.5, -0.1 + r() * 0.4, z + (north ? 1.2 : -1.2)], 0.02, 0.02, MAT.iron(), 5);
  }
  scene.add(road.build());
  const rift = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 12.6),
    createSurfaceMaterial({ color: 0x1a1430, roughness: 0.06, metalness: 0.4, emissive: 0x5a2a7a, emissiveIntensity: 0.8, weather: 0 })
  );
  rift.rotation.x = -Math.PI / 2;
  rift.position.set(0, -2.9, 8);
  scene.add(rift);
  for (const x of [-14, 0, 14]) pointLight(scene, 0xb476ff, 26, 15, x, -1.2, 8);

  // Jalan Mangkubumi: shophouses, lamps and cables lead the eye to the Tugu
  scene.add(buildShophouses(-26.2, 15, 86, 1, 5), buildShophouses(-26.2, -100, 1, 1, 9));
  scene.add(buildShophouses(26.2, 15, 86, -1, 14), buildShophouses(26.2, -100, 1, -1, 23));
  scene.add(buildPowerLines(-18.5, [80, 60, 40, 18, -6, -26, -46]));
  const street = new Builder();
  const lampSpots: [number, number, boolean][] = [];
  for (let z = 72; z > -84; z -= 13) {
    if (z > 0 && z < 16) continue;
    lampSpots.push([-15.8, z, r() > 0.35], [15.8, z - 6, r() > 0.35]);
  }
  for (const [x, z, lit] of lampSpots) addStreetLamp(street, x, z, lit, r() > 0.85 ? 0.08 : 0);
  scene.add(street.build());
  lampSpots.filter((l) => l[2]).filter((_, i) => i % 2 === 0).slice(0, 7).forEach(([x, z]) => pointLight(scene, 0xffb067, 22, 16, x - Math.sign(x) * 0.6, 3.9, z));
  scene.add(buildGrove([[-20.5, 66], [20.5, 48], [-20.5, 28], [20.5, -8], [-20.5, -18], [20.5, -38], [-20.5, -70], [20.5, -72]].map(([x, z]) => ({ x, z, scale: 0.9 })), { tint: 0xb89ab0, foliage: 0.75, seed: 12 }));

  // Chasm blockers on left & right; center gap (-3.5..+3.5) has toggleable Time-Shift Bridge collider!
  physics.addBox(-15, 8, 22, 12, 8, -3, { blocksSight: false });
  physics.addBox(15, 8, 22, 12, 8, -3, { blocksSight: false });
  physics.addBox(0, 8, 8, 12, 8, -3, { id: 'chasm_blocker', enabled: true, blocksSight: false });

  // Time-Shift 2041 Hologram Bridge Mesh
  const holoBridge = new THREE.Group();
  const hb = new Builder();
  hb.box(7.2, 0.3, 12.6, MAT.concrete());
  for (const s of [-1, 1]) {
    hb.box(0.4, 0.9, 12.6, MAT.stone(), s * 3.5, 0.6, 0);
    hb.box(0.6, 0.12, 12.6, MAT.stone(), s * 3.5, 1.1, 0);
  }
  holoBridge.add(hb.build());
  const bridgeGlow = createGlowMaterial(0x8fdcf0, 2.4);
  for (const s of [-1, 1]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 12.6), bridgeGlow);
    strip.position.set(s * 3.24, 0.22, 0);
    holoBridge.add(strip);
  }
  holoBridge.position.set(0, -0.14, 8);
  scene.add(holoBridge);

  // Cracked Bunderan UGM Arch at Start (z = +72)
  const arch = new Builder();
  for (let i = 0; i < 15; i++) {
    if (i === 10) continue;
    const a = ((i + 0.5) / 15) * Math.PI;
    arch.rbox(1.34, 1.5, 1.6, 0.06, MAT.stone(), Math.cos(a) * 6.5, 0.2 + Math.sin(a) * 6.5, 72, { rz: a + (i === 9 ? 0.09 : 0) });
  }
  for (const s of [-1, 1]) {
    arch.box(2.4, 0.7, 2.4, MAT.stone(), s * 6.5, 0.35, 72);
  }
  arch.rbox(1.3, 1.4, 1.5, 0.06, MAT.stone(), -3.9, 0.55, 69.6, { rz: 0.4, ry: 0.7 });
  for (const x of [-2.4, 2.4]) arch.limb([x, 4.5, 72.1], [x, 6.0, 72.1], 0.02, 0.02, MAT.iron(), 6);
  scene.add(arch.build());
  const bunderanSign = buildSign('BUNDERAN UGM', 'Menuju poros Tugu Yogyakarta', 5.6, 1.15);
  bunderanSign.position.set(0, 4.0, 72.1);
  scene.add(bunderanSign);

  // Ruined TransJogja Buses & Concrete Shelters (COVER ZONES against 30s Chrono-Wave!)
  const busSpecs: [number, number][] = [
    [-7, 52],
    [7, 30],
    [-8, -14],
    [8, -34]
  ];
  const shelterMat = createGlowMaterial(0x9be08a, 1.7, { transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  for (const [bx, bz] of busSpecs) {
    const bus = buildBus(bx * 3 + bz);
    bus.position.set(bx, 0, bz);
    scene.add(bus);
    // Solid bus wall + sheltered CoverZone right behind/beside the bus!
    physics.addBox(bx, bz, 3.6, 8.2, 3);
    physics.addCover(bx, bz, 8.8, 12.2);

    const shelterRing = new THREE.Mesh(new THREE.RingGeometry(4.95, 5.12, 96), shelterMat);
    shelterRing.scale.set(0.84, 1.16, 1);
    shelterRing.rotation.x = -Math.PI / 2;
    shelterRing.position.set(bx, 0.05, bz);
    scene.add(shelterRing);
  }

  // Iconic Tugu Pal Putih Monument at North Center (0, 0, -60)
  const tugu = buildTuguJogja();
  tugu.group.position.set(0, 0, -60);
  scene.add(tugu.group);
  physics.addBox(0, -60, 4.2, 4.2, 9);
  physics.addCover(0, -55, 7, 5);

  pointLight(scene, 0xffb050, 60, 26, 0, 10.6, -57.5);
  for (const [x, z] of [[-4.5, -55.5], [4.5, -55.5]]) pointLight(scene, 0xffc98a, 26, 14, x, 0.8, z);

  const interactables: InteractableItem[] = [];

  // 1. Two Tachyon Bridge Time-Shift Valves (-6, 16) & (+6, 16)
  const valveW = makeCapacitorProp(0x7fd8e6);
  valveW.group.position.set(-6.5, 0, 16.5);
  const valveE = makeCapacitorProp(0x7fd8e6);
  valveE.group.position.set(6.5, 0, 16.5);
  scene.add(valveW.group, valveE.group);

  interactables.push(
    {
      id: 'valve_w',
      x: -6.5,
      y: 1,
      z: 16.5,
      radius: 2.7,
      kind: 'hold',
      holdSeconds: 2.0,
      fastRole: 'engineer',
      isObjectiveTarget: true,
      mesh: valveW.group,
      getPrompt: (f) => (f.valveW ? null : '[Tahan E] Putar Katup Jangkar Waktu Barat (1/2)')
    },
    {
      id: 'valve_e',
      x: 6.5,
      y: 1,
      z: 16.5,
      radius: 2.7,
      kind: 'hold',
      holdSeconds: 2.0,
      fastRole: 'engineer',
      isObjectiveTarget: true,
      mesh: valveE.group,
      getPrompt: (f) => (f.valveE ? null : '[Tahan E] Putar Katup Jangkar Waktu Timur (2/2)')
    }
  );

  // 2. Four Cardinal Filosofis Locks around Tugu Jogja (0, -60)
  const locks: [string, string, number, number][] = [
    ['tugu_n', 'Poros Utara (Merapi)', 0, -66.5],
    ['tugu_s', 'Poros Selatan (Keraton)', 0, -53.5],
    ['tugu_e', 'Poros Timur', 6.5, -60],
    ['tugu_w', 'Poros Barat', -6.5, -60]
  ];
  const lockMats: { key: string; mat: THREE.MeshBasicMaterial }[] = [];
  for (const [id, name, lx, lz] of locks) {
    const p = makePylonProp();
    p.group.scale.setScalar(0.65);
    p.group.position.set(lx, 0, lz);
    scene.add(p.group);
    lockMats.push({ key: id, mat: p.coreMat });
    interactables.push({
      id,
      x: lx,
      y: 1.2,
      z: lz,
      radius: 2.6,
      kind: 'hold',
      holdSeconds: 1.8,
      fastRole: 'archivist',
      isObjectiveTarget: true,
      mesh: p.group,
      getPrompt: (f) => (f[id] ? null : `[Tahan E] Selaraskan Segel ${name}`)
    });
  }

  // 3. Extract Volcanic Crystal & Jump into Rift Shortcut back to GSP (0, 0, -75)
  const riftConsole = makeConsoleProp(0xf59e0b);
  riftConsole.group.position.set(0, 0, -73);
  scene.add(riftConsole.group);
  interactables.push({
    id: 'take_crystal_and_rift',
    x: 0,
    y: 1.2,
    z: -73,
    radius: 3.4,
    kind: 'hold',
    holdSeconds: 2.5,
    isObjectiveTarget: true,
    mesh: riftConsole.group,
    getPrompt: (f) => {
      const all4 = f.tugu_n && f.tugu_s && f.tugu_e && f.tugu_w;
      if (!all4) return '[Terkunci — Selaraskan Ke-4 Segel Mata Angin Tugu Dulu]';
      return '[Tahan E] Cabut Volcanic Crystal & Lompat ke Retakan GSP (Finale) >>';
    }
  });

  const hideables = addSharedPickups(
    scene,
    physics,
    interactables,
    [
      { id: 8, x: -3.5, y: 0, z: 68 },
      { id: 9, x: 4.0, y: 0, z: 22 },
      { id: 10, x: 3.8, y: 0, z: -56 }
    ],
    [
      { key: 'bat_s4_1', x: -6, y: 0, z: 46 },
      { key: 'bat_s4_2', x: 7, y: 0, z: -28 }
    ],
    [4.5, 0, 75]
  );

  const initialMonsters: HostMonster[] = [
    createHostMonster('echo_tugu_1', 'echo', [[-4, 40], [5, 40]]),
    createHostMonster('hound_1', 'hound', [[-10, -24]])
  ];
  if (playerCount >= 3) {
    initialMonsters.push(createHostMonster('hound_2', 'hound', [[10, -40]]));
  }

  return {
    stageIndex: 4,
    ambientBright: () => false,
    spawnPoints: [[-2, 0, 78], [2, 0, 78], [-4, 0, 80], [4, 0, 80], [0, 0, 76]],
    interactables,
    initialMonsters,
    updateVisuals(timeSec, _dt, flags) {
      const bridgeUp = Boolean(flags.valveW && flags.valveE);
      holoBridge.visible = bridgeUp;
      physics.setColliderEnabled('chasm_blocker', !bridgeUp);

      tugu.floatingSpire.position.y = 12.7 + Math.sin(timeSec * 2.2) * 0.45;
      tugu.floatingSpire.rotation.y = timeSec * 0.8;
      tugu.crystal.rotation.y = -timeSec * 2.5;
      tugu.crystal.rotation.x = timeSec * 1.4;

      for (const l of lockMats) {
        l.mat.color.setHex(flags[l.key] ? 0x9be08a : 0xf59e0b);
      }
      for (const h of hideables) {
        h.visible = !flags[h.userData.hideFlag as string];
      }
    },
    updateHostLogic(dt, _timeSec, flags, players, monsters, helpers) {
      const bridgeUp = Boolean(flags.valveW && flags.valveE);
      physics.setColliderEnabled('chasm_blocker', !bridgeUp);

      // 26-second Chrono-Wave Storm Cycle from Tugu Jogja!
      const prevTimer = Number(flags.stormClock ?? 24);
      let nextTimer = prevTimer - dt;

      if (prevTimer > 5.0 && nextTimer <= 5.0) {
        helpers.emitFx('storm_horn', [0, 10, -60]);
      }

      if (nextTimer <= 0) {
        nextTimer = 26.0;
        helpers.emitFx('storm_hit', [0, 4, 0]);
        for (const p of players) {
          if (!p.downed && !physics.isInCover(p.x, p.z)) {
            helpers.damagePlayer(p.id, 26, 8, 22);
          }
        }
        // Spawn a fresh Void Hound from the storm if fewer than 2 exist
        const houndCount = monsters.filter((m) => m.type === 'hound').length;
        if (houndCount < Math.min(3, playerCount)) {
          monsters.push(createHostMonster(`hound_${Date.now()}`, 'hound', [[(Math.random() - 0.5) * 20, -45]]));
        }
      }
      flags.stormClock = nextTimer;

      let alert = '';
      if (nextTimer <= 5.5) {
        alert = `Badai waktu datang dalam ${nextTimer.toFixed(1)} dtk. Masuk ke lingkaran hijau di dekat bus!`;
      }

      let objective = 'Maju dari Bunderan UGM & putar 2 Katup Jangkar Waktu di bibir jembatan putus';
      let sub = 'Berlindung di lingkaran hijau dekat bangkai Bus TransJogja setiap kali sirene badai berbunyi!';

      if (bridgeUp) {
        const cnt = (flags.tugu_n ? 1 : 0) + (flags.tugu_s ? 1 : 0) + (flags.tugu_e ? 1 : 0) + (flags.tugu_w ? 1 : 0);
        if (cnt < 4) {
          objective = `Seberangi Jembatan Waktu 2041 & selaraskan 4 Segel Mata Angin Tugu Jogja (${cnt}/4)`;
          sub = 'Sorotkan senter fokus bersama-sama untuk membakar Void Hound yang mengejar!';
        } else {
          objective = 'Segel Tugu terbuka! Ambil Volcanic Crystal di konsol utara Tugu & kembali ke GSP >>';
        }
      }

      return { objective, subObjective: sub, alertBanner: alert, stormTimer: nextTimer, portalCharge: 0 };
    },
    onInteract(id, player, _val, flags, _monsters, helpers) {
      if (id.startsWith('log_')) {
        flags[`${id}_read`] = true;
        helpers.collectLog(Number(id.replace('log_', '')));
        return;
      }
      if ((id === 'valve_w' || id === 'valve_e') && !flags[id]) {
        const key = id === 'valve_w' ? 'valveW' : 'valveE';
        flags[key] = true;
        helpers.emitFx('puzzle_ok', [player.x, 1, player.z]);
        if (flags.valveW && flags.valveE) {
          helpers.broadcastRadio('SISTEM', 'Jembatan tahun 2041 termaterialisasi! Cepat seberangi ke arah Tugu Jogja!', true);
        } else {
          helpers.broadcastRadio(player.name, 'Satu katup waktu terbuka! Putar katup di sisi satunya!');
        }
      } else if (id.startsWith('tugu_') && !flags[id]) {
        flags[id] = true;
        helpers.emitFx('puzzle_ok', [player.x, 1.5, player.z]);
        const cnt = (flags.tugu_n ? 1 : 0) + (flags.tugu_s ? 1 : 0) + (flags.tugu_e ? 1 : 0) + (flags.tugu_w ? 1 : 0);
        helpers.broadcastRadio(player.name, `Segel Poros Tugu aktif (${cnt}/4)!`);
      } else if (id === 'take_crystal_and_rift' && flags.tugu_n && flags.tugu_s && flags.tugu_e && flags.tugu_w) {
        helpers.advanceToStage(5);
      }
    }
  };
}

// ============================================================================
// STAGE 5: FINALE — PENGEPUNGAN BADAI MERAPI DI LAPANGAN GSP
// ============================================================================
function buildStage5Finale(scene: THREE.Scene, physics: PhysicsWorld, playerCount: number): BuiltStage {
  physics.defaultSurface = 'concrete';
  setBounds(physics, 48, 52);

  addGround(scene, createSurfaceMaterial({ texture: 'ashGround', tile: 5, color: 0xc8b8b0 }), 420, 420);
  const plaza = createSurfaceMaterial({ texture: 'paving', tile: 3.2, color: 0xd8ccc6 });
  addGround(scene, plaza, 42, 34, 0, 0.02, 6);
  scene.add(buildCampusFence(48, 52), buildSkyline(48, 52, 8));
  scene.add(buildGrove(treeBelt(48, 52, 40, 33), { foliage: 0, seed: 5, shadows: false }));
  scene.add(buildGrass(900, 47, 51, (x, z) => !(Math.abs(x) < 22 && z > -22 && z < 24), 0xb89a80));
  const crater = buildCrater(8.6, 91, (x, z) => Math.abs(x) > 3 && !(z > 3 && Math.abs(x) < 6), 0xff5a1e);
  crater.position.set(0, 0.03, 4);
  scene.add(crater);
  const lamps = new Builder();
  for (const [lx, lz, lit] of [[-20, -10, 1], [20, -10, 0], [-20, 22, 0], [20, 22, 1]] as const) addStreetLamp(lamps, lx, lz, lit === 1, lit ? 0 : 0.07);
  scene.add(lamps.build());
  pointLight(scene, 0xffb067, 18, 15, -19.4, 4, -10);
  pointLight(scene, 0xffb067, 18, 15, 19.4, 4, 22);
  const portalLight = pointLight(scene, 0x6fd0e6, 24, 22, 0, 4, 4);

  // GSP Silhouette North (-30 Z)
  const gsp = buildGSPBuilding();
  gsp.position.set(0, 0, -32);
  scene.add(gsp);
  physics.addBox(0, -34.5, 32, 13, 10);
  physics.addFloor({ minX: -7, maxX: 7, minZ: -21.5, maxZ: -17.5, yStart: 2.0, yEnd: 0, rampAxis: 'z', surface: 'concrete' });
  physics.addFloor({ minX: -19, maxX: 19, minZ: -28, maxZ: -21.5, yStart: 2.0, yEnd: 2.0, surface: 'concrete' });
  physics.addBox(0, -32, 38, 21, 2);

  // Central Portal Rig at (0, 0, 4) + Giant Sky Beam
  const portal = buildPortalRig();
  portal.group.position.set(0, 0, 4);
  scene.add(portal.group);
  physics.addBox(0, 4, 3.6, 3.6, 4);

  const skyBeamMat = new THREE.ShaderMaterial({
    uniforms: { uOpacity: { value: 0 }, uTime: atmosUniforms.uTime, uColor: { value: new THREE.Color(0x8fe4f4) } },
    vertexShader: `varying vec2 vUv; varying float vF;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz)));
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `varying vec2 vUv; varying float vF; uniform float uOpacity, uTime; uniform vec3 uColor;
      void main() {
        float s = 0.75 + 0.25 * sin(vUv.y * 60.0 - uTime * 9.0 + sin(vUv.x * 25.0));
        float a = vF * vF * s * uOpacity * smoothstep(1.0, 0.55, vUv.y) * smoothstep(0.0, 0.05, vUv.y);
        gl_FragColor = vec4(uColor * 2.4 * a, a);
      }`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending
  });
  const skyBeam = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 1.7, 90, 32, 1, true), skyBeamMat);
  skyBeam.position.set(0, 48, 4);
  scene.add(skyBeam);

  const interactables: InteractableItem[] = [];

  // 1. Main Portal Core Console (Install 3 Components -> Later Final Ending Choice!)
  const mainConsole = makeConsoleProp(0xfacc15);
  mainConsole.group.position.set(0, 0, 8.8);
  scene.add(mainConsole.group);

  interactables.push(
    {
      id: 'install_all_3',
      x: 0,
      y: 1.1,
      z: 8.8,
      radius: 3.0,
      kind: 'hold',
      holdSeconds: 2.8,
      fastRole: 'engineer',
      isObjectiveTarget: true,
      mesh: mainConsole.group,
      getPrompt: (f) => (f.siegeStarted ? null : '[Tahan E] Pasang Ke-3 Komponen & Mulai Pengisian Portal 2345!')
    },
    {
      id: 'final_decision_console',
      x: 0,
      y: 1.1,
      z: 8.8,
      radius: 3.2,
      kind: 'modal',
      modalType: 'ending',
      isObjectiveTarget: true,
      mesh: mainConsole.group,
      getPrompt: (f) => (Number(f.portalCharge || 0) >= 100 ? '[E] Tentukan keputusan akhir di terminal portal' : null)
    }
  );

  // 2. Three Stabilization Pylons around GSP Crater
  const pylonCoords: [string, string, number, number][] = [
    ['pylon_a', 'Pilon Alpha (Barat)', -17, 4],
    ['pylon_b', 'Pilon Beta (Timur)', 17, 4],
    ['pylon_c', 'Pilon Gamma (Selatan)', 0, 24]
  ];
  const pylonHandles: { faultKey: string; mat: THREE.MeshBasicMaterial }[] = [];
  for (const [id, label, px, pz] of pylonCoords) {
    const py = makePylonProp();
    py.group.position.set(px, 0, pz);
    scene.add(py.group);
    physics.addBox(px, pz, 1.3, 1.3, 3);
    const faultKey = `${id}_fault`;
    pylonHandles.push({ faultKey, mat: py.coreMat });

    interactables.push({
      id,
      x: px,
      y: 1.4,
      z: pz,
      radius: 2.9,
      kind: 'hold',
      holdSeconds: 2.4,
      fastRole: 'engineer',
      isObjectiveTarget: true,
      mesh: py.group,
      getPrompt: (f) => (f[faultKey] ? `[Tahan E] Perbaiki Korsleting ${label}!` : null)
    });
  }

  // Wall Charger & Batteries for Siege Survival
  const siegeCharger = makeCapacitorProp(0x9be08a);
  siegeCharger.group.position.set(0, 0, -17);
  scene.add(siegeCharger.group);
  interactables.push({
    id: 'siege_charger',
    x: 0,
    y: 1.1,
    z: -17,
    radius: 2.8,
    kind: 'hold',
    holdSeconds: 2.5,
    mesh: siegeCharger.group,
    getPrompt: () => '[Tahan E] Stasiun Pengisi Daya Darurat GSP (+60% Baterai)'
  });

  const hideables = addSharedPickups(
    scene,
    physics,
    interactables,
    [],
    [
      { key: 'bat_s5_1', x: -12, y: 0, z: 16 },
      { key: 'bat_s5_2', x: 12, y: 0, z: 16 }
    ],
    [-4.5, 0, 11]
  );

  // Combined Anomaly Siege Threats!
  const initialMonsters: HostMonster[] = [
    createHostMonster('stalker_fin', 'stalker', [[-28, -14]]),
    createHostMonster('siren_fin', 'siren', [[28, -12], [26, 24], [-26, 24]])
  ];

  return {
    stageIndex: 5,
    ambientBright: (_t, flags) => Number(flags.portalCharge || 0) >= 100,
    spawnPoints: [[-2, 0, 14], [2, 0, 14], [-4, 0, 15], [4, 0, 15], [0, 0, 16]],
    interactables,
    initialMonsters,
    updateVisuals(timeSec, _dt, flags, portalCharge) {
      const installed = flags.siegeStarted ? 3 : 0;
      portal.update(timeSec, installed, portalCharge);
      skyBeamMat.uniforms.uOpacity.value = flags.siegeStarted ? 0.3 + (portalCharge / 100) * 0.7 : 0;
      portalLight.intensity = 24 + portalCharge * 0.8;
      for (const ph of pylonHandles) {
        ph.mat.color.setHex(flags[ph.faultKey] ? 0xff5038 : flags.siegeStarted ? 0x9be08a : 0x64748b);
      }
      for (const h of hideables) {
        h.visible = !flags[h.userData.hideFlag as string];
      }
    },
    updateHostLogic(dt, _timeSec, flags, _players, monsters, helpers) {
      let charge = Number(flags.portalCharge || 0);
      let alert = '';

      if (flags.siegeStarted && charge < 100) {
        const faults =
          (flags.pylon_a_fault ? 1 : 0) + (flags.pylon_b_fault ? 1 : 0) + (flags.pylon_c_fault ? 1 : 0);
        const activePylons = 3 - faults;
        // Full 3 pylons charges 100% in ~68 seconds — intense, action-packed finale!
        charge = Math.min(100, charge + activePylons * 0.52 * dt);
        flags.portalCharge = charge;

        flags.faultClock = Number(flags.faultClock ?? 14) - dt;
        if (Number(flags.faultClock) <= 0 && charge < 96) {
          flags.faultClock = 17;
          const choices = ['pylon_a_fault', 'pylon_b_fault', 'pylon_c_fault'].filter((k) => !flags[k]);
          if (choices.length > 0) {
            const pick = choices[Math.floor(Math.random() * choices.length)];
            flags[pick] = true;
            helpers.broadcastRadio('SISTEM', 'PERINGATAN: Salah satu Pilon Penstabil mengalami korsleting takion!', true);
          }
          // Spawn a Void Hound wave
          if (monsters.filter((m) => m.type === 'hound').length < 2) {
            monsters.push(createHostMonster(`hound_fin_${Date.now()}`, 'hound', [[0, 38]]));
          }
        }

        if (faults > 0) {
          alert = `${faults} pilon korslet. Perbaiki yang menyala merah supaya pengisian tidak melambat!`;
        }
      } else if (charge >= 100) {
        alert = 'Daya portal 100%. Buka konsol tengah dan tentukan nasib kalian!';
      }

      const objective = !flags.siegeStarted
        ? 'Pasang ke-3 Komponen Inti ke Konsol Portal di tengah Lapangan GSP'
        : charge < 100
        ? `Pertahankan 3 Pilon Penstabil sampai Daya Portal 100% (${Math.floor(charge)}%)`
        : 'PORTAL SIAP (100%)! Buka Konsol Portal Tengah untuk Keputusan Akhir!';

      const sub = !flags.siegeStarted
        ? 'Siapkan baterai penuh di Stasiun Charger utara sebelum memulai pengepungan!'
        : 'Jaga satu orang menyorot Chrono-Stalker sementara rekan lain memperbaiki Pilon merah!';

      return { objective, subObjective: sub, alertBanner: alert, stormTimer: 0, portalCharge: charge };
    },
    onInteract(id, player, value, flags, _monsters, helpers) {
      if (id === 'siege_charger') {
        helpers.giveBattery(player.id, 60);
        helpers.emitFx('weld', [0, 1.2, -17]);
        return;
      }
      if (id === 'install_all_3' && !flags.siegeStarted) {
        flags.siegeStarted = true;
        flags.portalCharge = 2;
        flags.faultClock = 12;
        helpers.emitFx('puzzle_ok', [0, 2, 4]);
        helpers.broadcastRadio('SISTEM', 'Ke-3 komponen aktif! Gemuruh portal memancing seluruh anomali kampus—BERTAHAN!', true);
      } else if ((id === 'pylon_a' || id === 'pylon_b' || id === 'pylon_c') && flags[`${id}_fault`]) {
        flags[`${id}_fault`] = false;
        helpers.emitFx('weld', [player.x, 1.5, player.z]);
        helpers.broadcastRadio(player.name, `${id.toUpperCase()} berhasil diperbaiki!`);
      } else if (id === 'final_decision_console' && Number(flags.portalCharge || 0) >= 100) {
        if (value === 'ENDING_A') helpers.triggerEnding('A');
        else if (value === 'ENDING_B') helpers.triggerEnding('B');
        else if (value === '23450') helpers.triggerEnding('C');
      }
    }
  };
}
