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
import { ENDING_SCRIPTS, LORE_LOGS, PROLOGUE_TEXT, STAGE_TITLES } from '../world/LoreLogsData';
import { ModalKind } from '../world/StageTypes';

export interface UICallbacks {
  onNameChange: (name: string) => void;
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
  private radioHistory: { sender: string; text: string; isMimic?: boolean; isSystem?: boolean }[] = [];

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
      <div class="interactive-screen">
        <div class="crt-panel">
          <h1 class="title-glitch">ZERO-POINT // BULAKSUMUR 2345</h1>
          <div class="subtitle-tag">Co-op 3D Retro PS1 Sci-Fi Horror Adventure (2–5 Pemain • Three.js + PeerJS)</div>
          ${errorMsg ? `<div style="background:rgba(180,15,35,0.4);border:1px solid var(--crimson);padding:8px 12px;margin-bottom:14px;color:#ffd8df;font-size:12px;">! ${errorMsg}</div>` : ''}
          <div class="menu-grid">
            <div class="menu-actions">
              <label style="font-size:11px;color:var(--amber);">IDENTITAS ILMUWAN (TAHUN 2345):</label>
              <input id="inp-name" class="input-text" maxlength="14" value="${save.playerName}" />
              <button id="btn-host" class="btn">[ BUAT EKSPEDISI CO-OP (HOST 2–5 PEMAIN) ]</button>
              <div style="display:flex;gap:8px;">
                <input id="inp-code" class="input-text" style="flex:1;" placeholder="KODE: UGM-XXXX" maxlength="8" />
                <button id="btn-join" class="btn amber">[ GABUNG ]</button>
              </div>
              <button id="btn-solo" class="btn">[ SIMULASI SOLO (1 PEMAIN / OFFLINE) ]</button>
              <button id="btn-logs" class="btn">[ ARSIP DOKUMEN UGM (${save.collectedLogs.length}/10 TERBUKA) ]</button>
            </div>
            <div class="box-section" style="font-size:12px;line-height:1.55;color:#c9f7f2;">
              <div class="box-title">BRIEFING MISI DARURAT</div>
              <p style="margin:0 0 8px;">Uji coba Portal tahun <strong>2345</strong> mengalami pembajakan frekuensi dan melempar tim kalian ke reruntuhan gelap <strong>Kampus UGM & Yogyakarta</strong>.</p>
              <p style="margin:0 0 8px;color:var(--amber);">• KONTROL: [WASD] Jalan | [Shift] Lari | [Ctrl/C] Endap | [F] Senter | [Q] Gadget Kelas | [R] Backup Tool | [E] Aksi/Revive | [V] Ping | [T] Radio | [Tab] Arsip</p>
              <p style="margin:0;color:#94a3b8;">• Progress Stage tertinggi terbuka: <strong>STAGE ${save.highestStageUnlocked}/5</strong></p>
            </div>
          </div>
        </div>
      </div>
    `;

    const nameInp = document.getElementById('inp-name') as HTMLInputElement;
    nameInp.addEventListener('change', () => this.cb.onNameChange(nameInp.value));

    document.getElementById('btn-host')!.addEventListener('click', () => {
      this.cb.onNameChange(nameInp.value);
      this.cb.onHostCreate();
    });

    document.getElementById('btn-join')!.addEventListener('click', () => {
      this.cb.onNameChange(nameInp.value);
      const code = (document.getElementById('inp-code') as HTMLInputElement).value;
      this.cb.onClientJoin(code);
    });

    document.getElementById('btn-solo')!.addEventListener('click', () => {
      this.cb.onNameChange(nameInp.value);
      this.cb.onStartSolo();
    });

    document.getElementById('btn-logs')!.addEventListener('click', () => {
      this.showArchiveOverlayInMenu(save);
    });
  }

  private showArchiveOverlayInMenu(save: SaveData): void {
    const itemsHtml = LORE_LOGS.map((l) => {
      const unlocked = save.collectedLogs.includes(l.id);
      return `
        <div class="box-section" style="margin-bottom:8px;opacity:${unlocked ? '1' : '0.45'}">
          <div style="color:var(--amber);font-size:12px;font-weight:bold;">${unlocked ? l.title : `LOG #0${l.id} [TERENKRIPSI — TEMUKAN DI STAGE ${l.stage}]`}</div>
          ${unlocked ? `<div style="font-size:11px;color:#94a3b8;margin:2px 0 6px;">${l.authorDate}</div><div style="font-size:12px;color:#e2f8ff;line-height:1.45;">${l.content}</div>` : ''}
        </div>
      `;
    }).join('');

    this.root.innerHTML = `
      <div class="interactive-screen">
        <div class="crt-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <div class="title-glitch" style="font-size:20px;">ARSIP RAHASIA PROYEK SUMBU NOL (${save.collectedLogs.length}/10)</div>
            <button id="btn-back-menu" class="btn amber">[ KEMBALI ]</button>
          </div>
          <div style="max-height:66vh;overflow-y:auto;">${itemsHtml}</div>
        </div>
      </div>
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

    const rosterHtml = Array.from({ length: 5 }, (_, idx) => {
      const p = players[idx];
      if (!p) {
        return `<div class="roster-row" style="opacity:0.4;border-left-color:#475569;"><span>SLOT ${idx + 1}: MENUNGGU KRU...</span><span>--</span></div>`;
      }
      const rMeta = ROLE_META[p.role];
      return `
        <div class="roster-row" style="border-left-color:${rMeta.cssColor}">
          <span><strong>${p.isHost ? '[HOST] ' : ''}${p.name}</strong> — ${rMeta.title}</span>
          <span style="color:${p.ready || p.isHost ? 'var(--emerald)' : 'var(--amber)'}">${p.isHost ? 'KOMANDAN' : p.ready ? 'SIAP ✓' : 'MEMILIH...'}</span>
        </div>
      `;
    }).join('');

    const rolesHtml = ALL_ROLES.map((r) => {
      const meta = ROLE_META[r];
      const selected = me?.role === r;
      const taken = takenRoles.has(r);
      return `
        <div class="role-card ${selected ? 'selected' : ''} ${taken ? 'taken' : ''}" data-role="${r}">
          <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:bold;color:${meta.cssColor}">
            <span>${meta.codeName} // ${meta.title}</span>
            <span>${selected ? '[DIPILIH]' : taken ? '[DIPAKAI REKAN]' : '[PILIH]'}</span>
          </div>
          <div style="font-size:11px;color:#e2f8ff;margin-top:3px;"><strong>[Q] ${meta.gadgetName}:</strong> ${meta.gadgetDesc}</div>
          <div style="font-size:10.5px;color:var(--amber);margin-top:2px;">Pasif: ${meta.passiveDesc}</div>
        </div>
      `;
    }).join('');

    const stInfo = STAGE_TITLES[stageIndex] ?? STAGE_TITLES[1];

    this.root.innerHTML = `
      <div class="interactive-screen">
        <div class="crt-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <div class="title-glitch" style="font-size:21px;">LOBBY EKSPEDISI // KODE ROOM: <span style="color:var(--amber)">${roomCode}</span></div>
              <div style="font-size:11.5px;color:#94a3b8;">Bagikan kode <strong>${roomCode}</strong> ke 1–4 temanmu untuk bergabung via PeerJS P2P!</div>
            </div>
            <button id="btn-copy-code" class="btn amber">[ SALIN KODE ]</button>
          </div>

          <div class="box-section" style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <div style="font-size:12px;color:var(--amber);font-weight:bold;">${stInfo.name}</div>
              <div style="font-size:11px;color:#cbd5e1;">${stInfo.subtitle}</div>
            </div>
            ${
              isHost
                ? `<div style="display:flex;gap:6px;">
                    <button id="btn-prev-st" class="btn" ${stageIndex <= 1 ? 'disabled' : ''}>&lt;</button>
                    <button id="btn-next-st" class="btn" ${stageIndex >= highestStage ? 'disabled' : ''}>&gt;</button>
                   </div>`
                : `<span style="font-size:11px;color:var(--cyan);">Dipilih oleh Host</span>`
            }
          </div>

          <div class="lobby-grid">
            <div class="box-section">
              <div class="box-title">ROSTER TIM ILMUWAN (${players.length}/5)</div>
              ${rosterHtml}
              <div style="font-size:11px;color:#94a3b8;margin-top:10px;">
                *Skala Dinamis Aktif: Tim 1–3 orang otomatis mendapatkan Peti Backup Tool [R] di titik pendaratan.
              </div>
            </div>
            <div class="box-section">
              <div class="box-title">PILIH SPESIALISASI & GADGET</div>
              ${rolesHtml}
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;gap:12px;">
            <button id="btn-leave-lobby" class="btn crimson">[ BATALKAN ]</button>
            ${
              isHost
                ? `<button id="btn-launch" class="btn amber">[ LUNCURKAN PORTAL EKSPEDISI >> ]</button>`
                : `<button id="btn-ready" class="btn ${me?.ready ? 'amber' : ''}">[ ${me?.ready ? 'STATUS: SIAP ✓' : 'KLIK UNTUK SIAP'} ]</button>`
            }
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-copy-code')!.addEventListener('click', () => {
      navigator.clipboard?.writeText(roomCode).catch(() => {});
      (document.getElementById('btn-copy-code') as HTMLButtonElement).textContent = '[ TERSALIN ✓ ]';
    });

    document.querySelectorAll('.role-card').forEach((el) => {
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
  // PROLOGUE & 3 ENDINGS CUTSCENE TERMINAL
  // ==========================================================================
  showPrologue(): void {
    this.activeScreen = 'cutscene';
    this.markersLayer.innerHTML = '';
    this.root.innerHTML = `
      <div class="interactive-screen" style="background:#03060a;">
        <div class="crt-panel" style="max-width:760px;">
          <div class="subtitle-tag">TRANSMISI KOTAK HITAM // NEO-NUSANTARA</div>
          <pre class="terminal-pre">${PROLOGUE_TEXT}</pre>
          <div style="margin-top:18px;text-align:right;">
            <button id="btn-prologue-go" class="btn amber">[ BUKA VISOR HELM & MASUK KE KAWAH UGM >> ]</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('btn-prologue-go')!.addEventListener('click', () => this.cb.onPrologueContinue());
  }

  showEnding(endingId: 'A' | 'B' | 'C', collectedLogsCount: number): void {
    this.activeScreen = 'cutscene';
    this.activeModal = null;
    this.markersLayer.innerHTML = '';
    const data = ENDING_SCRIPTS[endingId];
    this.root.innerHTML = `
      <div class="interactive-screen" style="background:rgba(2,5,10,0.94);">
        <div class="crt-panel" style="max-width:780px;">
          <h2 class="title-glitch" style="font-size:23px;">${data.title}</h2>
          <div class="subtitle-tag">${data.subtitle}</div>
          <pre class="terminal-pre">${data.body}</pre>
          <div style="margin-top:14px;font-size:12px;color:var(--amber);">
            Dokumen Rahasia UGM Ditemukan: ${collectedLogsCount} / 10
          </div>
          <div style="margin-top:18px;display:flex;justify-content:flex-end;">
            <button id="btn-end-menu" class="btn amber">[ KEMBALI KE MENU UTAMA ]</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('btn-end-menu')!.addEventListener('click', () => this.cb.onReturnMainMenu());
  }

  showStageWipe(isHost: boolean, stageIndex: number): void {
    this.activeScreen = 'wipe';
    this.activeModal = null;
    this.markersLayer.innerHTML = '';
    this.root.innerHTML = `
      <div class="interactive-screen" style="background:rgba(45,4,12,0.88);">
        <div class="crt-panel" style="max-width:560px;border-color:var(--crimson);text-align:center;">
          <h2 class="title-glitch" style="color:var(--crimson);">SINYAL KRU HILANG // TIM LUMPUIH</h2>
          <p style="font-size:13px;color:#ffd8df;">Seluruh ilmuwan tumbang di Stage ${stageIndex}. Checkpoint Stage tersimpan.</p>
          <div style="display:flex;justify-content:center;gap:12px;margin-top:18px;">
            ${isHost ? `<button id="btn-retry-stage" class="btn amber">[ ULANGI STAGE ${stageIndex} ]</button>` : `<span style="color:var(--amber);font-size:12px;">Menunggu Host mengulang Stage...</span>`}
            <button id="btn-wipe-menu" class="btn crimson">[ KELUAR KE MENU ]</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('btn-retry-stage')?.addEventListener('click', () => this.cb.onRetryStage());
    document.getElementById('btn-wipe-menu')!.addEventListener('click', () => this.cb.onReturnMainMenu());
  }

  // ==========================================================================
  // IN-GAME HELMET VISOR HUD
  // ==========================================================================
  mountInGameHUD(stageIndex: number, roomCode: string): void {
    this.activeScreen = 'hud';
    this.activeModal = null;
    this.chatOpen = false;
    const stTitle = STAGE_TITLES[stageIndex]?.name ?? `STAGE ${stageIndex}`;

    this.root.innerHTML = `
      <div class="visor-hud">
        <div class="hud-top">
          <div class="hud-badge">
            <div style="color:var(--amber);font-size:11px;">REC • 2345.12.26 [ERR:-304Y] // ROOM: ${roomCode} // ${stTitle}</div>
            <div id="hud-obj" class="hud-objective">Memuat objektif...</div>
            <div id="hud-sub" style="font-size:11px;color:#94a3b8;margin-top:2px;"></div>
          </div>
          <div id="hud-compass" class="hud-compass">[ U — MERAPI ]</div>
        </div>

        <div id="hud-alert" class="banner-alert hidden"></div>

        <div class="hud-center">
          <div class="reticle"></div>
          <div id="hud-prompt" class="interact-prompt hidden"></div>
          <div id="hud-hold-wrap" class="hold-bar-wrap hidden">
            <div id="hud-hold-fill" class="hold-bar-fill"></div>
          </div>
        </div>

        <div id="hud-chat-bar" class="chat-input-bar hidden">
          <input id="hud-chat-inp" class="input-text" style="width:280px;text-transform:none;" maxlength="80" placeholder="Kirim pesan radio..." />
          <button id="hud-chat-send" class="btn">[KIRIM]</button>
        </div>

        <div class="hud-bottom">
          <div>
            <div id="hud-radio" class="radio-feed"></div>
            <div class="bars-panel">
              <div class="stat-row">
                <span class="stat-label" style="color:var(--crimson)">HP</span>
                <div class="stat-track"><div id="bar-hp" class="stat-fill" style="background:var(--crimson);width:100%"></div></div>
                <span id="txt-hp" style="width:36px;text-align:right">100</span>
              </div>
              <div class="stat-row">
                <span class="stat-label" style="color:var(--amber)">BAT</span>
                <div class="stat-track"><div id="bar-bat" class="stat-fill" style="background:var(--amber);width:100%"></div></div>
                <span id="txt-bat" style="width:36px;text-align:right">100%</span>
              </div>
              <div class="stat-row">
                <span class="stat-label" style="color:var(--violet)">STAB</span>
                <div class="stat-track"><div id="bar-stab" class="stat-fill" style="background:var(--violet);width:100%"></div></div>
                <span id="txt-stab" style="width:36px;text-align:right">100%</span>
              </div>
              <div class="stat-row">
                <span class="stat-label" style="color:var(--emerald)">STAM</span>
                <div class="stat-track"><div id="bar-stam" class="stat-fill" style="background:var(--emerald);width:100%"></div></div>
                <span style="width:36px;text-align:right;font-size:10px;">[SHIFT]</span>
              </div>
            </div>
          </div>

          <div>
            <div id="hud-team" class="teammate-list"></div>
            <div class="gadget-panel">
              <div id="hud-role-title" style="color:var(--amber);font-weight:bold;margin-bottom:4px;"></div>
              <div id="hud-flashlight">[F] SENTER: MENYALA</div>
              <div id="hud-gadget">[Q] GADGET: SIAP</div>
              <div id="hud-backup" style="color:#94a3b8;"></div>
              <div style="font-size:10px;color:#64748b;margin-top:4px;">[V] Ping | [T] Radio | [Tab] Arsip</div>
            </div>
          </div>
        </div>
      </div>
      <div id="modal-slot"></div>
    `;

    this.hudEls = {
      obj: document.getElementById('hud-obj')!,
      sub: document.getElementById('hud-sub')!,
      compass: document.getElementById('hud-compass')!,
      alert: document.getElementById('hud-alert')!,
      prompt: document.getElementById('hud-prompt')!,
      holdWrap: document.getElementById('hud-hold-wrap')!,
      holdFill: document.getElementById('hud-hold-fill')!,
      radio: document.getElementById('hud-radio')!,
      barHp: document.getElementById('bar-hp')!,
      txtHp: document.getElementById('txt-hp')!,
      barBat: document.getElementById('bar-bat')!,
      txtBat: document.getElementById('txt-bat')!,
      barStab: document.getElementById('bar-stab')!,
      txtStab: document.getElementById('txt-stab')!,
      barStam: document.getElementById('bar-stam')!,
      team: document.getElementById('hud-team')!,
      roleTitle: document.getElementById('hud-role-title')!,
      flashlight: document.getElementById('hud-flashlight')!,
      gadget: document.getElementById('hud-gadget')!,
      backup: document.getElementById('hud-backup')!,
      chatBar: document.getElementById('hud-chat-bar')!,
      modalSlot: document.getElementById('modal-slot')!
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
    this.radioHistory.push({ sender, text, isMimic, isSystem });
    if (this.radioHistory.length > 5) this.radioHistory.shift();
    this.renderRadioFeed();
  }

  private renderRadioFeed(): void {
    if (!this.hudEls.radio) return;
    this.hudEls.radio.innerHTML = this.radioHistory
      .map((m) => {
        const cls = m.isMimic ? 'mimic' : m.isSystem ? 'system' : '';
        return `<div class="radio-msg ${cls}"><strong>[${m.sender}]:</strong> ${m.text}</div>`;
      })
      .join('');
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

    this.hudEls.obj.textContent = `OBJEKTIF: ${snapshot.objectiveText}`;
    this.hudEls.sub.textContent = snapshot.subObjectiveText;

    if (snapshot.alertBanner) {
      this.hudEls.alert.textContent = snapshot.alertBanner;
      this.hudEls.alert.classList.remove('hidden');
    } else {
      this.hudEls.alert.classList.add('hidden');
    }

    // Compass heading (-Z is North/Merapi)
    const deg = (((-me.yaw * 180) / Math.PI) % 360 + 360) % 360;
    const dirs = ['UTARA (MERAPI)', 'TIMUR LAUT', 'TIMUR (LEMBAH)', 'TENGGARA', 'SELATAN (KERATON)', 'BARAT DAYA', 'BARAT (TUGU)', 'BARAT LAUT'];
    const dirIdx = Math.round(deg / 45) % 8;
    this.hudEls.compass.textContent = `[ ${dirs[dirIdx]} ]`;

    // Bars
    const hp = Math.max(0, Math.round(me.hp));
    const batPct = Math.round((me.battery / me.maxBattery) * 100);
    const stab = Math.max(0, Math.round(me.stability));

    this.hudEls.barHp.style.width = `${hp}%`;
    this.hudEls.txtHp.textContent = me.downed ? 'DOWN!' : `${hp}`;
    this.hudEls.barBat.style.width = `${Math.min(100, batPct)}%`;
    this.hudEls.txtBat.textContent = `${Math.round(me.battery)}%`;
    this.hudEls.barStab.style.width = `${stab}%`;
    this.hudEls.txtStab.textContent = `${stab}%`;
    this.hudEls.barStam.style.width = `${Math.max(0, Math.min(100, staminaPct))}%`;

    if (me.hp < 38 || me.downed) this.cracksOverlay.classList.remove('hidden');
    else this.cracksOverlay.classList.add('hidden');

    // Prompt & Hold ring
    if (promptText) {
      this.hudEls.prompt.textContent = promptText;
      this.hudEls.prompt.classList.remove('hidden');
    } else {
      this.hudEls.prompt.classList.add('hidden');
    }

    if (holdPct > 0.01) {
      this.hudEls.holdWrap.classList.remove('hidden');
      this.hudEls.holdFill.style.width = `${Math.min(100, holdPct * 100)}%`;
    } else {
      this.hudEls.holdWrap.classList.add('hidden');
    }

    // Teammates widget
    const others = snapshot.players.filter((p) => p.id !== me.id);
    if (others.length === 0) {
      this.hudEls.team.innerHTML = `<span style="color:#94a3b8">MODE SOLO AKTIF</span>`;
    } else {
      this.hudEls.team.innerHTML = others
        .map((p) => {
          const st = p.downed ? `<span style="color:var(--crimson)">[TOLONG! ${Math.ceil(p.downedTimer)}s]</span>` : `HP:${Math.round(p.hp)} BAT:${Math.round(p.battery)}%`;
          return `<div>• <strong style="color:${ROLE_META[p.role].cssColor}">${p.name}</strong> — ${st}</div>`;
        })
        .join('');
    }

    // Gadget readout
    const meta = ROLE_META[me.role];
    this.hudEls.roleTitle.textContent = `${meta.codeName} // ${meta.title}`;
    this.hudEls.flashlight.textContent = `[F] SENTER: ${me.flashlightOn ? 'MENYALA' : 'MATI'}`;
    this.hudEls.gadget.textContent =
      gadgetCd > 0 ? `[Q] ${meta.gadgetName}: ${gadgetCd.toFixed(1)}s` : `[Q] ${meta.gadgetName} (-${meta.batteryCost}% BAT)`;

    if (me.backupTool !== 'none') {
      const bLabel =
        me.backupTool === 'mini_emp' ? 'Mini-EMP' : me.backupTool === 'portable_scanner' ? 'Mini-Scanner' : 'Med-Spray';
      this.hudEls.backup.textContent = backupCd > 0 ? `[R] Backup ${bLabel}: ${backupCd.toFixed(1)}s` : `[R] Backup ${bLabel}: SIAP`;
    } else {
      this.hudEls.backup.textContent = '';
    }

    // Live redraw CCTV radar if open!
    if (this.activeModal?.kind === 'cctv' && this.cctvCanvas) {
      this.drawCCTVRadar(this.cctvCanvas, snapshot);
    }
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

    if (kind === 'single_log' && opts.logId) {
      const entry = LORE_LOGS.find((l) => l.id === opts.logId)!;
      this.hudEls.modalSlot.innerHTML = `
        <div class="modal-overlay">
          <div class="crt-panel" style="max-width:600px;">
            <div style="color:var(--amber);font-size:15px;font-weight:bold;">${entry.title}</div>
            <div style="color:#94a3b8;font-size:11.5px;margin:4px 0 12px;">${entry.authorDate}</div>
            <div style="color:#e2f8ff;font-size:13.5px;line-height:1.6;">${entry.content}</div>
            <div style="text-align:right;margin-top:18px;">
              <button id="modal-close" class="btn amber">[ TUTUP (ESC) ]</button>
            </div>
          </div>
        </div>
      `;
    } else if (kind === 'archive') {
      const list = LORE_LOGS.map((l) => {
        const ok = opts.collectedLogs.includes(l.id);
        return `<div class="box-section" style="margin-bottom:6px;opacity:${ok ? '1' : '0.45'}">
          <div style="color:var(--amber);font-size:12px;font-weight:bold;">${ok ? l.title : `LOG #0${l.id} (Stage ${l.stage} — Belum Ditemukan)`}</div>
          ${ok ? `<div style="font-size:12px;color:#d6fffb;margin-top:4px;">${l.content}</div>` : ''}
        </div>`;
      }).join('');
      this.hudEls.modalSlot.innerHTML = `
        <div class="modal-overlay">
          <div class="crt-panel" style="max-width:740px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <div style="color:var(--cyan);font-weight:bold;">ARSIP DOKUMEN UGM (${opts.collectedLogs.length}/10)</div>
              <button id="modal-close" class="btn amber">[ TUTUP (ESC) ]</button>
            </div>
            <div style="max-height:60vh;overflow-y:auto;">${list}</div>
          </div>
        </div>
      `;
    } else if (kind === 'crate') {
      this.hudEls.modalSlot.innerHTML = `
        <div class="modal-overlay">
          <div class="crt-panel" style="max-width:520px;">
            <div class="box-title">PETI PERALATAN CADANGAN (TIM 1–3 PEMAIN)</div>
            <p style="font-size:12px;color:#cbd5e1;">Pilih 1 alat cadangan untuk tombol <strong>[R]</strong>:</p>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <button class="btn" data-tool="portable_scanner">[ MINI CHRONO-SCANNER ] — Radar komponen & monster jarak dekat</button>
              <button class="btn" data-tool="mini_emp">[ MINI FLASH-EMP ] — Kejutkan monster jarak 6.5m</button>
              <button class="btn" data-tool="med_spray">[ MED-SPRAY DARURAT ] — Pulihkan +28 HP & tahan spora</button>
              <button id="modal-close" class="btn crimson">[ TUTUP ]</button>
            </div>
          </div>
        </div>
      `;
      this.hudEls.modalSlot.querySelectorAll('[data-tool]').forEach((b) => {
        b.addEventListener('click', () => {
          this.cb.onSelectBackupTool((b as HTMLElement).dataset.tool as BackupToolType);
          this.closeModal();
        });
      });
    } else if (kind === 'reagent') {
      const isArchivist = opts.me.role === 'archivist';
      this.hudEls.modalSlot.innerHTML = `
        <div class="modal-overlay">
          <div class="crt-panel" style="max-width:540px;">
            <div class="box-title">MEJA SINTESIS ISOTOP CRYO BIO-COOLANT</div>
            <p style="font-size:12px;color:#cbd5e1;">Masukkan 3 urutan reagen sesuai papan tulis Kubah Biologi:</p>
            ${isArchivist ? `<div style="color:var(--amber);font-size:11.5px;margin-bottom:8px;">[HOLO-DECODER ARCHIVIST]: Urutan terdeteksi -> SIAN - SULFUR - UNGU</div>` : ''}
            <div id="reagent-seq" style="padding:8px;border:1px solid var(--cyan);margin-bottom:10px;min-height:34px;color:var(--amber);">PILIHAN: (Kosong)</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
              <button class="btn" data-rg="CYAN">[ + SIAN-LUMUT ]</button>
              <button class="btn amber" data-rg="SULFUR">[ + SULFUR-MERAPI ]</button>
              <button class="btn" style="border-color:var(--violet);color:var(--violet);" data-rg="VIOLET">[ + ISOTOP-UNGU ]</button>
              <button id="rg-reset" class="btn crimson">[ RESET ]</button>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <button id="modal-close" class="btn">[ BATAL (ESC) ]</button>
              <button id="rg-submit" class="btn amber">[ SINTESIS SEKARANG ]</button>
            </div>
          </div>
        </div>
      `;
      const picked: string[] = [];
      const seqEl = document.getElementById('reagent-seq')!;
      this.hudEls.modalSlot.querySelectorAll('[data-rg]').forEach((b) => {
        b.addEventListener('click', () => {
          if (picked.length < 3) {
            picked.push((b as HTMLElement).dataset.rg!);
            seqEl.textContent = `PILIHAN: ${picked.join(' -> ')}`;
          }
        });
      });
      document.getElementById('rg-reset')!.addEventListener('click', () => {
        picked.length = 0;
        seqEl.textContent = 'PILIHAN: (Kosong)';
      });
      document.getElementById('rg-submit')!.addEventListener('click', () => {
        this.cb.onModalSubmit(opts.targetId!, picked.join('-'));
        this.closeModal();
      });
    } else if (kind === 'cctv') {
      const f = opts.snapshot.flags;
      this.hudEls.modalSlot.innerHTML = `
        <div class="modal-overlay">
          <div class="crt-panel" style="max-width:560px;border-color:var(--emerald);">
            <div class="box-title" style="color:var(--emerald);">MONITOR RADAR CCTV BAWAH TANAH FMIPA–TEKNIK</div>
            <canvas id="cctv-radar" class="cctv-canvas" width="280" height="240"></canvas>
            <div style="font-size:11px;color:#94a3b8;text-align:center;margin-bottom:10px;">
              Titik Biru = Ilmuwan | Titik Merah = Anomali Chrono-Stalker
            </div>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:12px;">
              <button class="btn" data-door="TOGGLE_A">[ SEKAT A (BARAT): ${f.doorA_open ? 'TERBUKA' : 'TERKUNCI'} ]</button>
              <button class="btn" data-door="TOGGLE_B">[ SEKAT B (TIMUR): ${f.doorB_open ? 'TERBUKA' : 'TERKUNCI'} ]</button>
              <button class="btn" data-door="TOGGLE_C">[ SEKAT C (UTARA): ${f.doorC_open ? 'TERBUKA' : 'TERKUNCI'} ]</button>
            </div>
            <div style="text-align:right;">
              <button id="modal-close" class="btn amber">[ TUTUP MONITOR (ESC) ]</button>
            </div>
          </div>
        </div>
      `;
      this.cctvCanvas = document.getElementById('cctv-radar') as HTMLCanvasElement;
      this.drawCCTVRadar(this.cctvCanvas, opts.snapshot);
      this.hudEls.modalSlot.querySelectorAll('[data-door]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cmd = (btn as HTMLElement).dataset.door!;
          this.cb.onModalSubmit(opts.targetId!, cmd);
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
      this.hudEls.modalSlot.innerHTML = `
        <div class="modal-overlay">
          <div class="crt-panel" style="max-width:640px;border-color:var(--amber);">
            <div class="title-glitch" style="font-size:20px;">KONSOL INTI PORTAL MK-IV // DAYA 100%</div>
            <p style="font-size:12.5px;color:#e2f8ff;">Gelombang Merapi mencapai puncak! Tentukan protokol akhir tim ilmuwan:</p>
            <div style="display:flex;flex-direction:column;gap:10px;margin:14px 0;">
              <button id="end-a" class="btn">[ OPSI A ] KUNCI KOORDINAT 2345 — EVAKUASI KRU SEKARANG</button>
              <button id="end-b" class="btn crimson">[ OPSI B ] BALIKKAN POLARITAS — SEGEL RETAKAN UGM (PENGORBANAN KRU)</button>
              <div class="box-section" style="border-color:var(--amber);">
                <div style="font-size:12px;color:var(--amber);font-weight:bold;margin-bottom:6px;">
                  [ OPSI C — PROTOKOL HARMONIK SUMBU FILOSOFIS ] (${logsCount}/10 Arsip Ditemukan)
                </div>
                <div style="font-size:11px;color:#cbd5e1;margin-bottom:8px;">
                  ${hintReady ? 'Petunjuk Prasasti Tugu Terbaca: Masukkan 5 digit kode harmonik sumbu (2-3-4-5-0)!' : 'Masukkan 5 digit Kode Harmonik dari Prasasti Dasar Tugu Jogja (Log #10):'}
                </div>
                <div style="display:flex;gap:8px;">
                  <input id="inp-harmonic" class="input-text" maxlength="5" placeholder="5 DIGIT KODE" style="width:170px;" />
                  <button id="end-c" class="btn amber">[ AKTIFKAN HARMONI ]</button>
                </div>
                <div id="end-c-err" style="color:var(--crimson);font-size:11px;margin-top:4px;"></div>
              </div>
            </div>
            <div style="text-align:right;">
              <button id="modal-close" class="btn">[ KEMBALI KE PERTAHANAN ]</button>
            </div>
          </div>
        </div>
      `;
      document.getElementById('end-a')!.addEventListener('click', () => {
        this.cb.onModalSubmit(opts.targetId!, 'ENDING_A');
        this.closeModal();
      });
      document.getElementById('end-b')!.addEventListener('click', () => {
        this.cb.onModalSubmit(opts.targetId!, 'ENDING_B');
        this.closeModal();
      });
      document.getElementById('end-c')!.addEventListener('click', () => {
        const code = (document.getElementById('inp-harmonic') as HTMLInputElement).value.trim();
        if (code === '23450') {
          this.cb.onModalSubmit(opts.targetId!, '23450');
          this.closeModal();
        } else {
          document.getElementById('end-c-err')!.textContent = 'Kode Harmonik tidak valid! Cek Arsip Log #10 Tugu Jogja.';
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

  private drawCCTVRadar(canvas: HTMLCanvasElement, snap: WorldSnapshot): void {
    const ctx = canvas.getContext('2d')!;
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = '#021208';
    ctx.fillRect(0, 0, w, h);

    // Radar grid
    ctx.strokeStyle = 'rgba(52, 245, 132, 0.16)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 28) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    const toPx = (wx: number, wz: number): [number, number] => [
      w / 2 + (wx / 42) * (w / 2 - 12),
      h / 2 + (wz / 42) * (h / 2 - 12)
    ];

    // Labels for Wings
    ctx.fillStyle = '#34f584';
    ctx.font = '10px Consolas, monospace';
    ctx.fillText('UTARA (KELUAR - SEKAT C)', 76, 16);
    ctx.fillText('TEKNIK (A)', 10, 95);
    ctx.fillText('KUANTUM (B)', 198, 160);
    ctx.fillText('CCTV', 126, 124);

    // Players
    for (const p of snap.players) {
      const [px, py] = toPx(p.x, p.z);
      ctx.fillStyle = '#38f8e8';
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Monsters (pulsing red blips)
    const blink = Math.sin(performance.now() * 0.008) > -0.3;
    if (blink) {
      for (const m of snap.monsters as MonsterNetState[]) {
        const [mx, my] = toPx(m.x, m.z);
        ctx.fillStyle = '#ff2a4b';
        ctx.fillRect(mx - 4, my - 4, 8, 8);
      }
    }
  }
}
