import type { GraphicsQuality } from '../render/CinematicRenderer';
import { MOODS, STAGE_MOOD } from '../render/Atmosphere';
import { SaveData } from '../core/SaveManager';
import {
  ALL_ROLES,
  BackupToolType,
  LobbyPlayerInfo,
  MonsterNetState,
  PlayerNetState,
  ROLE_META,
  ScientistRole,
  WorldSnapshot
} from '../net/protocol';
import { ENDING_SCRIPTS, LORE_LOGS, PROLOGUE, STAGE_TITLES } from '../world/LoreLogsData';
import { ModalKind } from '../world/StageTypes';

export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

const GRAPHICS_LABEL: Record<GraphicsQuality, string> = { auto: 'Otomatis', high: 'Tinggi', light: 'Ringan' };
const BACKUP_LABEL: Record<BackupToolType, string> = {
  none: '',
  mini_emp: 'Mini-EMP',
  portable_scanner: 'Mini-Scanner',
  med_spray: 'Med-Spray'
};
const REAGENT_LABEL: Record<string, string> = { CYAN: 'Sian-Lumut', SULFUR: 'Sulfur-Merapi', VIOLET: 'Isotop-Ungu' };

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

export interface UICallbacks {
  onNameChange: (name: string) => void;
  onGraphicsChange: (quality: GraphicsQuality) => void;
  onHostCreate: () => void;
  onClientJoin: (code: string) => void;
  onStartSolo: () => void;
  onSelectRole: (role: ScientistRole, ready: boolean) => void;
  onHostChangeStage: (stage: number) => void;
  onHostLaunch: () => void;
  onLeaveLobby: () => void;
  onPrologueContinue: () => void;
  onModalSubmit: (targetId: string, value: string) => void;
  onSelectBackupTool: (tool: BackupToolType) => void;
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
  }

  isModalOrChatOpen(): boolean {
    return this.activeScreen !== 'hud' || this.activeModal !== null || this.chatOpen;
  }

  // ==========================================================================
  // MAIN MENU
  // ==========================================================================
  showMainMenu(save: SaveData, errorMsg = ''): void {
    this.activeScreen = 'menu';
    this.activeModal = null;
    this.chatOpen = false;
    this.markersLayer.innerHTML = '';
    this.cracksOverlay.classList.add('hidden');

    this.root.innerHTML = `
      <main class="screen title-screen">
        <header class="title-block">
          <h1 class="game-title">Lost<br />Scientist</h1>
          <p class="game-sub">Bulaksumur 2345</p>
        </header>

        ${errorMsg ? `<p class="notice" role="alert">${escapeHtml(errorMsg)}</p>` : ''}

        <nav class="title-menu" aria-label="Menu utama">
          <button id="btn-solo" class="menu-item"><span>Main sendiri</span></button>
          <button id="btn-host" class="menu-item"><span>Buat ekspedisi</span><small>Co-op 2–5 pemain</small></button>
          <form id="join-form" class="menu-join">
            <label for="inp-code">Gabung dengan kode</label>
            <div class="field-row">
              <input id="inp-code" class="field" placeholder="UGM-XXXX" maxlength="8" autocomplete="off" spellcheck="false" />
              <button id="btn-join" class="btn" type="submit">Gabung</button>
            </div>
          </form>
          <button id="btn-logs" class="menu-item minor"><span>Arsip</span><small>${save.collectedLogs.length} dari 10</small></button>
          <button id="btn-controls" class="menu-item minor"><span>Kontrol</span></button>
          <button id="btn-graphics" class="menu-item minor"><span>Grafik</span><small id="txt-graphics">${GRAPHICS_LABEL[save.graphics]}</small></button>
        </nav>

        <div class="title-foot">
          <label for="inp-name">Namamu di radio</label>
          <input id="inp-name" class="field" maxlength="14" value="${escapeHtml(save.playerName)}" autocomplete="off" spellcheck="false" />
        </div>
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

    let quality = save.graphics;
    document.getElementById('btn-graphics')!.addEventListener('click', () => {
      const order: GraphicsQuality[] = ['auto', 'high', 'light'];
      quality = order[(order.indexOf(quality) + 1) % order.length];
      save.graphics = quality;
      document.getElementById('txt-graphics')!.textContent = GRAPHICS_LABEL[quality];
      this.cb.onGraphicsChange(quality);
    });
  }

  private controlsList(): string {
    const rows: [string, string][] = [
      [['W', 'A', 'S', 'D'].map(key).join(''), 'Jalan'],
      [key('Shift'), 'Lari. Berisik, dan memakai stamina'],
      [`${key('Ctrl')}${key('C')}`, 'Mengendap, hampir tanpa suara'],
      [key('E'), 'Ambil, tahan untuk memperbaiki atau membangunkan rekan'],
      [key('F'), 'Senter'],
      [key('Q'), 'Gadget kelasmu'],
      [key('R'), 'Alat cadangan'],
      [key('V'), 'Tandai titik untuk tim'],
      [key('T'), 'Pesan radio'],
      [key('Tab'), 'Arsip']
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

    const rosterHtml = Array.from({ length: solo ? 1 : 5 }, (_, idx) => {
      const p = players[idx];
      if (!p) return `<li class="empty">Menunggu kru</li>`;
      const state = p.isHost ? 'Ketua tim' : p.ready ? 'Siap' : 'Memilih';
      return `
        <li style="--role:${ROLE_META[p.role].cssColor}">
          <span class="dot"></span>
          <b>${escapeHtml(p.name)}</b>
          <span class="meta">${ROLE_META[p.role].title}</span>
          <span class="state ${p.ready || p.isHost ? 'ok' : ''}">${state}</span>
        </li>`;
    }).join('');

    const rolesHtml = ALL_ROLES.map((r) => {
      const meta = ROLE_META[r];
      const selected = me?.role === r;
      const taken = takenRoles.has(r);
      return `
        <button class="role ${selected ? 'selected' : ''}" data-role="${r}" style="--role:${meta.cssColor}" aria-pressed="${selected}" ${taken ? 'disabled' : ''}>
          <span class="role-name"><b>${meta.title}</b><small>${taken ? 'Dipakai rekan' : meta.codeName}</small></span>
          <span class="role-gadget">${meta.gadgetName}</span>
          <span class="role-desc">${meta.gadgetDesc} ${meta.passiveDesc}</span>
        </button>`;
    }).join('');

    const stInfo = STAGE_TITLES[stageIndex] ?? STAGE_TITLES[1];

    this.root.innerHTML = `
      <main class="screen lobby-screen">
        <section class="lobby-side">
          <div class="stage-pick">
            <p class="meta">Stage ${stageIndex} dari 5</p>
            <h2>${stInfo.name}</h2>
            <p>${stInfo.subtitle}</p>
            ${
              isHost && highestStage > 1
                ? `<div class="field-row">
                    <button id="btn-prev-st" class="btn" ${stageIndex <= 1 ? 'disabled' : ''}>Sebelumnya</button>
                    <button id="btn-next-st" class="btn" ${stageIndex >= highestStage ? 'disabled' : ''}>Berikutnya</button>
                   </div>`
                : ''
            }
          </div>
          ${
            solo
              ? ''
              : `<div class="room">
                  <p class="meta">Kode ruang untuk temanmu</p>
                  <div class="field-row"><output class="room-code">${escapeHtml(roomCode)}</output><button id="btn-copy-code" class="btn">Salin</button></div>
                </div>`
          }
          <div>
            <p class="meta">${solo ? 'Kru' : `Kru, ${players.length} dari 5`}</p>
            <ul class="roster">${rosterHtml}</ul>
          </div>
          <div class="lobby-actions">
            ${
              isHost
                ? `<button id="btn-launch" class="btn primary">Mulai ekspedisi</button>`
                : `<button id="btn-ready" class="btn primary">${me?.ready ? 'Batal siap' : 'Aku siap'}</button>`
            }
            <button id="btn-leave-lobby" class="btn quiet">Keluar</button>
          </div>
        </section>
        <section class="lobby-roles">
          <h2>Pilih keahlianmu</h2>
          ${rolesHtml}
        </section>
      </main>
    `;

    document.getElementById('btn-copy-code')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(roomCode).catch(() => {});
      (document.getElementById('btn-copy-code') as HTMLButtonElement).textContent = 'Tersalin';
    });

    document.querySelectorAll('.role').forEach((el) => {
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
  // IN-GAME HUD
  // ==========================================================================
  mountInGameHUD(stageIndex: number, roomCode: string): void {
    this.activeScreen = 'hud';
    this.activeModal = null;
    this.chatOpen = false;
    this.lastHtml = {};
    const stTitle = STAGE_TITLES[stageIndex]?.name ?? `Stage ${stageIndex}`;
    this.merapiDeg = (MOODS[STAGE_MOOD[stageIndex] ?? 'senja'].merapiAzimuth * 180) / Math.PI;
    this.merapiVisible = !MOODS[STAGE_MOOD[stageIndex] ?? 'senja'].indoor;

    const vital = (id: string, label: string) => `
      <div class="vital ${id}" id="vital-${id}">
        <span>${label}</span>
        <div class="track"><i id="bar-${id}"></i></div>
        <b id="txt-${id}"></b>
      </div>`;

    this.root.innerHTML = `
      <div class="hud">
        <div class="hud-objective">
          <p class="meta">${stTitle}${roomCode === 'SOLO' ? '' : `, ruang ${escapeHtml(roomCode)}`}</p>
          <p id="hud-obj" class="obj"></p>
          <p id="hud-sub" class="obj-sub"></p>
        </div>

        <canvas id="hud-compass" class="hud-compass" width="720" height="72" aria-hidden="true"></canvas>
        <div id="hud-alert" class="hud-alert hidden" role="alert"></div>

        <div id="hud-team" class="hud-team"></div>

        <div class="hud-center">
          <div class="reticle"></div>
          <svg class="hold-ring hidden" id="hud-hold-wrap" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" /><circle id="hud-hold-fill" cx="24" cy="24" r="20" pathLength="100" /></svg>
          <div id="hud-prompt" class="hud-prompt hidden"></div>
        </div>

        <div class="hud-left">
          <div id="hud-radio" class="radio"></div>
          <div id="hud-chat-bar" class="chat-bar hidden">
            <input id="hud-chat-inp" class="field" maxlength="80" placeholder="Pesan radio" autocomplete="off" />
            <button id="hud-chat-send" class="btn">Kirim</button>
          </div>
          <div class="vitals">
            ${vital('hp', 'Nyawa')}${vital('bat', 'Baterai')}${vital('stab', 'Stabilitas')}${vital('stam', 'Stamina')}
          </div>
        </div>

        <div class="hud-tools">
          <div id="hud-gadget" class="tool"></div>
          <div id="hud-backup" class="tool"></div>
          <div id="hud-flashlight" class="tool"></div>
        </div>
      </div>
      <div id="modal-slot"></div>
    `;

    const el = (id: string) => document.getElementById(id)!;
    this.hudEls = {
      obj: el('hud-obj'),
      sub: el('hud-sub'),
      compass: el('hud-compass'),
      alert: el('hud-alert'),
      prompt: el('hud-prompt'),
      holdWrap: el('hud-hold-wrap'),
      holdFill: el('hud-hold-fill'),
      radio: el('hud-radio'),
      barHp: el('bar-hp'),
      txtHp: el('txt-hp'),
      vitalHp: el('vital-hp'),
      barBat: el('bar-bat'),
      txtBat: el('txt-bat'),
      vitalBat: el('vital-bat'),
      barStab: el('bar-stab'),
      txtStab: el('txt-stab'),
      vitalStab: el('vital-stab'),
      barStam: el('bar-stam'),
      vitalStam: el('vital-stam'),
      team: el('hud-team'),
      flashlight: el('hud-flashlight'),
      gadget: el('hud-gadget'),
      backup: el('hud-backup'),
      chatBar: el('hud-chat-bar'),
      modalSlot: el('modal-slot')
    };

    const chatInp = document.getElementById('hud-chat-inp') as HTMLInputElement;
    const submitChat = () => {
      const val = chatInp.value.trim();
      if (val) this.cb.onSendChat(val);
      chatInp.value = '';
      this.toggleChatInput(false);
    };
    document.getElementById('hud-chat-send')!.addEventListener('click', submitChat);
    chatInp.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') submitChat();
      if (e.key === 'Escape') this.toggleChatInput(false);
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

  updateHUD(
    me: PlayerNetState,
    staminaPct: number,
    gadgetCd: number,
    backupCd: number,
    snapshot: WorldSnapshot,
    promptText: string | null,
    holdPct: number
  ): void {
    if (this.activeScreen !== 'hud' || !this.hudEls.obj) return;
    const e = this.hudEls;

    this.setHtml('obj', escapeHtml(snapshot.objectiveText.replace(/\s*>>\s*$/, '')));
    this.setHtml('sub', escapeHtml(snapshot.subObjectiveText));
    this.setHtml('alert', escapeHtml(snapshot.alertBanner));
    e.alert.classList.toggle('hidden', !snapshot.alertBanner);

    this.drawCompass(e.compass as HTMLCanvasElement, (-me.yaw * 180) / Math.PI);

    // Vitals
    const hp = Math.max(0, Math.round(me.hp));
    const batPct = Math.min(100, Math.round((me.battery / me.maxBattery) * 100));
    const stab = Math.max(0, Math.round(me.stability));
    const stam = Math.max(0, Math.min(100, staminaPct));
    e.barHp.style.transform = `scaleX(${hp / 100})`;
    e.barBat.style.transform = `scaleX(${batPct / 100})`;
    e.barStab.style.transform = `scaleX(${stab / 100})`;
    e.barStam.style.transform = `scaleX(${stam / 100})`;
    this.setHtml('txtHp', me.downed ? 'Tumbang' : `${hp}`);
    this.setHtml('txtBat', `${Math.round(me.battery)}`);
    this.setHtml('txtStab', `${stab}`);
    e.vitalHp.classList.toggle('low', hp < 38);
    e.vitalBat.classList.toggle('low', batPct < 25);
    e.vitalStab.classList.toggle('low', stab < 40);
    e.vitalStam.classList.toggle('idle', stam > 99);

    this.cracksOverlay.classList.toggle('hidden', !(me.hp < 38 || me.downed));

    // Prompt & hold ring
    if (promptText) {
      const p = parsePrompt(promptText);
      this.setHtml(
        'prompt',
        `${p.cap ? key(p.cap) : ''}${p.hold ? '<em>Tahan</em>' : ''}${p.locked ? '<em>Terkunci</em>' : ''}<span>${escapeHtml(p.text)}</span>`
      );
      e.prompt.classList.toggle('locked', p.locked);
    }
    e.prompt.classList.toggle('hidden', !promptText);
    e.holdWrap.classList.toggle('hidden', holdPct <= 0.01);
    e.holdFill.style.strokeDashoffset = `${100 - Math.min(100, holdPct * 100)}`;

    // Teammates
    const others = snapshot.players.filter((p) => p.id !== me.id);
    this.setHtml(
      'team',
      others
        .map(
          (p) => `
          <div class="mate ${p.downed ? 'down' : ''}" style="--role:${ROLE_META[p.role].cssColor}">
            <b>${escapeHtml(p.name)}</b>
            ${p.downed ? `<span>Butuh bantuan, ${Math.ceil(p.downedTimer)} dtk</span>` : `<div class="track"><i style="transform:scaleX(${Math.round(p.hp) / 100})"></i></div>`}
          </div>`
        )
        .join('')
    );

    // Tools
    const meta = ROLE_META[me.role];
    const tool = (k: string, name: string, state: string) => `<div><b>${name}</b><span>${state}</span></div>${key(k)}`;
    this.setHtml('gadget', tool('Q', meta.gadgetName, gadgetCd > 0 ? `${gadgetCd.toFixed(1)} dtk` : `Pakai ${meta.batteryCost} baterai`));
    e.gadget.classList.toggle('wait', gadgetCd > 0 || me.battery < meta.batteryCost);
    this.setHtml('flashlight', tool('F', 'Senter', me.flashlightOn ? 'Menyala' : 'Mati'));
    e.flashlight.classList.toggle('wait', !me.flashlightOn);
    if (me.backupTool !== 'none') {
      this.setHtml('backup', tool('R', BACKUP_LABEL[me.backupTool], backupCd > 0 ? `${backupCd.toFixed(1)} dtk` : 'Siap'));
      e.backup.classList.toggle('wait', backupCd > 0);
    }
    e.backup.classList.toggle('hidden', me.backupTool === 'none');

    // Live redraw CCTV radar if open
    if (this.activeModal?.kind === 'cctv' && this.cctvCanvas) {
      this.drawCCTVRadar(this.cctvCanvas, snapshot);
    }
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
    } else if (kind === 'crate') {
      const tools: [BackupToolType, string][] = [
        ['portable_scanner', 'Menandai komponen dan monster di dekatmu'],
        ['mini_emp', 'Mengejutkan monster dalam jarak 6,5 m'],
        ['med_spray', 'Memulihkan 28 nyawa dan menahan spora']
      ];
      this.hudEls.modalSlot.innerHTML = sheet(
        'Peti darurat',
        `Pilih satu alat untuk tombol ${key('R')}`,
        `<div class="choices">${tools.map(([id, d]) => `<button class="choice" data-tool="${id}" aria-pressed="${opts.me.backupTool === id}"><b>${BACKUP_LABEL[id]}</b><span>${d}</span></button>`).join('')}</div>`,
        'narrow'
      );
      this.hudEls.modalSlot.querySelectorAll('[data-tool]').forEach((b) => {
        b.addEventListener('click', () => {
          this.cb.onSelectBackupTool((b as HTMLElement).dataset.tool as BackupToolType);
          this.closeModal();
        });
      });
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
