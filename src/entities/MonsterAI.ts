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
    investigateTimer: 0
  };
}

function chaseLure(m: HostMonster, to: { x: number; z: number }, speed: number, dt: number, physics: PhysicsWorld): void {
  const dx = to.x - m.x;
  const dz = to.z - m.z;
  const d = Math.hypot(dx, dz);
  if (d > 0.05) m.yaw = Math.atan2(-dx, -dz);
  if (d < 1.1) return;
  const mv = physics.resolveMove(m.x, m.z, m.x + (dx / d) * speed * dt, m.z + (dz / d) * speed * dt, m.y, 0.4);
  m.x = mv.x;
  m.z = mv.z;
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
      const wp = m.waypoints[m.wpIndex] ?? [m.x, m.z];
      const dx = wp[0] - m.x;
      const dz = wp[1] - m.z;
      const d = Math.hypot(dx, dz);
      if (d < 0.6) {
        m.wpIndex = (m.wpIndex + 1) % Math.max(1, m.waypoints.length);
      } else {
        m.yaw = Math.atan2(-dx, -dz);
        m.x += (dx / d) * 1.45 * dt;
        m.z += (dz / d) * 1.45 * dt;
      }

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
      const dx = targetPos[0] - m.x;
      const dz = targetPos[1] - m.z;
      const dist = Math.hypot(dx, dz);

      if (dist < 0.8 && m.aiState === 'PATROL') {
        m.wpIndex = (m.wpIndex + 1) % Math.max(1, m.waypoints.length);
      } else if (dist > 0.2) {
        m.yaw = Math.atan2(-dx, -dz);
        const moved = physics.resolveMove(m.x, m.z, m.x + (dx / dist) * speed * dt, m.z + (dz / dist) * speed * dt, m.y, 0.42);
        m.x = moved.x;
        m.z = moved.z;
      }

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
      let nearest: PlayerNetState | null = null;
      let bestD = Infinity;
      if (lure) {
        chaseLure(m, lure, 6.8, dt, physics);
        continue;
      }
      for (const p of activePlayers) {
        const d = Math.hypot(p.x - m.x, p.z - m.z);
        if (d < bestD) {
          bestD = d;
          nearest = p;
        }
      }

      if (nearest && bestD > 0.2) {
        const dx = nearest.x - m.x;
        const dz = nearest.z - m.z;
        m.yaw = Math.atan2(-dx, -dz);
        const speed = 6.8;
        const moved = physics.resolveMove(
          m.x,
          m.z,
          m.x + (dx / bestD) * speed * dt,
          m.z + (dz / bestD) * speed * dt,
          m.y,
          0.42
        );
        m.x = moved.x;
        m.z = moved.z;

        if (bestD < 1.45 && m.attackCooldown <= 0) {
          m.attackCooldown = 2.6;
          events.onDamagePlayer(nearest.id, 48, 8, 28);
          // Quantum blink away 9m so player has a chance to turn & lock flashlight!
          const angle = Math.random() * Math.PI * 2;
          const bx = physics.resolveMove(m.x, m.z, m.x + Math.cos(angle) * 9, m.z + Math.sin(angle) * 9, m.y, 0.42);
          m.x = bx.x;
          m.z = bx.z;
        }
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

      m.aiState = 'HUNT';
      let nearest: PlayerNetState | null = null;
      let bestD = Infinity;
      if (lure) {
        chaseLure(m, lure, beamCount > 0 ? 2.1 : 5.1, dt, physics);
        continue;
      }
      for (const p of activePlayers) {
        const d = Math.hypot(p.x - m.x, p.z - m.z);
        if (d < bestD) {
          bestD = d;
          nearest = p;
        }
      }

      if (nearest && bestD > 0.2) {
        const dx = nearest.x - m.x;
        const dz = nearest.z - m.z;
        m.yaw = Math.atan2(-dx, -dz);
        const speed = beamCount > 0 ? 2.1 : 5.1;
        const moved = physics.resolveMove(m.x, m.z, m.x + (dx / bestD) * speed * dt, m.z + (dz / bestD) * speed * dt, m.y, 0.35);
        m.x = moved.x;
        m.z = moved.z;

        if (bestD < 1.35 && m.attackCooldown <= 0) {
          m.attackCooldown = 1.9;
          events.onDamagePlayer(nearest.id, 22, 4, 12);
        }
      }
    }
  }
}
