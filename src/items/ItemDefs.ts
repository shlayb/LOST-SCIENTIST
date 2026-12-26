export type ItemId = 'battery' | 'medkit' | 'jamu' | 'kopi' | 'flare' | 'emp' | 'petasan' | 'crystal' | 'scanner' | 'crowbar';

/** How the hands move when the item is used, and when its effect lands. */
export type UseStyle = 'apply' | 'drink' | 'throw' | 'swing';

export interface ItemDef {
  name: string;
  desc: string;
  verb: string;
  style: UseStyle;
  /** Largest stack in one slot. For the crowbar this is its durability. */
  max: number;
  /** How many a single pickup gives. */
  give: number;
  css: string;
}

export const ITEMS: Record<ItemId, ItemDef> = {
  battery: { name: 'Sel Baterai', desc: 'Mengisi 38 baterai', verb: 'Pasang', style: 'apply', max: 3, give: 1, css: '#a6e07c' },
  medkit: { name: 'Kotak P3K', desc: 'Memulihkan 45 nyawa', verb: 'Obati', style: 'apply', max: 2, give: 1, css: '#ff7d68' },
  jamu: { name: 'Jamu Kunir Asam', desc: '20 nyawa, 40 stabilitas, stamina penuh', verb: 'Minum', style: 'drink', max: 2, give: 1, css: '#ffc24d' },
  kopi: { name: 'Kopi Joss', desc: 'Lari tanpa lelah dan lebih cepat, 12 detik', verb: 'Minum', style: 'drink', max: 2, give: 1, css: '#e39a62' },
  flare: { name: 'Suar', desc: 'Cahaya 20 detik. Membekukan Stalker, membakar Hound', verb: 'Lempar', style: 'throw', max: 3, give: 1, css: '#ff6a4a' },
  emp: { name: 'Granat EMP', desc: 'Melumpuhkan monster 4 detik, radius 6,5 m', verb: 'Lempar', style: 'throw', max: 3, give: 1, css: '#7cc8f5' },
  petasan: { name: 'Petasan', desc: 'Suaranya memancing Siren selama 8 detik', verb: 'Lempar', style: 'throw', max: 4, give: 2, css: '#ff5c8a' },
  crystal: { name: 'Kristal Takion', desc: '50 stabilitas dan semua skill langsung siap', verb: 'Serap', style: 'apply', max: 2, give: 1, css: '#c79bff' },
  scanner: { name: 'Pemindai Saku', desc: 'Menandai misi dan monster di sekitar', verb: 'Pindai', style: 'apply', max: 3, give: 2, css: '#6fe0d2' },
  crowbar: { name: 'Linggis', desc: 'Pukul monster di depanmu sampai terpental', verb: 'Pukul', style: 'swing', max: 8, give: 8, css: '#d9b48a' }
};

export const ITEM_IDS = Object.keys(ITEMS) as ItemId[];
export const INVENTORY_SLOTS = 4;

export interface ItemStack {
  id: ItemId;
  n: number;
}
export type Inventory = (ItemStack | null)[];

export const emptyInventory = (): Inventory => Array.from({ length: INVENTORY_SLOTS }, () => null);
export const cloneInventory = (inv: Inventory): Inventory => inv.map((s) => (s ? { ...s } : null));

export function canTake(inv: Inventory, id: ItemId): boolean {
  return inv.some((s) => !s || (s.id === id && s.n < ITEMS[id].max));
}

/** Adds up to n of an item and returns how many did not fit. */
export function addItem(inv: Inventory, id: ItemId, n: number): number {
  const max = ITEMS[id].max;
  for (const s of inv) {
    if (s?.id === id && n > 0) {
      const k = Math.min(n, max - s.n);
      s.n += k;
      n -= k;
    }
  }
  for (let i = 0; i < inv.length && n > 0; i++) {
    if (!inv[i]) {
      const k = Math.min(n, max);
      inv[i] = { id, n: k };
      n -= k;
    }
  }
  return n;
}

export function takeFromSlot(inv: Inventory, slot: number, n = 1): ItemId | null {
  const s = inv[slot];
  if (!s) return null;
  s.n -= n;
  if (s.n <= 0) inv[slot] = null;
  return s.id;
}

/** World placement per stage: item, x, z. Height follows the walkable floor. */
export const ITEM_SPAWNS: Record<number, [ItemId, number, number][]> = {
  1: [
    ['crowbar', 5.6, 31], ['medkit', -6.5, 37], ['flare', 3, 38], ['petasan', -24, 12], ['emp', 30, 9], ['kopi', -4.5, -15.5],
    ['scanner', -22, -30], ['jamu', 8.5, -44], ['flare', -5, -60], ['medkit', 8, -66], ['battery', 37, 18], ['petasan', -30, -16], ['crystal', 20, 44], ['emp', 22, -36]
  ],
  2: [
    ['flare', -40, -8], ['petasan', -33, 6], ['petasan', -15, -5], ['medkit', -22, 20], ['crowbar', -43, 8], ['kopi', -36, -26], ['medkit', 21, -12],
    ['emp', 34, 10], ['jamu', 24, -20], ['crystal', 42, -10], ['flare', 14, 7], ['battery', 40, 30], ['scanner', 20, 34], ['petasan', 13, -22]
  ],
  3: [
    ['flare', -4, 28], ['medkit', 5, 28], ['crowbar', -6, 24], ['emp', -5.5, -4], ['kopi', 6, 4], ['flare', -30, 10], ['battery', -36, 30], ['jamu', -36, -16],
    ['medkit', -22, -30], ['scanner', 36, 14], ['emp', 36, -14], ['crystal', 24, -34], ['petasan', 4, -16], ['flare', 7, -31]
  ],
  4: [
    ['flare', -2, 68], ['emp', 5, 61], ['kopi', -11, 60], ['medkit', 10, 56], ['petasan', -12, 38], ['crowbar', 3, 46], ['jamu', 12, 22], ['battery', -11, 20],
    ['emp', -3, -10], ['flare', 11, -18], ['medkit', -12, -30], ['crystal', 4, -42], ['kopi', -7, -50], ['battery', 12, -62], ['scanner', -12, -66]
  ],
  5: [
    ['emp', -8, 20], ['emp', 8, 20], ['flare', -14, -7], ['flare', 14, -7], ['medkit', -21, 12], ['medkit', 21, 12], ['kopi', 6, -13], ['jamu', -6, -13],
    ['crystal', -24, 26], ['crowbar', 4, 15], ['petasan', 24, 26], ['battery', -26, 0], ['scanner', 26, 0], ['battery', 4, 34]
  ]
};

const CRATE_TABLE: ItemId[] = ['medkit', 'medkit', 'flare', 'flare', 'emp', 'battery', 'battery', 'jamu', 'kopi', 'petasan', 'crystal'];
export const rollCrateItem = (): ItemId => CRATE_TABLE[Math.floor(Math.random() * CRATE_TABLE.length)];
