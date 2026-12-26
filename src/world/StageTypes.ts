import * as THREE from 'three';
import { HostMonster } from '../entities/MonsterAI';
import { PlayerNetState } from '../net/protocol';
import { Builder } from '../render/Builder';
import { MAT } from '../render/Landmarks';
import { createGlowMaterial, createSurfaceMaterial } from '../render/SurfaceMaterial';

export type ModalKind = 'cctv' | 'reagent' | 'ending' | 'crate';

export interface InteractableItem {
  id: string;
  x: number;
  y: number;
  z: number;
  radius: number;
  kind: 'instant' | 'hold' | 'modal';
  holdSeconds?: number;
  fastRole?: 'engineer' | 'archivist';
  modalType?: ModalKind;
  logId?: number;
  isObjectiveTarget?: boolean;
  mesh: THREE.Object3D;
  getPrompt: (flags: Record<string, boolean | number | string>, localPlayer: PlayerNetState) => string | null;
}

export interface HostStageHelpers {
  playerCount: number;
  broadcastRadio: (sender: string, text: string, isSystem?: boolean) => void;
  emitFx: (fx: 'scan' | 'emp' | 'spray' | 'weld' | 'shriek' | 'storm_horn' | 'storm_hit' | 'puzzle_ok' | 'stalker_lock', pos: [number, number, number]) => void;
  collectLog: (logId: number) => void;
  advanceToStage: (nextStage: number) => void;
  triggerEnding: (ending: 'A' | 'B' | 'C') => void;
  damagePlayer: (playerId: string, hpLoss: number, batLoss: number, stabLoss: number) => void;
  giveBattery: (playerId: string, amount: number) => void;
}

export interface BuiltStage {
  stageIndex: number;
  ambientBright: (timeSec: number, flags: Record<string, boolean | number | string>) => boolean;
  spawnPoints: [number, number, number][];
  interactables: InteractableItem[];
  initialMonsters: HostMonster[];
  updateVisuals: (timeSec: number, dt: number, flags: Record<string, boolean | number | string>, portalCharge: number) => void;
  updateHostLogic: (
    dt: number,
    timeSec: number,
    flags: Record<string, boolean | number | string>,
    players: PlayerNetState[],
    monsters: HostMonster[],
    helpers: HostStageHelpers
  ) => { objective: string; subObjective: string; alertBanner: string; stormTimer: number; portalCharge: number };
  onInteract: (
    id: string,
    player: PlayerNetState,
    value: string | number | undefined,
    flags: Record<string, boolean | number | string>,
    monsters: HostMonster[],
    helpers: HostStageHelpers
  ) => void;
}

// ============================================================================
// REUSABLE INTERACTIVE PROPS
// ============================================================================

/** Status light sits on a separate mesh: stages recolour it as puzzles progress. */
function lightMesh(geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, rx = 0): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.x = rx;
  return m;
}

export function makeCapacitorProp(colorHex = 0xffb020): { group: THREE.Group; bulbMat: THREE.MeshBasicMaterial } {
  const b = new Builder();
  const metal = MAT.metal();
  const dark = MAT.darkMetal();
  b.rbox(1.0, 0.16, 0.8, 0.03, MAT.concrete(), 0, 0.08, 0);
  b.rbox(0.74, 1.1, 0.5, 0.05, metal, 0, 0.7, 0);
  b.rbox(0.56, 0.62, 0.05, 0.02, dark, 0, 0.78, 0.26);
  for (const x of [-0.2, 0, 0.2]) {
    b.cyl(0.07, 0.07, 0.22, dark, x, 1.35, 0, {}, 14);
    for (let i = 0; i < 3; i++) b.cyl(0.095, 0.095, 0.025, MAT.stone(), x, 1.29 + i * 0.06, 0, {}, 14);
  }
  b.rbox(0.05, 0.24, 0.07, 0.015, MAT.hazard(), 0.17, 0.66, 0.31, { rx: 0.35 });
  b.tube([[0.34, 0.4, 0], [0.62, 0.3, 0.1], [0.7, 0.04, 0.3], [1.2, 0.03, 0.4]], 0.04, MAT.iron(), 14);
  const group = b.build();
  const bulbMat = createGlowMaterial(colorHex, 3);
  group.add(lightMesh(new THREE.SphereGeometry(0.09, 16, 12), bulbMat, 0, 1.56, 0), lightMesh(new THREE.BoxGeometry(0.4, 0.06, 0.02), bulbMat, 0, 0.98, 0.29));
  return { group, bulbMat };
}

export function makeConsoleProp(screenHex = 0x38f8e8): { group: THREE.Group; screenMat: THREE.MeshBasicMaterial } {
  const b = new Builder();
  const metal = MAT.metal();
  const dark = MAT.darkMetal();
  b.rbox(1.15, 0.12, 0.85, 0.03, dark, 0, 0.06, 0);
  b.rbox(0.72, 0.8, 0.44, 0.05, metal, 0, 0.5, -0.04);
  b.rbox(1.12, 0.1, 0.62, 0.03, metal, 0, 0.96, 0.08, { rx: 0.3 });
  b.rbox(1.0, 0.62, 0.09, 0.03, dark, 0, 1.4, -0.12, { rx: -0.2 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) b.rbox(0.07, 0.03, 0.07, 0.01, dark, -0.36 + c * 0.09, 1.01 - r * 0.03, 0.02 + r * 0.1, { rx: 0.3 });
  for (const s of [-1, 1]) b.rbox(0.05, 0.9, 0.3, 0.02, metal, s * 0.53, 1.18, -0.1, { rx: -0.2 });
  const group = b.build();
  const screenMat = createGlowMaterial(screenHex, 0.9);
  const wave = document.createElement('canvas');
  wave.width = 256;
  wave.height = 144;
  const ctx = wave.getContext('2d')!;
  ctx.fillStyle = '#2a2a2a';
  ctx.fillRect(0, 0, 256, 144);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  for (let x = 16; x < 256; x += 24) ctx.strokeRect(x, 14, 0.5, 116);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 12; x < 170; x++) ctx.lineTo(x, 84 - Math.sin(x * 0.09) * 26 * Math.sin(x * 0.021) - Math.sin(x * 0.31) * 6);
  ctx.stroke();
  ctx.fillStyle = '#fff';
  [92, 60, 78, 40, 70].forEach((h, i) => ctx.fillRect(184 + i * 12, 128 - h, 7, h));
  screenMat.map = new THREE.CanvasTexture(wave);
  screenMat.map.colorSpace = THREE.SRGBColorSpace;
  group.add(lightMesh(new THREE.PlaneGeometry(0.88, 0.5), screenMat, 0, 1.41, -0.07, -0.2));
  return { group, screenMat };
}

export function makeLogTabletProp(): THREE.Group {
  const b = new Builder();
  b.lathe([[0, 0], [0.24, 0], [0.24, 0.05], [0.07, 0.12], [0.055, 0.78], [0.12, 0.84], [0, 0.85]], MAT.darkMetal(), 0, 0, 0, {}, 16);
  b.rbox(0.46, 0.035, 0.34, 0.015, MAT.darkWood(), 0, 0.92, 0, { rx: 0.42 });
  const paper = createSurfaceMaterial({ color: 0xf2e2c0, roughness: 0.9, emissive: 0xffc880, emissiveIntensity: 0.35, weather: 0 });
  b.box(0.34, 0.01, 0.25, paper, 0, 0.945, 0.0, { rx: 0.42, ry: 0.06 });
  const g = b.build();
  const seal = createGlowMaterial(0xffb75c, 2.6);
  g.add(lightMesh(new THREE.CircleGeometry(0.028, 16), seal, 0.1, 0.925, 0.09, -Math.PI / 2 + 0.42));
  return g;
}

export function makeBatteryCellProp(): THREE.Group {
  const b = new Builder();
  const metal = MAT.metal();
  b.rbox(0.42, 0.1, 0.3, 0.03, MAT.darkMetal(), 0, 0.05, 0);
  for (const x of [-0.1, 0.1]) {
    b.cyl(0.085, 0.085, 0.08, metal, x, 0.14, 0, {}, 16);
    b.cyl(0.085, 0.085, 0.08, metal, x, 0.44, 0, {}, 16);
    b.cyl(0.035, 0.035, 0.04, metal, x, 0.5, 0, {}, 12);
  }
  b.tube([[-0.16, 0.46, 0], [-0.14, 0.6, 0], [0.14, 0.6, 0], [0.16, 0.46, 0]], 0.014, MAT.iron(), 14);
  const g = b.build();
  const cell = createGlowMaterial(0x9be08a, 2);
  for (const x of [-0.1, 0.1]) g.add(lightMesh(new THREE.CylinderGeometry(0.07, 0.07, 0.24, 16), cell, x, 0.29, 0));
  return g;
}

export function makeCrateProp(): THREE.Group {
  const b = new Builder();
  const body = createSurfaceMaterial({ texture: 'metal', tile: 1.4, color: 0x6f7a5a, metalness: 0.3 });
  b.rbox(1.3, 0.56, 0.8, 0.05, body, 0, 0.32, 0);
  b.rbox(1.34, 0.18, 0.84, 0.05, body, 0, 0.69, 0);
  for (const x of [-0.45, 0.45]) {
    b.rbox(0.12, 0.8, 0.87, 0.03, MAT.darkMetal(), x, 0.4, 0);
    b.rbox(0.14, 0.13, 0.05, 0.02, MAT.metal(), x, 0.6, 0.45);
  }
  b.box(0.66, 0.16, 0.02, MAT.hazard(), 0, 0.32, 0.405);
  for (const s of [-1, 1]) b.tube([[s * 0.65, 0.5, -0.16], [s * 0.76, 0.45, -0.12], [s * 0.76, 0.45, 0.12], [s * 0.65, 0.5, 0.16]], 0.02, MAT.iron(), 10);
  const g = b.build();
  g.add(lightMesh(new THREE.BoxGeometry(0.3, 0.025, 0.02), createGlowMaterial(0xffb75c, 2.6), 0, 0.6, 0.425));
  return g;
}

export function makePylonProp(): { group: THREE.Group; coreMat: THREE.MeshBasicMaterial } {
  const b = new Builder();
  const metal = MAT.metal();
  const dark = MAT.darkMetal();
  b.cyl(0.85, 0.98, 0.22, MAT.concrete(), 0, 0.11, 0, {}, 8);
  b.cyl(0.3, 0.42, 2.0, dark, 0, 1.2, 0, {}, 12);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.3;
    b.limb([Math.cos(a) * 0.78, 0.2, Math.sin(a) * 0.78], [Math.cos(a) * 0.36, 2.3, Math.sin(a) * 0.36], 0.09, 0.055, metal, 8);
    b.limb([Math.cos(a) * 0.36, 2.3, Math.sin(a) * 0.36], [Math.cos(a) * 0.5, 3.35, Math.sin(a) * 0.5], 0.055, 0.03, metal, 8);
  }
  for (const y of [0.8, 1.35, 1.9]) b.add(new THREE.TorusGeometry(0.4, 0.05, 8, 28), metal, 0, y, 0, { rx: Math.PI / 2 });
  const group = b.build();
  const coreMat = createGlowMaterial(0x7fd8e6, 2.8);
  const crystal = lightMesh(new THREE.OctahedronGeometry(0.26, 0), coreMat, 0, 2.9, 0);
  crystal.scale.y = 1.7;
  group.add(crystal, lightMesh(new THREE.CylinderGeometry(0.31, 0.33, 0.05, 24), coreMat, 0, 1.62, 0));
  return { group, coreMat };
}
