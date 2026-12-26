import type { Inventory, ItemId } from '../items/ItemDefs';

export type ScientistRole = 'physicist' | 'engineer' | 'biochemist' | 'archivist' | 'security';

export type SkillId =
  | 'scan'
  | 'blink'
  | 'overcharge'
  | 'tesla'
  | 'medmist'
  | 'cloak'
  | 'decoy'
  | 'rewind'
  | 'emp'
  | 'shield'
  | 'track_quantum'
  | 'track_circuit'
  | 'track_scent'
  | 'track_archive'
  | 'track_tactical';

export interface SkillDefinition {
  id: SkillId;
  name: string;
  desc: string;
  batteryCost: number;
  cooldownSec: number;
}

export interface RoleDefinition {
  id: ScientistRole;
  codeName: string;
  title: string;
  colorHex: number;
  cssColor: string;
  /** Q, R and Z, in that order. Z always tracks what the team needs. */
  skills: [SkillDefinition, SkillDefinition, SkillDefinition];
  passiveDesc: string;
  startItems: ItemId[];
  maxBattery: number;
  maxStamina: number;
}

export const ROLE_META: Record<ScientistRole, RoleDefinition> = {
  physicist: {
    id: 'physicist',
    codeName: 'DR. ARIS',
    title: 'Fisikawan Kuantum',
    colorHex: 0x7fc4e6,
    cssColor: '#7fc4e6',
    skills: [
      { id: 'scan', name: 'Chrono-Scanner', desc: 'Gelombang 28 m yang menandai misi, arsip, dan monster menembus dinding.', batteryCost: 8, cooldownSec: 8 },
      { id: 'blink', name: 'Langkah Fase', desc: 'Melesat 8 m ke arah pandangan dalam sekejap.', batteryCost: 10, cooldownSec: 9 },
      { id: 'track_quantum', name: 'Resonansi Takion', desc: 'Pilar cahaya muncul di atas target misi dan Kristal Takion, terlihat dari mana saja.', batteryCost: 5, cooldownSec: 22 }
    ],
    passiveDesc: 'Distorsi waktu berkurang 35%',
    startItems: ['scanner', 'crystal'],
    maxBattery: 100,
    maxStamina: 100
  },
  engineer: {
    id: 'engineer',
    codeName: 'IR. MAYA',
    title: 'Teknisi Lapangan',
    colorHex: 0xf0894a,
    cssColor: '#f0894a',
    skills: [
      { id: 'overcharge', name: 'Plasma Overcharge', desc: 'Mengisi 28 baterai untukmu dan rekan dalam radius 7 m.', batteryCost: 0, cooldownSec: 24 },
      { id: 'tesla', name: 'Menara Tesla', desc: 'Memasang menara yang menyetrum monster di radius 7 m selama 15 detik.', batteryCost: 22, cooldownSec: 26 },
      { id: 'track_circuit', name: 'Jejak Arus', desc: 'Aliran listrik di tanah menuntunmu ke target misi, serta menandai baterai, linggis, dan alat elektronik.', batteryCost: 5, cooldownSec: 22 }
    ],
    passiveDesc: 'Memperbaiki 2x lebih cepat, baterai 125',
    startItems: ['crowbar', 'battery'],
    maxBattery: 125,
    maxStamina: 100
  },
  biochemist: {
    id: 'biochemist',
    codeName: 'DR. SARI',
    title: 'Ahli Biokimia',
    colorHex: 0x8fc97a,
    cssColor: '#8fc97a',
    skills: [
      { id: 'medmist', name: 'Kabut Medis', desc: 'Memulihkan 38 nyawa tim, membersihkan spora, dan membangunkan yang tumbang.', batteryCost: 14, cooldownSec: 16 },
      { id: 'cloak', name: 'Kamuflase Spora', desc: 'Kamu dan rekan di dekatmu tak terdeteksi monster selama 7 detik.', batteryCost: 16, cooldownSec: 24 },
      { id: 'track_scent', name: 'Penciuman Spora', desc: 'Kunang-kunang spora terbang menuju target misi, serta menandai P3K, jamu, dan kopi.', batteryCost: 5, cooldownSec: 22 }
    ],
    passiveDesc: 'Kebal spora, membangunkan rekan 2,5x lebih cepat',
    startItems: ['medkit', 'jamu'],
    maxBattery: 100,
    maxStamina: 105
  },
  archivist: {
    id: 'archivist',
    codeName: 'RAKA',
    title: 'Arsiparis',
    colorHex: 0xe8bc54,
    cssColor: '#e8bc54',
    skills: [
      { id: 'decoy', name: 'Hologram Umpan', desc: 'Memasang kembaran hologram yang memancing semua monster selama 10 detik.', batteryCost: 10, cooldownSec: 14 },
      { id: 'rewind', name: 'Putar Balik', desc: 'Kembali ke posisi dan nyawamu 4 detik yang lalu.', batteryCost: 14, cooldownSec: 18 },
      { id: 'track_archive', name: 'Peta Arsip', desc: 'Membuka letak semua dokumen, peti, dan barang di stage ini pada peta.', batteryCost: 5, cooldownSec: 22 }
    ],
    passiveDesc: 'Meretas 2x lebih cepat, bisa membaca petunjuk puzzle',
    startItems: ['petasan', 'flare'],
    maxBattery: 100,
    maxStamina: 100
  },
  security: {
    id: 'security',
    codeName: 'BIMA',
    title: 'Pengawal Recon',
    colorHex: 0xe2644c,
    cssColor: '#e2644c',
    skills: [
      { id: 'emp', name: 'Ledakan EMP', desc: 'Melumpuhkan monster 5 detik dalam radius 9 m dan mementalkan Stalker.', batteryCost: 18, cooldownSec: 15 },
      { id: 'shield', name: 'Tameng Kinetik', desc: 'Menahan semua serangan selama 5 detik. Monster yang menyentuhmu terpental.', batteryCost: 16, cooldownSec: 22 },
      { id: 'track_tactical', name: 'Radar Taktis', desc: 'Menandai target misi, senjata lempar, dan posisi monster secara langsung.', batteryCost: 5, cooldownSec: 22 }
    ],
    passiveDesc: 'Stamina 30% lebih besar',
    startItems: ['emp', 'kopi'],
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
  reviveProgress: number;
  inv: Inventory;
  /** Item currently in hand, so teammates can see it. */
  held: ItemId | null;
  /** Seconds left on active effects. */
  cloak: number;
  shield: number;
  haste: number;
  /** Round trip to the host in ms; -1 for the host. */
  ping: number;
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

/** What a marker points at; decides its colour. */
export type PingKind = 'go' | 'item' | 'mission' | 'danger';

export interface PingMarker {
  id: string;
  senderName: string;
  x: number;
  y: number;
  z: number;
  label: string;
  kind: PingKind;
  expiresAt: number;
}

/** Something placed or thrown into the world with a limited life. */
export interface DeployState {
  id: string;
  kind: 'tesla' | 'flare';
  x: number;
  y: number;
  z: number;
  timer: number;
}

export interface ProjectileState {
  id: string;
  item: ItemId;
  x: number;
  y: number;
  z: number;
}

export interface DropState {
  id: string;
  item: ItemId;
  n: number;
  x: number;
  y: number;
  z: number;
}

export type FxKind =
  | 'scan'
  | 'emp'
  | 'spray'
  | 'weld'
  | 'shriek'
  | 'storm_horn'
  | 'storm_hit'
  | 'puzzle_ok'
  | 'stalker_lock'
  | 'blink'
  | 'cloak'
  | 'rewind'
  | 'shield'
  | 'zap'
  | 'charge'
  | 'bang'
  | 'hit'
  | 'ignite'
  | 'pickup';

export interface DecoyBeaconState {
  /** Holograms draw every anomaly; firecrackers only the sound-hunting Siren. */
  kind: 'holo' | 'petasan';
  yaw: number;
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
  progressText: string;
  alertBanner: string;
  stormTimer: number;
  portalCharge: number;
  decoys: DecoyBeaconState[];
  deploys: DeployState[];
  projectiles: ProjectileState[];
  drops: DropState[];
}

export type NetMessage =
  | { type: 'JOIN_REQ'; name: string; preferredRole: ScientistRole }
  | { type: 'JOIN_REJECT'; reason: string }
  | { type: 'LOBBY_STATE'; roomCode: string; stageIndex: number; highestStage: number; players: LobbyPlayerInfo[]; collectedLogs: number[] }
  | { type: 'UPDATE_LOBBY_CHOICE'; role: ScientistRole; ready: boolean }
  | { type: 'HOST_SET_STAGE'; stageIndex: number }
  | { type: 'CUTSCENE'; id: string; token: number }
  | { type: 'CUTSCENE_DONE'; token: number }
  | { type: 'CUTSCENE_WAIT'; names: string }
  | { type: 'CUTSCENE_END'; token: number }
  | { type: 'STAGE_TRANSITION'; spawn: [number, number] | null; stageIndex: number; collectedLogs: number[] }
  | { type: 'CLIENT_INPUT'; x: number; y: number; z: number; yaw: number; pitch: number; flashlightOn: boolean; crouching: boolean; sprinting: boolean; noiseRadius: number; held: ItemId | null }
  | { type: 'WORLD_SNAPSHOT'; snapshot: WorldSnapshot }
  | { type: 'INTERACT_ACTION'; targetId: string; actionKind: 'instant' | 'complete_hold' | 'modal_submit'; value?: string | number }
  | { type: 'REVIVE_TICK'; targetPlayerId: string; dt: number; fastRevive: boolean }
  | { type: 'SKILL_TRIGGER'; slot: 0 | 1 | 2; origin: [number, number, number]; yaw: number; value?: number }
  | { type: 'TEAM_TRACK'; role: ScientistRole; senderId: string; senderName: string }
  | { type: 'USE_ITEM'; slot: number; origin: [number, number, number]; dir: [number, number, number] }
  | { type: 'DROP_ITEM'; slot: number; dir: [number, number, number] }
  | { type: 'TAKE_DROP'; dropId: string }
  | { type: 'PING_WORLD'; senderName: string; x: number; y: number; z: number; label: string; kind: PingKind }
  | { type: 'NET_PING'; t: number; rtt: number }
  | { type: 'NET_PONG'; t: number }
  | { type: 'RADIO_CHAT'; senderName: string; text: string; isMimic?: boolean; isSystem?: boolean }
  | { type: 'FX_EVENT'; fx: FxKind; pos: [number, number, number] }
  | { type: 'STAGE_WIPE' }
  | { type: 'TRIGGER_ENDING'; endingId: 'A' | 'B' | 'C' };
