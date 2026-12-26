import type { SkillId } from '../net/protocol';

const svg = (body: string) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

export const SKILL_GLYPH: Record<SkillId, string> = {
  scan: svg('<path d="M16 27a11 11 0 1 1 11-11"/><path d="M16 21.5a5.5 5.5 0 1 1 5.5-5.5"/><path d="M16 16 27 27"/>'),
  blink: svg('<path d="m13 7 9 9-9 9"/><path d="m21 7 9 9-9 9" /><path d="M3 11h6M2 16h9M3 21h6"/>'),
  overcharge: svg('<path d="M18 3 7 18h8l-1 11 11-15h-8z" fill="currentColor" stroke="none"/>'),
  tesla: svg('<path d="M11 29 16 14l5 15M13 23h6"/><circle cx="16" cy="9.5" r="3.4" fill="currentColor" stroke="none"/><path d="m24 4-2.5 4 4 1.5L23 14M8 4l2.5 4-4 1.5L9 14"/>'),
  medmist: svg('<path d="M16 8v16M8 16h16" stroke-width="5.5" stroke-linecap="butt"/><path d="M4 9a14 14 0 0 1 5-5M28 23a14 14 0 0 1-5 5"/>'),
  cloak: svg('<path d="M3 16s5-8 13-8 13 8 13 8-5 8-13 8S3 16 3 16Z"/><circle cx="16" cy="16" r="3.6"/><path d="M5 27 27 5"/>'),
  decoy: svg('<circle cx="12" cy="9" r="4"/><path d="M4 27c0-6 3-10 8-10s8 4 8 10"/><path d="M20 5.5a4 4 0 0 1 0 7M23 17c3.400 1.500 5 5 5 10" stroke-dasharray="2.500 4"/>'),
  rewind: svg('<path d="M6 7v7h7"/><path d="M6.800 14A11 11 0 1 1 5 18"/><path d="M16 11v6l4 3"/>'),
  emp: svg('<circle cx="16" cy="16" r="3.800" fill="currentColor" stroke="none"/><path d="M16 3v5M16 24v5M3 16h5M24 16h5M6.800 6.800l3.500 3.500M21.700 21.700l3.500 3.500M25.200 6.800l-3.500 3.500M10.300 21.700l-3.500 3.500"/>'),
  track_quantum: svg('<path d="M16 3v26"/><path d="M11 7v18M21 7v18" opacity=".55"/><circle cx="16" cy="16" r="5" fill="currentColor" stroke="none"/><path d="M5 27h22"/>'),
  track_circuit: svg('<circle cx="6" cy="25" r="3"/><path d="M9 25h6v-8h6V9"/><circle cx="21" cy="6" r="3" fill="currentColor"/><path d="M15 17H7M21 13h6"/>'),
  track_scent: svg('<path d="M4 25c5 0 4-6 9-6s4-7 9-7"/><circle cx="25.500" cy="9" r="3" fill="currentColor"/><circle cx="8" cy="13" r="1.200" fill="currentColor"/><circle cx="16" cy="8" r="1.200" fill="currentColor"/><circle cx="21" cy="22" r="1.200" fill="currentColor"/>'),
  track_archive: svg('<path d="m4 8 8-3 8 3 8-3v19l-8 3-8-3-8 3z"/><path d="M12 5v19M20 8v19"/>'),
  track_tactical: svg('<path d="M5 11V5h6M21 5h6v6M27 21v6h-6M11 27H5v-6"/><circle cx="16" cy="16" r="4"/><path d="M16 9v3M16 20v3M9 16h3M20 16h3"/>'),
  shield: svg('<path d="M16 3 27 7v8c0 7-4.500 11.500-11 14C9.500 26.500 5 22 5 15V7z"/><path d="m11 15.500 4 4 6.500-7.500"/>')
};

export const GLYPH = {
  heart: svg('<path d="M16 27S4 19.500 4 11.500A6.500 6.500 0 0 1 16 8a6.500 6.500 0 0 1 12 3.500C28 19.500 16 27 16 27Z" fill="currentColor" stroke="none"/>'),
  battery: svg('<path d="M18 3 7 18h8l-1 11 11-15h-8z" fill="currentColor" stroke="none"/>'),
  lock: svg('<rect x="7" y="14" width="18" height="13" rx="2"/><path d="M11 14v-4a5 5 0 0 1 10 0v4"/>')
};
