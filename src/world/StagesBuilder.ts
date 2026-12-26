import * as THREE from 'three';
import { PhysicsWorld } from '../core/PhysicsAABB';
import { createHostMonster, HostMonster } from '../entities/MonsterAI';
import { createPS1Material } from '../render/PS1Material';
import {
  buildBalairungColonnade,
  buildGSPBuilding,
  buildMutatedTree,
  buildPortalRig,
  buildTuguJogja
} from '../render/ProceduralPrefabs';
import { getProceduralTexture, makeSignTexture } from '../render/ProceduralTextures';
import {
  BuiltStage,
  InteractableItem,
  makeBatteryCellProp,
  makeCapacitorProp,
  makeConsoleProp,
  makeCrateProp,
  makeLogTabletProp,
  makePylonProp
} from './StageTypes';

function addPerimeterWalls(scene: THREE.Scene, physics: PhysicsWorld, halfX: number, halfZ: number, wallH = 6, color = 0x1e222a): void {
  physics.boundsHalfX = halfX - 1.2;
  physics.boundsHalfZ = halfZ - 1.2;
  const mat = createPS1Material({ map: getProceduralTexture('concrete', 12, 2), color });

  const north = new THREE.Mesh(new THREE.BoxGeometry(halfX * 2, wallH, 1.5), mat);
  north.position.set(0, wallH / 2, -halfZ);
  const south = new THREE.Mesh(new THREE.BoxGeometry(halfX * 2, wallH, 1.5), mat);
  south.position.set(0, wallH / 2, halfZ);
  const west = new THREE.Mesh(new THREE.BoxGeometry(1.5, wallH, halfZ * 2), mat);
  west.position.set(-halfX, wallH / 2, 0);
  const east = new THREE.Mesh(new THREE.BoxGeometry(1.5, wallH, halfZ * 2), mat);
  east.position.set(halfX, wallH / 2, 0);
  scene.add(north, south, west, east);
}

function addSharedPickups(
  scene: THREE.Scene,
  interactables: InteractableItem[],
  logs: { id: number; x: number; y: number; z: number }[],
  batteries: { key: string; x: number; y: number; z: number }[],
  cratePos: [number, number, number],
  playerCount: number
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

  for (const b of batteries) {
    const mesh = makeBatteryCellProp();
    mesh.position.set(b.x, b.y, b.z);
    scene.add(mesh);
    PickupsToHide.push({ flag: b.key, mesh });
    interactables.push({
      id: b.key,
      x: b.x,
      y: b.y + 0.4,
      z: b.z,
      radius: 2.1,
      kind: 'instant',
      mesh,
      getPrompt: (flags) => (flags[b.key] ? null : '[E] Ambil Sel Baterai (+38%)')
    });
  }

  if (playerCount <= 3) {
    const crate = makeCrateProp();
    crate.position.set(cratePos[0], cratePos[1], cratePos[2]);
    scene.add(crate);
    interactables.push({
      id: 'backup_crate',
      x: cratePos[0],
      y: cratePos[1] + 0.5,
      z: cratePos[2],
      radius: 2.5,
      kind: 'modal',
      modalType: 'crate',
      mesh: crate,
      getPrompt: () => '[E] Peti Darurat Tim Kecil (Pilih Backup Tool [R])'
    });
  }

  return PickupsToHide.map((p) => {
    p.mesh.userData.hideFlag = p.flag;
    return p.mesh;
  });
}

export function buildStageWorld(
  stageIndex: number,
  scene: THREE.Scene,
  physics: PhysicsWorld,
  playerCount: number
): BuiltStage {
  physics.clear();

  if (stageIndex === 1) return buildStage1GSP(scene, physics, playerCount);
  if (stageIndex === 2) return buildStage2Lembah(scene, physics, playerCount);
  if (stageIndex === 3) return buildStage3MIPA(scene, physics, playerCount);
  if (stageIndex === 4) return buildStage4Tugu(scene, physics, playerCount);
  return buildStage5Finale(scene, physics, playerCount);
}

// ============================================================================
// STAGE 1: KAWAH LAPANGAN GSP & BALAIRUNG UGM
// ============================================================================
function buildStage1GSP(scene: THREE.Scene, physics: PhysicsWorld, playerCount: number): BuiltStage {
  const fogColor = 0x10131c;
  const fogDensity = 0.036;
  scene.fog = new THREE.FogExp2(fogColor, fogDensity);
  scene.add(new THREE.HemisphereLight(0x2a3248, 0x090a0f, 0.24));

  physics.defaultSurface = 'dirt';
  addPerimeterWalls(scene, physics, 52, 74, 7);

  // Ground Lapangan GSP + Concrete Boulevard
  const field = new THREE.Mesh(
    new THREE.PlaneGeometry(106, 150),
    createPS1Material({ map: getProceduralTexture('concrete', 22, 30), color: 0x3b3e45 })
  );
  field.rotation.x = -Math.PI / 2;
  scene.add(field);

  // Central Portal Crater
  const portal = buildPortalRig();
  portal.group.position.set(0, 0, 22);
  scene.add(portal.group);
  physics.addBox(0, 22, 3.6, 3.6, 4);

  const craterLight = new THREE.PointLight(0x38bdf8, 1.8, 18);
  craterLight.position.set(0, 2.8, 22);
  scene.add(craterLight);

  // GSP Building (-24 Z) + Stairs Ramp & Porch Floor
  const gsp = buildGSPBuilding();
  gsp.position.set(0, 0, -24);
  scene.add(gsp);
  // Solid Hall behind porch
  physics.addBox(0, -26.5, 32, 13, 10);
  // Walkable stairs & porch (y = 0 -> 2.0)
  physics.addFloor({ minX: -7, maxX: 7, minZ: -13.5, maxZ: -9.5, yStart: 2.0, yEnd: 0, rampAxis: 'z', surface: 'concrete' });
  physics.addFloor({ minX: -18, maxX: 18, minZ: -20, maxZ: -13.5, yStart: 2.0, yEnd: 2.0, surface: 'concrete' });

  // Balairung Colonnade (-56 Z)
  const balairung = buildBalairungColonnade();
  balairung.position.set(0, 0, -56);
  scene.add(balairung);
  physics.addBox(0, -72, 34, 2, 8);
  physics.addBox(-13, -56, 2.2, 26, 7);
  physics.addBox(13, -56, 2.2, 26, 7);

  // Scattered campus trees along edges
  for (const [tx, tz] of [[-28, 10], [-32, -10], [28, 24], [32, -18], [-26, 42], [24, 46]]) {
    const t = buildMutatedTree(1.0);
    t.position.set(tx, 0, tz);
    scene.add(t);
    physics.addBox(tx, tz, 1.2, 1.2, 5);
  }

  // East Gate to Lembah UGM (+46, 0, 12)
  const gateGroup = new THREE.Group();
  const gateMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 4.5, 7.5),
    createPS1Material({ map: getProceduralTexture('rustyMetal', 2, 2), color: 0x94a3b8 })
  );
  gateMesh.position.set(46, 2.25, 12);
  const gateSign = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 1.5),
    new THREE.MeshBasicMaterial({ map: makeSignTexture('JALUR TIMUR -> LEMBAH UGM', 'ZONA HUTAN BIOLOGI') })
  );
  gateSign.position.set(45.3, 3.8, 12);
  gateSign.rotation.y = -Math.PI / 2;
  gateGroup.add(gateMesh, gateSign);
  scene.add(gateGroup);

  const interactables: InteractableItem[] = [];

  // 1. Core Housing Pickup on GSP Steps
  const coreMesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.45, 0),
    new THREE.MeshBasicMaterial({ color: 0x38f8e8 })
  );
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
  const portalConsole = makeConsoleProp(0x38bdf8);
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
    const c = makeCapacitorProp(0xff2a4b);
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
  const syncA = makeConsoleProp(0xffb020);
  syncA.group.position.set(0, 0, -64);
  const syncB = makeConsoleProp(0xffb020);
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
    interactables,
    [
      { id: 1, x: 5.5, y: 0, z: -8.5 },
      { id: 2, x: 9.5, y: 0, z: -50 }
    ],
    [
      { key: 'bat_s1_1', x: 12, y: 2.0, z: -16 },
      { key: 'bat_s1_2', x: -20, y: 0, z: 26 }
    ],
    [-4.5, 0, 25],
    playerCount
  );

  const initialMonsters: HostMonster[] = [
    createHostMonster('echo_1', 'echo', [[-6, -44], [-6, -62], [6, -62], [6, -44]]),
    createHostMonster('echo_2', 'echo', [[16, 4], [28, 12], [18, 22]]),
    createHostMonster('echo_3', 'echo', [[-18, -4], [-8, -10], [-18, -18]])
  ];

  return {
    stageIndex: 1,
    fogColor,
    fogDensity,
    ambientBright: () => false,
    spawnPoints: [[-2, 0, 32], [2, 0, 32], [-4, 0, 34], [4, 0, 34], [0, 0, 35]],
    interactables,
    initialMonsters,
    updateVisuals(timeSec, _dt, flags) {
      coreMesh.visible = !flags.coreTaken;
      coreMesh.rotation.y = timeSec * 2.2;
      portal.update(timeSec, flags.coreInstalled ? 1 : 0, flags.radarSynced ? 35 : 0);
      for (const b of capBulbs) {
        b.mat.color.setHex(flags[b.key] ? 0x34f584 : 0xff2a4b);
      }
      gateMesh.position.y = flags.radarSynced ? 6.2 : 2.25;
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
      } else if (!flags.radarSynced) {
        const windowSec = playerCount >= 2 ? 9 : 18;
        objective = `Sinkronkan Konsol Balairung & Konsol Kawah dalam selisih < ${windowSec} detik!`;
        const tA = Number(flags.syncTimerA || 0);
        const tB = Number(flags.syncTimerB || 0);
        if (tA > 0 || tB > 0) {
          alert = `SINYAL SINKRON AKTIF (${Math.max(tA, tB).toFixed(1)}s) — TEKAN KONSOL KEDUA!`;
        }
      } else {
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
      if (id.startsWith('bat_')) {
        if (!flags[id]) {
          flags[id] = true;
          helpers.giveBattery(player.id, 38);
        }
        return;
      }
      if (id === 'core_pickup' && !flags.coreTaken) {
        flags.coreTaken = true;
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
  const fogColor = 0x0b1916;
  const fogDensity = 0.044;
  scene.fog = new THREE.FogExp2(fogColor, fogDensity);
  scene.add(new THREE.HemisphereLight(0x1f4037, 0x060d0b, 0.22));

  physics.defaultSurface = 'dirt';
  addPerimeterWalls(scene, physics, 54, 54, 7, 0x13221d);

  // West Forest Bank (-54..-9) & East Biology Bank (+9..+54) separated by Ravine (-9..+9)
  const bankMat = createPS1Material({ map: getProceduralTexture('bioMoss', 14, 14), color: 0x264035 });
  const westGround = new THREE.Mesh(new THREE.BoxGeometry(45, 4, 108), bankMat);
  westGround.position.set(-31.5, -2, 0);
  const eastGround = new THREE.Mesh(new THREE.BoxGeometry(45, 4, 108), bankMat);
  eastGround.position.set(31.5, -2, 0);
  const ravineBottom = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 108),
    createPS1Material({ color: 0x050807 })
  );
  ravineBottom.rotation.x = -Math.PI / 2;
  ravineBottom.position.y = -6;
  scene.add(westGround, eastGround, ravineBottom);

  // Ravine Blocking Colliders (except across Suspension Bridge z = -2.2..+2.2!)
  physics.addBox(0, -28, 17.5, 51, 8, -4, { blocksSight: false });
  physics.addBox(0, 28, 17.5, 51, 8, -4, { blocksSight: false });

  // Suspension Bridge across Ravine (x = -9.5..+9.5, z = -2..+2)
  const bridgePlanks = new THREE.Mesh(
    new THREE.BoxGeometry(19.5, 0.28, 3.8),
    createPS1Material({ map: getProceduralTexture('woodPlank', 8, 2) })
  );
  bridgePlanks.position.set(0, -0.05, 0);
  scene.add(bridgePlanks);
  physics.addFloor({ minX: -9.8, maxX: 9.8, minZ: -2.1, maxZ: 2.1, yStart: 0, yEnd: 0, surface: 'metal' });

  const signLembah = new THREE.Mesh(
    new THREE.PlaneGeometry(5.5, 1.5),
    new THREE.MeshBasicMaterial({ map: makeSignTexture('JEMBATAN LEMBAH UGM', 'JANGAN BERLARI — ZONA AKUSTIK', '#14261f') })
  );
  signLembah.position.set(-10.5, 2.3, -3.5);
  signLembah.rotation.y = Math.PI / 2;
  scene.add(signLembah);

  // Dense Mutated Forest Trees
  const treeCoords: [number, number][] = [
    [-38, -22], [-26, -30], [-18, -15], [-34, 14], [-20, 26], [-42, 32],
    [16, 24], [26, 36], [42, 22], [18, -32], [44, -28]
  ];
  for (const [tx, tz] of treeCoords) {
    const tr = buildMutatedTree(1.15);
    tr.position.set(tx, 0, tz);
    scene.add(tr);
    physics.addBox(tx, tz, 1.3, 1.3, 5);
  }

  // Biology Greenhouse Main Dome (+30, 0, -6)
  const domeMat = createPS1Material({
    color: 0x38f8e8,
    wireframe: true
  });
  const dome = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 9.2, 6.5, 6), domeMat);
  dome.position.set(30, 3.25, -6);
  const domeFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(9.2, 9.2, 0.2, 6),
    createPS1Material({ map: getProceduralTexture('labTile', 6, 6) })
  );
  domeFloor.position.set(30, 0.1, -6);
  scene.add(dome, domeFloor);

  // Toxic Spore Cloud Mesh inside Dome
  const sporeCloud = new THREE.Mesh(
    new THREE.CylinderGeometry(8.2, 8.2, 3.2, 8),
    new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
  );
  sporeCloud.position.set(30, 1.6, -6);
  scene.add(sporeCloud);

  // Clue Whiteboard inside Greenhouse Annex (+23, 0, 14)
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 1.8),
    new THREE.MeshBasicMaterial({ map: makeSignTexture('FORMULA CRYO-COOLANT', '1:SIAN -> 2:SULFUR -> 3:UNGU', '#0e2229') })
  );
  board.position.set(24, 1.9, 14);
  scene.add(board);

  const interactables: InteractableItem[] = [];

  // 1. Exterior Ventilation Fan Switch (+28, 0, -20)
  const fanSwitch = makeCapacitorProp(0xffb020);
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
    getPrompt: (f) => (f.ventOn ? null : '[Tahan E] Nyalakan Kipas Ekstraktor Spora Rumah Kaca (BERISIK!)')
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
  const hatch = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 3.6, 3.2),
    createPS1Material({ map: getProceduralTexture('rustyMetal', 2, 2), color: 0x94a3b8 })
  );
  hatch.position.set(47, 1.8, 0);
  scene.add(hatch);
  const hatchSign = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 1.3),
    new THREE.MeshBasicMaterial({ map: makeSignTexture('TEROWONGAN SEKIP', 'MENUJU BASEMENT TEKNIK & FMIPA') })
  );
  hatchSign.position.set(45.7, 2.8, 0);
  hatchSign.rotation.y = -Math.PI / 2;
  scene.add(hatchSign);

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
    interactables,
    [
      { id: 3, x: -14, y: 0, z: 4.5 },
      { id: 4, x: 24, y: 0, z: 12.5 }
    ],
    [
      { key: 'bat_s2_1', x: -24, y: 0, z: -12 },
      { key: 'bat_s2_2', x: 36, y: 0, z: 16 }
    ],
    [-42, 0, 4],
    playerCount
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
    fogColor,
    fogDensity,
    ambientBright: () => false,
    spawnPoints: [[-45, 0, -2], [-45, 0, 2], [-47, 0, 0], [-43, 0, -3], [-43, 0, 3]],
    interactables,
    initialMonsters,
    updateVisuals(_timeSec, _dt, flags) {
      const clear = Boolean(flags.ventOn) || Number(flags.sporeNeutralTimer || 0) > 0;
      sporeCloud.visible = !clear;
      fanSwitch.bulbMat.color.setHex(flags.ventOn ? 0x34f584 : 0xffb020);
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
        alert = 'KOMPONEN 1/3 (BIO-COOLANT) DIAMANKAN!';
      }

      return { objective, subObjective: sub, alertBanner: alert, stormTimer: 0, portalCharge: 0 };
    },
    onInteract(id, player, value, flags, monsters, helpers) {
      if (id.startsWith('log_')) {
        flags[`${id}_read`] = true;
        helpers.collectLog(Number(id.replace('log_', '')));
        return;
      }
      if (id.startsWith('bat_') && !flags[id]) {
        flags[id] = true;
        helpers.giveBattery(player.id, 38);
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
function buildStage3MIPA(scene: THREE.Scene, physics: PhysicsWorld, playerCount: number): BuiltStage {
  const fogColor = 0x05060a;
  const fogDensity = 0.052;
  scene.fog = new THREE.FogExp2(fogColor, fogDensity);
  const hemi = new THREE.HemisphereLight(0x28324a, 0x040407, 0.12);
  scene.add(hemi);

  physics.defaultSurface = 'concrete';
  addPerimeterWalls(scene, physics, 42, 42, 4.2, 0x262932);

  // Floor & Concrete Ceiling Slab (Claustrophobic 4m height!)
  const floorMat = createPS1Material({ map: getProceduralTexture('labTile', 20, 20), color: 0x5c6470 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(86, 86), floorMat);
  floor.rotation.x = -Math.PI / 2;
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(86, 86),
    createPS1Material({ map: getProceduralTexture('concrete', 16, 16), color: 0x2b2e36 })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 4.1;
  scene.add(floor, ceiling);

  // Interior Maze Walls dividing Central CCTV Hub, West Tech Wing, East Quantum Physics Wing, North Exit
  const wallMat = createPS1Material({ map: getProceduralTexture('concrete', 4, 1), color: 0x6b7280 });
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
    const w = new THREE.Mesh(new THREE.BoxGeometry(sx, 4.1, sz), wallMat);
    w.position.set(wx, 2.05, wz);
    scene.add(w);
    physics.addBox(wx, wz, sx, sz, 4.1);
  }

  // 3 Remotely Controlled Bulkhead Steel Doors (A: West Tech Wing, B: East Quantum Lab, C: North Exit Hall)
  const doorMat = createPS1Material({ map: getProceduralTexture('hazardStripe', 2, 2) });
  const doorA = new THREE.Mesh(new THREE.BoxGeometry(7.2, 3.9, 0.8), doorMat);
  doorA.position.set(-12.6, 1.95, -8);
  physics.addBox(-12.6, -8, 7.2, 0.9, 4, 0, { id: 'doorA', enabled: true });

  const doorB = new THREE.Mesh(new THREE.BoxGeometry(7.2, 3.9, 0.8), doorMat);
  doorB.position.set(12.6, 1.95, 8);
  physics.addBox(12.6, 8, 7.2, 0.9, 4, 0, { id: 'doorB', enabled: true });

  const doorC = new THREE.Mesh(new THREE.BoxGeometry(8.5, 3.9, 0.8), doorMat);
  doorC.position.set(0, 1.95, -26);
  physics.addBox(0, -26, 8.5, 0.9, 4, 0, { id: 'doorC', enabled: true });

  scene.add(doorA, doorB, doorC);

  // Gravity-Tilted Floating Desks in East Quantum Physics Lab (+28, -22)
  const deskMat = createPS1Material({ color: 0x94a3b8 });
  for (let i = 0; i < 4; i++) {
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.18, 1.1), deskMat);
    desk.position.set(25 + (i % 2) * 5, 1.4 + i * 0.35, -18 - i * 3);
    desk.rotation.set(0.45, i * 0.5, 0.32);
    scene.add(desk);
  }

  const signMipa = new THREE.Mesh(
    new THREE.PlaneGeometry(5.5, 1.4),
    new THREE.MeshBasicMaterial({ map: makeSignTexture('RUANG KONTROL CCTV FMIPA', 'KENDALI PINTU SEKAT A / B / C') })
  );
  signMipa.position.set(0, 2.8, -7.2);
  scene.add(signMipa);

  const interactables: InteractableItem[] = [];

  // 1. Central CCTV Terminal (0, 0, -5.5)
  const cctvDesk = makeConsoleProp(0x34f584);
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
  const keycardMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.35, 0.08),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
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
  const wallCharger = makeCapacitorProp(0x34f584);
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
  const coilMesh = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.16, 6, 8),
    new THREE.MeshBasicMaterial({ color: 0xc084fc })
  );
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
  const exitDoor = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 3.8, 1.0),
    createPS1Material({ map: getProceduralTexture('rustyMetal', 2, 2), color: 0x38bdf8 })
  );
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
    [0, 0, 26],
    playerCount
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
    fogColor,
    fogDensity,
    ambientBright: (timeSec) => (timeSec % 14) > 12.2, // Emergency neon flicker every 14s!
    spawnPoints: [[-2, 0, 32], [2, 0, 32], [-4, 0, 34], [4, 0, 34], [0, 0, 30]],
    interactables,
    initialMonsters,
    updateVisuals(timeSec, _dt, flags) {
      const flickerOn = (timeSec % 14) > 12.2;
      hemi.intensity = flickerOn ? 0.85 : 0.11;

      const openA = Boolean(flags.doorA_open);
      const openB = Boolean(flags.doorB_open);
      const openC = Boolean(flags.doorC_open);

      doorA.position.y = openA ? 5.6 : 1.95;
      doorB.position.y = openB ? 5.6 : 1.95;
      doorC.position.y = openC ? 5.6 : 1.95;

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
        alert = 'DARURAT: SEMUA SEKAT KORIDOR TERGANGGU — JAGA PANDANGAN KE STALKER!';
      }

      return { objective, subObjective: sub, alertBanner: alert, stormTimer: 0, portalCharge: 0 };
    },
    onInteract(id, player, value, flags, _monsters, helpers) {
      if (id.startsWith('log_')) {
        flags[`${id}_read`] = true;
        helpers.collectLog(Number(id.replace('log_', '')));
        return;
      }
      if (id.startsWith('bat_') && !flags[id]) {
        flags[id] = true;
        helpers.giveBattery(player.id, 38);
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
        helpers.emitFx('puzzle_ok', [-30, 1.2, -24]);
        helpers.broadcastRadio(player.name, 'Kartu Akses Kepala Lab didapat! Buka Sekat B ke Lab Kuantum Timur!');
      } else if (id === 'superconductor_coil' && flags.hasKeycard && !flags.coilTaken) {
        flags.coilTaken = true;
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
  const fogColor = 0x1d0b1e;
  const fogDensity = 0.029;
  scene.fog = new THREE.FogExp2(fogColor, fogDensity);
  scene.add(new THREE.HemisphereLight(0x581c87, 0x140812, 0.3));

  physics.defaultSurface = 'concrete';
  addPerimeterWalls(scene, physics, 26, 86, 7, 0x241226);

  // North & South Road Halves separated by River Chasm (z = +2..+14)
  const roadMat = createPS1Material({ map: getProceduralTexture('asphalt', 4, 14) });
  const southRoad = new THREE.Mesh(new THREE.BoxGeometry(52, 3, 70), roadMat);
  southRoad.position.set(0, -1.5, 49);
  const northRoad = new THREE.Mesh(new THREE.BoxGeometry(52, 3, 88), roadMat);
  northRoad.position.set(0, -1.5, -42);
  scene.add(southRoad, northRoad);

  // Chasm blockers on left & right; center gap (-3.5..+3.5) has toggleable Time-Shift Bridge collider!
  physics.addBox(-15, 8, 22, 12, 8, -3, { blocksSight: false });
  physics.addBox(15, 8, 22, 12, 8, -3, { blocksSight: false });
  physics.addBox(0, 8, 8, 12, 8, -3, { id: 'chasm_blocker', enabled: true, blocksSight: false });

  // Time-Shift 2041 Hologram Bridge Mesh
  const holoBridge = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.4, 12.6),
    new THREE.MeshBasicMaterial({ color: 0x38f8e8, wireframe: false, transparent: true, opacity: 0.65 })
  );
  holoBridge.position.set(0, -0.05, 8);
  scene.add(holoBridge);

  // Cracked Bunderan UGM Arch at Start (z = +72)
  const archMat = createPS1Material({ map: getProceduralTexture('balairungMarble', 2, 2), color: 0xcbd5e1 });
  const bunderanRing = new THREE.Mesh(new THREE.TorusGeometry(6.5, 0.6, 6, 12, Math.PI), archMat);
  bunderanRing.position.set(0, 0.2, 72);
  bunderanRing.rotation.z = 0.08;
  scene.add(bunderanRing);

  const bunderanSign = new THREE.Mesh(
    new THREE.PlaneGeometry(6.5, 1.5),
    new THREE.MeshBasicMaterial({ map: makeSignTexture('BUNDERAN UGM', 'MENUJU POROS TUGU YOGYAKARTA') })
  );
  bunderanSign.position.set(0, 3.8, 72);
  scene.add(bunderanSign);

  // Ruined TransJogja Buses & Concrete Shelters (COVER ZONES against 30s Chrono-Wave!)
  const busSpecs: [number, number][] = [
    [-7, 52],
    [7, 30],
    [-8, -14],
    [8, -34]
  ];
  const busMat = createPS1Material({ map: getProceduralTexture('hazardStripe', 3, 1), color: 0xd97706 });
  for (const [bx, bz] of busSpecs) {
    const bus = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.9, 8.8), busMat);
    bus.position.set(bx, 1.45, bz);
    scene.add(bus);
    // Solid bus wall + sheltered CoverZone right behind/beside the bus!
    physics.addBox(bx, bz, 3.6, 8.2, 3);
    physics.addCover(bx, bz, 8.8, 12.2);

    const shelterRing = new THREE.Mesh(
      new THREE.RingGeometry(3.8, 4.2, 12),
      new THREE.MeshBasicMaterial({ color: 0x34f584, side: THREE.DoubleSide })
    );
    shelterRing.rotation.x = -Math.PI / 2;
    shelterRing.position.set(bx, 0.06, bz);
    scene.add(shelterRing);
  }

  // Iconic Tugu Pal Putih Monument at North Center (0, 0, -60)
  const tugu = buildTuguJogja();
  tugu.group.position.set(0, 0, -60);
  scene.add(tugu.group);
  physics.addBox(0, -60, 4.2, 4.2, 9);
  physics.addCover(0, -55, 7, 5);

  const tuguLight = new THREE.PointLight(0xf59e0b, 2.4, 28);
  tuguLight.position.set(0, 9.5, -60);
  scene.add(tuguLight);

  const interactables: InteractableItem[] = [];

  // 1. Two Tachyon Bridge Time-Shift Valves (-6, 16) & (+6, 16)
  const valveW = makeCapacitorProp(0x38f8e8);
  valveW.group.position.set(-6.5, 0, 16.5);
  const valveE = makeCapacitorProp(0x38f8e8);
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
    [4.5, 0, 75],
    playerCount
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
    fogColor,
    fogDensity,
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
        l.mat.color.setHex(flags[l.key] ? 0x34f584 : 0xf59e0b);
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
        alert = `GELOMBANG BADAI WAKTU TUGU DALAM ${nextTimer.toFixed(1)}s — MASUK KE LINGKARAN HIJAU BUS!`;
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
      if (id.startsWith('bat_') && !flags[id]) {
        flags[id] = true;
        helpers.giveBattery(player.id, 38);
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
  const fogColor = 0x22080d;
  const fogDensity = 0.032;
  scene.fog = new THREE.FogExp2(fogColor, fogDensity);
  scene.add(new THREE.HemisphereLight(0x7f1d1d, 0x0f0507, 0.32));

  physics.defaultSurface = 'concrete';
  addPerimeterWalls(scene, physics, 48, 52, 7, 0x290d14);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(98, 106),
    createPS1Material({ map: getProceduralTexture('concrete', 20, 22), color: 0x45272d })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  // GSP Silhouette North (-30 Z)
  const gsp = buildGSPBuilding();
  gsp.position.set(0, 0, -32);
  scene.add(gsp);
  physics.addBox(0, -34, 32, 14, 10);

  // Central Portal Rig at (0, 0, 4) + Giant Sky Beam
  const portal = buildPortalRig();
  portal.group.position.set(0, 0, 4);
  scene.add(portal.group);
  physics.addBox(0, 4, 3.6, 3.6, 4);

  const skyBeamMat = new THREE.MeshBasicMaterial({
    color: 0x38f8e8,
    transparent: true,
    opacity: 0.0,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending
  });
  const skyBeam = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.8, 55, 8, 1, true), skyBeamMat);
  skyBeam.position.set(0, 27.5, 4);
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
      getPrompt: (f) => (Number(f.portalCharge || 0) >= 100 ? '[E] TERMINAL KEPUTUSAN AKHIR PORTAL 2345!' : null)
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
  const siegeCharger = makeCapacitorProp(0x34f584);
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
    interactables,
    [],
    [
      { key: 'bat_s5_1', x: -12, y: 0, z: 16 },
      { key: 'bat_s5_2', x: 12, y: 0, z: 16 }
    ],
    [-4.5, 0, 11],
    playerCount
  );

  // Combined Anomaly Siege Threats!
  const initialMonsters: HostMonster[] = [
    createHostMonster('stalker_fin', 'stalker', [[-28, -14]]),
    createHostMonster('siren_fin', 'siren', [[28, -12], [26, 24], [-26, 24]])
  ];

  return {
    stageIndex: 5,
    fogColor,
    fogDensity,
    ambientBright: (_t, flags) => Number(flags.portalCharge || 0) >= 100,
    spawnPoints: [[-2, 0, 14], [2, 0, 14], [-4, 0, 15], [4, 0, 15], [0, 0, 16]],
    interactables,
    initialMonsters,
    updateVisuals(timeSec, _dt, flags, portalCharge) {
      const installed = flags.siegeStarted ? 3 : 0;
      portal.update(timeSec, installed, portalCharge);
      skyBeamMat.opacity = flags.siegeStarted ? 0.15 + (portalCharge / 100) * 0.4 : 0;
      for (const ph of pylonHandles) {
        ph.mat.color.setHex(flags[ph.faultKey] ? 0xff2a4b : flags.siegeStarted ? 0x34f584 : 0x64748b);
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
          alert = `${faults} PILON KORSLETING (MERAH) — PERBAIKI AGAR PENGISIAN PORTAL TIDAK MELAMBAT!`;
        }
      } else if (charge >= 100) {
        alert = 'DAYA PORTAL 100%! AKSES KONSOL TENGAH UNTUK MEMILIH NASIB AKHIR!';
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
      if (id.startsWith('bat_') && !flags[id]) {
        flags[id] = true;
        helpers.giveBattery(player.id, 42);
        return;
      }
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
