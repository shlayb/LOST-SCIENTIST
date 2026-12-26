import * as THREE from 'three';
import { ProceduralAudio } from '../audio/ProceduralAudio';
import { createHostMonster, HostMonster, simulateHostMonsters } from '../entities/MonsterAI';
import { PeerManager } from '../net/PeerManager';
import {
  BackupToolType,
  DecoyBeaconState,
  LobbyPlayerInfo,
  MonsterNetState,
  NetMessage,
  PingMarker,
  PlayerNetState,
  ROLE_META,
  ScientistRole,
  WorldSnapshot
} from '../net/protocol';
import {
  buildMonsterAvatarMesh,
  buildScientistAvatarMesh,
  MonsterAvatarRig,
  ScientistAvatarRig,
  updateMonsterAvatarAnim,
  updateScientistAvatarPose
} from '../render/Characters';
import { Atmosphere, atmosUniforms, STAGE_MOOD } from '../render/Atmosphere';
import { CinematicRenderer, GraphicsQuality } from '../render/CinematicRenderer';
import { buildMenuDiorama } from '../render/MenuDiorama';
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

  // Game Mode & Lobby State
  private phase: 'menu_bg' | 'prologue' | 'playing' | 'wipe' | 'ending' = 'menu_bg';
  private lobbyPlayers: LobbyPlayerInfo[] = [];
  private selectedStage = 1;
  private pendingStageAfterPrologue = 1;

  // Active Stage & Entities
  private activeStage: BuiltStage | null = null;
  private remoteAvatars = new Map<string, ScientistAvatarRig>();
  private monsterAvatars = new Map<string, MonsterAvatarRig>();
  private decoyMeshes: THREE.Object3D[] = [];
  private pingMarkers: PingMarker[] = [];

  // Host Authoritative State
  private hostTick = 0;
  private hostPlayers = new Map<string, PlayerNetState>();
  private hostMonsters: HostMonster[] = [];
  private hostFlags: Record<string, boolean | number | string> = {};
  private hostDecoys: DecoyBeaconState[] = [];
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
    decoys: []
  };

  private localPos = new THREE.Vector3(0, 0, 30);
  private localFlashlight = true;
  private localStamina = 100;
  private localMaxStamina = 100;
  private gadgetCooldown = 0;
  private backupCooldown = 0;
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

  constructor(canvas: HTMLCanvasElement, uiRoot: HTMLElement, markersLayer: HTMLElement, cracksEl: HTMLElement) {
    this.save = SaveManager.load();
    this.view = new CinematicRenderer(canvas);
    this.view.setQuality(this.save.graphics);
    this.input = new InputManager(canvas);
    this.audio = new ProceduralAudio();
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
      onGraphicsChange: (g: GraphicsQuality) => {
        this.save = SaveManager.setGraphics(g);
        this.view.setQuality(g);
      },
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
      onSelectBackupTool: (tool) => this.applyLocalBackupTool(tool),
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
          this.hostStartStage(this.selectedStage, false);
        }
      },
      onReturnMainMenu: () => this.returnToMainMenu()
    });

    this.bindNetworkHandlers();
    this.enterMenuScene();
    this.input.uiBlocking = true;
    this.ui.showMainMenu(this.save);

    window.addEventListener('click', () => this.audio.init(), { once: true });
    requestAnimationFrame((t) => this.loop(t));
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
    this.scene.remove(this.localSpot, this.localSpotTarget, this.visorGlow);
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
    this.scene.add(this.localSpot, this.localSpotTarget, this.visorGlow);
    this.localSpot.target = this.localSpotTarget;

    this.remoteAvatars.clear();
    this.monsterAvatars.clear();
    this.decoyMeshes = [];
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
            const meta = ROLE_META[freeRole];
            this.hostPlayers.set(senderId, {
              id: senderId,
              name: cleanName,
              role: freeRole,
              x: sp[0],
              y: sp[1],
              z: sp[2],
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
              backupTool: 'none',
              reviveProgress: 0
            });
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
            hp.noiseRadius = msg.noiseRadius;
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

        case 'GADGET_TRIGGER': {
          if (!this.isHostAuthority()) return;
          const actor = this.hostPlayers.get(senderId);
          if (actor && !actor.downed) {
            this.hostExecuteGadget(actor, msg.isBackup, msg.origin);
          }
          break;
        }

        case 'PING_WORLD': {
          this.addPingMarker(msg.senderName, msg.x, msg.y, msg.z, msg.label);
          if (this.peer.mode === 'host' && senderId !== this.peer.localId) {
            this.peer.broadcastFromHost(msg);
          }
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
  private hostStartStage(stageIndex: number, showPrologueFirst: boolean): void {
    this.selectedStage = stageIndex;
    SaveManager.unlockStage(stageIndex);
    this.save = SaveManager.load();

    this.hostFlags = {};
    this.hostDecoys = [];
    this.wipeTriggered = false;
    this.hostPlayers.clear();

    const defaultTools: BackupToolType[] = ['mini_emp', 'portable_scanner', 'med_spray'];
    this.lobbyPlayers.forEach((lp, idx) => {
      const meta = ROLE_META[lp.role];
      this.hostPlayers.set(lp.id, {
        id: lp.id,
        name: lp.name,
        role: lp.role,
        x: 0,
        y: 0,
        z: 0,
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
        backupTool: this.lobbyPlayers.length <= 3 ? defaultTools[idx % defaultTools.length] : 'none',
        reviveProgress: 0
      });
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
    this.gadgetCooldown = 0;
    this.backupCooldown = 0;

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
    this.ui.mountInGameHUD(stageIndex, this.peer.roomCode);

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
      emitFx: (fx, pos) => {
        this.playLocalFxEvent(fx, pos);
        this.peer.broadcastFromHost({ type: 'FX_EVENT', fx, pos });
      },
      collectLog: (logId) => {
        this.save = SaveManager.addCollectedLog(logId);
      },
      advanceToStage: (nextStage) => {
        this.audio.playPuzzleSuccess();
        this.hostStartStage(nextStage, false);
      },
      triggerEnding: (endingId) => {
        this.peer.broadcastFromHost({ type: 'TRIGGER_ENDING', endingId });
        this.peer.sendToHost({ type: 'TRIGGER_ENDING', endingId });
      },
      damagePlayer: (playerId, hpLoss, batLoss, stabLoss) => {
        const p = this.hostPlayers.get(playerId);
        if (!p || p.downed) return;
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

  private hostExecuteGadget(actor: PlayerNetState, isBackup: boolean, origin: [number, number, number]): void {
    const helpers = this.makeHostHelpers();

    if (isBackup) {
      if (actor.backupTool === 'none' || actor.battery < 8) return;
      actor.battery = Math.max(0, actor.battery - 8);
      if (actor.backupTool === 'portable_scanner') {
        helpers.emitFx('scan', origin);
      } else if (actor.backupTool === 'mini_emp') {
        helpers.emitFx('emp', origin);
        for (const m of this.hostMonsters) {
          if (Math.hypot(m.x - origin[0], m.z - origin[2]) < 6.8) {
            m.stunTimer = 3.8;
          }
        }
      } else if (actor.backupTool === 'med_spray') {
        helpers.emitFx('spray', origin);
        actor.hp = Math.min(100, actor.hp + 28);
        this.hostFlags.sporeNeutralTimer = 10;
      }
      return;
    }

    const meta = ROLE_META[actor.role];
    if (actor.battery < meta.batteryCost) return;
    actor.battery = Math.max(0, actor.battery - meta.batteryCost);

    switch (actor.role) {
      case 'physicist': {
        helpers.emitFx('scan', origin);
        break;
      }
      case 'engineer': {
        helpers.emitFx('weld', origin);
        let shared = 0;
        for (const mate of this.hostPlayers.values()) {
          if (mate.id !== actor.id && Math.hypot(mate.x - actor.x, mate.z - actor.z) < 6.5) {
            mate.battery = Math.min(mate.maxBattery, mate.battery + 24);
            shared++;
          }
        }
        if (shared === 0) {
          // Self micro-regulator boost if alone
          actor.stability = Math.min(100, actor.stability + 20);
        } else {
          this.hostBroadcastRadio(actor.name, 'Transfer daya baterai ke kostum rekan selesai!');
        }
        break;
      }
      case 'biochemist': {
        helpers.emitFx('spray', origin);
        this.hostFlags.sporeNeutralTimer = 12;
        for (const mate of this.hostPlayers.values()) {
          if (Math.hypot(mate.x - actor.x, mate.z - actor.z) < 6.5) {
            if (mate.downed) {
              mate.downed = false;
              mate.hp = 45;
            } else {
              mate.hp = Math.min(100, mate.hp + 38);
            }
          }
        }
        break;
      }
      case 'archivist': {
        this.hostDecoys.push({ x: origin[0], y: origin[1], z: origin[2], timer: 10 });
        this.hostBroadcastRadio(actor.name, 'Audio Decoy aktif selama 10 detik untuk mengecoh Siren!');
        break;
      }
      case 'security': {
        helpers.emitFx('emp', origin);
        for (const m of this.hostMonsters) {
          const d = Math.hypot(m.x - origin[0], m.z - origin[2]);
          if (d < 9.5) {
            m.stunTimer = 5.0;
            if (m.type === 'stalker' && d > 0.1) {
              const pushX = m.x + ((m.x - origin[0]) / d) * 8;
              const pushZ = m.z + ((m.z - origin[2]) / d) * 8;
              const mv = this.physics.resolveMove(m.x, m.z, pushX, pushZ, m.y, 0.42);
              m.x = mv.x;
              m.z = mv.z;
            }
          }
        }
        break;
      }
    }
  }

  private applyLocalBackupTool(tool: BackupToolType): void {
    const me = this.getMySnapshotPlayer();
    if (me) me.backupTool = tool;
    if (this.isHostAuthority()) {
      const hp = this.hostPlayers.get(this.peer.localId);
      if (hp) hp.backupTool = tool;
    }
    this.audio.playPuzzleSuccess();
  }

  // ==========================================================================
  // LOCAL VISUAL & AUDIO FX
  // ==========================================================================
  private playLocalFxEvent(
    fx: 'scan' | 'emp' | 'spray' | 'weld' | 'shriek' | 'storm_horn' | 'storm_hit' | 'puzzle_ok' | 'stalker_lock',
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

  private addPingMarker(senderName: string, x: number, y: number, z: number, label: string): void {
    this.audio.playPingBeep(false);
    this.pingMarkers.push({
      id: `${Date.now()}-${Math.random()}`,
      senderName,
      x,
      y,
      z,
      label,
      expiresAt: performance.now() + 5500
    });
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

    const dt = Math.min(0.06, (nowMs - this.lastFrameTime) / 1000);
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

    if (this.phase === 'playing') {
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

    // Handle Escape to close open modal
    if (this.input.consumePress('Escape') && this.ui.isModalOrChatOpen()) {
      this.ui.closeModal();
      this.ui.toggleChatInput(false);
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
      if (this.input.consumePress('KeyV')) {
        const px = this.localPos.x - Math.sin(this.input.yaw) * 6;
        const pz = this.localPos.z - Math.cos(this.input.yaw) * 6;
        const py = this.physics.getGroundInfo(px, pz).y + 1.3;
        this.peer.sendToHost({
          type: 'PING_WORLD',
          senderName: this.save.playerName,
          x: px,
          y: py,
          z: pz,
          label: 'Cek titik ini'
        });
      }
      if (this.input.consumePress('KeyQ') && this.gadgetCooldown <= 0 && !me.downed) {
        const meta = ROLE_META[me.role];
        if (me.battery >= meta.batteryCost) {
          this.gadgetCooldown = meta.cooldownSec;
          this.peer.sendToHost({
            type: 'GADGET_TRIGGER',
            isBackup: false,
            origin: [this.localPos.x, this.localPos.y + 1.2, this.localPos.z],
            dir: [-Math.sin(this.input.yaw), 0, -Math.cos(this.input.yaw)]
          });
        } else {
          this.audio.playPingBeep(true);
        }
      }
      if (this.input.consumePress('KeyR') && me.backupTool !== 'none' && this.backupCooldown <= 0 && !me.downed) {
        if (me.battery >= 8) {
          this.backupCooldown = 11;
          this.peer.sendToHost({
            type: 'GADGET_TRIGGER',
            isBackup: true,
            origin: [this.localPos.x, this.localPos.y + 1.2, this.localPos.z],
            dir: [-Math.sin(this.input.yaw), 0, -Math.cos(this.input.yaw)]
          });
        }
      }
    }

    if (this.gadgetCooldown > 0) this.gadgetCooldown = Math.max(0, this.gadgetCooldown - dt);
    if (this.backupCooldown > 0) this.backupCooldown = Math.max(0, this.backupCooldown - dt);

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

    if (sprinting) {
      this.localStamina = Math.max(0, this.localStamina - 24 * dt);
    } else {
      this.localStamina = Math.min(this.localMaxStamina, this.localStamina + 17 * dt);
    }

    const speed = me.downed ? 0.55 : sprinting ? 5.65 : crouching ? 1.65 : 3.35;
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

    const ground = this.physics.getGroundInfo(this.localPos.x, this.localPos.z);
    if (ground.surface === 'metal' && sprinting) {
      // Sprinting across Lembah Suspension Bridge is extra loud!
      noiseRadius = 24;
    }
    this.localPos.y += (ground.y - this.localPos.y) * Math.min(1, dt * 14);

    // Footstep Audio & Camera Head-Bob
    let bobY = 0;
    if (movedDist > 0.002 && !me.downed) {
      this.stepAccum += movedDist;
      bobY = Math.sin(this.stepAccum * 3.4) * (sprinting ? 0.065 : 0.035);
      const stride = sprinting ? 2.1 : 1.75;
      if (this.stepAccum >= stride) {
        this.stepAccum = 0;
        this.audio.playFootstep(ground.surface, sprinting);
      }
    }

    // Position Camera & Local Helmet Flashlight
    const eyeH = me.downed ? 0.62 : crouching ? 1.05 : 1.64;
    this.view.camera.position.set(this.localPos.x, this.localPos.y + eyeH + bobY, this.localPos.z);
    this.view.camera.rotation.order = 'YXZ';
    this.view.camera.rotation.y = this.input.yaw;
    this.view.camera.rotation.x = this.input.pitch;
    this.view.camera.rotation.z = me.downed ? 0.25 : 0;

    if (me.battery <= 0.1) this.localFlashlight = false;
    const beamOn = this.localFlashlight && me.battery > 0.1 && !me.downed;

    const lookDir = new THREE.Vector3(0, 0, -1).applyEuler(this.view.camera.rotation);
    // Held at the right shoulder so shadows separate from the objects that cast them
    const side = new THREE.Vector3(0.24, -0.2, 0.05).applyEuler(this.view.camera.rotation);
    this.localSpot.position.copy(this.view.camera.position).add(side);
    this.localSpotTarget.position.copy(this.view.camera.position).addScaledVector(lookDir, 12);
    this.localSpot.intensity = beamOn ? FLASHLIGHT_INTENSITY : 0;
    this.localSpot.shadow.autoUpdate = beamOn;
    this.visorGlow.position.copy(this.view.camera.position);
    this.visorGlow.color.setHex(me.downed ? 0xff5038 : 0xffd9b0);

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
      noiseRadius: this.holdProgress > 0 ? Math.max(noiseRadius, 9) : noiseRadius
    });

    this.ui.updateHUD(
      me,
      (this.localStamina / this.localMaxStamina) * 100,
      this.gadgetCooldown,
      this.backupCooldown,
      this.latestSnapshot,
      promptText,
      holdPct
    );

    void timeSec;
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

    // 2. Check Stage Interactables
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
    simulateHostMonsters(dt, this.hostMonsters, players, this.hostDecoys, this.physics, ambientBright, {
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
        players: players.map((p) => ({ ...p })),
        monsters: monstersNet,
        flags: { ...this.hostFlags },
        objectiveText: stStatus.objective,
        subObjectiveText: stStatus.subObjective,
        alertBanner: stStatus.alertBanner,
        stormTimer: stStatus.stormTimer,
        portalCharge: stStatus.portalCharge,
        decoys: this.hostDecoys.map((d) => ({ ...d }))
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

    // 3. Audio Decoy Beacons
    while (this.decoyMeshes.length < snap.decoys.length) {
      const dm = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 10, 32), createGlowMaterial(0xffc861, 3));
      this.fxGroup.add(dm);
      this.decoyMeshes.push(dm);
    }
    while (this.decoyMeshes.length > snap.decoys.length) {
      const old = this.decoyMeshes.pop()!;
      this.fxGroup.remove(old);
    }
    snap.decoys.forEach((d, idx) => {
      this.decoyMeshes[idx].position.set(d.x, d.y + 0.5, d.z);
      this.decoyMeshes[idx].rotation.y = timeSec * 5;
    });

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

    for (const pm of this.pingMarkers) {
      const dist = Math.hypot(pm.x - this.localPos.x, pm.z - this.localPos.z);
      const proj = this.view.projectToScreen(new THREE.Vector3(pm.x, pm.y, pm.z));
      if (!proj.visible) continue;
      html += `<div class="world-marker ping" style="left:${proj.x}px;top:${proj.y}px;"><b>${escapeHtml(pm.label)}</b><span>${escapeHtml(pm.senderName)}, ${Math.round(dist)} m</span></div>`;
    }

    layer.innerHTML = html;
  }
}
