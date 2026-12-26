import * as THREE from 'three';
import { MonsterKind, ROLE_META, ScientistRole } from '../net/protocol';
import { createPS1Material } from './PS1Material';
import { getProceduralTexture, makeSignTexture } from './ProceduralTextures';

export interface ScientistAvatarRig {
  root: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Mesh;
  rightArm: THREE.Mesh;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  spotLight: THREE.SpotLight;
  spotTarget: THREE.Object3D;
  beamCone: THREE.Mesh;
  batteryMat: THREE.MeshBasicMaterial;
  walkPhase: number;
}

export function buildScientistAvatarMesh(role: ScientistRole): ScientistAvatarRig {
  const meta = ROLE_META[role];
  const root = new THREE.Group();

  const suitMat = createPS1Material({ color: 0xd4dbe4 });
  const accentMat = createPS1Material({ color: meta.colorHex });
  const darkMat = createPS1Material({ color: 0x262b34 });
  const visorMat = new THREE.MeshBasicMaterial({ color: 0x38f8e8 });

  // Legs
  const legGeo = new THREE.BoxGeometry(0.18, 0.72, 0.18);
  const leftLeg = new THREE.Mesh(legGeo, darkMat);
  leftLeg.position.set(-0.13, 0.36, 0);
  const rightLeg = new THREE.Mesh(legGeo, darkMat);
  rightLeg.position.set(0.13, 0.36, 0);
  root.add(leftLeg, rightLeg);

  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.64, 0.26), suitMat);
  torso.position.set(0, 1.02, 0);
  root.add(torso);

  const chestStripe = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.16, 0.28), accentMat);
  chestStripe.position.set(0, 1.12, 0);
  root.add(chestStripe);

  // Backpack + Battery LED indicator
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.16), darkMat);
  pack.position.set(0, 1.05, 0.2);
  root.add(pack);

  const batteryMat = new THREE.MeshBasicMaterial({ color: 0x34f584 });
  const batteryBar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.04), batteryMat);
  batteryBar.position.set(0, 1.14, 0.29);
  root.add(batteryBar);

  // Arms
  const armGeo = new THREE.BoxGeometry(0.14, 0.58, 0.14);
  const leftArm = new THREE.Mesh(armGeo, accentMat);
  leftArm.position.set(-0.32, 1.0, 0);
  const rightArm = new THREE.Mesh(armGeo, accentMat);
  rightArm.position.set(0.32, 1.0, 0);
  root.add(leftArm, rightArm);

  // Head & Visor + Mounted Flashlight
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.5, 0);

  const helmet = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), suitMat);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.04), visorMat);
  visor.position.set(0, 0.02, -0.17);
  headGroup.add(helmet, visor);

  // Flashlight SpotLight & Volumetric Light Cone pointing -Z
  const spotLight = new THREE.SpotLight(0xfff2d6, 2.6, 25, Math.PI / 5.5, 0.45, 1.3);
  spotLight.position.set(0.16, 0.05, -0.15);
  const spotTarget = new THREE.Object3D();
  spotTarget.position.set(0.16, 0.05, -10);
  headGroup.add(spotLight, spotTarget);
  spotLight.target = spotTarget;

  const coneGeo = new THREE.ConeGeometry(1.9, 7.5, 8, 1, true);
  coneGeo.rotateX(Math.PI / 2);
  coneGeo.translate(0.16, 0.05, -3.9);
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xfff3cc,
    transparent: true,
    opacity: 0.075,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const beamCone = new THREE.Mesh(coneGeo, coneMat);
  headGroup.add(beamCone);

  root.add(headGroup);

  return {
    root,
    headGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    spotLight,
    spotTarget,
    beamCone,
    batteryMat,
    walkPhase: 0
  };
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
    rig.root.rotation.z = 0.45;
    rig.headGroup.position.y = 0.72;
    rig.spotLight.color.setHex(0xff2a4b);
    rig.spotLight.intensity = Math.sin(performance.now() * 0.012) > 0 ? 1.5 : 0.2;
    rig.beamCone.visible = false;
  } else {
    rig.root.rotation.z = 0;
    rig.headGroup.position.y = crouching ? 1.08 : 1.5;
    rig.spotLight.color.setHex(0xfff2d6);
    rig.spotLight.intensity = flashlightOn ? 2.4 : 0;
    rig.beamCone.visible = flashlightOn;
  }

  if (moving && !downed) {
    rig.walkPhase += dt * 9.5;
  } else {
    rig.walkPhase = 0;
  }
  const swing = Math.sin(rig.walkPhase) * 0.45;
  rig.leftLeg.rotation.x = swing;
  rig.rightLeg.rotation.x = -swing;
  rig.leftArm.rotation.x = -swing * 0.8;
  rig.rightArm.rotation.x = swing * 0.8;

  if (batteryPct > 55) rig.batteryMat.color.setHex(0x34f584);
  else if (batteryPct > 25) rig.batteryMat.color.setHex(0xffb020);
  else rig.batteryMat.color.setHex(0xff2a4b);
}

export interface MonsterAvatarRig {
  root: THREE.Group;
  coreMat: THREE.MeshBasicMaterial;
  leftLimb?: THREE.Object3D;
  rightLimb?: THREE.Object3D;
  kind: MonsterKind;
}

export function buildMonsterAvatarMesh(kind: MonsterKind): MonsterAvatarRig {
  const root = new THREE.Group();
  let coreMat = new THREE.MeshBasicMaterial({ color: 0x38f8e8 });
  let leftLimb: THREE.Object3D | undefined;
  let rightLimb: THREE.Object3D | undefined;

  if (kind === 'echo') {
    coreMat = new THREE.MeshBasicMaterial({
      color: 0x8be9fd,
      wireframe: true,
      transparent: true,
      opacity: 0.65
    });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 1.35, 6), coreMat);
    body.position.y = 0.85;
    const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), coreMat);
    head.position.y = 1.72;
    root.add(body, head);
  } else if (kind === 'siren') {
    // 2.6m tall blind acoustic bio-mutant with crimson spore petals
    const barkMat = createPS1Material({ color: 0x1c221b });
    coreMat = new THREE.MeshBasicMaterial({ color: 0xff2a4b });

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 1.6, 6), barkMat);
    torso.position.y = 1.35;
    root.add(torso);

    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.1, 0.14), barkMat);
    legL.position.set(-0.18, 0.55, 0);
    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.1, 0.14), barkMat);
    legR.position.set(0.18, 0.55, 0);
    root.add(legL, legR);

    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.45, 0.11), barkMat);
    armL.position.set(-0.36, 1.45, -0.1);
    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.45, 0.11), barkMat);
    armR.position.set(0.36, 1.45, -0.1);
    root.add(armL, armR);
    leftLimb = armL;
    rightLimb = armR;

    const headCrown = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.55, 5), barkMat);
    headCrown.rotation.x = Math.PI;
    headCrown.position.y = 2.38;
    const sporeCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), coreMat);
    sporeCore.position.y = 2.42;
    root.add(headCrown, sporeCore);
  } else if (kind === 'stalker') {
    // Weeping Quantum Statue — angular cracked concrete monolith humanoid
    const stoneMat = createPS1Material({
      map: getProceduralTexture('concrete', 1, 2),
      color: 0x8a8694
    });
    coreMat = new THREE.MeshBasicMaterial({ color: 0xc084fc });

    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 1.1, 5), stoneMat);
    plinth.position.y = 0.55;
    const chest = new THREE.Mesh(new THREE.DodecahedronGeometry(0.44, 0), stoneMat);
    chest.position.y = 1.38;
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.19, 0), coreMat);
    core.position.set(0, 1.38, -0.32);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.42, 0.3), stoneMat);
    head.position.y = 1.98;
    head.rotation.y = Math.PI / 4;

    const clawL = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.95, 4), stoneMat);
    clawL.position.set(-0.48, 1.45, -0.25);
    clawL.rotation.x = -Math.PI / 3;
    const clawR = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.95, 4), stoneMat);
    clawR.position.set(0.48, 1.45, -0.25);
    clawR.rotation.x = -Math.PI / 3;

    leftLimb = clawL;
    rightLimb = clawR;
    root.add(plinth, chest, core, head, clawL, clawR);
  } else {
    // Void Hound — fast quadrupedal tachyon beast
    const darkMat = createPS1Material({ color: 0x160f24 });
    coreMat = new THREE.MeshBasicMaterial({ color: 0xe879f9 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.38, 1.05), darkMat);
    body.position.y = 0.52;
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.5, 4), darkMat);
    head.rotation.x = -Math.PI / 2;
    head.position.set(0, 0.62, -0.68);

    const eyes = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.08), coreMat);
    eyes.position.set(0, 0.66, -0.78);
    root.add(body, head, eyes);

    for (const sx of [-0.18, 0.18]) {
      for (const sz of [-0.36, 0.36]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.48, 0.1), darkMat);
        leg.position.set(sx, 0.24, sz);
        root.add(leg);
      }
    }
  }

  return { root, coreMat, leftLimb, rightLimb, kind };
}

export function updateMonsterAvatarAnim(rig: MonsterAvatarRig, timeSec: number, aiState: string, stunned: boolean): void {
  if (stunned) {
    rig.coreMat.color.setHex(0x38bdf8);
    rig.root.rotation.z = Math.sin(timeSec * 28) * 0.14;
    return;
  }
  rig.root.rotation.z = 0;

  if (rig.kind === 'echo') {
    rig.coreMat.color.setHex(aiState === 'SHRIEK' ? 0xff2a4b : 0x8be9fd);
    rig.root.position.y += Math.sin(timeSec * 4) * 0.003;
  } else if (rig.kind === 'siren') {
    const hunting = aiState === 'HUNT';
    rig.coreMat.color.setHex(hunting ? 0xff1e42 : 0x991b1b);
    if (rig.leftLimb && rig.rightLimb) {
      const s = Math.sin(timeSec * (hunting ? 11 : 3.5)) * (hunting ? 0.65 : 0.2);
      rig.leftLimb.rotation.x = -0.35 + s;
      rig.rightLimb.rotation.x = -0.35 - s;
    }
  } else if (rig.kind === 'stalker') {
    const locked = aiState === 'QUANTUM_LOCKED';
    rig.coreMat.color.setHex(locked ? 0x581c87 : 0xd946ef);
    if (!locked && rig.leftLimb && rig.rightLimb) {
      rig.leftLimb.rotation.z = Math.sin(timeSec * 16) * 0.35;
      rig.rightLimb.rotation.z = -Math.sin(timeSec * 16) * 0.35;
    }
  } else if (rig.kind === 'hound') {
    rig.coreMat.color.setHex(0xf0abfc);
  }
}

// ============================================================================
// ICONIC UGM & YOGYAKARTA ARCHITECTURAL LOW-POLY BUILDERS
// ============================================================================

export function buildGSPBuilding(): THREE.Group {
  const g = new THREE.Group();
  const wallMat = createPS1Material({ map: getProceduralTexture('concrete', 6, 3), color: 0xbab4a8 });
  const roofMat = createPS1Material({ map: getProceduralTexture('jogloTile', 8, 4), color: 0x7c4a3a });
  const pillarMat = createPS1Material({ map: getProceduralTexture('balairungMarble', 1, 3), color: 0xd6d1c4 });

  // Stepped Stone Podium + Porch
  const podium = new THREE.Mesh(new THREE.BoxGeometry(38, 2.0, 22), wallMat);
  podium.position.set(0, 1.0, 0);
  g.add(podium);

  // Grand Front Staircase (facing +Z toward Lapangan GSP)
  for (let i = 0; i < 6; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(14, 0.34, 6 - i * 0.85), wallMat);
    step.position.set(0, 0.17 + i * 0.33, 13.5 - i * 0.42);
    g.add(step);
  }

  // Main Hall Body (leaving a walkable front colonnade porch at z = +6..+10)
  const hall = new THREE.Mesh(new THREE.BoxGeometry(32, 8.5, 13), wallMat);
  hall.position.set(0, 6.25, -2.5);
  g.add(hall);

  // Front Colonnade Pillars
  for (let x = -15; x <= 15; x += 6) {
    const broken = x === 15;
    const h = broken ? 4.2 : 8.5;
    const col = new THREE.Mesh(new THREE.BoxGeometry(1.1, h, 1.1), pillarMat);
    col.position.set(x, 2.0 + h / 2, 8.2);
    if (broken) col.rotation.z = -0.18;
    g.add(col);
  }

  // Iconic 3-Tiered Joglo Roof
  const tier1 = new THREE.Mesh(new THREE.ConeGeometry(16, 4.2, 4), roofMat);
  tier1.rotation.y = Math.PI / 4;
  tier1.scale.set(1.75, 1, 1.15);
  tier1.position.set(0, 12.4, -1.0);

  const tier2 = new THREE.Mesh(new THREE.ConeGeometry(10.5, 3.8, 4), roofMat);
  tier2.rotation.y = Math.PI / 4;
  tier2.scale.set(1.55, 1, 1.05);
  tier2.position.set(-0.6, 15.6, -1.0);

  const tier3 = new THREE.Mesh(new THREE.ConeGeometry(5.2, 3.6, 4), roofMat);
  tier3.rotation.y = Math.PI / 4;
  tier3.scale.set(1.3, 1, 1.0);
  tier3.position.set(-0.8, 18.4, -1.0);
  tier3.rotation.z = 0.08; // Post-apocalyptic tilt!
  g.add(tier1, tier2, tier3);

  // GSP Signboard
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(9.5, 2.4),
    new THREE.MeshBasicMaterial({ map: makeSignTexture('GRHA SABHA PRAMANA', 'UNIVERSITAS GADJAH MADA') })
  );
  sign.position.set(0, 9.2, 8.85);
  g.add(sign);

  return g;
}

export function buildBalairungColonnade(): THREE.Group {
  const g = new THREE.Group();
  const marbleMat = createPS1Material({ map: getProceduralTexture('balairungMarble', 2, 2), color: 0xd8d4c8 });
  const roofMat = createPS1Material({ map: getProceduralTexture('concrete', 4, 2), color: 0x6c7078 });

  // North Facade Beam
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(34, 2.2, 4.5), roofMat);
  lintel.position.set(0, 7.6, -14);
  g.add(lintel);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(34, 6.8, 1.2), marbleMat);
  backWall.position.set(0, 3.4, -16);
  g.add(backWall);

  // Twin Side Pillar Rows
  for (const side of [-1, 1]) {
    for (let z = -12; z <= 12; z += 6) {
      const snapped = side === 1 && z === 0;
      const h = snapped ? 3.1 : 6.6;
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.54, h, 8), marbleMat);
      pillar.position.set(side * 13, h / 2, z);
      g.add(pillar);

      if (snapped) {
        const fallen = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.48, 3.5, 8), marbleMat);
        fallen.rotation.z = Math.PI / 2.2;
        fallen.position.set(side * 10.5, 0.55, z + 0.8);
        g.add(fallen);
      }
    }
    const sideRoof = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.9, 28), roofMat);
    sideRoof.position.set(side * 13, 7.0, 0);
    g.add(sideRoof);
  }

  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 2.4),
    new THREE.MeshBasicMaterial({ map: makeSignTexture('BALAIRUNG UGM', 'GEDUNG PUSAT // BULAKSUMUR', '#1c242b') })
  );
  sign.position.set(0, 7.6, -11.7);
  g.add(sign);

  return g;
}

export interface PortalRigHandle {
  group: THREE.Group;
  ringOuter: THREE.Mesh;
  ringInner: THREE.Mesh;
  coreVortex: THREE.Mesh;
  socketMeshes: THREE.Mesh[];
  update(timeSec: number, installedCount: number, chargePct: number): void;
}

export function buildPortalRig(): PortalRigHandle {
  const group = new THREE.Group();
  const metalMat = createPS1Material({ map: getProceduralTexture('rustyMetal', 3, 3), color: 0x64748b });
  const hazardMat = createPS1Material({ map: getProceduralTexture('hazardStripe', 4, 1) });

  // Base platform
  const base = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.8, 0.55, 8), hazardMat);
  base.position.y = 0.27;
  group.add(base);

  // Outer Octagonal Ring
  const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.32, 6, 8), metalMat);
  ringOuter.position.y = 3.6;
  ringOuter.rotation.z = 0.14;
  group.add(ringOuter);

  // Inner Tachyon Ring
  const innerMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true });
  const ringInner = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.14, 6, 8), innerMat);
  ringInner.position.y = 3.6;
  group.add(ringInner);

  // Vortex Plane
  const vortexMat = new THREE.MeshBasicMaterial({
    color: 0x38f8e8,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide
  });
  const coreVortex = new THREE.Mesh(new THREE.CircleGeometry(2.3, 8), vortexMat);
  coreVortex.position.y = 3.6;
  group.add(coreVortex);

  // 3 Component Sockets around base
  const socketMeshes: THREE.Mesh[] = [];
  const angles = [-Math.PI / 3, 0, Math.PI / 3];
  for (let i = 0; i < 3; i++) {
    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.1, 0.65), metalMat);
    const sx = Math.sin(angles[i]) * 3.4;
    const sz = Math.cos(angles[i]) * 3.4;
    pedestal.position.set(sx, 0.8, sz);
    group.add(pedestal);

    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.26, 0),
      new THREE.MeshBasicMaterial({ color: 0x334155 })
    );
    orb.position.set(sx, 1.55, sz);
    group.add(orb);
    socketMeshes.push(orb);
  }

  return {
    group,
    ringOuter,
    ringInner,
    coreVortex,
    socketMeshes,
    update(timeSec: number, installedCount: number, chargePct: number) {
      const speed = 0.5 + installedCount * 0.8 + (chargePct / 100) * 4.0;
      ringInner.rotation.z = timeSec * speed;
      coreVortex.rotation.z = -timeSec * speed * 0.7;
      vortexMat.opacity = 0.12 + installedCount * 0.12 + (chargePct / 100) * 0.45;
      vortexMat.color.setHex(chargePct >= 100 ? 0xfacc15 : 0x38f8e8);

      const colors = [0x22d3ee, 0xc084fc, 0xfacc15];
      socketMeshes.forEach((m, idx) => {
        const mat = m.material as THREE.MeshBasicMaterial;
        mat.color.setHex(idx < installedCount ? colors[idx] : 0x334155);
        m.rotation.y = timeSec * 2.0;
      });
    }
  };
}

export function buildMutatedTree(scale = 1.0): THREE.Group {
  const g = new THREE.Group();
  const bark = createPS1Material({ color: 0x29231e });
  const canopy = createPS1Material({ map: getProceduralTexture('bioMoss', 2, 2), color: 0x1e4638 });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * scale, 0.52 * scale, 4.8 * scale, 6), bark);
  trunk.position.y = 2.4 * scale;
  trunk.rotation.z = 0.08;
  g.add(trunk);

  const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(2.1 * scale, 0), canopy);
  crown.position.set(0.2 * scale, 5.1 * scale, 0);
  g.add(crown);

  const spore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.22 * scale, 0),
    new THREE.MeshBasicMaterial({ color: 0x2dd4bf })
  );
  spore.position.set(0.45 * scale, 2.2 * scale, 0.3 * scale);
  g.add(spore);

  return g;
}

export function buildTuguJogja(): { group: THREE.Group; floatingSpire: THREE.Mesh; crystal: THREE.Mesh } {
  const group = new THREE.Group();
  const tuguMat = createPS1Material({ map: getProceduralTexture('tuguWhiteGold', 1, 2) });
  const goldMat = createPS1Material({ color: 0xeab308 });

  const step1 = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.7, 5.6), tuguMat);
  step1.position.y = 0.35;
  const step2 = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.1, 3.8), tuguMat);
  step2.position.y = 1.25;

  const shaft = new THREE.Mesh(new THREE.BoxGeometry(2.1, 7.2, 2.1), tuguMat);
  shaft.position.y = 5.4;

  const collar = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.7, 2.5), goldMat);
  collar.position.y = 9.2;

  // Fractured levitating spire tip!
  const floatingSpire = new THREE.Mesh(new THREE.ConeGeometry(1.15, 3.6, 4), goldMat);
  floatingSpire.rotation.y = Math.PI / 4;
  floatingSpire.position.y = 12.8;

  // Glowing Volcanic Crystal Stabilizer hovering in the rift gap
  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.62, 0),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b })
  );
  crystal.position.y = 10.4;

  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.9),
    new THREE.MeshBasicMaterial({ map: makeSignTexture('TUGU PAL PUTIH', 'POROS SUMBU FILOSOFIS', '#241b09') })
  );
  sign.position.set(0, 2.6, 1.1);

  group.add(step1, step2, shaft, collar, floatingSpire, crystal, sign);
  return { group, floatingSpire, crystal };
}
