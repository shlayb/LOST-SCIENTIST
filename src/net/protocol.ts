export type ScientistRole = 'physicist' | 'engineer' | 'biochemist' | 'archivist' | 'security';

export type BackupToolType = 'none' | 'mini_emp' | 'portable_scanner' | 'med_spray';

export interface RoleDefinition {
  id: ScientistRole;
  codeName: string;
  title: string;
  colorHex: number;
  cssColor: string;
  gadgetName: string;
  gadgetDesc: string;
  passiveDesc: string;
  batteryCost: number;
  cooldownSec: number;
  maxBattery: number;
  maxStamina: number;
}

export const ROLE_META: Record<ScientistRole, RoleDefinition> = {
  physicist: {
    id: 'physicist',
    codeName: 'DR. ARIS',
    title: 'Quantum Physicist',
    colorHex: 0x38bdf8,
    cssColor: '#38bdf8',
    gadgetName: 'Chrono-Scanner',
    gadgetDesc: 'Pulsa sonar 24m menandai komponen portal, log & monster menembus kabut (4.5 dtk).',
    passiveDesc: 'Efek distorsi Time-Slip berkurang 35%.',
    batteryCost: 8,
    cooldownSec: 5,
    maxBattery: 100,
    maxStamina: 100
  },
  engineer: {
    id: 'engineer',
    codeName: 'IR. MAYA',
    title: 'Field Engineer',
    colorHex: 0xf97316,
    cssColor: '#f97316',
    gadgetName: 'Plasma Overcharger',
    gadgetDesc: 'Isi baterai rekan terdekat (+22%) & percepat reparasi generator/pilon 2x lipat.',
    passiveDesc: 'Kapasitas baterai kostum ekstra besar (125%).',
    batteryCost: 6,
    cooldownSec: 6,
    maxBattery: 125,
    maxStamina: 100
  },
  biochemist: {
    id: 'biochemist',
    codeName: 'DR. SARI',
    title: 'Bio-Chemist',
    colorHex: 0x22c55e,
    cssColor: '#22c55e',
    gadgetName: 'Bio-Neutralizer & MedMist',
    gadgetDesc: 'Pulihkan +38 HP tim sekitar, netralkan spora racun (10 dtk) & revive cepat.',
    passiveDesc: 'Kebal racun spora Lembah/Rumah Kaca.',
    batteryCost: 12,
    cooldownSec: 9,
    maxBattery: 100,
    maxStamina: 105
  },
  archivist: {
    id: 'archivist',
    codeName: 'RAKA',
    title: 'Archivist & Decoder',
    colorHex: 0xeab308,
    cssColor: '#eab308',
    gadgetName: 'Holo-Decoder & Decoy',
    gadgetDesc: 'Pasang suar suara (Audio Decoy) pengecoh Siren & tampilkan kode hint puzzle.',
    passiveDesc: 'Membaca kode terenkripsi & meretas panel 2x lebih cepat.',
    batteryCost: 10,
    cooldownSec: 10,
    maxBattery: 100,
    maxStamina: 100
  },
  security: {
    id: 'security',
    codeName: 'BIMA',
    title: 'Security & Recon',
    colorHex: 0xef4444,
    cssColor: '#ef4444',
    gadgetName: 'Flash-EMP Emitter',
    gadgetDesc: 'Ledakan EMP radius 9m melumpuhkan Siren/Hound (5 dtk) & memukul mundur Stalker.',
    passiveDesc: 'Stamina sprint +30% lebih tahan lama.',
    batteryCost: 18,
    cooldownSec: 13,
    maxBattery: 100,
    maxStamina: 130
  }
};

export const ALL_ROLES: ScientistRole[] = ['physicist', 'engineer', 'biochemist', 'archivist', 'security'];

export interface LobbyPlayerInfo {
  id: string;
  name: string;
  role: ScientistRole;
  ready: boolean;
  isHost: boolean;
}

export interface PlayerNetState {
  id: string;
  name: string;
  role: ScientistRole;
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  flashlightOn: boolean;
  crouching: boolean;
  sprinting: boolean;
  noiseRadius: number;
  hp: number;
  battery: number;
  maxBattery: number;
  stability: number;
  downed: boolean;
  downedTimer: number;
  backupTool: BackupToolType;
  reviveProgress: number;
}

export type MonsterKind = 'echo' | 'siren' | 'stalker' | 'hound';

export interface MonsterNetState {
  id: string;
  type: MonsterKind;
  x: number;
  y: number;
  z: number;
  yaw: number;
  aiState: string;
  stunTimer: number;
}

export interface PingMarker {
  id: string;
  senderName: string;
  x: number;
  y: number;
  z: number;
  label: string;
  expiresAt: number;
}

export interface DecoyBeaconState {
  x: number;
  y: number;
  z: number;
  timer: number;
}

export interface WorldSnapshot {
  tick: number;
  stageIndex: number;
  players: PlayerNetState[];
  monsters: MonsterNetState[];
  flags: Record<string, boolean | number | string>;
  objectiveText: string;
  subObjectiveText: string;
  alertBanner: string;
  stormTimer: number;
  portalCharge: number;
  decoys: DecoyBeaconState[];
}

export type NetMessage =
  | { type: 'JOIN_REQ'; name: string; preferredRole: ScientistRole }
  | { type: 'JOIN_REJECT'; reason: string }
  | { type: 'LOBBY_STATE'; roomCode: string; stageIndex: number; highestStage: number; players: LobbyPlayerInfo[]; collectedLogs: number[] }
  | { type: 'UPDATE_LOBBY_CHOICE'; role: ScientistRole; ready: boolean }
  | { type: 'HOST_SET_STAGE'; stageIndex: number }
  | { type: 'LAUNCH_EXPEDITION'; stageIndex: number; collectedLogs: number[] }
  | { type: 'STAGE_TRANSITION'; stageIndex: number; collectedLogs: number[] }
  | { type: 'CLIENT_INPUT'; x: number; y: number; z: number; yaw: number; pitch: number; flashlightOn: boolean; crouching: boolean; sprinting: boolean; noiseRadius: number }
  | { type: 'WORLD_SNAPSHOT'; snapshot: WorldSnapshot }
  | { type: 'INTERACT_ACTION'; targetId: string; actionKind: 'instant' | 'complete_hold' | 'modal_submit'; value?: string | number }
  | { type: 'REVIVE_TICK'; targetPlayerId: string; dt: number; fastRevive: boolean }
  | { type: 'GADGET_TRIGGER'; isBackup: boolean; origin: [number, number, number]; dir: [number, number, number] }
  | { type: 'PING_WORLD'; senderName: string; x: number; y: number; z: number; label: string }
  | { type: 'RADIO_CHAT'; senderName: string; text: string; isMimic?: boolean; isSystem?: boolean }
  | { type: 'FX_EVENT'; fx: 'scan' | 'emp' | 'spray' | 'weld' | 'shriek' | 'storm_horn' | 'storm_hit' | 'puzzle_ok' | 'stalker_lock'; pos: [number, number, number] }
  | { type: 'STAGE_WIPE' }
  | { type: 'TRIGGER_ENDING'; endingId: 'A' | 'B' | 'C' };
