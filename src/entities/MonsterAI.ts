import { PhysicsWorld } from '../core/PhysicsAABB';
import { DecoyBeaconState, MonsterKind, MonsterNetState, PlayerNetState } from '../net/protocol';

export interface HostMonster extends MonsterNetState {
  waypoints: [number, number][];
  wpIndex: number;
  exposureSec: number;
  attackCooldown: number;
  mimicCooldown: number;
  investigateTarget: [number, number] | null;
  investigateTimer: number;
  path: [number, number][];
  pathAge: number;
}

export interface MonsterSimEvents {
  onDamagePlayer: (playerId: string, hpLoss: number, batteryLoss: number, stabilityLoss: number) => void;
  onFx: (fx: 'shriek' | 'stalker_lock', pos: [number, number, number]) => void;
  onMimicRadio: (fakeSender: string, text: string) => void;
}

const MIMIC_LINES = [
  'S-sini... aku nemu baterai cadangan di balik kabut...',
  'Tolong ke posisiku sebentar, pintunya macet...',
  'Matikan sentermu dan jalan kemari sendiri...',
  'Kalian di mana? Sinyalku dingin sekali di sini...'
];

export function createHostMonster(
  id: string,
  type: MonsterKind,
  waypoints: [number, number][]
): HostMonster {
  const [sx, sz] = waypoints[0] ?? [0, 0];
  return {
    id,
    type,
    x: sx,
    y: 0,
    z: sz,
    yaw: 0,
    aiState: type === 'echo' ? 'LOOPING' : type === 'stalker' ? 'UNOBSERVED_SPRINT' : 'PATROL',
    stunTimer: 0,
    waypoints,
    wpIndex: 0,
    exposureSec: 0,
    attackCooldown: 0,
    mimicCooldown: 14 + Math.random() * 10,
    investigateTarget: null,
    investigateTimer: 0,
    path: [],
    pathAge: 99
  };
}

/**
 * Walks toward a point. Straight when the way is clear, otherwise along a route that is refreshed
 * about once a second. Returns the remaining straight-line distance.
 */
function walkTo(m: HostMonster, tx: number, tz: number, speed: number, dt: number, physics: PhysicsWorld, radius = 0.4): number {
  const dist = Math.hypot(tx - m.x, tz - m.z);
  if (dist < 0.15) return dist;
  let gx = tx;
  let gz = tz;
  m.pathAge += dt;
  const clear = dist < 40 && physics.hasLineOfSight(m.x, m.y + 0.5, m.z, tx, m.y + 0.5, tz);
  if (clear) {
    m.path = [];
  } else {
    if (m.pathAge > 1.1) {
      // Staggered, so a pack does not search in the same frame
      m.pathAge = Math.random() * 0.4;
      m.path = physics.findPath(m.x, m.z, tx, tz, 7000).slice(1);
    }
    while (m.path.length > 1 && Math.hypot(m.path[0][0] - m.x, m.path[0][1] - m.z) < 0.9) m.path.shift();
    if (m.path.length) [gx, gz] = m.path[0];
  }
  const dx = gx - m.x;
  const dz = gz - m.z;
  const d = Math.max(0.01, Math.hypot(dx, dz));
  m.yaw = Math.atan2(-dx, -dz);
  const step = Math.min(d, speed * dt);
  const mv = physics.resolveMove(m.x, m.z, m.x + (dx / d) * step, m.z + (dz / d) * step, m.y, radius);
  m.x = mv.x;
  m.z = mv.z;
  return dist;
}

/** Closest player this monster can notice. Wave monsters always know where the noise is. */
function preyFor(m: HostMonster, players: PlayerNetState[], range: number): PlayerNetState | null {
  let best: PlayerNetState | null = null;
  let bestD = m.id.startsWith('w') ? Infinity : range;
  for (const p of players) {
    const d = Math.hypot(p.x - m.x, p.z - m.z);
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  return best;
}

function patrol(m: HostMonster, speed: number, dt: number, physics: PhysicsWorld): void {
  const wp = m.waypoints[m.wpIndex] ?? [m.x, m.z];
  if (walkTo(m, wp[0], wp[1], speed, dt, physics) < 0.9) m.wpIndex = (m.wpIndex + 1) % Math.max(1, m.waypoints.length);
}

export function simulateHostMonsters(
  dt: number,
  monsters: HostMonster[],
  players: PlayerNetState[],
  decoys: DecoyBeaconState[],
  physics: PhysicsWorld,
  ambientBright: boolean,
  flares: { x: number; z: number }[],
  events: MonsterSimEvents
): void {
  const activePlayers = players.filter((p) => !p.downed && p.cloak <= 0);
  // Lighting still counts while cloaked: only the anomalies' own senses are fooled.
  const lookers = players.filter((p) => !p.downed);

  for (let i = monsters.length - 1; i >= 0; i--) {
    const m = monsters[i];
    m.y = physics.getGroundInfo(m.x, m.z).y;

    if (m.attackCooldown > 0) m.attackCooldown -= dt;
    if (m.stunTimer > 0) {
      m.stunTimer -= dt;
      m.aiState = 'STUNNED';
      continue;
    }

    // Check how many player flashlight cones hit this monster directly
    let beamCount = 0;
    let observedByQuantumRule = false;

    for (const p of lookers) {
      const dx = m.x - p.x;
      const dy = (m.y + 1.2) - (p.y + (p.crouching ? 1.0 : 1.6));
      const dz = m.z - p.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < 0.01 || dist > 25.5) continue;

      const lookX = -Math.sin(p.yaw) * Math.cos(p.pitch);
      const lookY = Math.sin(p.pitch);
      const lookZ = -Math.cos(p.yaw) * Math.cos(p.pitch);
      const dot = (dx * lookX + dy * lookY + dz * lookZ) / dist;

      if (dot > 0.71 && (p.flashlightOn || ambientBright)) {
        const hasLOS = physics.hasLineOfSight(
          p.x,
          p.y + (p.crouching ? 1.0 : 1.55),
          p.z,
          m.x,
          m.y + 1.2,
          m.z
        );
        if (hasLOS) {
          observedByQuantumRule = true;
          if (p.flashlightOn && dot > 0.86 && dist < 17) {
            beamCount++;
          }
        }
      }
    }

    for (const f of flares) {
      const d = Math.hypot(f.x - m.x, f.z - m.z);
      if (d < 6.5) observedByQuantumRule = true;
      if (d < 5) beamCount++;
    }

    // Holograms draw anything nearby that chases on sight
    const lure = decoys.find((d) => d.kind === 'holo' && Math.hypot(d.x - m.x, d.z - m.z) < 20);

    // ------------------------------------------------------------------
    // 1. TIME-ECHO (Residual human loop; explodes if touched or lit too long)
    // ------------------------------------------------------------------
    if (m.type === 'echo') {
      patrol(m, 1.45, dt, physics);

      let touchedPlayer: PlayerNetState | null = null;
      for (const p of activePlayers) {
        if (Math.hypot(p.x - m.x, p.z - m.z) < 1.45) {
          touchedPlayer = p;
          break;
        }
      }

      if (beamCount > 0) m.exposureSec += dt;
      else m.exposureSec = Math.max(0, m.exposureSec - dt * 0.8);

      m.aiState = m.exposureSec > 0.7 ? 'SHRIEK' : 'LOOPING';

      if ((touchedPlayer || m.exposureSec > 1.75) && m.attackCooldown <= 0) {
        m.attackCooldown = 4.5;
        m.exposureSec = 0;
        events.onFx('shriek', [m.x, m.y + 1.4, m.z]);

        for (const p of activePlayers) {
          if (Math.hypot(p.x - m.x, p.z - m.z) < 7.5) {
            events.onDamagePlayer(p.id, 18, 12, 24);
          }
        }
        // Alert nearby Siren to investigate shriek position
        for (const other of monsters) {
          if (other.type === 'siren') {
            other.investigateTarget = [m.x, m.z];
            other.investigateTimer = 7.0;
          }
        }
      }
      continue;
    }

    // ------------------------------------------------------------------
    // 2. SIREN LEMBAH (Blind acoustic bio-mutant + creepy radio mimicry)
    // ------------------------------------------------------------------
    if (m.type === 'siren') {
      m.mimicCooldown -= dt;
      if (m.mimicCooldown <= 0 && activePlayers.length > 0) {
        m.mimicCooldown = 19 + Math.random() * 11;
        const victim = players[Math.floor(Math.random() * players.length)];
        const line = MIMIC_LINES[Math.floor(Math.random() * MIMIC_LINES.length)];
        events.onMimicRadio(victim.name, line);
      }

      // Check Archivist Audio Decoys first!
      let targetPos: [number, number] | null = null;
      let targetPlayer: PlayerNetState | null = null;

      if (decoys.length > 0) {
        const d0 = decoys[0];
        if (Math.hypot(d0.x - m.x, d0.z - m.z) < 35) {
          targetPos = [d0.x, d0.z];
          m.aiState = 'INVESTIGATE';
        }
      }

      if (!targetPos) {
        let loudestDist = Infinity;
        for (const p of activePlayers) {
          const dist = Math.hypot(p.x - m.x, p.z - m.z);
          if (dist < Math.max(2.1, p.noiseRadius) && dist < loudestDist) {
            loudestDist = dist;
            targetPlayer = p;
          }
        }
        if (targetPlayer) {
          targetPos = [targetPlayer.x, targetPlayer.z];
          m.investigateTarget = [targetPlayer.x, targetPlayer.z];
          m.investigateTimer = 5.5;
          m.aiState = 'HUNT';
        } else if (m.investigateTarget && m.investigateTimer > 0) {
          m.investigateTimer -= dt;
          targetPos = m.investigateTarget;
          m.aiState = 'INVESTIGATE';
        } else {
          m.aiState = 'PATROL';
          targetPos = m.waypoints[m.wpIndex] ?? [m.x, m.z];
        }
      }

      const speed = m.aiState === 'HUNT' ? 4.65 : m.aiState === 'INVESTIGATE' ? 3.2 : 1.9;
      const dist = walkTo(m, targetPos[0], targetPos[1], speed, dt, physics, 0.42);
      if (dist < 0.9 && m.aiState === 'PATROL') m.wpIndex = (m.wpIndex + 1) % Math.max(1, m.waypoints.length);

      if (m.attackCooldown <= 0) {
        for (const p of activePlayers) {
          if (Math.hypot(p.x - m.x, p.z - m.z) < 1.55) {
            m.attackCooldown = 2.4;
            events.onDamagePlayer(p.id, 38, 0, 20);
            break;
          }
        }
      }
      continue;
    }

    // ------------------------------------------------------------------
    // 3. CHRONO-STALKER (Quantum Observer-Locked Statue)
    // ------------------------------------------------------------------
    if (m.type === 'stalker') {
      if (observedByQuantumRule) {
        if (m.aiState !== 'QUANTUM_LOCKED') {
          m.aiState = 'QUANTUM_LOCKED';
          events.onFx('stalker_lock', [m.x, m.y + 1.2, m.z]);
        }
        continue;
      }

      m.aiState = 'UNOBSERVED_SPRINT';
      if (lure) {
        if (Math.hypot(lure.x - m.x, lure.z - m.z) > 1.1) walkTo(m, lure.x, lure.z, 5.6, dt, physics, 0.42);
        continue;
      }
      const prey = preyFor(m, activePlayers, 36);
      if (!prey) continue;
      const near = walkTo(m, prey.x, prey.z, 5.6, dt, physics, 0.42);
      if (near < 1.45 && m.attackCooldown <= 0) {
        m.attackCooldown = 2.8;
        events.onDamagePlayer(prey.id, 40, 8, 24);
        // Quantum blink away, so the player gets a chance to turn around and lock it
        const angle = Math.random() * Math.PI * 2;
        const b = physics.resolveMove(m.x, m.z, m.x + Math.cos(angle) * 10, m.z + Math.sin(angle) * 10, m.y, 0.42);
        m.x = b.x;
        m.z = b.z;
        m.path = [];
      }
      continue;
    }

    // ------------------------------------------------------------------
    // 4. VOID HOUND (Fast storm beast; burns away under focused flashlights!)
    // ------------------------------------------------------------------
    if (m.type === 'hound') {
      if (beamCount > 0) {
        m.exposureSec += dt * beamCount;
        if (m.exposureSec >= 1.65) {
          // Vaporized by focused flashlight beams!
          monsters.splice(i, 1);
          continue;
        }
      }

      if (lure) {
        m.aiState = 'HUNT';
        if (Math.hypot(lure.x - m.x, lure.z - m.z) > 1.1) walkTo(m, lure.x, lure.z, beamCount > 0 ? 2.1 : 5.1, dt, physics, 0.35);
        continue;
      }
      const prey = preyFor(m, activePlayers, 34);
      if (!prey) {
        m.aiState = 'PATROL';
        patrol(m, 2.2, dt, physics);
        continue;
      }
      m.aiState = 'HUNT';
      const near = walkTo(m, prey.x, prey.z, beamCount > 0 ? 2.1 : 5.1, dt, physics, 0.35);
      if (near < 1.35 && m.attackCooldown <= 0) {
        m.attackCooldown = 1.9;
        events.onDamagePlayer(prey.id, 18, 4, 10);
      }
    }
  }
}
