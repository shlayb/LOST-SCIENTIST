import * as THREE from 'three';
import type { ProceduralAudio } from '../audio/ProceduralAudio';
import type { ScientistRole } from '../net/protocol';
import { ROLE_META } from '../net/protocol';
import type { Atmosphere } from '../render/Atmosphere';
import {
  buildMonsterAvatarMesh,
  buildScientistAvatarMesh,
  MonsterAvatarRig,
  ScientistAvatarRig,
  updateMonsterAvatarAnim,
  updateScientistAvatarPose
} from '../render/Characters';
import type { CinematicRenderer } from '../render/CinematicRenderer';
import type { GameUI } from '../ui/GameUI';
import { SPEAKER_NAME } from '../world/MissionEngine';
import type { Speaker } from '../world/Missions';
import { Actor, Cutscene, CUTSCENES, Pose, Shot, V3 } from './Cutscenes';
import { buildSet, CutSet } from './Sets';
import { fetchVoice, takeFor, voiceKey } from './Voice';

const ROLE_OF: Partial<Record<Actor['who'], ScientistRole>> = { aris: 'physicist', maya: 'engineer', sari: 'biochemist', raka: 'archivist', bima: 'security' };
/** Voice pitch per speaker, for the soft syllable blips under each line. */
const PITCH: Record<Speaker, number> = { aris: 150, maya: 235, sari: 250, raka: 175, bima: 112, wijaya: 132, sistem: 420 };

export const SPEAKER_CSS: Record<Speaker, string> = {
  aris: ROLE_META.physicist.cssColor,
  maya: ROLE_META.engineer.cssColor,
  sari: ROLE_META.biochemist.cssColor,
  raka: ROLE_META.archivist.cssColor,
  bima: ROLE_META.security.cssColor,
  wijaya: '#e8dcc0',
  sistem: '#9fb4c0'
};

interface Live {
  who: Actor['who'];
  crew?: ScientistAvatarRig;
  other?: MonsterAvatarRig;
  root: THREE.Object3D;
  yaw: number;
  pose: Pose;
  from: THREE.Vector2;
  to: THREE.Vector2;
}

export interface StageView {
  scene: THREE.Scene;
  atmosphere: Atmosphere;
  groundY: (x: number, z: number) => number;
  /** Lets the level stream scenery and lamps around the camera. */
  focus: (x: number, z: number) => void;
}

/** Plays scripted shots with the real models, either on a dedicated set or inside the current level. */
export class CutscenePlayer {
  private def: Cutscene | null = null;
  private id = '';
  /** Decoded recordings of the running scene, by shot. */
  private lines = new Map<number, AudioBuffer>();
  /** Length of the current recorded line, and when it started; -1 while it is still loading. */
  private voiceSec = 0;
  private voiceAt = -1;
  private set: CutSet | null = null;
  private stage: StageView | null = null;
  private actors: Live[] = [];
  private index = -1;
  private t = 0;
  private dur = 0;
  private typed = 0;
  private lineAt = 0;
  private shake = 0;
  private onDone: (() => void) | null = null;
  private finishedAt = 0;

  constructor(private view: CinematicRenderer, private ui: GameUI, private audio: ProceduralAudio) {}

  get active(): boolean {
    return this.def !== null;
  }

  play(id: string, stage: StageView | null, onDone: () => void): void {
    const def = CUTSCENES[id];
    if (!def || (def.set === 'stage' && !stage)) {
      onDone();
      return;
    }
    this.clearActors();
    this.dropSet();
    this.def = def;
    this.id = id;
    this.loadVoices(id, def);
    this.stage = stage;
    this.onDone = onDone;
    this.set = def.set === 'stage' ? null : buildSet(def.set, this.view.renderer);
    const scene = this.set?.scene ?? stage!.scene;
    const atmosphere = this.set?.atmosphere ?? stage!.atmosphere;
    atmosphere.apply();
    this.view.setAtmosphere(atmosphere);
    for (const a of def.cast) this.spawn(a, scene);
    this.index = -1;
    this.ui.openCutscene();
    this.nextShot();
  }

  /** Fetches the recordings of scenes that are coming up, so their first line starts on time. */
  preload(ids: string[]): void {
    for (const first of ids) {
      for (let id: string | undefined = first; id && CUTSCENES[id]; id = CUTSCENES[id].next) {
        const cut = id;
        CUTSCENES[cut].shots.forEach((s, i) => s.say && takeFor(cut, i, s.say[1]) && void fetchVoice(voiceKey(cut, i)));
      }
    }
  }

  private loadVoices(id: string, def: Cutscene): void {
    this.preload([id]);
    const lines = (this.lines = new Map<number, AudioBuffer>());
    def.shots.forEach((s, i) => {
      if (!s.say || !takeFor(id, i, s.say[1])) return;
      void fetchVoice(voiceKey(id, i))
        .then((data) => data && this.audio.decode(data))
        .then((buffer) => buffer && lines.set(i, buffer));
    });
  }

  /** Starts the recording as soon as it is ready; a very late one is dropped. */
  private speak(): void {
    if (!this.voiceSec || this.voiceAt >= 0) return;
    const buffer = this.lines.get(this.index);
    if (buffer) {
      this.voiceAt = this.t;
      this.dur = Math.max(this.dur, this.t + this.voiceSec + 0.55);
      this.audio.playLine(buffer);
    } else if (this.t > 2.5) this.voiceSec = 0;
  }

  private spawn(a: Actor, scene: THREE.Scene): void {
    const role = ROLE_OF[a.who];
    let live: Live;
    const at = new THREE.Vector2(...a.at);
    if (role) {
      const crew = buildScientistAvatarMesh(role);
      // Scenes are lit by hand; helmet lamps would add five more lights
      crew.headGroup.remove(crew.spotLight, crew.spotTarget, crew.beamCone);
      live = { who: a.who, crew, root: crew.root, yaw: a.yaw ?? 0, pose: a.pose ?? 'stand', from: at.clone(), to: at.clone() };
    } else {
      const other = buildMonsterAvatarMesh(a.who === 'wijaya' ? 'echo' : (a.who as 'siren' | 'stalker' | 'hound'));
      live = { who: a.who, other, root: other.root, yaw: a.yaw ?? 0, pose: a.pose ?? 'stand', from: at.clone(), to: at.clone() };
    }
    live.root.position.set(at.x, this.groundAt(at.x, at.y), at.y);
    scene.add(live.root);
    this.actors.push(live);
  }

  private groundAt(x: number, z: number): number {
    if (this.set) return this.def?.set === 'lab' && Math.hypot(x, z) < 4 ? 0.42 : 0;
    return this.stage!.groundY(x, z);
  }

  private nextShot(): void {
    if (!this.def) return;
    this.index++;
    const shot = this.def.shots[this.index];
    if (!shot) {
      const next = this.def.next;
      const done = this.onDone;
      if (next && done) {
        this.play(next, this.stage, done);
        return;
      }
      this.end();
      return;
    }
    this.t = 0;
    this.typed = 0;
    this.lineAt = 0;
    const text = shot.say?.[1] ?? '';
    this.audio.stopLine();
    this.voiceSec = (text && takeFor(this.id, this.index, text)?.sec) || 0;
    this.voiceAt = -1;
    this.dur = Math.max(shot.sec ?? 5, this.voiceSec ? this.voiceSec + 0.55 : text ? 1.6 + text.length * 0.062 : 0);
    for (const a of this.actors) {
      const g = shot.go?.[a.who];
      a.from.set(a.root.position.x, a.root.position.z);
      a.to.copy(a.from);
      if (g?.to) a.to.set(...g.to);
      if (g?.pose) a.pose = g.pose;
      else if (a.pose === 'walk' || a.pose === 'run') a.pose = 'stand';
      if (g?.yaw !== undefined) a.yaw = g.yaw;
    }
    this.ui.cutsceneShot({
      name: shot.say ? SPEAKER_NAME[shot.say[0]] : '',
      css: shot.say ? SPEAKER_CSS[shot.say[0]] : '',
      card: shot.card ?? null,
      black: shot.fx === 'black' || Boolean(shot.card && shot.fx !== 'blast' && this.def.set === 'kota'),
      flash: shot.fx === 'flash'
    });
    if (shot.fx === 'quake') {
      this.shake = 1;
      this.audio.playRumble();
    } else if (shot.fx === 'blast') {
      this.shake = 0.8;
      this.audio.playExplosion();
    } else if (shot.fx === 'alarm') this.audio.playAlarm();
    else if (shot.fx === 'surge') this.audio.playSurge();
    else if (shot.fx === 'flash') this.audio.playEmpBlast();
    else if (shot.fx === 'thunder') this.audio.playRumble();
    else if (shot.fx === 'glitch') this.audio.playRewind();
  }

  /** Skips to the end of the current line, or on to the next shot. */
  advance(): void {
    if (!this.def || this.t < 0.35) return;
    const shot = this.def.shots[this.index];
    if (shot?.say && this.typed < shot.say[1].length) {
      this.typed = shot.say[1].length;
      this.ui.cutsceneText(shot.say[1]);
      this.dur = Math.max(this.t + 0.6, this.dur);
      return;
    }
    this.nextShot();
  }

  skipAll(): void {
    if (this.def) this.end();
  }

  private end(): void {
    const done = this.onDone;
    this.audio.stopLine();
    this.clearActors();
    this.dropSet();
    this.def = null;
    this.onDone = null;
    this.finishedAt = performance.now();
    this.ui.closeCutscene();
    done?.();
  }

  /** Drops everything without telling anyone; used when leaving the game. */
  cancel(): void {
    this.onDone = null;
    if (!this.def) return;
    this.audio.stopLine();
    this.clearActors();
    this.dropSet();
    this.def = null;
    this.ui.closeCutscene();
  }

  private clearActors(): void {
    for (const a of this.actors) {
      a.root.removeFromParent();
      a.root.traverse((o) => (o as THREE.Mesh).isMesh && (o as THREE.Mesh).geometry.dispose());
    }
    this.actors = [];
  }

  private dropSet(): void {
    this.set?.scene.traverse((o) => {
      if ((o as THREE.Mesh).isMesh || (o as THREE.Points).isPoints) (o as THREE.Mesh).geometry.dispose();
      if ((o as THREE.Light).isLight) (o as THREE.Light).dispose();
    });
    this.set = null;
    if (this.stage) {
      this.stage.atmosphere.apply();
      this.view.setAtmosphere(this.stage.atmosphere);
    }
  }

  update(dt: number, timeSec: number): void {
    if (!this.def) return;
    const shot = this.def.shots[this.index];
    this.t += dt;
    this.speak();
    const k = Math.min(1, this.t / this.dur);
    this.type(shot, dt);
    this.moveActors(shot, dt, timeSec, k);

    const alarm = shot.fx === 'alarm' || (this.def.set === 'lab' && this.index > 3 && this.def.shots.length > 6);
    const surge = this.def.shots.slice(0, this.index + 1).filter((s) => s.fx === 'surge').length;
    this.set?.update(timeSec, dt, alarm, Math.min(100, (this.def.power ?? 0) + surge * 38 + this.index * 3));

    // Camera: eased travel with a trace of handheld drift
    const e = k * k * (3 - 2 * k);
    const lerp = (a: V3, b: V3): THREE.Vector3 => new THREE.Vector3(...a).lerp(new THREE.Vector3(...b), e);
    const cam = this.view.camera;
    const pos = lerp(shot.cam[0], shot.cam[1]);
    const look = lerp(shot.look[0], shot.look[1] ?? shot.look[0]);
    // In close shots, keep the speaker's helmet in the upper third whatever the script says
    const talker = shot.say && this.actors.find((a) => a.who === shot.say![0] && a.crew && a.pose !== 'down');
    if (talker) {
      const head = talker.root.position.clone();
      head.y += talker.pose === 'kneel' ? 1.12 : 1.52;
      const d = head.distanceTo(pos);
      if (d < 7) {
        look.lerp(head.clone().setY(head.y - 0.04 * d - 0.06), d < 4.5 ? 0.92 : 0.6);
        if (d < 2.3) pos.sub(head).setLength(2.3).add(head);
      }
    }
    if (!this.set && this.stage) {
      const gy = this.stage.groundY(pos.x, pos.z);
      pos.y = Math.max(pos.y, gy + 0.5);
      this.stage.focus(pos.x, pos.z);
    }
    this.shake = Math.max(0, this.shake - dt * 0.45);
    const live = shot.fx === 'alarm' || shot.fx === 'surge' ? 0.18 : 0;
    const j = this.shake * 0.22 + live * 0.05;
    pos.x += Math.sin(timeSec * 0.9) * 0.025 + (Math.random() - 0.5) * j;
    pos.y += Math.sin(timeSec * 1.27) * 0.018 + (Math.random() - 0.5) * j;
    cam.position.copy(pos);
    cam.rotation.order = 'YXZ';
    cam.up.set(0, 1, 0);
    cam.lookAt(look);
    if (cam.fov !== (shot.fov ?? 46)) {
      cam.fov = shot.fov ?? 46;
      cam.updateProjectionMatrix();
    }
    const atmosphere = this.set?.atmosphere ?? this.stage!.atmosphere;
    atmosphere.follow(pos);
    this.view.render(this.set?.scene ?? this.stage!.scene, timeSec, shot.fx === 'glitch' ? 0.55 : this.def.set === 'tunnel' ? 0.3 : 0, 0, 0);

    if (this.t >= this.dur) this.nextShot();
  }

  private type(shot: Shot, dt: number): void {
    if (!shot.say) return;
    const [who, text] = shot.say;
    if (this.typed >= text.length) return;
    const before = Math.floor(this.typed);
    this.typed = Math.min(text.length, this.typed + dt * (this.voiceSec ? Math.max(18, text.length / (this.voiceSec * 0.9)) : 34));
    const now = Math.floor(this.typed);
    if (now === before) return;
    this.ui.cutsceneText(text.slice(0, now));
    this.lineAt += now - before;
    if (!this.voiceSec && this.lineAt >= 3 && /\S/.test(text[now - 1] ?? '')) {
      this.lineAt = 0;
      this.audio.playVoice(PITCH[who], who === 'wijaya' || who === 'sistem');
    }
  }

  private moveActors(shot: Shot, dt: number, timeSec: number, k: number): void {
    for (const a of this.actors) {
      const dist = a.from.distanceTo(a.to);
      const speed = a.pose === 'run' ? 4.6 : 1.7;
      const u = dist > 0.05 ? Math.min(1, (this.t * speed) / dist) : 1;
      const p = a.from.clone().lerp(a.to, u);
      const moving = dist > 0.05 && u < 1;
      if (moving) a.yaw = Math.atan2(-(a.to.x - a.from.x), -(a.to.y - a.from.y));
      a.root.position.set(p.x, this.def!.set === 'tunnel' ? Math.sin(timeSec * 1.4 + p.y) * 1.1 : this.groundAt(p.x, p.y), p.y);
      const talking = shot.say?.[0] === a.who && (this.voiceAt >= 0 ? this.t < this.voiceAt + this.voiceSec : this.typed < shot.say[1].length);
      if (a.crew) {
        const down = a.pose === 'down';
        updateScientistAvatarPose(a.crew, dt, moving, a.pose === 'kneel', down, a.yaw, talking ? Math.sin(timeSec * 7) * 0.05 : -0.02, false, 100);
        if (this.def!.set === 'tunnel') {
          a.root.rotation.set(timeSec * 0.5 + p.y, a.yaw, timeSec * 0.4 + p.x);
        } else if (!moving && a.pose === 'type') {
          a.crew.leftArm.rotation.x = 1.0 + Math.sin(timeSec * 9) * 0.06;
          a.crew.rightArm.rotation.x = 1.0 + Math.sin(timeSec * 8 + 1) * 0.06;
        } else if (talking) {
          a.crew.rightArm.rotation.x = 0.55 + Math.sin(timeSec * 3.4) * 0.22;
        }
      } else if (a.other) {
        a.root.rotation.y = a.yaw;
        updateMonsterAvatarAnim(a.other, timeSec, a.who === 'stalker' ? 'QUANTUM_LOCKED' : a.who === 'siren' && moving ? 'PATROL' : 'LOOPING', false);
        if (a.who === 'wijaya') {
          a.other.ghostMat?.uniforms.uColor.value.setHex(0xffd9a0);
          a.other.legs.forEach((l) => (l.rotation.x = 0));
          if (a.other.leftLimb) a.other.leftLimb.rotation.x = 0.1;
          if (a.other.rightLimb) a.other.rightLimb.rotation.x = talking ? 0.5 + Math.sin(timeSec * 3) * 0.2 : 0.1;
        }
      }
    }
    void k;
  }

  /** Milliseconds since the last scene ended; stops the skip key from also triggering a jump. */
  sinceEnd(): number {
    return performance.now() - this.finishedAt;
  }
}
