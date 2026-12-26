import type { GraphicsQuality } from '../render/CinematicRenderer';
import { MOODS, STAGE_MOOD } from '../render/Atmosphere';
import { SaveData } from '../core/SaveManager';
import {
  ALL_ROLES,
  LobbyPlayerInfo,
  MonsterNetState,
  PlayerNetState,
  ROLE_META,
  ScientistRole,
  WorldSnapshot
} from '../net/protocol';
import { ENDING_SCRIPTS, LORE_LOGS, PROLOGUE, STAGE_TITLES } from '../world/LoreLogsData';
import { INVENTORY_SLOTS, ITEMS } from '../items/ItemDefs';
import type { GameArt } from '../render/Icons';
import type { PhysicsWorld } from '../core/PhysicsAABB';
import type { TrackTarget } from '../items/Tracking';
import { MapFrame, MapView } from './MapView';
import { GLYPH, SKILL_GLYPH } from './glyphs';
import { ModalKind } from '../world/StageTypes';

export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

const GRAPHICS_LABEL: Record<GraphicsQuality, string> = { auto: 'Otomatis', high: 'Tinggi', light: 'Ringan' };
const REAGENT_LABEL: Record<string, string> = { CYAN: 'Sian-Lumut', SULFUR: 'Sulfur-Merapi', VIOLET: 'Isotop-Ungu' };

const pingClass = (ms: number): string => (ms > 180 ? 'bad' : ms > 90 ? 'mid' : 'ok');
const SKILL_KEYS = ['Q', 'R', 'Z'] as const;
const key = (k: string) => `<kbd>${k}</kbd>`;

/** Stage scripts write prompts as "[Tahan E] Lakukan sesuatu >>"; the HUD shows a key cap and plain text. */
function parsePrompt(raw: string): { cap: string; hold: boolean; locked: boolean; text: string } {
  const text = raw.replace(/\s*>>\s*$/, '');
  const m = /^\[(Tahan )?E\]\s*(.*)$/.exec(text);
  if (m) return { cap: 'E', hold: Boolean(m[1]), locked: false, text: m[2] };
  const lock = /^\[(?:Gerbang )?Terkunci(?:\s*—\s*([^\]]*))?\]\s*(.*)$/.exec(text);
  if (lock) return { cap: '', hold: false, locked: true, text: (lock[1] || lock[2] || '').trim() };
  return { cap: '', hold: false, locked: false, text };
}

export type SettingsPatch = Partial<Pick<SaveData, 'graphics' | 'sensitivity' | 'volume' | 'fov'>>;

export interface HudState {
  me: PlayerNetState;
  staminaPct: number;
  skillCooldown: [number, number, number];
  selectedSlot: number;
  snapshot: WorldSnapshot;
  promptText: string | null;
  holdPct: number;
  fps: number;
  /** Round trip to the host in ms, or null when this player is the host or alone. */
  rtt: number | null;
  /** The cursor is free although the game expects to own it. */
  needsClick: boolean;
}

export interface UICallbacks {
  onNameChange: (name: string) => void;
  onSettings: (patch: SettingsPatch) => void;
  onResume: () => void;
  onHostCreate: () => void;
  onClientJoin: (code: string) => void;
  onStartSolo: () => void;
  onSelectRole: (role: ScientistRole, ready: boolean) => void;
  onHostChangeStage: (stage: number) => void;
  onHostLaunch: () => void;
  onLeaveLobby: () => void;
  onPrologueContinue: () => void;
  onModalSubmit: (targetId: string, value: string) => void;
  onCloseModal: () => void;
  onSendChat: (text: string) => void;
  onRetryStage: () => void;
  onReturnMainMenu: () => void;
}

export class GameUI {
  private root: HTMLElement;
  private markersLayer: HTMLElement;
  private cracksOverlay: HTMLElement;
  private cb: UICallbacks;

  private activeScreen: 'menu' | 'lobby' | 'cutscene' | 'hud' | 'wipe' = 'menu';
  private activeModal: { kind: ModalKind | 'archive' | 'single_log'; targetId?: string; logId?: number } | null = null;
  private chatOpen = false;
  private radioHistory: { sender: string; text: string; isMimic?: boolean; isSystem?: boolean; at: number }[] = [];
  private lastHtml: Record<string, string> = {};
  private latestFlags: WorldSnapshot['flags'] | null = null;
  private art: GameArt | null = null;
  private map = new MapView();
  private bigMap = false;
  private netAt = 0;
  private pauseEl: HTMLElement | null = null;
  private pausedAt = 0;
  private lastInv: string[] = [];
  private merapiDeg = 0;
  private merapiVisible = true;

  // Cached HUD DOM nodes for fast 60fps updates
  private hudEls: Record<string, HTMLElement> = {};
  private cctvCanvas: HTMLCanvasElement | null = null;

  constructor(root: HTMLElement, markersLayer: HTMLElement, cracksOverlay: HTMLElement, cb: UICallbacks) {
    this.root = root;
    this.markersLayer = markersLayer;
    this.cracksOverlay = cracksOverlay;
    this.cb = cb;
    window.addEventListener('resize', () => this.fitHud());
  }

  /** The HUD is laid out for 1280x720 and scales with the window, gently on large screens. */
  private fitHud(): void {
    const hud = document.getElementById('hud');
    if (!hud) return;
    const r = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    hud.style.setProperty('zoom', String(r < 1 ? Math.max(0.5, r) : 1 + (r - 1) * 0.5));
  }

  isModalOrChatOpen(): boolean {
    return this.activeScreen !== 'hud' || this.activeModal !== null || this.chatOpen || this.pauseEl !== null;
  }

  setArt(art: GameArt): void {
    this.art = art;
    this.map.setIcons(art.items);
  }

  private portrait(role: ScientistRole): string {
    return this.art ? `<img src="${this.art.portraits[role]}" alt="" draggable="false" />` : '';
  }

  // ==========================================================================
  // MAIN MENU
  // ==========================================================================
  showMainMenu(save: SaveData, errorMsg = ''): void {
    this.hidePause();
    this.activeScreen = 'menu';
    this.activeModal = null;
    this.chatOpen = false;
    this.radioHistory = [];
    this.markersLayer.innerHTML = '';
    this.cracksOverlay.classList.add('hidden');

    this.root.innerHTML = `
      <main class="screen title-screen">
        <header>
          <h1 class="game-title">Lost<br />Scientist</h1>
          <p class="game-sub">Bulaksumur 2345</p>
        </header>

        ${errorMsg ? `<p class="notice" role="alert">${escapeHtml(errorMsg)}</p>` : ''}

        <nav class="title-menu" aria-label="Menu utama">
          <button id="btn-solo" class="plate primary"><b>Main sendiri</b></button>
          <button id="btn-host" class="plate"><b>Buat ekspedisi</b><small>2–5 pemain</small></button>
          <form id="join-form" class="plate join">
            <input id="inp-code" placeholder="Kode UGM-XXXX" maxlength="8" autocomplete="off" spellcheck="false" aria-label="Kode ruang" />
            <button id="btn-join" type="submit">Gabung</button>
          </form>
          <div class="plate-row">
            <button id="btn-settings" class="plate small"><b>Pengaturan</b></button>
            <button id="btn-controls" class="plate small"><b>Kontrol</b></button>
            <button id="btn-logs" class="plate small"><b>Arsip</b><small>${save.collectedLogs.length}/10</small></button>
          </div>
        </nav>

        <label class="callsign">
          <span>Nama</span>
          <input id="inp-name" maxlength="14" value="${escapeHtml(save.playerName)}" autocomplete="off" spellcheck="false" />
        </label>
      </main>
    `;

    const nameInp = document.getElementById('inp-name') as HTMLInputElement;
    nameInp.addEventListener('change', () => this.cb.onNameChange(nameInp.value));

    document.getElementById('btn-host')!.addEventListener('click', () => {
      this.cb.onNameChange(nameInp.value);
      this.cb.onHostCreate();
    });

    document.getElementById('join-form')!.addEventListener('submit', (e) => {
      e.preventDefault();
      this.cb.onNameChange(nameInp.value);
      const code = (document.getElementById('inp-code') as HTMLInputElement).value;
      this.cb.onClientJoin(code);
    });

    document.getElementById('btn-solo')!.addEventListener('click', () => {
      this.cb.onNameChange(nameInp.value);
      this.cb.onStartSolo();
    });

    document.getElementById('btn-logs')!.addEventListener('click', () => {
      this.showMenuSheet(save, `Arsip UGM`, `${save.collectedLogs.length} dari 10 dokumen ditemukan`, this.archiveList(save.collectedLogs));
    });
    document.getElementById('btn-controls')!.addEventListener('click', () => {
      this.showMenuSheet(save, 'Kontrol', '', this.controlsList());
    });
    document.getElementById('btn-settings')!.addEventListener('click', () => {
      this.showMenuSheet(save, 'Pengaturan', '', this.settingsForm(save));
      this.bindSettings(document.querySelector('.sheet-body')!, save);
    });
  }

  private settingsForm(save: SaveData): string {
    const slider = (id: string, label: string, min: number, max: number, step: number, value: number) => `
      <label class="setting">
        <span>${label}</span>
        <input type="range" data-set="${id}" min="${min}" max="${max}" step="${step}" value="${value}" />
        <output></output>
      </label>`;
    return `
      <div class="settings">
        ${slider('sensitivity', 'Kecepatan mouse', 0.2, 3, 0.05, save.sensitivity)}
        ${slider('fov', 'Luas pandang', 55, 95, 1, save.fov)}
        ${slider('volume', 'Suara', 0, 1, 0.05, save.volume)}
        <div class="setting">
          <span>Grafik</span>
          <div class="segmented" role="group" aria-label="Kualitas grafik">
            ${(['auto', 'high', 'light'] as GraphicsQuality[]).map((q) => `<button data-graphics="${q}" aria-pressed="${save.graphics === q}">${GRAPHICS_LABEL[q]}</button>`).join('')}
          </div>
        </div>
        <div class="setting">
          <span>Layar penuh</span>
          <div class="segmented"><button data-fullscreen aria-pressed="${Boolean(document.fullscreenElement)}">${document.fullscreenElement ? 'Aktif' : 'Nyalakan'}</button></div>
        </div>
      </div>`;
  }

  private bindSettings(host: Element, save: SaveData): void {
    host.querySelectorAll<HTMLInputElement>('[data-set]').forEach((inp) => {
      const id = inp.dataset.set as 'sensitivity' | 'fov' | 'volume';
      const show = () => {
        const v = Number(inp.value);
        inp.style.setProperty('--fill', `${((v - Number(inp.min)) / (Number(inp.max) - Number(inp.min))) * 100}%`);
        (inp.nextElementSibling as HTMLElement).textContent = id === 'volume' ? `${Math.round(v * 100)}` : id === 'fov' ? `${v}°` : v.toFixed(2);
      };
      show();
      inp.addEventListener('input', () => {
        show();
        save[id] = Number(inp.value);
        this.cb.onSettings({ [id]: Number(inp.value) });
      });
    });
    host.querySelectorAll<HTMLElement>('[data-graphics]').forEach((b) => {
      b.addEventListener('click', () => {
        const q = b.dataset.graphics as GraphicsQuality;
        save.graphics = q;
        host.querySelectorAll('[data-graphics]').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
        this.cb.onSettings({ graphics: q });
      });
    });
    host.querySelector<HTMLElement>('[data-fullscreen]')?.addEventListener('click', async (e) => {
      const b = e.currentTarget as HTMLElement;
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {
        // Refused by the browser: the label below stays truthful
      }
      b.setAttribute('aria-pressed', String(Boolean(document.fullscreenElement)));
      b.textContent = document.fullscreenElement ? 'Aktif' : 'Nyalakan';
    });
  }

  private controlsList(): string {
    const rows: [string, string][] = [
      [['W', 'A', 'S', 'D'].map(key).join(''), 'Jalan'],
      [key('Spasi'), 'Loncat'],
      [key('Shift'), 'Lari. Berisik, dan memakai stamina'],
      [`${key('Ctrl')}${key('C')}`, 'Mengendap, hampir tanpa suara'],
      [`${key('Q')}${key('R')}`, 'Dua skill khas karaktermu'],
      [key('Z'), 'Lacak target misi dan barang sesuai keahlianmu'],
      [key('M'), 'Peta besar'],
      [`${key('1')}–${key('5')}`, 'Pilih item. Scroll mouse juga bisa'],
      [key('Klik kiri'), 'Pakai, lempar, atau pukul dengan item di tangan'],
      [key('G'), 'Jatuhkan item'],
      [key('E'), 'Ambil. Tahan untuk memperbaiki atau membangunkan rekan'],
      [key('F'), 'Senter'],
      [key('X'), 'Kembali ke item sebelumnya'],
      [key('V'), 'Ping: tandai monster, item, atau titik yang kamu bidik. Klik tengah juga bisa'],
      [key('T'), 'Pesan radio'],
      [key('Tab'), 'Arsip'],
      [key('Esc'), 'Jeda']
    ];
    return `<dl class="controls">${rows.map(([k, d]) => `<div><dt>${k}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
  }

  private archiveList(collected: number[]): string {
    return `<ol class="archive">${LORE_LOGS.map((l) => {
      const ok = collected.includes(l.id);
      return ok
        ? `<li><h3>${l.title}</h3><p class="meta">${l.authorDate}</p><p>${l.content}</p></li>`
        : `<li class="missing"><h3>Dokumen ${l.id} belum ditemukan</h3><p class="meta">Cari di stage ${l.stage}</p></li>`;
    }).join('')}</ol>`;
  }

  private showMenuSheet(save: SaveData, title: string, sub: string, content: string): void {
    this.root.innerHTML = `
      <main class="screen sheet-screen">
        <section class="sheet">
          <header class="sheet-head">
            <div><h2>${title}</h2>${sub ? `<p class="meta">${sub}</p>` : ''}</div>
            <button id="btn-back-menu" class="btn">Kembali</button>
          </header>
          <div class="sheet-body">${content}</div>
        </section>
      </main>
    `;
    document.getElementById('btn-back-menu')!.addEventListener('click', () => this.showMainMenu(save));
  }

  // ==========================================================================
  // MULTIPLAYER LOBBY (2-5 PLAYERS)
  // ==========================================================================
  showLobby(
    roomCode: string,
    localId: string,
    isHost: boolean,
    stageIndex: number,
    highestStage: number,
    players: LobbyPlayerInfo[]
  ): void {
    this.activeScreen = 'lobby';
    const me = players.find((p) => p.id === localId) ?? players[0];
    const takenRoles = new Set(players.filter((p) => p.id !== localId).map((p) => p.role));
    const solo = roomCode === 'SOLO';
    const mine = ROLE_META[me?.role ?? 'physicist'];

    const cards = ALL_ROLES.map((r) => {
      const meta = ROLE_META[r];
      const taken = takenRoles.has(r);
      return `
        <button class="hero" data-role="${r}" style="--role:${meta.cssColor}" aria-pressed="${me?.role === r}" ${taken ? 'disabled' : ''}>
          ${this.portrait(r)}
          <span><b>${meta.codeName}</b><small>${taken ? 'Dipakai rekan' : meta.title}</small></span>
        </button>`;
    }).join('');

    const skill = (i: 0 | 1 | 2) => {
      const k = mine.skills[i];
      return `
        <div class="skill-card">
          <div class="skill-icon">${SKILL_GLYPH[k.id]}</div>
          <div>
            <h3>${k.name} ${key(SKILL_KEYS[i])}</h3>
            <p>${k.desc}</p>
            <p class="cost">${k.batteryCost > 0 ? `${k.batteryCost} baterai, ` : ''}jeda ${k.cooldownSec} detik</p>
          </div>
        </div>`;
    };

    const crew = Array.from({ length: solo ? 0 : 5 }, (_, idx) => {
      const p = players[idx];
      if (!p) return `<li class="empty"><span></span>Kosong</li>`;
      const state = p.isHost ? 'Ketua' : p.ready ? 'Siap' : 'Memilih';
      return `<li style="--role:${ROLE_META[p.role].cssColor}">${this.portrait(p.role)}<div><b>${escapeHtml(p.name)}</b><small class="${p.ready || p.isHost ? 'ok' : ''}">${state}</small></div></li>`;
    }).join('');

    const st = STAGE_TITLES[stageIndex] ?? STAGE_TITLES[1];

    this.root.innerHTML = `
      <main class="screen lobby" style="--role:${mine.cssColor}">
        <header class="lobby-top">
          <div class="mission">
            <span class="stage-no">${stageIndex}</span>
            <div><h2>${st.name}</h2><p>${st.subtitle}</p></div>
            ${
              isHost && highestStage > 1
                ? `<div class="stepper">
                    <button id="btn-prev-st" aria-label="Stage sebelumnya" ${stageIndex <= 1 ? 'disabled' : ''}>‹</button>
                    <button id="btn-next-st" aria-label="Stage berikutnya" ${stageIndex >= highestStage ? 'disabled' : ''}>›</button>
                  </div>`
                : ''
            }
          </div>
          ${solo ? '' : `<div class="room"><small>Kode ruang</small><output>${escapeHtml(roomCode)}</output><button id="btn-copy-code" class="btn">Salin</button></div>`}
        </header>

        <section class="hero-detail">
          <div class="hero-big">${this.portrait(mine.id)}</div>
          <div class="hero-info">
            <p class="hero-title">${mine.title}</p>
            <h1>${mine.codeName}</h1>
            <div class="skills">${skill(0)}${skill(1)}${skill(2)}</div>
            <p class="passive"><b>Pasif</b> ${mine.passiveDesc}</p>
            <div class="loadout"><b>Bawaan</b>${mine.startItems.map((id) => `<span>${this.art ? `<img src="${this.art.items[id]}" alt="" />` : ''}${ITEMS[id].name}</span>`).join('')}</div>
          </div>
        </section>
        ${solo ? '' : `<ul class="crew">${crew}</ul>`}

        <footer class="lobby-bottom">
          <button id="btn-leave-lobby" class="btn quiet">Keluar</button>
          <div class="heroes">${cards}</div>
          ${
            isHost
              ? `<button id="btn-launch" class="plate primary go"><b>Mulai</b></button>`
              : `<button id="btn-ready" class="plate primary go"><b>${me?.ready ? 'Batal siap' : 'Siap'}</b></button>`
          }
        </footer>
      </main>
    `;

    document.getElementById('btn-copy-code')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(roomCode).catch(() => {});
      (document.getElementById('btn-copy-code') as HTMLButtonElement).textContent = 'Tersalin';
    });

    document.querySelectorAll('.hero').forEach((el) => {
      el.addEventListener('click', () => {
        const r = (el as HTMLElement).dataset.role as ScientistRole;
        if (!takenRoles.has(r) && me) {
          this.cb.onSelectRole(r, me.ready);
        }
      });
    });

    document.getElementById('btn-leave-lobby')!.addEventListener('click', () => this.cb.onLeaveLobby());

    if (isHost) {
      document.getElementById('btn-prev-st')?.addEventListener('click', () => this.cb.onHostChangeStage(stageIndex - 1));
      document.getElementById('btn-next-st')?.addEventListener('click', () => this.cb.onHostChangeStage(stageIndex + 1));
      document.getElementById('btn-launch')!.addEventListener('click', () => this.cb.onHostLaunch());
    } else {
      document.getElementById('btn-ready')!.addEventListener('click', () => {
        if (me) this.cb.onSelectRole(me.role, !me.ready);
      });
    }
  }

  // ==========================================================================
  // PROLOGUE & 3 ENDINGS
  // ==========================================================================
  showPrologue(): void {
    this.hidePause();
    this.activeScreen = 'cutscene';
    this.markersLayer.innerHTML = '';
    this.root.innerHTML = `
      <main class="screen story-screen">
        <article class="story">
          <p class="meta">${PROLOGUE.place}<br />${PROLOGUE.time}</p>
          <p class="d1">${PROLOGUE.lines[0]}</p>
          <p class="d2">${PROLOGUE.lines[1]}</p>
          <p class="coords d3"><b>${PROLOGUE.coords}</b>${PROLOGUE.zone}</p>
          <p class="d4">${PROLOGUE.lines[2]}</p>
          <button id="btn-prologue-go" class="btn primary">Buka visor</button>
        </article>
      </main>
    `;
    document.getElementById('btn-prologue-go')!.addEventListener('click', () => this.cb.onPrologueContinue());
  }

  showEnding(endingId: 'A' | 'B' | 'C', collectedLogsCount: number): void {
    this.hidePause();
    this.activeScreen = 'cutscene';
    this.activeModal = null;
    this.markersLayer.innerHTML = '';
    this.cracksOverlay.classList.add('hidden');
    const data = ENDING_SCRIPTS[endingId];
    this.root.innerHTML = `
      <main class="screen story-screen">
        <article class="story ending">
          <p class="meta">${endingId === 'C' ? 'Ending sejati' : `Ending ${endingId}`}</p>
          <h2>${data.title}</h2>
          <p class="lede">${data.subtitle}</p>
          ${data.body.split(/\n\s*\n/).map((para) => `<p>${para.replace(/\n/g, ' ')}</p>`).join('')}
          <p class="meta">${collectedLogsCount} dari 10 dokumen UGM ditemukan</p>
          <button id="btn-end-menu" class="btn primary">Kembali ke menu</button>
        </article>
      </main>
    `;
    document.getElementById('btn-end-menu')!.addEventListener('click', () => this.cb.onReturnMainMenu());
  }

  showStageWipe(isHost: boolean, stageIndex: number): void {
    this.hidePause();
    this.activeScreen = 'wipe';
    this.activeModal = null;
    this.markersLayer.innerHTML = '';
    this.root.innerHTML = `
      <main class="screen wipe-screen">
        <section class="wipe">
          <h2>Seluruh kru tumbang</h2>
          <p>Stage ${stageIndex} sudah tersimpan. Kalian bisa mencoba lagi dari awal stage ini.</p>
          <div class="field-row">
            ${isHost ? `<button id="btn-retry-stage" class="btn primary">Ulangi stage</button>` : `<span class="meta">Menunggu ketua tim mengulang stage</span>`}
            <button id="btn-wipe-menu" class="btn quiet">Keluar ke menu</button>
          </div>
        </section>
      </main>
    `;
    document.getElementById('btn-retry-stage')?.addEventListener('click', () => this.cb.onRetryStage());
    document.getElementById('btn-wipe-menu')!.addEventListener('click', () => this.cb.onReturnMainMenu());
  }

  // ==========================================================================
  // PAUSE MENU
  // ==========================================================================
  showPause(save: SaveData, opts: { solo: boolean; canRestart: boolean; stage: number }): void {
    this.hidePause();
    this.pausedAt = performance.now();
    const el = document.createElement('div');
    el.className = 'pause';
    el.innerHTML = `
      <nav class="pause-menu" aria-label="Menu jeda">
        <h2>Jeda</h2>
        ${opts.solo ? '' : '<p class="meta">Rekanmu masih bermain. Monster tetap bergerak.</p>'}
        <button class="plate primary" data-act="resume"><b>Lanjutkan</b>${key('Esc')}</button>
        <button class="plate" data-tab="settings"><b>Pengaturan</b></button>
        <button class="plate" data-tab="controls"><b>Kontrol</b></button>
        <button class="plate" data-tab="archive"><b>Arsip</b><small>${save.collectedLogs.length}/10</small></button>
        ${opts.canRestart ? `<button class="plate" data-act="restart"><b>Ulangi stage ${opts.stage}</b></button>` : ''}
        <button class="plate danger" data-act="quit"><b>Keluar ke menu</b></button>
      </nav>
      <section class="pause-panel"></section>
    `;
    this.root.append(el);
    this.pauseEl = el;
    const panel = el.querySelector('.pause-panel')!;

    const open = (tab: string) => {
      el.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.tab === tab)));
      panel.innerHTML =
        tab === 'settings'
          ? `<h3>Pengaturan</h3>${this.settingsForm(save)}`
          : tab === 'controls'
            ? `<h3>Kontrol</h3>${this.controlsList()}`
            : `<h3>Arsip UGM</h3>${this.archiveList(save.collectedLogs)}`;
      if (tab === 'settings') this.bindSettings(panel, save);
      panel.scrollTop = 0;
    };
    open('settings');
    el.querySelectorAll<HTMLElement>('[data-tab]').forEach((b) => b.addEventListener('click', () => open(b.dataset.tab!)));
    el.querySelectorAll<HTMLElement>('[data-act]').forEach((b) =>
      b.addEventListener('click', () => {
        const act = b.dataset.act!;
        if (act === 'resume') return this.cb.onResume();
        // Leaving throws away stage progress, so the button asks once
        if (!b.classList.contains('sure')) {
          b.classList.add('sure');
          b.querySelector('b')!.textContent = act === 'quit' ? 'Yakin keluar?' : 'Yakin mengulang?';
          return;
        }
        this.hidePause();
        if (act === 'quit') this.cb.onReturnMainMenu();
        else this.cb.onRetryStage();
      })
    );
  }

  hidePause(): void {
    this.pauseEl?.remove();
    this.pauseEl = null;
  }

  pauseAge(): number {
    return performance.now() - this.pausedAt;
  }

  /** Short message on the right edge, e.g. a pickup or a refused action. */
  toast(text: string, icon = ''): void {
    const host = this.hudEls.toasts;
    if (!host || this.activeScreen !== 'hud') return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `${icon ? `<img src="${icon}" alt="" />` : ''}<span>${escapeHtml(text)}</span>`;
    host.append(t);
    while (host.children.length > 4) host.firstElementChild!.remove();
    window.setTimeout(() => t.remove(), 2600);
  }

  // ==========================================================================
  // IN-GAME HUD
  // ==========================================================================
  mountInGameHUD(stageIndex: number, roomCode: string): void {
    this.hidePause();
    this.activeScreen = 'hud';
    this.activeModal = null;
    this.chatOpen = false;
    this.lastHtml = {};
    this.lastInv = [];
    this.bigMap = false;
    const stTitle = STAGE_TITLES[stageIndex]?.name ?? `Stage ${stageIndex}`;
    this.merapiDeg = (MOODS[STAGE_MOOD[stageIndex] ?? 'senja'].merapiAzimuth * 180) / Math.PI;
    this.merapiVisible = !MOODS[STAGE_MOOD[stageIndex] ?? 'senja'].indoor;

    const slots = Array.from({ length: INVENTORY_SLOTS + 1 }, (_, i) => `<div class="slot" id="slot-${i}"><i class="num">${i + 1}</i><div class="slot-body"></div></div>`).join('');

    this.root.innerHTML = `
      <div class="hud" id="hud">
        <div class="minimap"><canvas id="hud-map" width="400" height="340"></canvas><span class="map-key">${key('M')}</span><div id="hud-track" class="track-timer hidden"></div></div>
        <div id="hud-net" class="net"></div>
        <div class="hud-right">
          <section class="hud-mission panel">
            <header><span class="stage-no">${stageIndex}</span><b>${stTitle}</b>${roomCode === 'SOLO' ? '' : `<small>${escapeHtml(roomCode)}</small>`}</header>
            <p id="hud-obj" class="obj"></p>
            <p id="hud-sub" class="obj-sub"></p>
          </section>
          <div id="hud-team" class="hud-team"></div>
        </div>
        <div id="hud-bigmap" class="bigmap hidden">
          <canvas id="hud-bigmap-c"></canvas>
          <aside>
            <h2>${stTitle}</h2>
            <ul>
              <li><i class="you"></i>Kamu</li>
              <li><i class="mission"></i>Target misi</li>
              <li><i class="log"></i>Dokumen</li>
              <li><i class="monster"></i>Monster</li>
            </ul>
            <p>Tekan ${key('Z')} untuk melacak. Hasilnya juga muncul di peta rekanmu.</p>
            <p>${key('M')} Tutup peta</p>
          </aside>
        </div>

        <canvas id="hud-compass" class="hud-compass" width="720" height="72" aria-hidden="true"></canvas>
        <div id="hud-alert" class="hud-alert hidden" role="alert"></div>
        <div id="hud-toasts" class="toasts"></div>

        <div class="hud-center">
          <div class="reticle"></div>
          <svg class="hold-ring hidden" id="hud-hold-wrap" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" /><circle id="hud-hold-fill" cx="24" cy="24" r="20" pathLength="100" /></svg>
          <div id="hud-prompt" class="hud-prompt hidden"></div>
          <div id="hud-click" class="hud-click hidden">Klik untuk lanjut bermain</div>
        </div>

        <div class="hud-left">
          <div id="hud-radio" class="radio"></div>
          <div id="hud-chat-bar" class="chat-bar hidden">
            <input id="hud-chat-inp" class="field" maxlength="80" placeholder="Pesan radio" autocomplete="off" />
            <button id="hud-chat-send" class="btn">Kirim</button>
          </div>
          <div id="hud-status" class="status"></div>
          <section class="vitals" id="hud-vitals">
            <div class="face" id="hud-face"></div>
            <div class="bars">
              <div class="bar-row hp" id="vital-hp">${GLYPH.heart}<div class="bar"><i class="ghost" id="ghost-hp"></i><i id="bar-hp"></i></div><b id="txt-hp"></b></div>
              <div class="bar-row bat" id="vital-bat">${GLYPH.battery}<div class="bar"><i id="bar-bat"></i></div><b id="txt-bat"></b></div>
              <div class="thin-row">
                <div id="vital-stam"><span>Stamina</span><div class="thin stam"><i id="bar-stam"></i></div></div>
                <div id="vital-stab"><span>Stabilitas</span><div class="thin stab"><i id="bar-stab"></i></div></div>
              </div>
            </div>
          </section>
        </div>

        <div class="hotbar">
          <div id="hud-held" class="held"></div>
          <div class="slots">${slots}</div>
        </div>

        <div class="hud-skills" id="hud-skills"></div>
      </div>
      <div id="modal-slot"></div>
    `;

    const el = (id: string) => document.getElementById(id)!;
    this.hudEls = {
      hud: el('hud'),
      map: el('hud-map'),
      track: el('hud-track'),
      net: el('hud-net'),
      bigmap: el('hud-bigmap'),
      obj: el('hud-obj'),
      sub: el('hud-sub'),
      compass: el('hud-compass'),
      alert: el('hud-alert'),
      toasts: el('hud-toasts'),
      prompt: el('hud-prompt'),
      click: el('hud-click'),
      holdWrap: el('hud-hold-wrap'),
      holdFill: el('hud-hold-fill'),
      radio: el('hud-radio'),
      status: el('hud-status'),
      face: el('hud-face'),
      barHp: el('bar-hp'),
      ghostHp: el('ghost-hp'),
      txtHp: el('txt-hp'),
      vitalHp: el('vital-hp'),
      barBat: el('bar-bat'),
      txtBat: el('txt-bat'),
      vitalBat: el('vital-bat'),
      barStab: el('bar-stab'),
      vitalStab: el('vital-stab'),
      barStam: el('bar-stam'),
      team: el('hud-team'),
      held: el('hud-held'),
      skills: el('hud-skills'),
      chatBar: el('hud-chat-bar'),
      modalSlot: el('modal-slot')
    };

    this.fitHud();
    const chatInp = document.getElementById('hud-chat-inp') as HTMLInputElement;
    const submitChat = () => {
      const val = chatInp.value.trim();
      if (val) this.cb.onSendChat(val);
      chatInp.value = '';
      this.toggleChatInput(false);
    };
    document.getElementById('hud-chat-send')!.addEventListener('click', submitChat);
    chatInp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.stopPropagation();
        submitChat();
      }
    });

    this.renderRadioFeed();
  }

  toggleChatInput(open: boolean): void {
    if (this.activeScreen !== 'hud') return;
    this.chatOpen = open;
    if (!this.hudEls.chatBar) return;
    if (open) {
      this.hudEls.chatBar.classList.remove('hidden');
      const inp = document.getElementById('hud-chat-inp') as HTMLInputElement;
      setTimeout(() => inp?.focus(), 20);
    } else {
      this.hudEls.chatBar.classList.add('hidden');
    }
  }

  pushRadioMessage(sender: string, text: string, isMimic = false, isSystem = false): void {
    this.radioHistory.push({ sender, text, isMimic, isSystem, at: performance.now() });
    if (this.radioHistory.length > 4) this.radioHistory.shift();
    this.renderRadioFeed();
  }

  /** Messages fade out after a while, so the frame clears when nobody is talking. */
  private renderRadioFeed(): void {
    if (!this.hudEls.radio) return;
    this.hudEls.radio.innerHTML = this.radioHistory
      .map((m) => {
        const cls = m.isMimic ? 'mimic' : m.isSystem ? 'system' : '';
        const age = ((performance.now() - m.at) / 1000).toFixed(1);
        return `<p class="${cls}" style="animation-delay:-${age}s"><b>${escapeHtml(m.sender)}</b> ${escapeHtml(m.text)}</p>`;
      })
      .join('');
  }

  private setHtml(name: string, html: string): void {
    if (this.lastHtml[name] === html) return;
    this.lastHtml[name] = html;
    this.hudEls[name].innerHTML = html;
  }

  updateHUD(h: HudState): void {
    if (this.activeScreen !== 'hud' || !this.hudEls.obj) return;
    const e = this.hudEls;
    const { me, snapshot } = h;
    const meta = ROLE_META[me.role];

    this.setHtml('obj', escapeHtml(snapshot.objectiveText.replace(/\s*>>\s*$/, '')));
    this.setHtml('sub', escapeHtml(snapshot.subObjectiveText));
    this.setHtml('alert', escapeHtml(snapshot.alertBanner));
    e.alert.classList.toggle('hidden', !snapshot.alertBanner);
    this.drawCompass(e.compass as HTMLCanvasElement, (-me.yaw * 180) / Math.PI);
    e.hud.style.setProperty('--role', meta.cssColor);

    // Refreshed twice a second so the numbers stay readable
    if (performance.now() - this.netAt > 500) {
      this.netAt = performance.now();
      const fps = Math.round(h.fps);
      this.setHtml(
        'net',
        `<span class="${fps < 25 ? 'bad' : fps < 45 ? 'mid' : 'ok'}">${fps} FPS</span>${h.rtt === null ? '' : `<span class="${pingClass(h.rtt)}">${h.rtt > 0 ? Math.round(h.rtt) : '–'} ms</span>`}`
      );
    }

    // Vitals
    this.setHtml('face', this.portrait(me.role));
    const hp = Math.max(0, Math.round(me.hp));
    const bat = Math.min(100, (me.battery / me.maxBattery) * 100);
    const stab = Math.max(0, me.stability);
    e.barHp.style.width = `${hp}%`;
    e.ghostHp.style.width = `${hp}%`;
    e.barBat.style.width = `${bat}%`;
    e.barStab.style.width = `${stab}%`;
    e.barStam.style.width = `${Math.max(0, Math.min(100, h.staminaPct))}%`;
    this.setHtml('txtHp', me.downed ? '0' : `${hp}`);
    this.setHtml('txtBat', `${Math.round(me.battery)}`);
    e.vitalHp.classList.toggle('low', hp < 38);
    e.vitalBat.classList.toggle('low', bat < 25);
    e.vitalStab.classList.toggle('low', stab < 40);
    this.cracksOverlay.classList.toggle('hidden', !(me.hp < 38 || me.downed));
    e.hud.classList.toggle('cloaked', me.cloak > 0);
    e.hud.classList.toggle('shielded', me.shield > 0);

    const chip = (on: number, name: string, cls: string) => (on > 0 ? `<span class="${cls}">${name}<b>${Math.ceil(on)}</b></span>` : '');
    this.setHtml('status', chip(me.shield, 'Tameng', 'shield') + chip(me.cloak, 'Kamuflase', 'cloak') + chip(me.haste, 'Kopi Joss', 'haste'));

    // Prompt & hold ring
    if (h.promptText) {
      const p = parsePrompt(h.promptText);
      this.setHtml(
        'prompt',
        `${p.cap ? key(p.cap) : ''}${p.locked ? GLYPH.lock : ''}<span>${p.hold ? '<em>Tahan</em> ' : ''}${escapeHtml(p.text)}</span>`
      );
      e.prompt.classList.toggle('locked', p.locked);
    }
    e.prompt.classList.toggle('hidden', !h.promptText);
    e.click.classList.toggle('hidden', !h.needsClick);
    e.holdWrap.classList.toggle('hidden', h.holdPct <= 0.01);
    e.holdFill.style.strokeDashoffset = `${100 - Math.min(100, h.holdPct * 100)}`;

    // Teammates
    this.setHtml(
      'team',
      snapshot.players
        .filter((p) => p.id !== me.id)
        .map(
          (p) => `
          <div class="mate panel ${p.downed ? 'down' : ''}" style="--role:${ROLE_META[p.role].cssColor}">
            <div class="face">${this.portrait(p.role)}</div>
            <div>
              <b>${escapeHtml(p.name)}${p.ping > 0 ? `<em class="${pingClass(p.ping)}">${p.ping} ms</em>` : ''}</b>
              ${p.downed ? `<small>Tumbang, ${Math.ceil(p.downedTimer)} dtk</small>` : `<div class="thin"><i style="width:${Math.round(p.hp)}%"></i></div><div class="thin bat"><i style="width:${Math.round((p.battery / p.maxBattery) * 100)}%"></i></div>`}
            </div>
          </div>`
        )
        .join('')
    );

    // Skills
    this.setHtml(
      'skills',
      meta.skills
        .map((k, i) => `<div class="skill"><div class="skill-icon">${SKILL_GLYPH[k.id]}<div class="sweep"></div><b class="cd"></b></div>${key(SKILL_KEYS[i])}<span>${k.name}</span></div>`)
        .join('')
    );
    meta.skills.forEach((k, i) => {
      const cd = h.skillCooldown[i];
      const el = e.skills.children[i] as HTMLElement;
      el.style.setProperty('--cd', `${(cd / k.cooldownSec) * 360}deg`);
      el.classList.toggle('cooling', cd > 0);
      el.classList.toggle('poor', me.battery < k.batteryCost);
      const label = el.querySelector('.cd')!;
      const txt = cd > 0 ? (cd < 3 ? cd.toFixed(1) : `${Math.ceil(cd)}`) : '';
      if (label.textContent !== txt) label.textContent = txt;
    });

    this.updateHotbar(h);

    // Live redraw CCTV radar if open
    if (this.activeModal?.kind === 'cctv' && this.cctvCanvas) {
      this.drawCCTVRadar(this.cctvCanvas, snapshot);
    }
  }

  private updateHotbar(h: HudState): void {
    const { me } = h;
    const now = me.inv.map((s) => (s ? `${s.id}:${s.n}` : ''));
    const slot = (i: number) => document.getElementById(`slot-${i}`)!;

    if (this.lastInv.length === 0) {
      slot(0).querySelector('.slot-body')!.innerHTML = this.art ? `<img src="${this.art.items.torch}" alt="Senter" />` : '';
    }
    now.forEach((v, i) => {
      if (this.lastInv[i] === v) return;
      const s = me.inv[i];
      const el = slot(i + 1);
      const [oldId, oldN] = (this.lastInv[i] ?? '').split(':');
      el.querySelector('.slot-body')!.innerHTML = s
        ? `<img src="${this.art?.items[s.id] ?? ''}" alt="${ITEMS[s.id].name}" />${s.id === 'crowbar' ? `<div class="wear"><i style="width:${(s.n / ITEMS.crowbar.max) * 100}%"></i></div>` : s.n > 1 ? `<b class="count">${s.n}</b>` : ''}`
        : '';
      el.style.setProperty('--item', s ? ITEMS[s.id].css : 'transparent');
      if (s && this.lastInv.length > 0 && (oldId !== s.id || s.n > Number(oldN))) {
        this.toast(ITEMS[s.id].name, this.art?.items[s.id]);
        el.classList.remove('got');
        void el.offsetWidth;
        el.classList.add('got');
      }
    });
    this.lastInv = now;

    for (let i = 0; i <= INVENTORY_SLOTS; i++) slot(i).classList.toggle('on', i === h.selectedSlot);
    slot(0).classList.toggle('lit', me.flashlightOn);

    const cur = h.selectedSlot > 0 ? me.inv[h.selectedSlot - 1] : null;
    this.setHtml(
      'held',
      cur
        ? `<b>${ITEMS[cur.id].name}</b><p>${ITEMS[cur.id].desc}</p>`
        : h.selectedSlot === 0
          ? `<b>Senter</b><p>${me.flashlightOn ? 'Menyala' : 'Mati'}</p>`
          : ''
    );
  }

  loadMap(stage: number, physics: PhysicsWorld): void {
    this.map.load(stage, physics);
    const c = document.getElementById('hud-bigmap-c') as HTMLCanvasElement;
    c.width = Math.round((physics.boundsHalfX + 1.2) * 2 * 8);
    c.height = Math.round((physics.boundsHalfZ + 1.2) * 2 * 8);
  }

  setBigMap(open: boolean): void {
    this.bigMap = open;
    this.hudEls.bigmap?.classList.toggle('hidden', !open);
  }

  updateMap(frame: MapFrame, timeSec: number, active: { name: string; left: number } | null): void {
    if (this.activeScreen !== 'hud' || !this.hudEls.map) return;
    this.map.drawMini(this.hudEls.map as HTMLCanvasElement, frame, timeSec);
    if (this.bigMap) this.map.drawFull(document.getElementById('hud-bigmap-c') as HTMLCanvasElement, frame, timeSec);
    this.hudEls.track.classList.toggle('hidden', !active);
    if (active) this.setHtml('track', `${active.name}<b>${Math.ceil(active.left)}</b>`);
  }

  trackIcon(t: TrackTarget): string {
    return t.item && this.art ? `<img src="${this.art.items[t.item]}" alt="" />` : '<i></i>';
  }

  /** Horizon strip: 120 degrees of bearing with Merapi marked where it actually stands. */
  private drawCompass(canvas: HTMLCanvasElement, heading: number): void {
    const ctx = canvas.getContext('2d')!;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const span = 120;
    const at = (deg: number): number | null => {
      const d = ((deg - heading + 540) % 360) - 180;
      return Math.abs(d) > span / 2 ? null : w / 2 + (d / span) * w;
    };
    const fade = (x: number) => Math.min(1, (w / 2 - Math.abs(x - w / 2)) / 110);
    const names: Record<number, string> = { 0: 'U', 45: 'TL', 90: 'T', 135: 'TG', 180: 'S', 225: 'BD', 270: 'B', 315: 'BL' };
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fbf1e2';
    ctx.shadowColor = 'rgba(20,12,8,0.7)';
    ctx.shadowBlur = 8;
    for (let d = 0; d < 360; d += 15) {
      const x = at(d);
      if (x === null) continue;
      ctx.globalAlpha = Math.max(0, fade(x)) * (names[d] ? 1 : 0.55);
      if (names[d]) {
        ctx.font = `${d % 90 === 0 ? 700 : 500} ${d % 90 === 0 ? 28 : 22}px 'Archivo Variable', sans-serif`;
        ctx.fillText(names[d], x, 52);
      } else {
        ctx.fillRect(x - 1, 34, 2, 14);
      }
    }
    const mx = this.merapiVisible ? at((this.merapiDeg + 360) % 360) : null;
    if (mx !== null) {
      ctx.globalAlpha = Math.max(0, fade(mx));
      ctx.fillStyle = '#ffb066';
      ctx.beginPath();
      ctx.moveTo(mx - 20, 24);
      ctx.quadraticCurveTo(mx - 6, 20, mx - 3, 6);
      ctx.lineTo(mx + 3, 6);
      ctx.quadraticCurveTo(mx + 6, 20, mx + 20, 24);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffb066';
    ctx.fillRect(w / 2 - 1.5, 60, 3, 12);
  }

  // ==========================================================================
  // INTERACTIVE PUZZLE & LORE MODALS
  // ==========================================================================
  openModal(
    kind: ModalKind | 'archive' | 'single_log',
    opts: {
      targetId?: string;
      logId?: number;
      me: PlayerNetState;
      snapshot: WorldSnapshot;
      collectedLogs: number[];
    }
  ): void {
    if (this.activeScreen !== 'hud' || !this.hudEls.modalSlot) return;
    this.activeModal = { kind, targetId: opts.targetId, logId: opts.logId };
    this.cctvCanvas = null;

    const sheet = (title: string, sub: string, body: string, cls = '') => `
      <div class="modal">
        <section class="sheet ${cls}" role="dialog" aria-label="${title}">
          <header class="sheet-head">
            <div><h2>${title}</h2>${sub ? `<p class="meta">${sub}</p>` : ''}</div>
            <button id="modal-close" class="btn">Tutup ${key('Esc')}</button>
          </header>
          <div class="sheet-body">${body}</div>
        </section>
      </div>`;

    if (kind === 'single_log' && opts.logId) {
      const entry = LORE_LOGS.find((l) => l.id === opts.logId)!;
      this.hudEls.modalSlot.innerHTML = sheet(entry.title, entry.authorDate, `<p>${entry.content}</p>`, 'paper');
    } else if (kind === 'archive') {
      this.hudEls.modalSlot.innerHTML = sheet('Arsip UGM', `${opts.collectedLogs.length} dari 10 dokumen ditemukan`, this.archiveList(opts.collectedLogs));
    } else if (kind === 'reagent') {
      const isArchivist = opts.me.role === 'archivist';
      this.hudEls.modalSlot.innerHTML = sheet(
        'Meja sintesis bio-coolant',
        'Urutan tiga reagen tertulis di papan tulis dekat rumah kaca',
        `${isArchivist ? `<p class="notice">Holo-Decoder membaca urutannya: Sian, Sulfur, Ungu.</p>` : ''}
        <ol id="reagent-seq" class="slots"><li></li><li></li><li></li></ol>
        <div class="reagents">
          ${Object.entries(REAGENT_LABEL).map(([id, label]) => `<button class="reagent ${id.toLowerCase()}" data-rg="${id}"><i></i>${label}</button>`).join('')}
        </div>
        <div class="field-row end">
          <button id="rg-reset" class="btn quiet">Kosongkan</button>
          <button id="rg-submit" class="btn primary">Sintesis</button>
        </div>`,
        'narrow'
      );
      const picked: string[] = [];
      const slots = document.querySelectorAll<HTMLElement>('#reagent-seq li');
      const redraw = () =>
        slots.forEach((li, i) => {
          li.className = picked[i] ? picked[i].toLowerCase() : '';
          li.textContent = picked[i] ? REAGENT_LABEL[picked[i]] : '';
        });
      this.hudEls.modalSlot.querySelectorAll('[data-rg]').forEach((b) => {
        b.addEventListener('click', () => {
          if (picked.length < 3) {
            picked.push((b as HTMLElement).dataset.rg!);
            redraw();
          }
        });
      });
      document.getElementById('rg-reset')!.addEventListener('click', () => {
        picked.length = 0;
        redraw();
      });
      document.getElementById('rg-submit')!.addEventListener('click', () => {
        this.cb.onModalSubmit(opts.targetId!, picked.join('-'));
        this.closeModal();
      });
    } else if (kind === 'cctv') {
      // The host keeps flags fresh through snapshots; read the latest one, not the one from opening time.
      const f = this.latestFlags ?? opts.snapshot.flags;
      const door = (id: string, name: string, side: string) => {
        const open = Boolean(f[`door${id}_open`]);
        return `<button class="door ${open ? 'open' : ''}" data-door="TOGGLE_${id}" aria-pressed="${open}"><b>${name}</b><span>${side}</span><em>${open ? 'Terbuka' : 'Terkunci'}</em></button>`;
      };
      this.hudEls.modalSlot.innerHTML = sheet(
        'Ruang kontrol CCTV',
        '<span class="legend crew">Kru</span><span class="legend threat">Anomali</span>',
        `<div class="cctv">
          <canvas id="cctv-radar" width="560" height="480"></canvas>
          <div class="doors">${door('A', 'Sekat A', 'Sayap Teknik, barat')}${door('B', 'Sekat B', 'Lab Kuantum, timur')}${door('C', 'Sekat C', 'Jalan keluar, utara')}</div>
        </div>`,
        'wide'
      );
      this.cctvCanvas = document.getElementById('cctv-radar') as HTMLCanvasElement;
      this.drawCCTVRadar(this.cctvCanvas, opts.snapshot);
      this.hudEls.modalSlot.querySelectorAll('[data-door]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.cb.onModalSubmit(opts.targetId!, (btn as HTMLElement).dataset.door!);
          setTimeout(() => {
            if (this.activeModal?.kind === 'cctv') {
              this.openModal('cctv', opts);
            }
          }, 90);
        });
      });
    } else if (kind === 'ending') {
      const logsCount = opts.collectedLogs.length;
      const hintReady = logsCount >= 8 || opts.me.role === 'archivist';
      this.hudEls.modalSlot.innerHTML = sheet(
        'Daya portal penuh',
        'Merapi di puncak letusan. Pilihan ini menentukan nasib kedua zaman.',
        `<div class="choices">
          <button id="end-a" class="choice"><b>Pulang ke 2345</b><span>Kunci koordinat dan evakuasi seluruh kru sekarang.</span></button>
          <button id="end-b" class="choice"><b>Segel retakan dari sini</b><span>Balikkan polaritas. Yogyakarta selamat, tetapi kalian tertinggal.</span></button>
          <form id="end-c-form" class="choice as-form">
            <b>Selaraskan sumbu filosofis</b>
            <span>${hintReady ? 'Prasasti Tugu terbaca: 2, 3, 4, 5, lalu kembali ke 0.' : 'Butuh lima angka harmonik dari prasasti di dasar Tugu Jogja.'} ${logsCount} dari 10 dokumen ditemukan.</span>
            <div class="field-row">
              <input id="inp-harmonic" class="field code" maxlength="5" inputmode="numeric" placeholder="00000" aria-label="Kode harmonik lima angka" autocomplete="off" />
              <button id="end-c" class="btn" type="submit">Aktifkan</button>
            </div>
            <p id="end-c-err" class="error" role="alert"></p>
          </form>
        </div>`
      );
      document.getElementById('end-a')!.addEventListener('click', () => {
        this.cb.onModalSubmit(opts.targetId!, 'ENDING_A');
        this.closeModal();
      });
      document.getElementById('end-b')!.addEventListener('click', () => {
        this.cb.onModalSubmit(opts.targetId!, 'ENDING_B');
        this.closeModal();
      });
      document.getElementById('end-c-form')!.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = (document.getElementById('inp-harmonic') as HTMLInputElement).value.trim();
        if (code === '23450') {
          this.cb.onModalSubmit(opts.targetId!, '23450');
          this.closeModal();
        } else {
          document.getElementById('end-c-err')!.textContent = 'Kode tidak cocok. Baca lagi arsip Prasasti Harmonik.';
        }
      });
    }

    document.getElementById('modal-close')?.addEventListener('click', () => this.closeModal());
  }

  closeModal(): void {
    this.activeModal = null;
    this.cctvCanvas = null;
    if (this.hudEls.modalSlot) {
      this.hudEls.modalSlot.innerHTML = '';
    }
    this.cb.onCloseModal();
  }

  /** Floor plan of the basement, drawn from the same wall layout the stage uses. */
  private drawCCTVRadar(canvas: HTMLCanvasElement, snap: WorldSnapshot): void {
    this.latestFlags = snap.flags;
    const ctx = canvas.getContext('2d')!;
    const w = canvas.width;
    const h = canvas.height;
    const px = (wx: number) => w / 2 + (wx / 43) * (w / 2 - 14);
    const py = (wz: number) => h / 2 + (wz / 43) * (h / 2 - 14);
    const rect = (cx: number, cz: number, sx: number, sz: number) =>
      ctx.fillRect(px(cx - sx / 2), py(cz - sz / 2), px(cx + sx / 2) - px(cx - sx / 2), py(cz + sz / 2) - py(cz - sz / 2));

    ctx.fillStyle = '#1b1613';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2a221d';
    rect(0, 0, 84, 84);

    ctx.fillStyle = '#8f7c68';
    for (const [cx, cz, sx, sz] of [[-9, 0, 1.4, 16], [9, 0, 1.4, 16], [0, -8, 18, 1.4], [-25, -8, 18, 1.4], [-18, 14, 1.4, 22], [25, 8, 18, 1.4], [18, -14, 1.4, 22]]) rect(cx, cz, sx, sz);

    ctx.font = "600 17px 'Archivo Variable', sans-serif";
    ctx.textAlign = 'center';
    for (const [id, cx, cz, sx] of [['A', -12.6, -8, 7.2], ['B', 12.6, 8, 7.2], ['C', 0, -26, 8.5]] as const) {
      const open = Boolean(snap.flags[`door${id}_open`]);
      ctx.fillStyle = open ? 'rgba(155,224,138,0.35)' : '#e8a24a';
      rect(cx, cz, sx, 1.6);
      ctx.fillStyle = open ? '#9be08a' : '#ffcf8f';
      ctx.fillText(id, px(cx), py(cz) - 11);
    }

    ctx.fillStyle = 'rgba(243,230,212,0.62)';
    ctx.font = "500 15px 'Archivo Variable', sans-serif";
    ctx.fillText('Keluar', px(0), py(-37));
    ctx.fillText('Teknik', px(-30), py(-27));
    ctx.fillText('Lab Kuantum', px(30), py(-27));
    ctx.fillText('CCTV', px(0), py(1));

    for (const p of snap.players) {
      ctx.fillStyle = ROLE_META[p.role].cssColor;
      ctx.beginPath();
      ctx.arc(px(p.x), py(p.z), 7, 0, Math.PI * 2);
      ctx.fill();
    }

    const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.005);
    for (const m of snap.monsters as MonsterNetState[]) {
      ctx.fillStyle = '#ff5a3c';
      ctx.beginPath();
      ctx.arc(px(m.x), py(m.z), 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(255,90,60,${0.7 * (1 - pulse)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px(m.x), py(m.z), 8 + pulse * 14, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}
