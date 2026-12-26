import type { Inventory } from '../items/ItemDefs';
import type { ScientistRole } from '../net/protocol';
import type { GraphicsQuality } from '../render/CinematicRenderer';

export interface SaveData {
  playerName: string;
  highestStageUnlocked: number;
  collectedLogs: number[];
  graphics: GraphicsQuality;
  sensitivity: number;
  volume: number;
  fov: number;
}

const num = (v: unknown, lo: number, hi: number, fallback: number): number =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : fallback;

/** Where the current playthrough stands. Written at the start of every mission. */
export interface RunSave {
  stage: number;
  flags: Record<string, boolean | number | string>;
  inv: Partial<Record<ScientistRole, Inventory>>;
  pos: [number, number];
}

const RUN_KEY = 'lost_scientist_run_v1';
const STORAGE_KEY = 'zp_ugm_2345_save_v1';

const DEFAULT_NAMES = ['DR. ARIS', 'IR. MAYA', 'DR. SARI', 'RAKA', 'BIMA'];

export class SaveManager {
  static load(): SaveData {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SaveData>;
        return {
          playerName:
            typeof parsed.playerName === 'string' && parsed.playerName.trim().length > 0
              ? parsed.playerName.trim().slice(0, 14).toUpperCase()
              : DEFAULT_NAMES[Math.floor(Math.random() * DEFAULT_NAMES.length)],
          highestStageUnlocked: Math.max(1, Math.min(5, Number(parsed.highestStageUnlocked) || 1)),
          collectedLogs: Array.isArray(parsed.collectedLogs)
            ? Array.from(new Set(parsed.collectedLogs.filter((n) => typeof n === 'number' && n >= 1 && n <= 10)))
            : [],
          graphics: parsed.graphics === 'high' || parsed.graphics === 'light' ? parsed.graphics : 'auto',
          sensitivity: num(parsed.sensitivity, 0.2, 3, 1),
          volume: num(parsed.volume, 0, 1, 0.8),
          fov: num(parsed.fov, 55, 95, 70)
        };
      }
    } catch {
      // Ignore storage errors in private mode
    }
    return {
      playerName: DEFAULT_NAMES[Math.floor(Math.random() * DEFAULT_NAMES.length)],
      highestStageUnlocked: 1,
      collectedLogs: [],
      graphics: 'auto',
      sensitivity: 1,
      volume: 0.8,
      fov: 70
    };
  }

  static save(data: SaveData): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage errors
    }
  }

  static loadRun(): RunSave | null {
    try {
      const r = JSON.parse(localStorage.getItem(RUN_KEY) ?? 'null') as RunSave | null;
      return r && r.stage >= 1 && r.stage <= 5 && r.flags && Array.isArray(r.pos) ? r : null;
    } catch {
      return null;
    }
  }

  static saveRun(run: RunSave | null): void {
    try {
      if (run) localStorage.setItem(RUN_KEY, JSON.stringify(run));
      else localStorage.removeItem(RUN_KEY);
    } catch {
      // Private mode: the run simply is not kept
    }
  }

  static setPlayerName(name: string): SaveData {
    const cur = this.load();
    cur.playerName = (name.trim() || 'ILMUWAN').slice(0, 14).toUpperCase();
    this.save(cur);
    return cur;
  }

  static setSettings(patch: Partial<Pick<SaveData, 'graphics' | 'sensitivity' | 'volume' | 'fov'>>): SaveData {
    const cur = { ...this.load(), ...patch };
    this.save(cur);
    return cur;
  }

  static unlockStage(stage: number): SaveData {
    const cur = this.load();
    if (stage > cur.highestStageUnlocked) {
      cur.highestStageUnlocked = Math.min(5, stage);
      this.save(cur);
    }
    return cur;
  }

  static addCollectedLog(logId: number): SaveData {
    const cur = this.load();
    if (!cur.collectedLogs.includes(logId)) {
      cur.collectedLogs.push(logId);
      cur.collectedLogs.sort((a, b) => a - b);
      this.save(cur);
    }
    return cur;
  }
}
