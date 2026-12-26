import * as THREE from 'three';
import type { HostMonster } from '../entities/MonsterAI';
import type { PlayerNetState } from '../net/protocol';
import { Builder } from '../render/Builder';
import { buildCarryPickup, CARRY_NAME, CarryId, animatePickup } from '../render/ItemModels';
import { MAT } from '../render/Landmarks';
import { createGlowMaterial, createSurfaceMaterial } from '../render/SurfaceMaterial';
import type { Chapter } from '../story/Chapters';
import type { Mission, Place, PropKind, Speaker, Task, Wave } from './Missions';
import { HostStageHelpers, InteractableItem, makeCapacitorProp, makeConsoleProp, makeLogTabletProp, makePylonProp } from './StageTypes';
import type { WorldKit } from './WorldKit';

export type Flags = Record<string, boolean | number | string>;

export const SPEAKER_NAME: Record<Speaker, string> = {
  aris: 'Aris',
  maya: 'Maya',
  sari: 'Sari',
  raka: 'Raka',
  bima: 'Bima',
  wijaya: 'Prof. Wijaya',
  sistem: 'Visor'
};

const num = (v: unknown): number => Number(v ?? 0) || 0;

interface Built {
  task: Task;
  mission: number;
  x: number;
  z: number;
  y: number;
  mesh: THREE.Object3D;
  light: THREE.MeshBasicMaterial | null;
}

/** Runs a chapter from data: places the props, tracks progress in synced flags and drives the story. */
export class MissionEngine {
  readonly interactables: InteractableItem[] = [];
  private built: Built[] = [];
  private lines: { speaker: Speaker; text: string; wait: number }[] = [];

  constructor(private chapter: Chapter, private kit: WorldKit, private next: number | 'ending') {
    chapter.missions.forEach((m, mi) => m.tasks.forEach((t) => this.place(t, mi, m)));
  }

  resolve(p: Place): [number, number] {
    if (typeof p !== 'string') return p;
    const [id, k] = p.split(':');
    const ruin = this.kit.ruins.get(id);
    if (!ruin) throw new Error(`Reruntuhan tidak dikenal: ${p}`);
    return ruin.spots[Number(k) % ruin.spots.length];
  }

  private place(task: Task, mission: number, m: Mission): void {
    const [x, z] = this.resolve(task.at);
    const y = this.kit.physics.getGroundInfo(x, z).y;
    const kind: PropKind = task.prop ?? (task.kind === 'take' || task.kind === 'reach' ? 'none' : 'machine');
    const { mesh, light } = task.kind === 'take' && task.item ? { mesh: buildCarryPickup(task.item) as THREE.Object3D, light: null } : task.kind === 'reach' ? { mesh: reachMarker(task.radius ?? 3), light: null } : buildProp(kind);
    mesh.position.set(x, y, z);
    if (task.kind === 'take' || task.kind === 'reach') this.kit.scene.add(mesh);
    else this.kit.add(mesh, x, z, 3, 48);
    const b: Built = { task, mission, x, z, y, mesh, light };
    this.built.push(b);
    if (task.kind === 'reach') return;

    const hold = task.kind === 'hold' || task.kind === 'deliver' || task.kind === 'search';
    this.interactables.push({
      id: task.id,
      x,
      y: y + (task.kind === 'take' ? 0.55 : 1.05),
      z,
      radius: 2.8,
      kind: task.kind === 'puzzle' ? 'modal' : hold ? 'hold' : 'instant',
      holdSeconds: task.sec ?? 3,
      fastRole: task.role,
      modalType: task.puzzle ? 'puzzle' : task.kind === 'puzzle' ? 'ending' : undefined,
      puzzle: task.puzzle ? { id: task.puzzle, level: task.level ?? 1, task: task.id } : undefined,
      isObjectiveTarget: true,
      mesh,
      getPrompt: (f) => {
        if (num(f.mi) !== mission || f[`t_${task.id}`] || f.tasksDone) return null;
        if (task.kind === 'deliver') {
          if (num(f[`c_${task.item}`]) <= 0) return `[Terkunci — Butuh ${CARRY_NAME[task.item!].toLowerCase()}]`;
          // Several deliveries can share one spot: offer them one at a time
          const first = m.tasks.find((o) => o.kind === 'deliver' && o.item === task.item && !f[`t_${o.id}`] && String(o.at) === String(task.at));
          if (first !== task) return null;
        }
        if (task.puzzle === 'kode') {
          const missing = m.tasks.filter((o) => o !== task && !f[`t_${o.id}`]).length;
          if (missing) return `[Terkunci — Kurang ${missing} angka]`;
        }
        if (task.id.startsWith('jembatan_') || task.kind === 'take' || task.kind === 'puzzle') return task.kind === 'take' || task.kind === 'puzzle' ? `[E] ${task.label}` : `[Tahan E] ${task.label}`;
        return `[Tahan E] ${task.label}`;
      }
    });
  }

  private get missions(): Mission[] {
    return this.chapter.missions;
  }

  // ------------------------------------------------------------------ visuals
  updateVisuals(timeSec: number, dt: number, flags: Flags): void {
    const mi = num(flags.mi);
    for (const b of this.built) {
      const done = Boolean(flags[`t_${b.task.id}`]);
      const active = b.mission === mi;
      if (b.task.kind === 'take') {
        b.mesh.visible = active && !done;
        if (b.mesh.visible) animatePickup(b.mesh, timeSec);
      } else if (b.task.kind === 'reach') {
        b.mesh.visible = active;
        b.mesh.rotation.y = timeSec * 0.4;
      } else if (b.light) {
        b.light.color.setHex(done || b.mission < mi ? 0x9be08a : active ? 0xffb347 : 0x5a2a22);
      }
    }
    this.kit.updateDoors(flags, dt);
  }

  // --------------------------------------------------------------- host logic
  private speak(lines: [Speaker, string][] | undefined): void {
    for (const [speaker, text] of lines ?? []) this.lines.push({ speaker, text, wait: 1.4 + text.length * 0.052 });
  }

  private begin(flags: Flags, monsters: HostMonster[], helpers: HostStageHelpers): void {
    const m = this.missions[num(flags.mi)];
    if (!m) return;
    flags.started = num(flags.mi);
    flags.tasksDone = false;
    flags.prog = 0;
    flags.clock = 0;
    flags.wave = 0;
    if (m.tasks.some((t) => t.kind === 'search')) {
      // Decide now where the things are hidden
      const ids = m.tasks.filter((t) => t.kind === 'search').map((t) => t.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      flags.hidden = ids.slice(0, m.need ?? 1).join(',');
      flags.found = 0;
    }
    if (m.tasks.some((t) => t.puzzle === 'kode')) {
      flags.code = String(1000 + Math.floor(Math.random() * 9000));
    }
    const show = m.cut && !flags[`seen_${m.cut}`];
    if (m.cut) flags[`seen_${m.cut}`] = true;
    helpers.checkpoint();
    if (show) helpers.cutscene(m.cut!);
    this.speak(m.say);
    for (const [kind, at] of m.spawn ?? []) {
      const [x, z] = this.kit.physics.freeSpot(...this.resolve(at));
      if (monsters.length < 9) helpers.spawnMonster(kind, x, z, false);
    }
  }

  private finish(flags: Flags, helpers: HostStageHelpers): void {
    const m = this.missions[num(flags.mi)];
    for (const d of m.opens ?? []) flags[`open_${d}`] = true;
    for (const s of m.sets ?? []) flags[s] = true;
    // Mission parts do not carry over into the next one
    for (const t of m.tasks) if (t.item) flags[`c_${t.item}`] = 0;
    flags.carrier = '';
    flags.carry = '';
    helpers.clearWave();
    this.lines = [];
    this.speak(m.done);
    if (m.cutAfter) helpers.cutscene(m.cutAfter);
    else helpers.emitFx('puzzle_ok', [0, 1, 0]);
    flags.mi = num(flags.mi) + 1;
    if (num(flags.mi) >= this.missions.length && this.next !== 'ending') helpers.advanceToStage(this.next);
  }

  private runWaves(waves: Wave[], flags: Flags, monsters: HostMonster[], helpers: HostStageHelpers, cx: number, cz: number): void {
    const i = num(flags.wave);
    const w = waves[i];
    if (!w || num(flags.clock) < w.at) return;
    flags.wave = i + 1;
    const n = w.n + (helpers.playerCount >= 4 ? 1 : 0);
    for (let k = 0; k < n && monsters.length < 10; k++) {
      const a = Math.random() * Math.PI * 2;
      const [x, z] = this.kit.physics.freeSpot(cx + Math.cos(a) * 27, cz + Math.sin(a) * 27);
      helpers.spawnMonster(w.kind, x, z, true);
    }
  }

  update(
    dt: number,
    flags: Flags,
    players: PlayerNetState[],
    monsters: HostMonster[],
    helpers: HostStageHelpers
  ): { objective: string; subObjective: string; progress: string; alertBanner: string; portalCharge: number } {
    if (flags.mi === undefined) flags.mi = 0;
    if (flags.started !== flags.mi) this.begin(flags, monsters, helpers);
    const m = this.missions[num(flags.mi)];
    if (!m) return { objective: '', subObjective: '', progress: '', alertBanner: '', portalCharge: num(flags.portalCharge) };

    // Radio lines are spoken one after another
    const line = this.lines[0];
    if (line) {
      if (line.wait === 1.4 + line.text.length * 0.052) helpers.broadcastRadio(SPEAKER_NAME[line.speaker], line.text, line.speaker === 'sistem');
      line.wait -= dt;
      if (line.wait <= 0) this.lines.shift();
    }

    const alive = players.filter((p) => !p.downed);
    for (const t of m.tasks) {
      if (t.kind !== 'reach' || flags[`t_${t.id}`]) continue;
      const [x, z] = this.resolve(t.at);
      if (alive.length && alive.every((p) => Math.hypot(p.x - x, p.z - z) < (t.radius ?? 3) + 1.5)) flags[`t_${t.id}`] = true;
    }

    const search = m.tasks.some((t) => t.kind === 'search');
    const total = search ? (m.need ?? 1) : (m.need ?? m.tasks.length);
    const doneCount = search ? num(flags.found) : m.tasks.filter((t) => flags[`t_${t.id}`]).length;
    let progress = total > 1 ? `${Math.min(doneCount, total)}/${total}` : '';
    let alert = '';

    if (!flags.tasksDone && doneCount >= total) flags.tasksDone = true;
    if (flags.tasksDone) {
      if (m.defend) {
        const d = m.defend;
        const [x, z] = this.resolve(d.at);
        const inside = alive.some((p) => Math.hypot(p.x - x, p.z - z) < d.radius);
        if (inside) {
          flags.clock = num(flags.clock) + dt;
          flags.prog = Math.min(1, num(flags.clock) / d.sec);
          this.runWaves(d.waves, flags, monsters, helpers, x, z);
        } else {
          alert = 'Kembali ke area! Prosesnya berhenti kalau tidak ada yang menjaga.';
        }
        progress = `${d.label} ${Math.floor(num(flags.prog) * 100)}%`;
        if (num(flags.prog) >= 1) this.finish(flags, helpers);
      } else if (m.siege) {
        const s = m.siege;
        const pylons = ['pylon_a', 'pylon_b', 'pylon_c'];
        const faults = pylons.filter((p) => flags[`${p}_fault`]).length;
        flags.clock = num(flags.clock) + dt;
        flags.prog = Math.min(1, num(flags.prog) + (dt / s.sec) * ((3 - faults) / 3));
        flags.portalCharge = s.from + (s.to - s.from) * num(flags.prog);
        flags.faultClock = num(flags.faultClock || s.faultEvery) - dt;
        if (num(flags.faultClock) <= 0 && num(flags.prog) < 0.95) {
          flags.faultClock = s.faultEvery;
          const ok = pylons.filter((p) => !flags[`${p}_fault`]);
          if (ok.length) flags[`${ok[Math.floor(Math.random() * ok.length)]}_fault`] = true;
        }
        this.runWaves(s.waves, flags, monsters, helpers, 0, 22);
        progress = `Daya portal ${Math.floor(num(flags.portalCharge))}%`;
        if (faults) alert = `${faults} pilon korslet. Perbaiki yang menyala merah!`;
        if (num(flags.prog) >= 1) {
          for (const p of pylons) flags[`${p}_fault`] = false;
          this.finish(flags, helpers);
        }
      } else {
        this.finish(flags, helpers);
      }
    }
    return {
      objective: m.title,
      subObjective: flags.tasksDone && m.defend ? 'Bertahan di area ini.' : m.hint,
      progress,
      alertBanner: alert,
      portalCharge: num(flags.portalCharge)
    };
  }

  /** Returns true when the interaction belonged to a mission task. */
  interact(id: string, player: PlayerNetState, value: string | number | undefined, flags: Flags, helpers: HostStageHelpers): boolean {
    const m = this.missions[num(flags.mi)];
    const t = m?.tasks.find((o) => o.id === id);
    if (!m || !t) return false;
    if (flags[`t_${id}`] || flags.tasksDone) return true;
    const [x, z] = this.resolve(t.at);
    const at: [number, number, number] = [x, player.y + 1, z];

    if (t.kind === 'deliver') {
      if (num(flags[`c_${t.item}`]) <= 0) return true;
      flags[`c_${t.item}`] = num(flags[`c_${t.item}`]) - 1;
      if (num(flags[`c_${t.item}`]) <= 0) {
        flags.carrier = '';
        flags.carry = '';
      }
      flags[`t_${id}`] = true;
      helpers.emitFx('weld', at);
      return true;
    }
    if (t.kind === 'take') {
      flags[`t_${id}`] = true;
      flags[`c_${t.item}`] = num(flags[`c_${t.item}`]) + 1;
      flags.carrier = player.id;
      flags.carry = t.item as CarryId;
      helpers.emitFx('pickup', at);
      return true;
    }
    if (t.kind === 'search') {
      flags[`t_${id}`] = true;
      if (String(flags.hidden).split(',').includes(id)) {
        flags.found = num(flags.found) + 1;
        helpers.emitFx('puzzle_ok', at);
      } else {
        helpers.emitFx('pickup', at);
        helpers.broadcastRadio(player.name, EMPTY[Math.floor(Math.random() * EMPTY.length)]);
      }
      return true;
    }
    if (t.kind === 'puzzle') {
      const right = t.puzzle === 'kode' ? String(value) === String(flags.code) : value === 'SOLVED';
      if (t.puzzle && right) {
        flags[`t_${id}`] = true;
        helpers.emitFx('puzzle_ok', at);
        if (t.item) {
          flags.carrier = player.id;
          flags.carry = t.item;
        }
      } else if (t.puzzle) {
        helpers.damagePlayer(player.id, 6, 4, 8);
        helpers.broadcastRadio('Visor', 'Salah. Panelnya menyetrum.', true);
      }
      return true;
    }
    flags[`t_${id}`] = true;
    helpers.emitFx(t.prop === 'note' ? 'pickup' : 'weld', at);
    if (t.text) helpers.broadcastRadio(player.name, t.text);
    else if (t.prop === 'note') {
      const notes = m.tasks.filter((o) => o.prop === 'note');
      const k = notes.indexOf(t);
      helpers.broadcastRadio(player.name, `Angka ke-${k + 1}: ${String(flags.code)[k]}`);
    }
    return true;
  }

  /** Digits already read, for the keypad. */
  static knownCode(chapter: Chapter, flags: Flags): string {
    const m = chapter.missions[num(flags.mi)];
    const notes = m?.tasks.filter((o) => o.prop === 'note') ?? [];
    return notes.map((n, i) => (flags[`t_${n.id}`] ? String(flags.code)[i] : '_')).join('');
  }
}

const EMPTY = ['Kosong. Cuma debu.', 'Tidak ada di sini.', 'Bukan ini. Lanjut.', 'Sudah dijarah duluan.', 'Nihil. Coba yang lain.'];

function reachMarker(r: number): THREE.Object3D {
  const g = new THREE.Group();
  const mat = createGlowMaterial(0xffb066, 1.8, { transparent: true, opacity: 0.65, side: THREE.DoubleSide, depthWrite: false });
  for (let i = 0; i < 24; i += 2) {
    const m = new THREE.Mesh(new THREE.RingGeometry(r - 0.08, r + 0.05, 6, 1, (i / 24) * Math.PI * 2, (1.2 / 24) * Math.PI * 2).rotateX(-Math.PI / 2), mat);
    m.position.y = 0.06;
    g.add(m);
  }
  return g;
}

/** Physical stand-in for each kind of task, with a status light where it makes sense. */
function buildProp(kind: PropKind): { mesh: THREE.Object3D; light: THREE.MeshBasicMaterial | null } {
  if (kind === 'none') return { mesh: new THREE.Group(), light: null };
  if (kind === 'console') {
    const c = makeConsoleProp(0xffb347);
    return { mesh: c.group, light: c.screenMat };
  }
  if (kind === 'machine') {
    const c = makeCapacitorProp(0x5a2a22);
    return { mesh: c.group, light: c.bulbMat };
  }
  if (kind === 'pylon' || kind === 'seal') {
    const p = makePylonProp();
    p.group.scale.setScalar(kind === 'seal' ? 0.62 : 0.95);
    return { mesh: p.group, light: p.coreMat };
  }
  if (kind === 'note') {
    const b = new Builder();
    b.box(0.5, 1.15, 0.36, MAT.darkWood(), 0, 0.57, 0);
    const g = b.build();
    const note = makeLogTabletProp();
    note.position.y = 0.32;
    note.scale.setScalar(0.92);
    g.add(note);
    return { mesh: g, light: null };
  }
  const b = new Builder();
  const metal = MAT.metal();
  const dark = MAT.darkMetal();
  const iron = MAT.iron();
  const light = createGlowMaterial(0x5a2a22, 2.8);
  let at: [number, number, number] = [0, 1.7, 0.2];
  if (kind === 'panel') {
    b.rbox(1.0, 1.5, 0.3, 0.03, metal, 0, 1.05, 0);
    b.rbox(0.84, 1.2, 0.05, 0.02, dark, 0, 1.08, 0.16);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) b.rbox(0.16, 0.18, 0.06, 0.01, (r + c) % 3 ? iron : MAT.hazard(), -0.24 + c * 0.24, 0.66 + r * 0.26, 0.19);
    for (const s of [-1, 1]) b.box(0.08, 0.34, 0.08, iron, s * 0.4, 0.17, 0);
    at = [0, 1.86, 0.06];
  } else if (kind === 'valve') {
    b.cyl(0.16, 0.2, 1.05, dark, 0, 0.52, 0);
    b.cyl(0.24, 0.24, 0.16, metal, 0, 1.0, 0);
    b.add(new THREE.TorusGeometry(0.36, 0.045, 10, 30), createRed(), 0, 1.2, 0.05, { rx: Math.PI / 2 - 0.35 });
    for (let i = 0; i < 3; i++) b.cyl(0.022, 0.022, 0.7, createRed(), 0, 1.2, 0.05, { rx: Math.PI / 2 - 0.35, rz: (i * Math.PI) / 3 }, 8);
    b.tube([[0, 0.3, 0], [0.6, 0.28, 0.1], [1.1, 0.1, 0.3]], 0.09, dark, 14);
    at = [0, 1.36, -0.1];
  } else if (kind === 'genset') {
    b.box(2.6, 0.16, 1.3, iron, 0, 0.16, 0);
    b.rbox(1.5, 0.95, 1.0, 0.08, createYellow(), -0.4, 0.72, 0);
    b.cyl(0.36, 0.36, 0.8, dark, 0.8, 0.66, 0, { rz: Math.PI / 2 });
    b.cyl(0.06, 0.06, 0.8, iron, -0.9, 1.5, 0.2);
    b.rbox(0.5, 0.36, 0.08, 0.02, dark, -0.1, 0.9, 0.52);
    for (const x of [-1.1, 1.1]) for (const z of [-0.55, 0.55]) b.cyl(0.17, 0.17, 0.12, iron, x, 0.17, z, { rx: Math.PI / 2 });
    at = [-0.1, 1.28, 0.4];
  } else if (kind === 'radio') {
    b.box(1.2, 0.8, 0.6, MAT.wood(), 0, 0.4, 0);
    b.rbox(0.8, 0.42, 0.36, 0.03, dark, 0, 1.02, 0);
    b.cyl(0.11, 0.11, 0.04, metal, -0.2, 1.04, 0.19, { rx: Math.PI / 2 });
    b.cyl(0.009, 0.013, 1.3, metal, 0.3, 1.8, -0.1, { rz: -0.12 });
    at = [0.22, 1.12, 0.2];
  } else if (kind === 'cabinet') {
    b.rbox(0.95, 1.5, 0.5, 0.03, metal, 0, 0.75, 0);
    for (let k = 0; k < 4; k++) {
      b.rbox(0.84, 0.32, 0.04, 0.01, dark, 0, 0.22 + k * 0.36, 0.26 + (k === 2 ? 0.12 : 0));
      b.rbox(0.2, 0.03, 0.05, 0.01, metal, 0, 0.28 + k * 0.36, 0.3 + (k === 2 ? 0.12 : 0));
    }
    at = [0.34, 1.56, 0.12];
  } else if (kind === 'crate') {
    b.rbox(1.1, 0.7, 0.8, 0.03, MAT.wood(), 0, 0.35, 0);
    b.rbox(0.7, 0.5, 0.6, 0.03, MAT.darkWood(), 0.12, 0.94, 0.02, { ry: 0.35 });
    for (const x of [-0.4, 0.4]) b.box(0.09, 0.72, 0.83, MAT.darkWood(), x, 0.36, 0);
    at = [-0.36, 0.78, 0.2];
  } else {
    for (let k = 0; k < 5; k++) b.box(0.2, 0.06, 2.0, MAT.wood(), -0.3 + (k % 3) * 0.26, 0.05 + Math.floor(k / 3) * 0.07, 0, { ry: (k - 2) * 0.09 });
    b.cyl(0.1, 0.12, 1.1, MAT.wood(), 0.5, 0.55, -0.4);
    at = [0.5, 1.16, -0.4];
  }
  const g = b.build();
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10), light);
  bulb.position.set(...at);
  g.add(bulb);
  return { mesh: g, light };
}

const createRed = () => createSurfaceMaterial({ color: 0xa83a28, roughness: 0.5, metalness: 0.3 });
const createYellow = () => createSurfaceMaterial({ texture: 'metal', tile: 1.4, color: 0xd9a03a, metalness: 0.3 });
