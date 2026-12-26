import * as THREE from 'three';
import { HostMonster } from '../entities/MonsterAI';
import { PlayerNetState } from '../net/protocol';
import { createPS1Material } from '../render/PS1Material';
import { getProceduralTexture } from '../render/ProceduralTextures';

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
  fogColor: number;
  fogDensity: number;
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
// REUSABLE INTERACTIVE LOW-POLY PROP FACTORIES
// ============================================================================

export function makeCapacitorProp(colorHex = 0xffb020): { group: THREE.Group; bulbMat: THREE.MeshBasicMaterial } {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 1.35, 0.55),
    createPS1Material({ map: getProceduralTexture('rustyMetal', 1, 1), color: 0x64748b })
  );
  body.position.y = 0.68;
  const bulbMat = new THREE.MeshBasicMaterial({ color: colorHex });
  const bulb = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), bulbMat);
  bulb.position.set(0, 1.52, 0);
  group.add(body, bulb);
  return { group, bulbMat };
}

export function makeConsoleProp(screenHex = 0x38f8e8): { group: THREE.Group; screenMat: THREE.MeshBasicMaterial } {
  const group = new THREE.Group();
  const stand = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 1.1, 0.65),
    createPS1Material({ map: getProceduralTexture('labTile', 1, 1), color: 0x475569 })
  );
  stand.position.y = 0.55;
  const screenMat = new THREE.MeshBasicMaterial({ color: screenHex });
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.44, 0.08), screenMat);
  screen.position.set(0, 1.26, 0.12);
  screen.rotation.x = -0.35;
  group.add(stand, screen);
  return { group, screenMat };
}

export function makeLogTabletProp(): THREE.Group {
  const g = new THREE.Group();
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.85, 6), createPS1Material({ color: 0x334155 }));
  ped.position.y = 0.42;
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.28), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
  pad.position.y = 0.9;
  pad.rotation.x = 0.3;
  g.add(ped, pad);
  return g;
}

export function makeBatteryCellProp(): THREE.Group {
  const g = new THREE.Group();
  const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.42, 6), new THREE.MeshBasicMaterial({ color: 0x34f584 }));
  cell.position.y = 0.32;
  g.add(cell);
  return g;
}

export function makeCrateProp(): THREE.Group {
  const g = new THREE.Group();
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.75, 0.85),
    createPS1Material({ map: getProceduralTexture('hazardStripe', 2, 1) })
  );
  box.position.y = 0.38;
  const strip = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.12, 0.88), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  strip.position.y = 0.62;
  g.add(box, strip);
  return g;
}

export function makePylonProp(): { group: THREE.Group; coreMat: THREE.MeshBasicMaterial } {
  const group = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.8, 2.6, 6),
    createPS1Material({ map: getProceduralTexture('rustyMetal', 1, 2), color: 0x64748b })
  );
  base.position.y = 1.3;
  const coreMat = new THREE.MeshBasicMaterial({ color: 0x38f8e8 });
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), coreMat);
  crystal.position.y = 3.05;
  group.add(base, crystal);
  return { group, coreMat };
}
