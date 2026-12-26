import type { GraphicsQuality } from '../render/CinematicRenderer';

export interface SaveData {
  playerName: string;
  highestStageUnlocked: number;
  collectedLogs: number[];
  graphics: GraphicsQuality;
}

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
          graphics: parsed.graphics === 'high' || parsed.graphics === 'light' ? parsed.graphics : 'auto'
        };
      }
    } catch {
      // Ignore storage errors in private mode
    }
    return {
      playerName: DEFAULT_NAMES[Math.floor(Math.random() * DEFAULT_NAMES.length)],
      highestStageUnlocked: 1,
      collectedLogs: [],
      graphics: 'auto'
    };
  }

  static save(data: SaveData): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage errors
    }
  }

  static setPlayerName(name: string): SaveData {
    const cur = this.load();
    cur.playerName = (name.trim() || 'ILMUWAN').slice(0, 14).toUpperCase();
    this.save(cur);
    return cur;
  }

  static setGraphics(graphics: GraphicsQuality): SaveData {
    const cur = this.load();
    cur.graphics = graphics;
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
