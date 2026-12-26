import * as THREE from 'three';
import { ProceduralAudio } from '../audio/ProceduralAudio';
import { createHostMonster, HostMonster, simulateHostMonsters } from '../entities/MonsterAI';
import { PeerManager } from '../net/PeerManager';
import {
  DecoyBeaconState,
  DeployState,
  DropState,
  FxKind,
  LobbyPlayerInfo,
  MonsterNetState,
  NetMessage,
  PingKind,
  PingMarker,
  PlayerNetState,
  ROLE_META,
  ProjectileState,
  ScientistRole,
  WorldSnapshot
} from '../net/protocol';
import {
  buildMonsterAvatarMesh,
  buildScientistAvatarMesh,
  MonsterAvatarRig,
  ScientistAvatarRig,
  setHeldItem,
  setStatusFx,
  updateMonsterAvatarAnim,
  updateScientistAvatarPose
} from '../render/Characters';
import { Atmosphere, atmosUniforms, STAGE_MOOD } from '../render/Atmosphere';
import { CinematicRenderer, GraphicsQuality } from '../render/CinematicRenderer';
import { buildMenuDiorama } from '../render/MenuDiorama';
import { addItem, canTake, cloneInventory, emptyInventory, Inventory, INVENTORY_SLOTS, ItemId, ITEMS, rollCrateItem, takeFromSlot } from '../items/ItemDefs';
import { renderArt } from '../render/Icons';
import { animatePickup, buildItemModel, buildPickup, CarryId } from '../render/ItemModels';
import { USE_TIMING, ViewModel } from '../render/ViewModel';
import { MONSTER_NAME, TRACK, TrackTarget, trackTargets } from '../items/Tracking';
import { TrackFx } from '../render/TrackFx';
import { buildDeployVisual } from '../render/Deployables';
import { createGhostMaterial, createGlowMaterial, GhostMaterial } from '../render/SurfaceMaterial';
import { escapeHtml, GameUI } from '../ui/GameUI';
import { STAGE_TITLES } from '../world/LoreLogsData';
import { buildStageWorld } from '../world/StagesBuilder';
import { BuiltStage, HostStageHelpers, InteractableItem } from '../world/StageTypes';
import { InputManager } from './InputManager';
import { PhysicsWorld } from './PhysicsAABB';
import { SaveData, SaveManager } from './SaveManager';

const FLASHLIGHT_INTENSITY = 21;

// Scanner beacons are rebuilt every frame while active, so they share one geometry and material each.
const BEACON_GEO = new THREE.OctahedronGeometry(1, 0);
const BEACON_OBJECTIVE = createGlowMaterial(0xffc861, 2.4, { depthTest: false, transparent: true, opacity: 0.85 });
const BEACON_MONSTER = createGlowMaterial(0xff5038, 2.8, { depthTest: false, transparent: true, opacity: 0.85 });

const GRAVITY = 15.5;
const JUMP_SPEED = 5.5;
const REWIND_SECONDS = 4;
const PING_CSS: Record<PingKind, string> = { go: '#fbf1e2', item: '#a6e07c', mission: '#ffb066', danger: '#ff5a45' };

interface HostProjectile extends ProjectileState {
  vx: number;
  vy: number;
  vz: number;
  age: number;
  yaw: number;
}

export class GameApp {
  private view: CinematicRenderer;
  private input: InputManager;
  private audio: ProceduralAudio;
  private peer: PeerManager;
  private physics: PhysicsWorld;
  private ui: GameUI;
  private save: SaveData;

  private scene = new THREE.Scene();
  private atmosphere: Atmosphere | null = null;
  private fxGroup = new THREE.Group();

  // Local FPS Lights attached to camera
  private localSpot: THREE.SpotLight;
  private localSpotTarget: THREE.Object3D;
  private visorGlow: THREE.PointLight;
  /** Fixed pool for flares and turrets: changing the light count would recompile every shader. */
  private propLights = Array.from({ length: 3 }, () => new THREE.PointLight(0xffffff, 0, 15, 1.4));

  // Game Mode & Lobby State
  private phase: 'menu_bg' | 'prologue' | 'playing' | 'wipe' | 'ending' = 'menu_bg';
  private lobbyPlayers: LobbyPlayerInfo[] = [];
  private selectedStage = 1;
  private pendingStageAfterPrologue = 1;

  // Active Stage & Entities
  private activeStage: BuiltStage | null = null;
  private remoteAvatars = new Map<string, ScientistAvatarRig>();
  private monsterAvatars = new Map<string, MonsterAvatarRig>();
  private propMeshes = new Map<string, THREE.Object3D>();
  private pingMarkers: PingMarker[] = [];

  // Host Authoritative State
  private hostTick = 0;
  private hostPlayers = new Map<string, PlayerNetState>();
  private hostMonsters: HostMonster[] = [];
  private hostFlags: Record<string, boolean | number | string> = {};
  private hostDecoys: DecoyBeaconState[] = [];
  private hostDeploys: (DeployState & { tick: number })[] = [];
  private hostProjectiles: HostProjectile[] = [];
  private hostDrops: DropState[] = [];
  /** Inventories as they were when the stage began, restored on retry. */
  private stageStartInv = new Map<string, Inventory>();
  private uid = 0;
  private hostSnapshotAccum = 0;
  private wipeTriggered = false;

  // Client / Local Player Simulation State
  private latestSnapshot: WorldSnapshot = {
    tick: 0,
    stageIndex: 1,
    players: [],
    monsters: [],
    flags: {},
    objectiveText: '',
    subObjectiveText: '',
    alertBanner: '',
    stormTimer: 0,
    portalCharge: 0,
    decoys: [],
    deploys: [],
    projectiles: [],
    drops: []
  };

  private localPos = new THREE.Vector3(0, 0, 30);
  private localFlashlight = true;
  private localStamina = 100;
  private localMaxStamina = 100;
  private skillCooldown: [number, number, number] = [0, 0, 0];
  /** Running tracking skills, own and teammates'. Only the caster sees the effect in the world. */
  private tracks = new Map<ScientistRole, { left: number; own: boolean }>();
  private trackFx = new TrackFx();
  private trackPath: [number, number][] = [];
  private trackPathAge = 0;
  private trackCache: TrackTarget[] = [];
  private mapOpen = false;
  private velY = 0;
  private grounded = true;
  private coyote = 0;
  private jumpBuffer = 0;
  private moveSpeed = 0;
  private viewModel: ViewModel | null = null;
  /** 0 is the torch; 1..n are inventory slots. */
  private selectedSlot = 0;
  private lastSlot = 0;
  private pendingUse: { slot: number; id: ItemId; t: number } | null = null;
  private useLock = 0;
  private history: { t: number; x: number; y: number; z: number; hp: number }[] = [];
  private invCount = 0;
  private paused = false;
  private stepAccum = 0;
  private holdProgress = 0;
  private holdTargetId: string | null = null;

  // Post-FX & Scanner State
  private damageFlash = 0;
  private scanPulse = 0;
  private scannerHighlightTimer = 0;
  private scanBeaconGroup = new THREE.Group();
  private transientSpheres: { mesh: THREE.Mesh; life: number; maxLife: number }[] = [];

  private lastFrameTime = performance.now();
  private lastPing = 0;
  private rtt = 0;
  private rttClock = 0;
  private fps = 60;

  constructor(canvas: HTMLCanvasElement, uiRoot: HTMLElement, markersLayer: HTMLElement, cracksEl: HTMLElement) {
    this.save = SaveManager.load();
    this.view = new CinematicRenderer(canvas);
    this.input = new InputManager(canvas);
    this.audio = new ProceduralAudio();
    this.applySettings();
    this.input.onLockLost = () => {
      if (this.phase === 'playing' && !this.ui.isModalOrChatOpen()) this.openPause();
    };
    // Ctrl is crouch and W is forward: without this, crouch-walking closes the tab.
    window.addEventListener('beforeunload', (e) => {
      if (this.phase === 'playing') e.preventDefault();
    });
    this.peer = new PeerManager();
    this.physics = new PhysicsWorld();

    this.localSpot = new THREE.SpotLight(0xffe9c8, FLASHLIGHT_INTENSITY, 34, Math.PI / 5.6, 0.7, 0.8);
    this.localSpot.castShadow = true;
    this.localSpot.shadow.mapSize.set(1024, 1024);
    this.localSpot.shadow.camera.near = 0.3;
    this.localSpot.shadow.bias = -0.0006;
    this.localSpot.shadow.normalBias = 0.03;
    this.localSpotTarget = new THREE.Object3D();
    this.visorGlow = new THREE.PointLight(0xffd9b0, 0.5, 3.2);

    this.ui = new GameUI(uiRoot, markersLayer, cracksEl, {
      onNameChange: (name) => {
        this.save = SaveManager.setPlayerName(name);
      },
      onSettings: (patch) => {
        this.save = SaveManager.setSettings(patch);
        this.applySettings();
      },
      onResume: () => this.closePause(),
      onHostCreate: () => this.handleCreateHost(),
      onClientJoin: (code) => this.handleJoinClient(code),
      onStartSolo: () => this.handleStartSolo(),
      onSelectRole: (role, ready) => this.handleSelectRole(role, ready),
      onHostChangeStage: (st) => this.handleHostChangeStage(st),
      onHostLaunch: () => this.handleHostLaunch(),
      onLeaveLobby: () => this.returnToMainMenu(),
      onPrologueContinue: () => this.enterPlayingStage(this.pendingStageAfterPrologue),
      onModalSubmit: (targetId, value) => {
        this.audio.playPingBeep(false);
        this.peer.sendToHost({
          type: 'INTERACT_ACTION',
          targetId,
          actionKind: 'modal_submit',
          value
        });
      },
      onCloseModal: () => {
        this.input.uiBlocking = false;
        if (this.phase === 'playing') this.input.requestPointerLock();
      },
      onSendChat: (text) => {
        this.peer.sendToHost({
          type: 'RADIO_CHAT',
          senderName: this.save.playerName,
          text
        });
        this.input.uiBlocking = false;
        if (this.phase === 'playing') this.input.requestPointerLock();
      },
      onRetryStage: () => {
        if (this.isHostAuthority()) {
          this.hostStartStage(this.selectedStage, false, 'retry');
        }
      },
      onReturnMainMenu: () => this.returnToMainMenu()
    });

    this.bindNetworkHandlers();
    this.enterMenuScene();
    this.input.uiBlocking = true;
    this.ui.setArt(renderArt(this.view.renderer));
    this.ui.showMainMenu(this.save);

    window.addEventListener('click', () => this.audio.init(), { once: true });
    requestAnimationFrame((t) => this.loop(t));
  }

  private applySettings(): void {
    this.input.sensitivity = this.save.sensitivity;
    this.audio.setVolume(this.save.volume);
    this.view.setQuality(this.save.graphics);
    this.view.setFov(this.save.fov);
  }

  // ==========================================================================
  // PAUSE
  // ==========================================================================
  private openPause(): void {
    if (this.paused || this.phase !== 'playing') return;
    this.paused = true;
    this.input.releasePointerLock();
    this.input.uiBlocking = true;
    this.input.clearJustPressed();
    this.pendingUse = null;
    this.holdProgress = 0;
    this.ui.showPause(this.save, { solo: this.peer.mode === 'solo', canRestart: this.isHostAuthority(), stage: this.selectedStage });
  }

  private closePause(): void {
    if (!this.paused) return;
    this.paused = false;
    this.ui.hidePause();
    this.input.uiBlocking = false;
    this.input.clearJustPressed();
    if (this.phase === 'playing') this.input.requestPointerLock();
  }

  private isHostAuthority(): boolean {
    return this.peer.mode === 'host' || this.peer.mode === 'solo';
  }

  // ==========================================================================
  // SCENE LIFECYCLE
  // ==========================================================================
  private enterMenuScene(): void {
    this.clearScene();
    this.phase = 'menu_bg';
    this.activeStage = null;
    this.localSpot.intensity = 0;
    this.visorGlow.intensity = 0;
    this.atmosphere = buildMenuDiorama(this.scene, this.view.renderer);
    this.view.setAtmosphere(this.atmosphere);
  }

  private clearScene(): void {
    // Release GPU memory of the previous stage; shared materials and textures stay cached.
    this.scene.remove(this.localSpot, this.localSpotTarget, this.visorGlow, ...this.propLights);
    for (const l of this.propLights) l.intensity = 0;
    this.scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh || (o as THREE.Points).isPoints) mesh.geometry.dispose();
      if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose();
      if ((o as THREE.Light).isLight) (o as THREE.Light).dispose();
    });

    this.scene = new THREE.Scene();
    this.fxGroup = new THREE.Group();
    this.scanBeaconGroup = new THREE.Group();
    this.scene.add(this.fxGroup, this.scanBeaconGroup);
    this.scene.add(this.localSpot, this.localSpotTarget, this.visorGlow, ...this.propLights);
    this.localSpot.target = this.localSpotTarget;

    this.remoteAvatars.clear();
    this.monsterAvatars.clear();
    this.propMeshes.clear();
    this.viewModel = null;
    this.transientSpheres = [];
  }

  // ==========================================================================
  // LOBBY & SESSION MANAGEMENT
  // ==========================================================================
  private async handleCreateHost(): Promise<void> {
    this.audio.init();
    try {
      const code = await this.peer.startHost();
      this.selectedStage = 1;
      this.lobbyPlayers = [
        {
          id: this.peer.localId,
          name: this.save.playerName,
          role: 'physicist',
          ready: true,
          isHost: true
        }
      ];
      this.syncLobbyUIAndBroadcast();
    } catch (err) {
      this.ui.showMainMenu(this.save, (err as Error).message);
    }
  }

  private async handleJoinClient(code: string): Promise<void> {
    this.audio.init();
    try {
      await this.peer.joinRoom(code, this.save.playerName, 'engineer');
    } catch (err) {
      this.ui.showMainMenu(this.save, (err as Error).message);
    }
  }

  private handleStartSolo(): void {
    this.audio.init();
    this.peer.startSolo();
    this.selectedStage = 1;
    this.lobbyPlayers = [
      {
        id: this.peer.localId,
        name: this.save.playerName,
        role: 'physicist',
        ready: true,
        isHost: true
      }
    ];
    this.syncLobbyUIAndBroadcast();
  }

  private handleSelectRole(role: ScientistRole, ready: boolean): void {
    this.audio.playPingBeep(false);
    if (this.isHostAuthority()) {
      const me = this.lobbyPlayers.find((p) => p.id === this.peer.localId);
      const taken = this.lobbyPlayers.some((p) => p.id !== this.peer.localId && p.role === role);
      if (me && !taken) {
        me.role = role;
        me.ready = true;
        this.syncLobbyUIAndBroadcast();
      }
    } else {
      this.peer.sendToHost({ type: 'UPDATE_LOBBY_CHOICE', role, ready });
    }
  }

  private handleHostChangeStage(st: number): void {
    if (!this.isHostAuthority()) return;
    this.selectedStage = Math.max(1, Math.min(this.save.highestStageUnlocked, st));
    this.syncLobbyUIAndBroadcast();
  }

  private handleHostLaunch(): void {
    if (!this.isHostAuthority()) return;
    this.hostStartStage(this.selectedStage, this.selectedStage === 1);
  }

  private syncLobbyUIAndBroadcast(): void {
    this.ui.showLobby(
      this.peer.roomCode,
      this.peer.localId,
      this.isHostAuthority(),
      this.selectedStage,
      this.save.highestStageUnlocked,
      this.lobbyPlayers
    );
    if (this.peer.mode === 'host') {
      this.peer.broadcastFromHost({
        type: 'LOBBY_STATE',
        roomCode: this.peer.roomCode,
        stageIndex: this.selectedStage,
        highestStage: this.save.highestStageUnlocked,
        players: this.lobbyPlayers,
        collectedLogs: this.save.collectedLogs
      });
    }
  }

  private returnToMainMenu(errMsg = ''): void {
    this.paused = false;
    this.peer.shutdown();
    this.input.releasePointerLock();
    this.input.uiBlocking = true;
    this.enterMenuScene();
    this.save = SaveManager.load();
    this.ui.showMainMenu(this.save, errMsg);
  }

  // ==========================================================================
  // PEERJS NETWORK PACKET ROUTER
  // ==========================================================================
  private bindNetworkHandlers(): void {
    this.peer.onClientDisconnect = (cid) => {
      this.lobbyPlayers = this.lobbyPlayers.filter((p) => p.id !== cid);
      this.hostPlayers.delete(cid);
      if (this.phase === 'menu_bg') {
        this.syncLobbyUIAndBroadcast();
      } else {
        this.hostBroadcastRadio('SISTEM', 'Sinyal seorang rekan ilmuwan terputus.', true);
      }
    };

    this.peer.onHostDisconnected = (reason) => {
      this.returnToMainMenu(reason);
    };

    this.peer.onMessage = (senderId, msg) => {
      switch (msg.type) {
        case 'JOIN_REQ': {
          if (!this.isHostAuthority()) return;
          const freeRole = PeerManager.pickFreeRole(this.lobbyPlayers, msg.preferredRole);
          const cleanName = (msg.name.trim() || 'KRU').slice(0, 14).toUpperCase();
          this.lobbyPlayers.push({
            id: senderId,
            name: cleanName,
            role: freeRole,
            ready: false,
            isHost: false
          });

          if (this.phase === 'playing' && this.activeStage) {
            // Hot-join into active expedition!
            const sp = this.activeStage.spawnPoints[this.hostPlayers.size % this.activeStage.spawnPoints.length];
            this.hostPlayers.set(senderId, this.makePlayer(senderId, cleanName, freeRole, sp, this.starterInventory(freeRole)));
            this.peer.sendToClient(senderId, {
              type: 'STAGE_TRANSITION',
              stageIndex: this.selectedStage,
              collectedLogs: this.save.collectedLogs
            });
          } else {
            this.syncLobbyUIAndBroadcast();
          }
          break;
        }

        case 'LOBBY_STATE': {
          this.lobbyPlayers = msg.players;
          this.selectedStage = msg.stageIndex;
          for (const lid of msg.collectedLogs) SaveManager.addCollectedLog(lid);
          this.save = SaveManager.load();
          this.ui.showLobby(msg.roomCode, this.peer.localId, false, msg.stageIndex, msg.highestStage, msg.players);
          break;
        }

        case 'UPDATE_LOBBY_CHOICE': {
          if (!this.isHostAuthority()) return;
          const p = this.lobbyPlayers.find((x) => x.id === senderId);
          const roleBusy = this.lobbyPlayers.some((x) => x.id !== senderId && x.role === msg.role);
          if (p) {
            if (!roleBusy) p.role = msg.role;
            p.ready = msg.ready;
            this.syncLobbyUIAndBroadcast();
          }
          break;
        }

        case 'LAUNCH_EXPEDITION': {
          for (const lid of msg.collectedLogs) SaveManager.addCollectedLog(lid);
          this.save = SaveManager.load();
          this.selectedStage = msg.stageIndex;
          this.pendingStageAfterPrologue = msg.stageIndex;
          this.phase = 'prologue';
          this.input.releasePointerLock();
          this.input.uiBlocking = true;
          this.ui.showPrologue();
          break;
        }

        case 'STAGE_TRANSITION': {
          for (const lid of msg.collectedLogs) SaveManager.addCollectedLog(lid);
          SaveManager.unlockStage(msg.stageIndex);
          this.save = SaveManager.load();
          this.selectedStage = msg.stageIndex;
          this.enterPlayingStage(msg.stageIndex);
          break;
        }

        case 'CLIENT_INPUT': {
          if (!this.isHostAuthority()) return;
          const hp = this.hostPlayers.get(senderId);
          if (hp) {
            hp.x = msg.x;
            hp.y = msg.y;
            hp.z = msg.z;
            hp.yaw = msg.yaw;
            hp.pitch = msg.pitch;
            hp.flashlightOn = hp.battery > 0 ? msg.flashlightOn : false;
            hp.crouching = msg.crouching;
            hp.sprinting = msg.sprinting;
            hp.noiseRadius = hp.cloak > 0 ? 0 : msg.noiseRadius;
            hp.held = msg.held;
          }
          break;
        }

        case 'WORLD_SNAPSHOT': {
          this.latestSnapshot = msg.snapshot;
          break;
        }

        case 'INTERACT_ACTION': {
          if (!this.isHostAuthority() || !this.activeStage) return;
          const actor = this.hostPlayers.get(senderId);
          if (!actor || actor.downed) return;
          const item = this.activeStage.interactables.find((i) => i.id === msg.targetId);
          if (item?.pickup) {
            this.hostTakePickup(actor, item);
            return;
          }
          if (msg.targetId === 'supply_crate') {
            this.hostOpenCrate(item!);
            return;
          }
          this.activeStage.onInteract(
            msg.targetId,
            actor,
            msg.value,
            this.hostFlags,
            this.hostMonsters,
            this.makeHostHelpers()
          );
          break;
        }

        case 'REVIVE_TICK': {
          if (!this.isHostAuthority()) return;
          const target = this.hostPlayers.get(msg.targetPlayerId);
          if (target && target.downed) {
            target.reviveProgress += msg.dt * (msg.fastRevive ? 0.9 : 0.36);
            if (target.reviveProgress >= 1.0) {
              target.downed = false;
              target.hp = 48;
              target.downedTimer = 45;
              target.reviveProgress = 0;
              this.hostBroadcastRadio('SISTEM', `${target.name} berhasil dibangunkan kembali!`, true);
            }
          }
          break;
        }

        case 'SKILL_TRIGGER': {
          if (!this.isHostAuthority()) return;
          const actor = this.hostPlayers.get(senderId);
          if (actor && !actor.downed) this.hostExecuteSkill(actor, msg.slot, msg.origin, msg.yaw, msg.value);
          break;
        }

        case 'TEAM_TRACK': {
          this.beginTrack(msg.role, msg.senderId, msg.senderName);
          break;
        }

        case 'USE_ITEM': {
          if (!this.isHostAuthority()) return;
          const actor = this.hostPlayers.get(senderId);
          if (actor && !actor.downed) this.hostUseItem(actor, msg.slot, msg.origin, msg.dir);
          break;
        }

        case 'DROP_ITEM': {
          if (!this.isHostAuthority()) return;
          const actor = this.hostPlayers.get(senderId);
          const st = actor?.inv[msg.slot];
          if (actor && st) {
            actor.inv[msg.slot] = null;
            const to = this.physics.resolveMove(actor.x, actor.z, actor.x + msg.dir[0] * 1.3, actor.z + msg.dir[2] * 1.3, actor.y, 0.3);
            this.hostSpawnDrop(st.id, st.n, to.x, to.z, actor.y);
          }
          break;
        }

        case 'TAKE_DROP': {
          if (!this.isHostAuthority()) return;
          const actor = this.hostPlayers.get(senderId);
          const idx = this.hostDrops.findIndex((d) => d.id === msg.dropId);
          if (actor && !actor.downed && idx >= 0) {
            const d = this.hostDrops[idx];
            const left = addItem(actor.inv, d.item, d.n);
            if (left > 0) d.n = left;
            else this.hostDrops.splice(idx, 1);
          }
          break;
        }

        case 'PING_WORLD': {
          this.addPingMarker(msg);
          if (this.peer.mode === 'host' && senderId !== this.peer.localId) {
            this.peer.broadcastFromHost(msg);
          }
          break;
        }

        case 'NET_PING': {
          if (this.peer.mode !== 'host') return;
          const p = this.hostPlayers.get(senderId);
          if (p) p.ping = Math.round(msg.rtt);
          this.peer.sendToClient(senderId, { type: 'NET_PONG', t: msg.t });
          break;
        }

        case 'NET_PONG': {
          const rtt = performance.now() - msg.t;
          this.rtt = this.rtt > 0 ? this.rtt * 0.7 + rtt * 0.3 : rtt;
          break;
        }

        case 'RADIO_CHAT': {
          this.ui.pushRadioMessage(msg.senderName, msg.text, msg.isMimic, msg.isSystem);
          if (msg.isMimic) this.audio.playSirenShriek();
          else this.audio.playPingBeep(false);
          if (this.peer.mode === 'host' && senderId !== this.peer.localId) {
            this.peer.broadcastFromHost(msg);
          }
          break;
        }

        case 'FX_EVENT': {
          this.playLocalFxEvent(msg.fx, msg.pos);
          break;
        }

        case 'STAGE_WIPE': {
          this.phase = 'wipe';
          this.input.releasePointerLock();
          this.input.uiBlocking = true;
          this.ui.showStageWipe(this.isHostAuthority(), this.selectedStage);
          break;
        }

        case 'TRIGGER_ENDING': {
          this.phase = 'ending';
          this.input.releasePointerLock();
          this.input.uiBlocking = true;
          this.audio.playPuzzleSuccess();
          this.ui.showEnding(msg.endingId, this.save.collectedLogs.length);
          break;
        }
      }
    };
  }

  // ==========================================================================
  // STAGE INITIALIZATION & HOST AUTHORITY SETUP
  // ==========================================================================
  private starterInventory(role: ScientistRole): Inventory {
    const inv = emptyInventory();
    for (const id of ROLE_META[role].startItems) addItem(inv, id, ITEMS[id].give);
    return inv;
  }

  private makePlayer(id: string, name: string, role: ScientistRole, at: [number, number, number], inv: Inventory): PlayerNetState {
    const meta = ROLE_META[role];
    return {
      id,
      name,
      role,
      x: at[0],
      y: at[1],
      z: at[2],
      yaw: 0,
      pitch: 0,
      flashlightOn: true,
      crouching: false,
      sprinting: false,
      noiseRadius: 0,
      hp: 100,
      battery: meta.maxBattery,
      maxBattery: meta.maxBattery,
      stability: 100,
      downed: false,
      downedTimer: 45,
      reviveProgress: 0,
      inv,
      held: null,
      cloak: 0,
      shield: 0,
      haste: 0,
      ping: id === this.peer.localId ? -1 : 0
    };
  }

  /** 'fresh' hands out class loadouts, 'advance' keeps what everyone carries, 'retry' rolls back to the stage start. */
  private hostStartStage(stageIndex: number, showPrologueFirst: boolean, mode: 'fresh' | 'advance' | 'retry' = 'fresh'): void {
    this.selectedStage = stageIndex;
    SaveManager.unlockStage(stageIndex);
    this.save = SaveManager.load();

    this.hostFlags = {};
    this.hostDecoys = [];
    this.hostDeploys = [];
    this.hostProjectiles = [];
    this.hostDrops = [];
    this.wipeTriggered = false;
    const carried = new Map(Array.from(this.hostPlayers.values(), (p) => [p.id, p.inv] as const));
    this.hostPlayers.clear();

    this.lobbyPlayers.forEach((lp) => {
      const inv =
        (mode === 'advance' ? carried.get(lp.id) : mode === 'retry' ? this.stageStartInv.get(lp.id) : undefined) ?? this.starterInventory(lp.role);
      this.stageStartInv.set(lp.id, cloneInventory(inv));
      this.hostPlayers.set(lp.id, this.makePlayer(lp.id, lp.name, lp.role, [0, 0, 0], cloneInventory(inv)));
    });

    if (showPrologueFirst) {
      this.pendingStageAfterPrologue = stageIndex;
      this.phase = 'prologue';
      this.input.releasePointerLock();
      this.input.uiBlocking = true;
      this.ui.showPrologue();
      this.peer.broadcastFromHost({
        type: 'LAUNCH_EXPEDITION',
        stageIndex,
        collectedLogs: this.save.collectedLogs
      });
    } else {
      this.enterPlayingStage(stageIndex);
      this.peer.broadcastFromHost({
        type: 'STAGE_TRANSITION',
        stageIndex,
        collectedLogs: this.save.collectedLogs
      });
    }
  }

  private enterPlayingStage(stageIndex: number): void {
    this.clearScene();
    this.atmosphere = new Atmosphere(this.scene, STAGE_MOOD[stageIndex] ?? 'senja', this.view.renderer);
    this.view.setAtmosphere(this.atmosphere);
    this.visorGlow.intensity = 0.5;

    const playerCount = Math.max(1, this.lobbyPlayers.length);
    this.activeStage = buildStageWorld(stageIndex, this.scene, this.physics, playerCount, this.atmosphere);

    // Position players at stage spawn points
    const myIndex = Math.max(0, this.lobbyPlayers.findIndex((p) => p.id === this.peer.localId));
    const sp = this.activeStage.spawnPoints[myIndex % this.activeStage.spawnPoints.length];
    this.localPos.set(sp[0], sp[1], sp[2]);
    this.input.yaw = 0;
    this.input.pitch = 0;
    this.localFlashlight = true;

    const myRole = this.lobbyPlayers[myIndex]?.role ?? 'physicist';
    this.localMaxStamina = ROLE_META[myRole].maxStamina;
    this.localStamina = this.localMaxStamina;
    this.skillCooldown = [0, 0, 0];
    this.velY = 0;
    this.grounded = true;
    this.selectedSlot = 0;
    this.pendingUse = null;
    this.history = [];
    this.invCount = -1;
    this.paused = false;
    this.viewModel = new ViewModel(myRole);
    this.scene.add(this.viewModel.group);

    if (this.isHostAuthority()) {
      this.hostMonsters = this.activeStage.initialMonsters.map((m) => createHostMonster(m.id, m.type, m.waypoints));
      let idx = 0;
      for (const hp of this.hostPlayers.values()) {
        const pSp = this.activeStage.spawnPoints[idx % this.activeStage.spawnPoints.length];
        hp.x = pSp[0];
        hp.y = pSp[1];
        hp.z = pSp[2];
        hp.hp = 100;
        hp.battery = hp.maxBattery;
        hp.stability = 100;
        hp.downed = false;
        hp.downedTimer = 45;
        hp.reviveProgress = 0;
        idx++;
      }
    }

    this.phase = 'playing';
    this.input.uiBlocking = false;
    this.tracks.clear();
    this.trackFx = new TrackFx();
    this.scene.add(this.trackFx.group);
    this.trackPath = [];
    this.trackCache = [];
    this.mapOpen = false;
    this.ui.mountInGameHUD(stageIndex, this.peer.roomCode);
    this.ui.loadMap(stageIndex, this.physics);

    const stMeta = STAGE_TITLES[stageIndex];
    if (stMeta) {
      this.ui.pushRadioMessage('VISOR 2345', stMeta.introRadio, false, true);
    }
    this.input.requestPointerLock();
  }

  // ==========================================================================
  // GADGETS & HOST STAGE HELPERS
  // ==========================================================================
  private makeHostHelpers(): HostStageHelpers {
    return {
      playerCount: Math.max(1, this.hostPlayers.size),
      broadcastRadio: (sender, text, isSystem) => this.hostBroadcastRadio(sender, text, isSystem),
      emitFx: (fx, pos) => this.emitFxAll(fx, pos),
      collectLog: (logId) => {
        this.save = SaveManager.addCollectedLog(logId);
      },
      advanceToStage: (nextStage) => {
        this.audio.playPuzzleSuccess();
        this.hostStartStage(nextStage, false, 'advance');
      },
      triggerEnding: (endingId) => {
        this.peer.broadcastFromHost({ type: 'TRIGGER_ENDING', endingId });
        this.peer.sendToHost({ type: 'TRIGGER_ENDING', endingId });
      },
      damagePlayer: (playerId, hpLoss, batLoss, stabLoss) => {
        const p = this.hostPlayers.get(playerId);
        if (!p || p.downed) return;
        if (p.shield > 0) {
          this.emitFxAll('hit', [p.x, p.y + 1.2, p.z]);
          return;
        }
        p.hp = Math.max(0, p.hp - hpLoss);
        p.battery = Math.max(0, p.battery - batLoss);
        const stabFactor = p.role === 'physicist' ? 0.65 : 1.0;
        p.stability = Math.max(0, p.stability - stabLoss * stabFactor);
        if (p.hp <= 0) {
          p.downed = true;
          p.downedTimer = 45;
          p.reviveProgress = 0;
          this.hostBroadcastRadio('DARURAT', `${p.name} TUMBANG! Dekati & tahan [E] untuk Revive!`, true);
        }
        if (playerId === this.peer.localId) {
          this.damageFlash = 0.85;
          this.audio.playDamageHit();
        }
      },
      giveBattery: (playerId, amount) => {
        const p = this.hostPlayers.get(playerId);
        if (p) {
          p.battery = Math.min(p.maxBattery, p.battery + amount);
        }
      }
    };
  }

  private hostBroadcastRadio(senderName: string, text: string, isSystem = false, isMimic = false): void {
    const pkt: NetMessage = { type: 'RADIO_CHAT', senderName, text, isSystem, isMimic };
    this.ui.pushRadioMessage(senderName, text, isMimic, isSystem);
    if (isMimic) this.audio.playSirenShriek();
    else this.audio.playPingBeep(false);
    this.peer.broadcastFromHost(pkt);
  }

  private emitFxAll(fx: FxKind, pos: [number, number, number]): void {
    this.playLocalFxEvent(fx, pos);
    this.peer.broadcastFromHost({ type: 'FX_EVENT', fx, pos });
  }

  private beginTrack(role: ScientistRole, senderId: string, senderName: string): void {
    const own = senderId === this.peer.localId;
    this.tracks.set(role, { left: TRACK[role].seconds, own });
    this.trackPathAge = 99;
    this.audio.playTrack(ROLE_META[role].skills[2].id);
    if (own) this.scanPulse = Math.max(this.scanPulse, 0.6);
    else this.ui.toast(`${senderName} membagikan ${ROLE_META[role].skills[2].name} ke petamu`);
  }

  /** Advances tracking skills: finds targets, lays the trail and feeds both maps. */
  private updateTracking(dt: number, timeSec: number, snap: WorldSnapshot): void {
    const me = this.getMySnapshotPlayer();
    if (!me || !this.activeStage) return;
    const items = this.activeStage.interactables;
    const seen = new Map<string, TrackTarget>();
    let own: ScientistRole | null = null;
    let ownLeft = 0;
    let ownTargets: TrackTarget[] = [];
    for (const [role, t] of this.tracks) {
      t.left -= dt;
      if (t.left <= 0) {
        this.tracks.delete(role);
        continue;
      }
      const list = trackTargets(role, items, snap, me);
      for (const x of list) seen.set(x.id, x);
      if (t.own) {
        own = role;
        ownLeft = t.left;
        ownTargets = list;
      }
    }

    // Maya and Sari are led along a walkable route to the nearest mission target
    this.trackPathAge += dt;
    if (own === 'engineer' || own === 'biochemist') {
      if (this.trackPathAge > 0.9) {
        this.trackPathAge = 0;
        const { x, z } = this.localPos;
        const goal = ownTargets
          .filter((t) => t.kind === 'mission')
          .sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0];
        this.trackPath = goal ? this.physics.findPath(x, z, goal.x, goal.z) : [];
        this.trackFx.setPath(this.trackPath, (px, pz) => this.physics.getGroundInfo(px, pz).y);
      }
    } else {
      this.trackPath = [];
    }
    this.trackFx.update(own, ownTargets, timeSec, ownLeft);
    this.trackCache = ownTargets;

    const nearby = items
      .filter((i) => i.pickup && !snap.flags[i.id] && !seen.has(i.id) && Math.hypot(i.x - this.localPos.x, i.z - this.localPos.z) < 13)
      .map((i) => ({ x: i.x, z: i.z, css: ITEMS[i.pickup!].css }));
    for (const d of snap.drops) {
      if (!seen.has(d.id) && Math.hypot(d.x - this.localPos.x, d.z - this.localPos.z) < 13) nearby.push({ x: d.x, z: d.z, css: ITEMS[d.item].css });
    }
    this.ui.updateMap(
      {
        x: this.localPos.x,
        z: this.localPos.z,
        yaw: this.input.yaw,
        color: ROLE_META[me.role].cssColor,
        mates: snap.players
          .filter((p) => p.id !== me.id)
          .map((p) => ({ x: p.x, z: p.z, yaw: p.yaw, color: ROLE_META[p.role].cssColor, name: p.name, downed: p.downed })),
        targets: [...seen.values()],
        nearby,
        pings: this.pingMarkers.map((p) => ({ x: p.x, z: p.z, css: PING_CSS[p.kind] })),
        path: this.trackPath
      },
      timeSec,
      own ? { name: ROLE_META[own].skills[2].name, left: ownLeft } : null
    );
  }

  private stunAround(x: number, z: number, radius: number, seconds: number, pushStalker = 0): void {
    for (const m of this.hostMonsters) {
      const d = Math.hypot(m.x - x, m.z - z);
      if (d > radius) continue;
      m.stunTimer = Math.max(m.stunTimer, seconds);
      if (pushStalker > 0 && m.type === 'stalker') this.knockBack(m, x, z, pushStalker);
    }
  }

  private knockBack(m: HostMonster, fromX: number, fromZ: number, dist: number): void {
    const d = Math.max(0.1, Math.hypot(m.x - fromX, m.z - fromZ));
    const dx = (m.x - fromX) / d;
    const dz = (m.z - fromZ) / d;
    // Short steps, so a shove cannot carry anything through a wall
    for (let left = dist; left > 0; left -= 0.4) {
      const mv = this.physics.resolveMove(m.x, m.z, m.x + dx * 0.4, m.z + dz * 0.4, m.y, 0.42);
      m.x = mv.x;
      m.z = mv.z;
    }
  }

  private hostExecuteSkill(actor: PlayerNetState, slot: 0 | 1 | 2, origin: [number, number, number], yaw: number, value = 0): void {
    const skill = ROLE_META[actor.role].skills[slot];
    if (actor.battery < skill.batteryCost) return;
    actor.battery = Math.max(0, actor.battery - skill.batteryCost);
    const near = (r: number) => Array.from(this.hostPlayers.values()).filter((p) => Math.hypot(p.x - actor.x, p.z - actor.z) < r);
    const [x, y, z] = origin;

    switch (skill.id) {
      case 'scan':
        this.emitFxAll('scan', origin);
        break;
      case 'blink':
        this.emitFxAll('blink', origin);
        break;
      case 'overcharge':
        this.emitFxAll('charge', origin);
        for (const p of near(7)) p.battery = Math.min(p.maxBattery, p.battery + 28);
        break;
      case 'tesla': {
        const at = this.physics.resolveMove(actor.x, actor.z, actor.x - Math.sin(yaw) * 1.5, actor.z - Math.cos(yaw) * 1.5, actor.y, 0.3);
        const gy = this.physics.getGroundInfo(at.x, at.z, actor.y).y;
        this.hostDeploys.push({ id: `t${this.uid++}`, kind: 'tesla', x: at.x, y: gy, z: at.z, timer: 15, tick: 0.5 });
        this.emitFxAll('weld', [at.x, gy + 1, at.z]);
        break;
      }
      case 'medmist':
        this.emitFxAll('spray', origin);
        this.hostFlags.sporeNeutralTimer = 12;
        for (const p of near(6.5)) {
          if (p.downed) {
            p.downed = false;
            p.hp = 45;
          } else {
            p.hp = Math.min(100, p.hp + 38);
          }
        }
        break;
      case 'cloak':
        this.emitFxAll('cloak', origin);
        for (const p of near(5)) if (!p.downed) p.cloak = 7;
        break;
      case 'decoy': {
        const at = this.physics.resolveMove(actor.x, actor.z, actor.x - Math.sin(yaw) * 2, actor.z - Math.cos(yaw) * 2, actor.y, 0.3);
        this.hostDecoys.push({ kind: 'holo', yaw, x: at.x, y: this.physics.getGroundInfo(at.x, at.z, actor.y).y, z: at.z, timer: 10 });
        this.emitFxAll('cloak', [at.x, y, at.z]);
        break;
      }
      case 'rewind':
        // The client keeps its own trail; it reports the health it had back then.
        actor.hp = Math.max(actor.hp, Math.min(100, value));
        this.emitFxAll('rewind', origin);
        break;
      case 'emp':
        this.emitFxAll('emp', origin);
        this.stunAround(x, z, 9.5, 5, 8);
        break;
      case 'track_quantum':
      case 'track_circuit':
      case 'track_scent':
      case 'track_archive':
      case 'track_tactical': {
        const msg = { type: 'TEAM_TRACK', role: actor.role, senderId: actor.id, senderName: actor.name } as const;
        this.beginTrack(msg.role, msg.senderId, msg.senderName);
        this.peer.broadcastFromHost(msg);
        break;
      }
      case 'shield':
        actor.shield = 5;
        this.emitFxAll('shield', origin);
        break;
    }
  }

  // ==========================================================================
  // ITEMS (HOST)
  // ==========================================================================
  private hostSpawnDrop(item: ItemId, n: number, x: number, z: number, feetY: number): void {
    this.hostDrops.push({ id: `d${this.uid++}`, item, n, x, y: this.physics.getGroundInfo(x, z, feetY).y, z });
  }

  private hostTakePickup(actor: PlayerNetState, item: InteractableItem): void {
    if (this.hostFlags[item.id] || !canTake(actor.inv, item.pickup!)) return;
    this.hostFlags[item.id] = true;
    const left = addItem(actor.inv, item.pickup!, ITEMS[item.pickup!].give);
    if (left > 0) this.hostSpawnDrop(item.pickup!, left, item.x, item.z, actor.y);
  }

  private hostOpenCrate(crate: InteractableItem): void {
    if (this.hostFlags.supply_crate) return;
    this.hostFlags.supply_crate = true;
    this.emitFxAll('puzzle_ok', [crate.x, 1, crate.z]);
    const n = 3 + Math.min(3, this.hostPlayers.size);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + 0.4;
      const at = this.physics.resolveMove(crate.x, crate.z + 1.2, crate.x + Math.cos(a) * 1.7, crate.z + 1.2 + Math.sin(a) * 1.1, 0, 0.3);
      const id = rollCrateItem();
      this.hostSpawnDrop(id, 1, at.x, at.z, 0.2);
    }
  }

  private hostUseItem(actor: PlayerNetState, slot: number, origin: [number, number, number], dir: [number, number, number]): void {
    const stack = actor.inv[slot];
    if (!stack) return;
    const id = stack.id;

    if (id === 'crowbar') {
      let landed = false;
      const flat = Math.max(0.2, Math.hypot(dir[0], dir[2]));
      for (const m of this.hostMonsters) {
        const dx = m.x - actor.x;
        const dz = m.z - actor.z;
        const d = Math.hypot(dx, dz);
        if (d > 2.7 || (dx * dir[0] + dz * dir[2]) / Math.max(0.1, d * flat) < 0.45) continue;
        landed = true;
        this.knockBack(m, actor.x, actor.z, m.type === 'stalker' ? 1.6 : 3);
        // Stone does not flinch for long
        m.stunTimer = Math.max(m.stunTimer, m.type === 'stalker' ? 0.7 : 2);
        this.emitFxAll('hit', [m.x, m.y + 1.1, m.z]);
      }
      if (landed) takeFromSlot(actor.inv, slot);
      return;
    }

    takeFromSlot(actor.inv, slot);
    switch (id) {
      case 'battery':
        actor.battery = Math.min(actor.maxBattery, actor.battery + 38);
        break;
      case 'medkit':
        actor.hp = Math.min(100, actor.hp + 45);
        break;
      case 'jamu':
        actor.hp = Math.min(100, actor.hp + 20);
        actor.stability = Math.min(100, actor.stability + 40);
        break;
      case 'kopi':
        actor.haste = 12;
        break;
      case 'crystal':
        actor.stability = Math.min(100, actor.stability + 50);
        break;
      case 'scanner':
        this.emitFxAll('scan', origin);
        break;
      default: {
        const v = 12.5;
        this.hostProjectiles.push({
          id: `p${this.uid++}`,
          item: id,
          x: origin[0] + dir[0] * 0.5,
          y: origin[1] + dir[1] * 0.5,
          z: origin[2] + dir[2] * 0.5,
          vx: dir[0] * v,
          vy: dir[1] * v + 2.6,
          vz: dir[2] * v,
          age: 0,
          yaw: actor.yaw
        });
      }
    }
  }

  private updateHostWorldItems(dt: number): void {
    for (let i = this.hostProjectiles.length - 1; i >= 0; i--) {
      const p = this.hostProjectiles[i];
      p.age += dt;
      p.vy -= 13 * dt;
      const nx = p.x + p.vx * dt;
      const nz = p.z + p.vz * dt;
      const ny = p.y + p.vy * dt;
      const hitWall = !this.physics.hasLineOfSight(p.x, p.y, p.z, nx + p.vx * 0.02, ny, nz + p.vz * 0.02);
      const outside = Math.abs(nx) > this.physics.boundsHalfX || Math.abs(nz) > this.physics.boundsHalfZ;
      if (hitWall || outside) {
        p.vx *= -0.25;
        p.vz *= -0.25;
      } else {
        p.x = nx;
        p.z = nz;
      }
      p.y = ny;
      const ground = this.physics.getGroundInfo(p.x, p.z, p.y + 0.3).y;
      const struck = this.hostMonsters.some((m) => Math.hypot(m.x - p.x, m.z - p.z) < 0.8 && p.y < m.y + 2.4);
      if (p.y > ground + 0.05 && !struck && p.age < 4) continue;

      this.hostProjectiles.splice(i, 1);
      const at: [number, number, number] = [p.x, ground + 0.1, p.z];
      if (p.item === 'emp') {
        this.emitFxAll('emp', at);
        this.stunAround(p.x, p.z, 6.5, 4, 3);
      } else if (p.item === 'flare') {
        this.emitFxAll('ignite', at);
        this.hostDeploys.push({ id: `f${this.uid++}`, kind: 'flare', x: p.x, y: ground, z: p.z, timer: 20, tick: 0 });
      } else if (p.item === 'petasan') {
        this.emitFxAll('bang', at);
        this.hostDecoys.push({ kind: 'petasan', yaw: 0, x: p.x, y: ground, z: p.z, timer: 8 });
      }
    }

    for (let i = this.hostDeploys.length - 1; i >= 0; i--) {
      const d = this.hostDeploys[i];
      d.timer -= dt;
      if (d.timer <= 0) {
        this.hostDeploys.splice(i, 1);
        continue;
      }
      if (d.kind !== 'tesla') continue;
      d.tick -= dt;
      if (d.tick > 0) continue;
      let best: HostMonster | null = null;
      let bestD = 7;
      for (const m of this.hostMonsters) {
        const dist = Math.hypot(m.x - d.x, m.z - d.z);
        if (dist < bestD && m.stunTimer < 0.4) {
          best = m;
          bestD = dist;
        }
      }
      if (best) {
        d.tick = 1.5;
        best.stunTimer = Math.max(best.stunTimer, 1.7);
        this.emitFxAll('zap', [best.x, best.y + 1.2, best.z]);
      }
    }

    for (const p of this.hostPlayers.values()) {
      p.cloak = Math.max(0, p.cloak - dt);
      p.haste = Math.max(0, p.haste - dt);
      if (p.shield <= 0) continue;
      p.shield = Math.max(0, p.shield - dt);
      for (const m of this.hostMonsters) {
        if (m.stunTimer <= 0 && Math.hypot(m.x - p.x, m.z - p.z) < 1.9) {
          this.knockBack(m, p.x, p.z, 4);
          m.stunTimer = 1.4;
          this.emitFxAll('hit', [m.x, m.y + 1.2, m.z]);
        }
      }
    }
  }

  // ==========================================================================
  // LOCAL VISUAL & AUDIO FX
  // ==========================================================================
  private playLocalFxEvent(
    fx: FxKind,
    pos: [number, number, number]
  ): void {
    switch (fx) {
      case 'scan':
        this.audio.playScannerPulse();
        this.scanPulse = 1.0;
        this.scannerHighlightTimer = 5.0;
        this.spawnExpandSphere(pos, 0x8fe4f0, 18, 0.8);
        break;
      case 'emp':
        this.audio.playEmpBlast();
        this.spawnExpandSphere(pos, 0x60a5fa, 9.5, 0.55);
        break;
      case 'spray':
        this.audio.playBioSpray();
        this.spawnExpandSphere(pos, 0x9be08a, 5.5, 0.7);
        break;
      case 'weld':
        this.audio.playWelderSpark();
        break;
      case 'shriek':
        this.audio.playSirenShriek();
        this.spawnExpandSphere(pos, 0xff5038, 7.5, 0.5);
        break;
      case 'stalker_lock':
        this.audio.playStalkerFreezeThud();
        break;
      case 'storm_horn':
        this.audio.playChronoStormHorn();
        break;
      case 'storm_hit':
        this.audio.playEmpBlast();
        break;
      case 'puzzle_ok':
        this.audio.playPuzzleSuccess();
        break;
      case 'blink':
        this.audio.playBlink();
        this.spawnExpandSphere(pos, 0x7fc4e6, 2.4, 0.4);
        break;
      case 'charge':
        this.audio.playWelderSpark();
        this.spawnExpandSphere(pos, 0xffa24a, 7, 0.7);
        break;
      case 'cloak':
        this.audio.playCloak();
        this.spawnExpandSphere(pos, 0x9be0a8, 5, 0.9);
        break;
      case 'rewind':
        this.audio.playRewind();
        this.spawnExpandSphere(pos, 0xffd070, 3, 0.6);
        break;
      case 'shield':
        this.audio.playShield();
        this.spawnExpandSphere(pos, 0xff8a6a, 2.6, 0.5);
        break;
      case 'zap':
        this.audio.playZap();
        this.spawnExpandSphere(pos, 0x9fd8ff, 1.5, 0.25);
        break;
      case 'hit':
        this.audio.playHit();
        this.spawnExpandSphere(pos, 0xffc98a, 1.3, 0.22);
        break;
      case 'bang':
        this.audio.playBang();
        this.spawnExpandSphere(pos, 0xffb050, 2.6, 0.5);
        break;
      case 'ignite':
        this.audio.playIgnite();
        break;
      case 'pickup':
        this.audio.playPickup();
        break;
    }
  }

  private spawnExpandSphere(pos: [number, number, number], hex: number, maxRadius: number, maxLife: number): void {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 32),
      createGhostMaterial(hex, 3.2, 0.02)
    );
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.userData.maxRadius = maxRadius;
    mesh.userData.color = new THREE.Color(hex);
    this.fxGroup.add(mesh);
    this.transientSpheres.push({ mesh, life: maxLife, maxLife });
  }

  private addPingMarker(p: { senderName: string; x: number; y: number; z: number; label: string; kind: PingKind }): void {
    this.audio.playPingBeep(p.kind === 'danger');
    // One marker per person: a new ping moves the old one
    this.pingMarkers = this.pingMarkers.filter((m) => m.senderName !== p.senderName);
    this.pingMarkers.push({
      id: `${Date.now()}-${Math.random()}`,
      senderName: p.senderName,
      x: p.x,
      y: p.y,
      z: p.z,
      label: p.label,
      kind: p.kind,
      expiresAt: performance.now() + 8000
    });
  }

  /** Marks whatever the crosshair is on: a monster, an item, a mission point, or the spot itself. */
  private pingAtAim(me: PlayerNetState): void {
    if (performance.now() - this.lastPing < 400) return;
    this.lastPing = performance.now();
    const eye = this.view.camera.position;
    const dir = this.aimDir();
    const snap = this.latestSnapshot;
    let best: { x: number; y: number; z: number; label: string; kind: PingKind } | null = null;
    let bestAim = 0;
    const consider = (x: number, y: number, z: number, label: string, kind: PingKind) => {
      const dx = x - eye.x;
      const dy = y - eye.y;
      const dz = z - eye.z;
      const d = Math.hypot(dx, dy, dz);
      if (d < 0.5 || d > 60) return;
      const aim = (dx * dir.x + dy * dir.y + dz * dir.z) / d;
      // Roughly a 0.9 m tolerance, widened a little up close
      if (aim < Math.cos(Math.min(0.3, 0.9 / d + 0.015)) || aim <= bestAim) return;
      if (!this.physics.hasLineOfSight(eye.x, eye.y, eye.z, x, y, z)) return;
      bestAim = aim;
      best = { x, y, z, label, kind };
    };
    for (const m of snap.monsters) consider(m.x, m.y + 1.2, m.z, `Awas, ${MONSTER_NAME[m.type]}!`, 'danger');
    for (const i of this.activeStage?.interactables ?? []) {
      if (i.pickup) {
        if (!snap.flags[i.id]) consider(i.x, i.y, i.z, ITEMS[i.pickup].name, 'item');
      } else if (i.logId) {
        if (!snap.flags[`log_${i.logId}_read`]) consider(i.x, i.y, i.z, 'Dokumen', 'item');
      } else if (i.getPrompt(snap.flags, me)) {
        consider(i.x, i.y, i.z, i.id === 'supply_crate' ? 'Peti darurat' : 'Kerjakan ini', i.id === 'supply_crate' ? 'item' : 'mission');
      }
    }
    for (const d of snap.drops) consider(d.x, d.y + 0.5, d.z, ITEMS[d.item].name, 'item');

    if (!best) {
      // Walk the ray until it meets a wall or the ground
      let x = eye.x;
      let y = eye.y;
      let z = eye.z;
      for (let i = 0; i < 180; i++) {
        const nx = x + dir.x * 0.3;
        const ny = y + dir.y * 0.3;
        const nz = z + dir.z * 0.3;
        const out = Math.abs(nx) > this.physics.boundsHalfX || Math.abs(nz) > this.physics.boundsHalfZ;
        if (out || ny <= this.physics.getGroundInfo(nx, nz, ny + 0.3).y || !this.physics.hasLineOfSight(x, y, z, nx, ny, nz)) break;
        x = nx;
        y = ny;
        z = nz;
      }
      best = { x, y: y + 0.3, z, label: 'Ke sini', kind: 'go' };
    }
    this.peer.sendToHost({ type: 'PING_WORLD', senderName: this.save.playerName, ...best });
  }

  private getMySnapshotPlayer(): PlayerNetState | undefined {
    if (this.isHostAuthority()) {
      return this.hostPlayers.get(this.peer.localId);
    }
    return this.latestSnapshot.players.find((p) => p.id === this.peer.localId);
  }

  // ==========================================================================
  // MASTER 60FPS GAME LOOP + 20HZ HOST SIMULATION
  // ==========================================================================
  private loop(nowMs: number): void {
    requestAnimationFrame((t) => this.loop(t));

    const frameMs = nowMs - this.lastFrameTime;
    if (frameMs > 0) this.fps += (1000 / frameMs - this.fps) * 0.06;
    const dt = Math.min(0.06, frameMs / 1000);
    this.rttClock += frameMs;
    if (this.peer.mode === 'client' && this.rttClock > 1000) {
      this.rttClock = 0;
      this.peer.sendToHost({ type: 'NET_PING', t: performance.now(), rtt: this.rtt });
    }
    this.lastFrameTime = nowMs;
    const timeSec = nowMs / 1000;

    atmosUniforms.uTime.value = timeSec % 3600;

    if (this.phase === 'menu_bg' || this.phase === 'prologue' || this.phase === 'ending') {
      const cam = this.view.camera;
      cam.rotation.order = 'XYZ';
      if (this.phase === 'ending' && this.activeStage) {
        const a = timeSec * 0.05;
        cam.position.set(Math.sin(a) * 21, 5.5, 4 + Math.cos(a) * 21);
        cam.lookAt(0, 7, 4);
      } else {
        // Held shot with a slow handheld drift
        cam.position.set(-1.4 + Math.sin(timeSec * 0.11) * 0.5, 1.75 + Math.sin(timeSec * 0.17) * 0.08, 27);
        cam.lookAt(-1.2 + Math.sin(timeSec * 0.07) * 0.4, 7.0, -30);
      }
      this.atmosphere?.follow(new THREE.Vector3(0, 0, 0));
      this.view.render(this.scene, timeSec, 0, 0, 0);
      return;
    }

    if (!this.activeStage) return;

    if (this.paused && this.input.consumePress('Escape') && this.ui.pauseAge() > 250) this.closePause();

    // Solo really stops; with a crew the world goes on without you
    const frozen = this.paused && this.peer.mode === 'solo';
    if (this.phase === 'playing' && !frozen) {
      this.updateLocalPlayerControls(dt, timeSec);
      if (this.isHostAuthority()) {
        this.updateHostSimulation(dt, timeSec);
      }
      this.sync3DWorldFromSnapshot(dt, timeSec);
    }

    const me = this.getMySnapshotPlayer();
    const instability = me ? Math.max(0, (62 - me.stability) / 62) : 0;
    this.damageFlash = Math.max(0, this.damageFlash - dt * 1.8);
    this.scanPulse = Math.max(0, this.scanPulse - dt * 1.3);

    this.atmosphere?.follow(this.localPos);
    this.view.render(this.scene, timeSec, instability, this.damageFlash, this.scanPulse);
  }

  private updateLocalPlayerControls(dt: number, timeSec: number): void {
    const me = this.getMySnapshotPlayer();
    if (!me || !this.activeStage) return;

    // Esc closes whatever is open; with nothing open it opens the pause menu
    if (!this.paused && this.input.consumePress('Escape')) {
      if (this.ui.isModalOrChatOpen()) {
        this.ui.toggleChatInput(false);
        this.ui.closeModal();
      } else {
        this.openPause();
      }
      return;
    }

    this.input.uiBlocking = this.ui.isModalOrChatOpen();

    // Quick hotkeys
    if (!this.input.uiBlocking) {
      if (this.input.consumePress('KeyF') && !me.downed && me.battery > 0.5) {
        this.localFlashlight = !this.localFlashlight;
        this.audio.playFlashlight(this.localFlashlight);
      }
      if (this.input.consumePress('Tab')) {
        this.input.releasePointerLock();
        this.ui.openModal('archive', {
          me,
          snapshot: this.latestSnapshot,
          collectedLogs: this.save.collectedLogs
        });
        return;
      }
      if (this.input.consumePress('KeyT') || this.input.consumePress('Enter')) {
        this.input.releasePointerLock();
        this.ui.toggleChatInput(true);
        return;
      }
      if (this.input.consumePress('KeyM')) {
        this.mapOpen = !this.mapOpen;
        this.ui.setBigMap(this.mapOpen);
      }
      if (this.input.consumePress('KeyV')) {
        this.pingAtAim(me);
      }
      if (!me.downed) {
        if (this.input.consumePress('KeyQ')) this.castSkill(0, me);
        if (this.input.consumePress('KeyR')) this.castSkill(1, me);
        if (this.input.consumePress('KeyZ')) this.castSkill(2, me);
        this.updateHotbar(me);
      }
    }
    this.updatePendingUse(dt, me);

    this.skillCooldown[0] = Math.max(0, this.skillCooldown[0] - dt);
    this.skillCooldown[1] = Math.max(0, this.skillCooldown[1] - dt);
    this.skillCooldown[2] = Math.max(0, this.skillCooldown[2] - dt);

    // Movement & Stamina
    let fwd = 0;
    let strafe = 0;
    if (this.input.isDown('KeyW')) fwd += 1;
    if (this.input.isDown('KeyS')) fwd -= 1;
    if (this.input.isDown('KeyD')) strafe += 1;
    if (this.input.isDown('KeyA')) strafe -= 1;

    const crouching = !me.downed && (this.input.isDown('ControlLeft') || this.input.isDown('KeyC'));
    const wantsSprint = !me.downed && !crouching && (this.input.isDown('ShiftLeft') || this.input.isDown('ShiftRight')) && (fwd !== 0 || strafe !== 0);
    const sprinting = wantsSprint && this.localStamina > 2;

    if (sprinting && me.haste <= 0) {
      this.localStamina = Math.max(0, this.localStamina - 24 * dt);
    } else {
      this.localStamina = Math.min(this.localMaxStamina, this.localStamina + 17 * dt);
    }

    const speed = (me.downed ? 0.55 : sprinting ? 5.65 : crouching ? 1.65 : 3.35) * (me.haste > 0 && !me.downed ? 1.18 : 1);
    let noiseRadius = 0;
    let movedDist = 0;

    if (fwd !== 0 || strafe !== 0) {
      const len = Math.hypot(fwd, strafe);
      const nf = fwd / len;
      const ns = strafe / len;
      const sinY = Math.sin(this.input.yaw);
      const cosY = Math.cos(this.input.yaw);

      const moveX = (-sinY * nf + cosY * ns) * speed * dt;
      const moveZ = (-cosY * nf - sinY * ns) * speed * dt;

      const resolved = this.physics.resolveMove(
        this.localPos.x,
        this.localPos.z,
        this.localPos.x + moveX,
        this.localPos.z + moveZ,
        this.localPos.y,
        0.38
      );
      movedDist = Math.hypot(resolved.x - this.localPos.x, resolved.z - this.localPos.z);
      this.localPos.x = resolved.x;
      this.localPos.z = resolved.z;

      noiseRadius = sprinting ? 15.5 : crouching ? 1.5 : 6.2;
    }

    // Gravity & jump. Jumping just after leaving a ledge or just before landing still counts.
    const ground = this.physics.getGroundInfo(this.localPos.x, this.localPos.z, this.localPos.y);
    if (ground.surface === 'metal' && sprinting && this.grounded) {
      // Sprinting across Lembah Suspension Bridge is extra loud!
      noiseRadius = 24;
    }
    this.coyote = this.grounded ? 0.1 : Math.max(0, this.coyote - dt);
    this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    if (!this.input.uiBlocking && this.input.consumePress('Space')) this.jumpBuffer = 0.12;
    const jumpCost = me.haste > 0 ? 0 : 9;
    if (this.jumpBuffer > 0 && this.coyote > 0 && !me.downed && this.localStamina >= jumpCost) {
      this.velY = JUMP_SPEED;
      this.grounded = false;
      this.coyote = 0;
      this.jumpBuffer = 0;
      this.localStamina = Math.max(0, this.localStamina - jumpCost);
      this.audio.playJump();
    }
    if (this.grounded) {
      if (this.localPos.y - ground.y > 0.4) {
        this.grounded = false;
        this.velY = 0;
      } else {
        this.localPos.y += (ground.y - this.localPos.y) * Math.min(1, dt * 14);
      }
    }
    if (!this.grounded) {
      this.velY -= GRAVITY * dt;
      this.localPos.y += this.velY * dt;
      if (this.velY <= 0 && this.localPos.y <= ground.y) {
        const hard = this.velY < -7;
        this.localPos.y = ground.y;
        this.grounded = true;
        this.viewModel?.land(-this.velY * 0.011);
        this.audio.playLand(hard);
        noiseRadius = Math.max(noiseRadius, hard ? 14 : 8);
        this.velY = 0;
      }
    }
    this.moveSpeed += ((movedDist > 0 ? movedDist / Math.max(dt, 0.001) : 0) - this.moveSpeed) * Math.min(1, dt * 12);

    // Trail for the archivist's rewind
    this.history.push({ t: timeSec, x: this.localPos.x, y: this.localPos.y, z: this.localPos.z, hp: me.hp });
    while (this.history.length > 1 && timeSec - this.history[1].t > REWIND_SECONDS) this.history.shift();

    // Footstep Audio & Camera Head-Bob
    let bobY = 0;
    if (movedDist > 0.002 && !me.downed && this.grounded) {
      this.stepAccum += movedDist;
      bobY = Math.sin(this.stepAccum * 3.4) * (sprinting ? 0.065 : 0.035);
      const stride = sprinting ? 2.1 : 1.75;
      if (this.stepAccum >= stride) {
        this.stepAccum = 0;
        this.audio.playFootstep(ground.surface, sprinting);
      }
    }

    // Position Camera & Local Helmet Flashlight
    const eyeH = me.downed ? 0.62 : crouching ? 1.08 : 1.72;
    this.view.camera.position.set(this.localPos.x, this.localPos.y + eyeH + bobY, this.localPos.z);
    this.view.camera.rotation.order = 'YXZ';
    this.view.camera.rotation.y = this.input.yaw;
    this.view.camera.rotation.x = this.input.pitch;
    this.view.camera.rotation.z = me.downed ? 0.25 : 0;

    if (me.battery <= 0.1) this.localFlashlight = false;
    const beamOn = this.localFlashlight && me.battery > 0.1 && !me.downed;

    const lookDir = new THREE.Vector3(0, 0, -1).applyEuler(this.view.camera.rotation);
    // Helmet lamp: off-axis so shadows separate from what casts them, and clear of the hands
    const side = new THREE.Vector3(-0.12, 0.12, 0).applyEuler(this.view.camera.rotation);
    this.localSpot.position.copy(this.view.camera.position).add(side);
    this.localSpotTarget.position.copy(this.view.camera.position).addScaledVector(lookDir, 12);
    this.localSpot.intensity = beamOn ? FLASHLIGHT_INTENSITY : 0;
    this.localSpot.shadow.autoUpdate = beamOn;
    this.visorGlow.position.copy(this.view.camera.position);
    this.visorGlow.color.setHex(me.downed ? 0xff5038 : 0xffd9b0);

    this.viewModel?.setItem(this.heldItem(me));
    this.viewModel?.setCarry(this.carriedPart(me));
    this.viewModel?.update(dt, this.view.camera, {
      yaw: this.input.yaw,
      pitch: this.input.pitch,
      speed: this.moveSpeed,
      airborne: !this.grounded,
      torchOn: beamOn,
      hidden: me.downed
    });

    // Check Interaction / Teammate Revive Target
    const { promptText, holdPct } = this.handleLocalInteraction(dt, me, lookDir);

    // Send 20Hz input update to Host (or directly apply if Host)
    this.peer.sendToHost({
      type: 'CLIENT_INPUT',
      x: this.localPos.x,
      y: this.localPos.y,
      z: this.localPos.z,
      yaw: this.input.yaw,
      pitch: this.input.pitch,
      flashlightOn: beamOn,
      crouching,
      sprinting,
      noiseRadius: this.holdProgress > 0 ? Math.max(noiseRadius, 9) : noiseRadius,
      held: this.heldItem(me)
    });

    // New items announce themselves
    const count = me.inv.reduce((n, st) => n + (st ? (st.id === 'crowbar' ? 1 : st.n) : 0), 0);
    if (this.invCount >= 0 && count > this.invCount) this.audio.playPickup();
    this.invCount = count;

    this.ui.updateHUD({
      me,
      staminaPct: (this.localStamina / this.localMaxStamina) * 100,
      skillCooldown: this.skillCooldown,
      selectedSlot: this.selectedSlot,
      snapshot: this.latestSnapshot,
      promptText,
      holdPct,
      fps: this.fps,
      rtt: this.peer.mode === 'client' ? this.rtt : null,
      needsClick: !this.input.locked && !this.input.uiBlocking
    });
  }

  // ==========================================================================
  // LOCAL HANDS: HOTBAR, ITEM USE, SKILLS
  // ==========================================================================
  private heldItem(me: PlayerNetState): ItemId | null {
    return this.selectedSlot > 0 ? (me.inv[this.selectedSlot - 1]?.id ?? null) : null;
  }

  private carriedPart(me: PlayerNetState): CarryId | null {
    const f = this.latestSnapshot.flags;
    if (f.carrier !== me.id) return null;
    if (f.coreTaken && !f.coreInstalled) return 'core';
    if (f.coolantReady) return 'coolant';
    if (f.coilTaken) return 'coil';
    if (f.hasKeycard) return 'keycard';
    return null;
  }

  private selectSlot(slot: number): void {
    if (slot === this.selectedSlot || this.pendingUse) return;
    this.lastSlot = this.selectedSlot;
    this.selectedSlot = slot;
    this.audio.playSwap();
  }

  private updateHotbar(me: PlayerNetState): void {
    for (let i = 0; i <= INVENTORY_SLOTS; i++) {
      if (this.input.consumePress(`Digit${i + 1}`)) this.selectSlot(i);
    }
    const w = this.input.consumeWheel();
    if (w !== 0) {
      // Scrolling skips empty slots
      let s = this.selectedSlot;
      for (let k = 0; k <= INVENTORY_SLOTS; k++) {
        s = (s + Math.sign(w) + INVENTORY_SLOTS + 1) % (INVENTORY_SLOTS + 1);
        if (s === 0 || me.inv[s - 1]) break;
      }
      this.selectSlot(s);
    }
    if (this.input.consumePress('KeyX')) this.selectSlot(this.lastSlot);

    const id = this.heldItem(me);
    if (this.input.consumePress('KeyG') && id && !this.pendingUse) {
      const dir = this.aimDir();
      this.peer.sendToHost({ type: 'DROP_ITEM', slot: this.selectedSlot - 1, dir: [dir.x, dir.y, dir.z] });
      this.audio.playThrow();
    }
    if (this.input.consumePress('Mouse0')) {
      if (this.selectedSlot === 0) {
        if (me.battery > 0.5) {
          this.localFlashlight = !this.localFlashlight;
          this.audio.playFlashlight(this.localFlashlight);
        }
      } else if (id && !this.pendingUse && this.useLock <= 0 && !this.viewModel?.busy) {
        this.beginUse(id, me);
      }
    }
  }

  private beginUse(id: ItemId, me: PlayerNetState): void {
    // Do not waste supplies that would have no effect
    const pointless = (id === 'medkit' && me.hp >= 100) || (id === 'battery' && me.battery >= me.maxBattery - 2);
    if (pointless) {
      this.audio.playPingBeep(true);
      this.ui.toast(id === 'medkit' ? 'Nyawamu masih penuh' : 'Bateraimu masih penuh');
      return;
    }
    const style = ITEMS[id].style;
    this.pendingUse = { slot: this.selectedSlot - 1, id, t: USE_TIMING[style].hit };
    this.useLock = USE_TIMING[style].total;
    this.viewModel?.playUse(id);
    if (style === 'drink') this.audio.playDrink();
    else if (style === 'apply') this.audio.playApply();
    else this.audio.playThrow();
  }

  private aimDir(): THREE.Vector3 {
    return new THREE.Vector3(0, 0, -1).applyEuler(this.view.camera.rotation);
  }

  private updatePendingUse(dt: number, me: PlayerNetState): void {
    this.useLock = Math.max(0, this.useLock - dt);
    const u = this.pendingUse;
    if (!u) return;
    if (me.downed || me.inv[u.slot]?.id !== u.id) {
      this.pendingUse = null;
      return;
    }
    u.t -= dt;
    if (u.t > 0) return;
    this.pendingUse = null;
    const c = this.view.camera.position;
    const d = this.aimDir();
    this.peer.sendToHost({ type: 'USE_ITEM', slot: u.slot, origin: [c.x, c.y - 0.1, c.z], dir: [d.x, d.y, d.z] });
    if (u.id === 'crystal') this.skillCooldown = [0, 0, 0];
    if (u.id === 'jamu' || u.id === 'kopi') this.localStamina = this.localMaxStamina;
  }

  private castSkill(slot: 0 | 1 | 2, me: PlayerNetState): void {
    const skill = ROLE_META[me.role].skills[slot];
    if (this.skillCooldown[slot] > 0) return;
    if (me.battery < skill.batteryCost) {
      this.audio.playPingBeep(true);
      this.ui.toast('Baterai tidak cukup');
      return;
    }
    this.skillCooldown[slot] = skill.cooldownSec;
    this.viewModel?.playSkill();
    const from: [number, number, number] = [this.localPos.x, this.localPos.y + 1.2, this.localPos.z];
    let value: number | undefined;

    if (skill.id === 'blink') {
      const dx = -Math.sin(this.input.yaw);
      const dz = -Math.cos(this.input.yaw);
      for (let i = 0; i < 20; i++) {
        const mv = this.physics.resolveMove(this.localPos.x, this.localPos.z, this.localPos.x + dx * 0.4, this.localPos.z + dz * 0.4, this.localPos.y, 0.38);
        this.localPos.x = mv.x;
        this.localPos.z = mv.z;
        const g = this.physics.getGroundInfo(mv.x, mv.z, this.localPos.y).y;
        if (g > this.localPos.y) this.localPos.y = g;
      }
      this.velY = Math.max(0, this.velY);
      this.scanPulse = Math.max(this.scanPulse, 0.55);
    } else if (skill.id === 'rewind') {
      const past = this.history[0];
      if (past) {
        this.localPos.set(past.x, past.y, past.z);
        this.velY = 0;
        value = past.hp;
        this.history = [];
      }
      this.scanPulse = Math.max(this.scanPulse, 0.7);
    }
    this.peer.sendToHost({ type: 'SKILL_TRIGGER', slot, origin: from, yaw: this.input.yaw, value });
  }

  private handleLocalInteraction(
    dt: number,
    me: PlayerNetState,
    lookDir: THREE.Vector3
  ): { promptText: string | null; holdPct: number } {
    if (me.downed || this.input.uiBlocking || !this.activeStage) {
      this.holdProgress = 0;
      return { promptText: me.downed ? 'TUMBANG! Tunggu rekan melakukan Revive...' : null, holdPct: 0 };
    }

    // 1. Priority: Revive Downed Teammate within 2.6m!
    for (const mate of this.latestSnapshot.players) {
      if (mate.id !== me.id && mate.downed) {
        const d = Math.hypot(mate.x - this.localPos.x, mate.z - this.localPos.z);
        if (d < 2.6) {
          const holding = this.input.isDown('KeyE');
          if (holding) {
            this.peer.sendToHost({
              type: 'REVIVE_TICK',
              targetPlayerId: mate.id,
              dt,
              fastRevive: me.role === 'biochemist'
            });
          }
          return {
            promptText: `[Tahan E] Bangunkan ${mate.name} (${Math.round(mate.reviveProgress * 100)}%)`,
            holdPct: mate.reviveProgress
          };
        }
      }
    }

    // 2. Items lying around that were dropped or spilled from a crate
    let drop: DropState | null = null;
    let dropScore = 0.6;
    for (const d of this.latestSnapshot.drops) {
      const v = new THREE.Vector3(d.x, d.y + 0.4, d.z).sub(this.view.camera.position);
      const dist = v.length();
      if (dist > 2.6) continue;
      const aim = v.dot(lookDir) / Math.max(0.01, dist);
      if (aim > dropScore) {
        dropScore = aim;
        drop = d;
      }
    }
    if (drop) {
      const def = ITEMS[drop.item];
      if (!canTake(me.inv, drop.item)) return { promptText: '[Terkunci — Tas penuh, jatuhkan item dengan G]', holdPct: 0 };
      if (this.input.consumePress('KeyE')) this.peer.sendToHost({ type: 'TAKE_DROP', dropId: drop.id });
      return { promptText: `[E] Ambil ${def.name}${drop.n > 1 && drop.item !== 'crowbar' ? ` (${drop.n})` : ''}`, holdPct: 0 };
    }

    // 3. Check Stage Interactables
    let bestItem: InteractableItem | null = null;
    let bestPrompt: string | null = null;
    let bestScore = Infinity;

    for (const item of this.activeStage.interactables) {
      const dx = item.x - this.view.camera.position.x;
      const dy = item.y - this.view.camera.position.y;
      const dz = item.z - this.view.camera.position.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > item.radius) continue;

      const dot = (dx * lookDir.x + dy * lookDir.y + dz * lookDir.z) / Math.max(0.01, dist);
      if (dot < 0.48) continue;

      const pText = item.getPrompt(this.latestSnapshot.flags, me);
      if (!pText) continue;

      const score = dist - dot * 1.2;
      if (score < bestScore) {
        bestScore = score;
        bestItem = item;
        bestPrompt = pText;
      }
    }

    if (!bestItem || !bestPrompt) {
      this.holdProgress = 0;
      this.holdTargetId = null;
      return { promptText: null, holdPct: 0 };
    }

    const lockedPrompt = bestPrompt.startsWith('[Terkunci') || bestPrompt.startsWith('[Gerbang Terkunci');

    if (bestItem.kind === 'instant' && !lockedPrompt) {
      if (this.input.consumePress('KeyE')) {
        this.peer.sendToHost({ type: 'INTERACT_ACTION', targetId: bestItem.id, actionKind: 'instant' });
        if (bestItem.logId) {
          this.save = SaveManager.addCollectedLog(bestItem.logId);
          this.input.releasePointerLock();
          this.ui.openModal('single_log', {
            logId: bestItem.logId,
            me,
            snapshot: this.latestSnapshot,
            collectedLogs: this.save.collectedLogs
          });
        }
      }
      return { promptText: bestPrompt, holdPct: 0 };
    }

    if (bestItem.kind === 'modal' && !lockedPrompt) {
      if (this.input.consumePress('KeyE') && bestItem.modalType) {
        this.input.releasePointerLock();
        this.ui.openModal(bestItem.modalType, {
          targetId: bestItem.id,
          me,
          snapshot: this.latestSnapshot,
          collectedLogs: this.save.collectedLogs
        });
      }
      return { promptText: bestPrompt, holdPct: 0 };
    }

    if (bestItem.kind === 'hold' && !lockedPrompt) {
      if (this.input.isDown('KeyE')) {
        if (this.holdTargetId !== bestItem.id) {
          this.holdTargetId = bestItem.id;
          this.holdProgress = 0;
        }
        const speedMult = bestItem.fastRole && me.role === bestItem.fastRole ? 2.0 : 1.0;
        const reqSec = bestItem.holdSeconds ?? 2.5;
        this.holdProgress += (dt * speedMult) / reqSec;
        if (this.holdProgress >= 1.0) {
          this.holdProgress = 0;
          this.peer.sendToHost({ type: 'INTERACT_ACTION', targetId: bestItem.id, actionKind: 'complete_hold' });
        }
      } else {
        this.holdProgress = 0;
      }
      return { promptText: bestPrompt, holdPct: this.holdProgress };
    }

    this.holdProgress = 0;
    return { promptText: bestPrompt, holdPct: 0 };
  }

  // ==========================================================================
  // HOST AUTHORITATIVE SIMULATION (20HZ SNAPSHOT BROADCAST)
  // ==========================================================================
  private updateHostSimulation(dt: number, timeSec: number): void {
    if (!this.activeStage) return;
    const players = Array.from(this.hostPlayers.values());
    const helpers = this.makeHostHelpers();

    // Update player battery, sanity/stability, downed bleedout
    for (const p of players) {
      if (p.downed) {
        p.flashlightOn = false;
        p.downedTimer = Math.max(0, p.downedTimer - dt);
        continue;
      }
      if (p.flashlightOn) {
        p.battery = Math.max(0, p.battery - 0.72 * dt);
        if (p.battery <= 0) p.flashlightOn = false;
      }

      // Chrono-Stability (Sanity): drops when isolated far from teammates in dark
      let hasNearbyBuddy = players.length === 1;
      for (const other of players) {
        if (other.id !== p.id && !other.downed && Math.hypot(other.x - p.x, other.z - p.z) < 18) {
          hasNearbyBuddy = true;
          break;
        }
      }
      if (!hasNearbyBuddy && !p.flashlightOn) {
        const rate = p.role === 'physicist' ? 0.9 : 1.45;
        p.stability = Math.max(0, p.stability - rate * dt);
      } else if (hasNearbyBuddy && p.flashlightOn) {
        p.stability = Math.min(100, p.stability + 2.4 * dt);
      }
    }

    // Update Audio Decoys
    for (let i = this.hostDecoys.length - 1; i >= 0; i--) {
      this.hostDecoys[i].timer -= dt;
      if (this.hostDecoys[i].timer <= 0) this.hostDecoys.splice(i, 1);
    }

    // Simulate Monsters
    const ambientBright = this.activeStage.ambientBright(timeSec, this.hostFlags);
    this.updateHostWorldItems(dt);
    const flares = this.hostDeploys.filter((d) => d.kind === 'flare');
    simulateHostMonsters(dt, this.hostMonsters, players, this.hostDecoys, this.physics, ambientBright, flares, {
      onDamagePlayer: (pid, hpL, batL, stabL) => helpers.damagePlayer(pid, hpL, batL, stabL),
      onFx: (fx, pos) => helpers.emitFx(fx, pos),
      onMimicRadio: (fakeSender, text) => this.hostBroadcastRadio(fakeSender, text, false, true)
    });

    // Stage Logic
    const stStatus = this.activeStage.updateHostLogic(
      dt,
      timeSec,
      this.hostFlags,
      players,
      this.hostMonsters,
      helpers
    );

    // Check Wipe Condition (All players downed simultaneously)
    if (!this.wipeTriggered && players.length > 0 && players.every((p) => p.downed)) {
      this.wipeTriggered = true;
      this.peer.broadcastFromHost({ type: 'STAGE_WIPE' });
      this.peer.sendToHost({ type: 'STAGE_WIPE' });
    }

    // Broadcast 20Hz Snapshot
    this.hostSnapshotAccum += dt;
    if (this.hostSnapshotAccum >= 0.05) {
      this.hostSnapshotAccum = 0;
      this.hostTick++;

      const monstersNet: MonsterNetState[] = this.hostMonsters.map((m) => ({
        id: m.id,
        type: m.type,
        x: m.x,
        y: m.y,
        z: m.z,
        yaw: m.yaw,
        aiState: m.aiState,
        stunTimer: m.stunTimer
      }));

      const snapshot: WorldSnapshot = {
        tick: this.hostTick,
        stageIndex: this.selectedStage,
        players: players.map((p) => ({ ...p, inv: cloneInventory(p.inv) })),
        monsters: monstersNet,
        flags: { ...this.hostFlags },
        objectiveText: stStatus.objective,
        subObjectiveText: stStatus.subObjective,
        alertBanner: stStatus.alertBanner,
        stormTimer: stStatus.stormTimer,
        portalCharge: stStatus.portalCharge,
        decoys: this.hostDecoys.map((d) => ({ ...d })),
        deploys: this.hostDeploys.map(({ id, kind, x, y, z, timer }) => ({ id, kind, x, y, z, timer })),
        projectiles: this.hostProjectiles.map(({ id, item, x, y, z }) => ({ id, item, x, y, z })),
        drops: this.hostDrops.map((d) => ({ ...d }))
      };

      this.latestSnapshot = snapshot;
      this.peer.broadcastFromHost({ type: 'WORLD_SNAPSHOT', snapshot });
    }
  }

  // ==========================================================================
  // 3D SCENE SYNCHRONIZATION & INTERPOLATION (REMOTE AVATARS, MONSTERS, FX)
  // ==========================================================================
  private sync3DWorldFromSnapshot(dt: number, timeSec: number): void {
    if (!this.activeStage) return;
    const snap = this.latestSnapshot;

    this.activeStage.updateVisuals(timeSec, dt, snap.flags, snap.portalCharge);

    // 1. Remote Teammate Avatars
    const seenPlayers = new Set<string>();
    for (const p of snap.players) {
      if (p.id === this.peer.localId) continue;
      seenPlayers.add(p.id);

      let rig = this.remoteAvatars.get(p.id);
      if (!rig) {
        rig = buildScientistAvatarMesh(p.role);
        rig.root.position.set(p.x, p.y, p.z);
        this.scene.add(rig.root);
        this.remoteAvatars.set(p.id, rig);
      }

      const prevX = rig.root.position.x;
      const prevZ = rig.root.position.z;
      rig.root.position.lerp(new THREE.Vector3(p.x, p.y, p.z), Math.min(1, dt * 13));
      const moving = Math.hypot(rig.root.position.x - prevX, rig.root.position.z - prevZ) > 0.012;

      updateScientistAvatarPose(
        rig,
        dt,
        moving,
        p.crouching,
        p.downed,
        p.yaw,
        p.pitch,
        p.flashlightOn,
        (p.battery / p.maxBattery) * 100
      );
      setHeldItem(rig, p.held);
      setStatusFx(rig, timeSec, p.shield > 0, p.cloak > 0);
    }
    for (const [id, rig] of this.remoteAvatars.entries()) {
      if (!seenPlayers.has(id)) {
        this.scene.remove(rig.root);
        this.remoteAvatars.delete(id);
      }
    }

    // 2. Monster Avatars
    const seenMonsters = new Set<string>();
    for (const m of snap.monsters) {
      seenMonsters.add(m.id);
      let mRig = this.monsterAvatars.get(m.id);
      if (!mRig) {
        mRig = buildMonsterAvatarMesh(m.type);
        mRig.root.position.set(m.x, m.y, m.z);
        this.scene.add(mRig.root);
        this.monsterAvatars.set(m.id, mRig);
      }
      mRig.root.position.lerp(new THREE.Vector3(m.x, m.y, m.z), Math.min(1, dt * 15));
      mRig.root.rotation.y = m.yaw;
      updateMonsterAvatarAnim(mRig, timeSec, m.aiState, m.stunTimer > 0);
    }
    for (const [id, mRig] of this.monsterAvatars.entries()) {
      if (!seenMonsters.has(id)) {
        this.scene.remove(mRig.root);
        this.monsterAvatars.delete(id);
      }
    }

    // 3. Thrown items, drops, deployables and lures
    const live = new Set<string>();
    const prop = (id: string, make: () => THREE.Object3D): THREE.Object3D => {
      live.add(id);
      let m = this.propMeshes.get(id);
      if (!m) {
        m = make();
        this.propMeshes.set(id, m);
        this.fxGroup.add(m);
      }
      return m;
    };
    for (const p of snap.projectiles) {
      const fresh = !this.propMeshes.has(p.id);
      const m = prop(p.id, () => buildItemModel(p.item));
      if (fresh) m.position.set(p.x, p.y, p.z);
      m.position.lerp(new THREE.Vector3(p.x, p.y, p.z), Math.min(1, dt * 18));
      m.rotation.x += dt * 13;
      m.rotation.z += dt * 5;
    }
    for (const d of snap.drops) {
      const m = prop(d.id, () => buildPickup(d.item, ITEMS[d.item].css));
      m.position.set(d.x, d.y, d.z);
      animatePickup(m, timeSec);
    }
    for (const d of snap.deploys) {
      const m = prop(d.id, () => buildDeployVisual(d.kind));
      m.position.set(d.x, d.y, d.z);
      m.userData.update?.(timeSec, d.timer);
    }
    this.propLights.forEach((l, i) => {
      const d = snap.deploys[i];
      if (!d) {
        l.intensity = 0;
        return;
      }
      const flare = d.kind === 'flare';
      l.position.set(d.x, d.y + (flare ? 0.7 : 1.5), d.z);
      l.color.setHex(flare ? 0xff4a26 : 0x9fd0ff);
      l.intensity = (flare ? 46 : 14) * Math.min(1, d.timer / 3) * (0.86 + 0.14 * Math.sin(timeSec * 33 + i));
    });
    snap.decoys.forEach((d) => {
      const m = prop(`lure:${d.kind}:${d.x.toFixed(2)}:${d.z.toFixed(2)}`, () => buildDeployVisual(d.kind));
      m.position.set(d.x, d.y, d.z);
      m.rotation.y = d.yaw;
      m.userData.update?.(timeSec, d.timer);
    });
    for (const [id, m] of this.propMeshes) {
      if (live.has(id)) continue;
      this.fxGroup.remove(m);
      m.traverse((o) => (o as THREE.Mesh).isMesh && (o as THREE.Mesh).geometry.dispose());
      this.propMeshes.delete(id);
    }

    // 4. Expanding FX Spheres
    for (let i = this.transientSpheres.length - 1; i >= 0; i--) {
      const s = this.transientSpheres[i];
      s.life -= dt;
      if (s.life <= 0) {
        this.fxGroup.remove(s.mesh);
        this.transientSpheres.splice(i, 1);
      } else {
        const prog = 1 - s.life / s.maxLife;
        const r = 0.4 + prog * (s.mesh.userData.maxRadius as number);
        s.mesh.scale.setScalar(r);
        const tint = s.mesh.userData.color as THREE.Color;
        (s.mesh.material as GhostMaterial).uniforms.uColor.value.copy(tint).multiplyScalar((1 - prog) * (1 - prog));
      }
    }

    // 5. Chrono-Scanner X-Ray Beacons
    if (this.scannerHighlightTimer > 0) {
      this.scannerHighlightTimer -= dt;
      this.rebuildScannerBeacons(snap, timeSec);
    } else if (this.scanBeaconGroup.children.length > 0) {
      this.scanBeaconGroup.clear();
    }

    this.updateTracking(dt, timeSec, snap);

    // 6. Update 3D Floating Teammate & Ping DOM Markers
    this.updateFloatingDOMMarkers(snap);
  }

  private rebuildScannerBeacons(snap: WorldSnapshot, timeSec: number): void {
    this.scanBeaconGroup.clear();
    if (!this.activeStage) return;

    const me = this.getMySnapshotPlayer();
    if (!me) return;

    for (const item of this.activeStage.interactables) {
      if (!item.isObjectiveTarget && !item.logId) continue;
      if (Math.hypot(item.x - this.localPos.x, item.z - this.localPos.z) > 28) continue;
      if (!item.getPrompt(snap.flags, me)) continue;

      const d = new THREE.Mesh(BEACON_GEO, BEACON_OBJECTIVE);
      d.scale.set(0.24, 0.36, 0.24);
      d.position.set(item.x, item.y + 0.8, item.z);
      d.rotation.y = timeSec * 3;
      this.scanBeaconGroup.add(d);
    }

    for (const m of snap.monsters) {
      if (Math.hypot(m.x - this.localPos.x, m.z - this.localPos.z) > 30) continue;
      const d = new THREE.Mesh(BEACON_GEO, BEACON_MONSTER);
      d.scale.set(0.32, 0.5, 0.32);
      d.position.set(m.x, m.y + 1.4, m.z);
      d.rotation.y = -timeSec * 4;
      this.scanBeaconGroup.add(d);
    }
  }

  private updateFloatingDOMMarkers(snap: WorldSnapshot): void {
    const layer = document.getElementById('markers-layer');
    if (!layer) return;

    const now = performance.now();
    this.pingMarkers = this.pingMarkers.filter((p) => p.expiresAt > now);

    let html = '';

    for (const p of snap.players) {
      if (p.id === this.peer.localId) continue;
      const dist = Math.hypot(p.x - this.localPos.x, p.z - this.localPos.z);
      if (!p.downed && dist > 20) continue;
      const proj = this.view.projectToScreen(new THREE.Vector3(p.x, p.y + (p.downed ? 1.0 : 2.05), p.z));
      if (!proj.visible) continue;

      const at = `style="left:${proj.x}px;top:${proj.y}px;"`;
      if (p.downed) {
        html += `<div class="world-marker downed" ${at}><b>${escapeHtml(p.name)}</b><span>tumbang, ${Math.ceil(p.downedTimer)} dtk</span></div>`;
      } else {
        html += `<div class="world-marker" ${at}><b>${escapeHtml(p.name)}</b><span>${Math.round(dist)} m</span></div>`;
      }
    }

    // Tracked targets: nearest few, mission first
    const tracked = this.trackCache
      .map((t) => ({ t, dist: Math.hypot(t.x - this.localPos.x, t.z - this.localPos.z) }))
      .sort((a, b) => Number(b.t.kind === 'mission') - Number(a.t.kind === 'mission') || a.dist - b.dist)
      .slice(0, 9);
    for (const { t, dist } of tracked) {
      if (dist < 1.6) continue;
      const proj = this.view.projectToScreen(new THREE.Vector3(t.x, t.y + (t.kind === 'monster' ? 1.1 : 0.55), t.z));
      if (!proj.visible) continue;
      html += `<div class="track ${t.kind}" style="left:${proj.x}px;top:${proj.y}px;--c:${t.css}">${this.ui.trackIcon(t)}<b>${t.kind === 'mission' || dist < 14 ? `${t.label} ` : ''}${Math.round(dist)} m</b></div>`;
    }

    for (const pm of this.pingMarkers) {
      const dist = Math.hypot(pm.x - this.localPos.x, pm.z - this.localPos.z);
      const p = this.view.projectToEdge(new THREE.Vector3(pm.x, pm.y, pm.z), 64);
      html += `<div class="world-marker ping ${pm.kind} ${p.off ? 'off' : ''}" style="left:${p.x}px;top:${p.y}px;--a:${p.angle}rad"><b>${escapeHtml(pm.label)}</b><span>${escapeHtml(pm.senderName)}, ${Math.round(dist)} m</span></div>`;
    }

    layer.innerHTML = html;
  }
}
