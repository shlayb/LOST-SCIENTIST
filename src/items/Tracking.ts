import type { MonsterNetState, PlayerNetState, ScientistRole, WorldSnapshot } from '../net/protocol';
import type { InteractableItem } from '../world/StageTypes';
import { ITEM_IDS, ITEMS, ItemId } from './ItemDefs';

/** What each character's expertise picks up, on top of the current mission target. */
export const TRACK: Record<ScientistRole, { items: ItemId[]; logs: boolean; crate: boolean; monsters: boolean; seconds: number }> = {
  physicist: { items: ['crystal'], logs: false, crate: false, monsters: false, seconds: 20 },
  engineer: { items: ['battery', 'crowbar', 'scanner', 'emp'], logs: false, crate: false, monsters: false, seconds: 20 },
  biochemist: { items: ['medkit', 'jamu', 'kopi'], logs: false, crate: false, monsters: false, seconds: 20 },
  archivist: { items: ITEM_IDS, logs: true, crate: true, monsters: false, seconds: 30 },
  security: { items: ['flare', 'emp', 'petasan', 'crowbar'], logs: false, crate: false, monsters: true, seconds: 18 }
};

export interface TrackTarget {
  id: string;
  kind: 'mission' | 'item' | 'log' | 'crate' | 'monster';
  item?: ItemId;
  label: string;
  css: string;
  x: number;
  y: number;
  z: number;
}

export const MONSTER_NAME: Record<MonsterNetState['type'], string> = { echo: 'Time-Echo', siren: 'Siren', stalker: 'Stalker', hound: 'Hound' };

/** Mission points that can be acted on right now; locked ones are left out. */
export function missionTargets(items: InteractableItem[], flags: WorldSnapshot['flags'], me: PlayerNetState): TrackTarget[] {
  const out: TrackTarget[] = [];
  for (const it of items) {
    if (!it.isObjectiveTarget) continue;
    const prompt = it.getPrompt(flags, me);
    if (!prompt || /^\[(Gerbang )?Terkunci/.test(prompt)) continue;
    if (out.some((o) => Math.hypot(o.x - it.x, o.z - it.z) < 0.5)) continue;
    out.push({ id: it.id, kind: 'mission', label: 'Target misi', css: '#ffb066', x: it.x, y: it.y, z: it.z });
  }
  return out;
}

export function trackTargets(role: ScientistRole, items: InteractableItem[], snap: WorldSnapshot, me: PlayerNetState): TrackTarget[] {
  const t = TRACK[role];
  const out = missionTargets(items, snap.flags, me);
  for (const it of items) {
    if (it.pickup && t.items.includes(it.pickup) && !snap.flags[it.id]) {
      out.push({ id: it.id, kind: 'item', item: it.pickup, label: ITEMS[it.pickup].name, css: ITEMS[it.pickup].css, x: it.x, y: it.y, z: it.z });
    } else if (t.logs && it.logId && !snap.flags[`log_${it.logId}_read`]) {
      out.push({ id: it.id, kind: 'log', label: 'Dokumen', css: '#f4e3bd', x: it.x, y: it.y, z: it.z });
    } else if (t.crate && it.id === 'supply_crate' && !snap.flags.supply_crate) {
      out.push({ id: it.id, kind: 'crate', label: 'Peti darurat', css: '#b7c58a', x: it.x, y: it.y, z: it.z });
    }
  }
  for (const d of snap.drops) {
    if (t.items.includes(d.item)) out.push({ id: d.id, kind: 'item', item: d.item, label: ITEMS[d.item].name, css: ITEMS[d.item].css, x: d.x, y: d.y + 0.5, z: d.z });
  }
  if (t.monsters) {
    for (const m of snap.monsters) out.push({ id: m.id, kind: 'monster', label: MONSTER_NAME[m.type], css: '#ff5a45', x: m.x, y: m.y + 1.4, z: m.z });
  }
  return out;
}
