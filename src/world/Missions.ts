import type { CarryId } from '../render/ItemModels';
import type { MonsterKind } from '../net/protocol';

/** A point in the world: coordinates, or "ruin:k" for the clear corner of a ruin's k-th room. */
export type Place = [number, number] | string;

export type Speaker = 'aris' | 'maya' | 'sari' | 'raka' | 'bima' | 'wijaya' | 'sistem';
export type Line = [Speaker, string];

export type PropKind = 'console' | 'panel' | 'machine' | 'valve' | 'genset' | 'crate' | 'cabinet' | 'pile' | 'pylon' | 'radio' | 'note' | 'seal' | 'none';
export type PuzzleId = 'sirkuit' | 'frekuensi' | 'gamelan' | 'kode' | 'reagen';

export interface Task {
  id: string;
  /** search: one of a group holds what is needed. deliver: consumes one carried `item`. */
  kind: 'hold' | 'take' | 'deliver' | 'puzzle' | 'search' | 'reach';
  at: Place;
  label: string;
  prop?: PropKind;
  sec?: number;
  item?: CarryId;
  puzzle?: PuzzleId;
  /** Puzzle difficulty 1..3. */
  level?: number;
  role?: 'engineer' | 'archivist';
  radius?: number;
  /** Read aloud over the radio when the task is done. */
  text?: string;
}

export interface Wave {
  at: number;
  kind: MonsterKind;
  n: number;
}

export interface Mission {
  title: string;
  hint: string;
  tasks: Task[];
  /** Tasks that must be finished; defaults to all. For searches, how many finds are needed. */
  need?: number;
  /** Radio chatter when the mission begins and when it is done. */
  say?: Line[];
  done?: Line[];
  /** Cutscene ids played before the mission starts / after it is finished. */
  cut?: string;
  cutAfter?: string;
  /** Doors lifted on completion. */
  opens?: string[];
  spawn?: [MonsterKind, Place][];
  /** Hold the area for this many seconds once the tasks are done. Progress stops when nobody is inside. */
  defend?: { at: Place; radius: number; sec: number; label: string; waves: Wave[] };
  /** Portal charging with failing pylons, from one percentage to another. */
  siege?: { from: number; to: number; sec: number; faultEvery: number; waves: Wave[] };
  /** Extra flags set on completion. */
  sets?: string[];
}
