import type { ScientistRole } from '../net/protocol';
import type { PuzzleId } from '../world/Missions';

export interface PuzzleCtx {
  role: ScientistRole;
  /** Digits found so far, underscores for the rest. */
  known: string;
  solve: (value: string) => void;
  fail: () => void;
  gong: (note: number) => void;
  tick: () => void;
}

export const PUZZLE_TITLE: Record<PuzzleId, [string, string]> = {
  sirkuit: ['Jalur listrik', 'Putar potongan kabel sampai semua lampu di kanan menyala'],
  frekuensi: ['Samakan gelombang', 'Geser sampai gelombangmu menempel pada sinyal asing'],
  gamelan: ['Ulangi gending', 'Dengarkan nadanya, lalu mainkan dengan urutan yang sama'],
  kode: ['Kunci sandi', 'Masukkan empat angka'],
  reagen: ['Meja sintesis', 'Campur tiga reagen sesuai papan tulis di luar rumah kaca']
};

/** Builds a puzzle into `host` and returns its clean-up. */
export function mountPuzzle(host: HTMLElement, id: PuzzleId, level: number, ctx: PuzzleCtx): () => void {
  if (id === 'sirkuit') return circuit(host, level, ctx);
  if (id === 'frekuensi') return frequency(host, level, ctx);
  if (id === 'gamelan') return gamelan(host, level, ctx);
  if (id === 'kode') return keypad(host, ctx);
  return reagents(host, ctx);
}

// N E S W
const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];

function circuit(host: HTMLElement, level: number, ctx: PuzzleCtx): () => void {
  // An engineer gets a smaller board
  const n = Math.max(4, 3 + level + (ctx.role === 'engineer' ? 0 : 1));
  const tiles = new Uint8Array(n * n);
  const seen = new Set<number>([0]);
  const stack = [0];
  while (stack.length) {
    const c = stack[stack.length - 1];
    const x = c % n;
    const y = Math.floor(c / n);
    const next = [0, 1, 2, 3].filter((d) => {
      const nx = x + DX[d];
      const ny = y + DY[d];
      return nx >= 0 && ny >= 0 && nx < n && ny < n && !seen.has(ny * n + nx);
    });
    if (!next.length) {
      stack.pop();
      continue;
    }
    const d = next[Math.floor(Math.random() * next.length)];
    const k = (y + DY[d]) * n + x + DX[d];
    tiles[c] |= 1 << d;
    tiles[k] |= 1 << ((d + 2) % 4);
    seen.add(k);
    stack.push(k);
  }
  const src = Math.floor(n / 2);
  const sinks = level === 1 ? [Math.floor(n / 2)] : level === 2 ? [0, n - 1] : [0, Math.floor(n / 2), n - 1];
  tiles[src * n] |= 8;
  for (const s of sinks) tiles[s * n + n - 1] |= 2;
  const rot = (v: number) => ((v << 1) | (v >> 3)) & 15;
  for (let i = 0; i < tiles.length; i++) for (let k = Math.floor(Math.random() * 4); k > 0; k--) tiles[i] = rot(tiles[i]);

  host.innerHTML = `<div class="circuit" style="--n:${n}"><div class="src" style="grid-row:${src + 1}"></div><div class="board"></div><div class="sinks">${Array.from({ length: n }, (_, i) => `<i class="${sinks.includes(i) ? 'lamp' : ''}"></i>`).join('')}</div></div>`;
  const board = host.querySelector('.board')!;
  const lamps = host.querySelectorAll('.sinks i');
  const cells = Array.from(tiles, (_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Kabel ${i + 1}`);
    b.innerHTML = '<svg viewBox="0 0 40 40"></svg>';
    b.addEventListener('click', () => {
      if (done) return;
      tiles[i] = rot(tiles[i]);
      turns[i] += 90;
      ctx.tick();
      draw();
    });
    board.append(b);
    return b;
  });
  const turns = new Array(tiles.length).fill(0);
  const shapes = Array.from(tiles);
  cells.forEach((c, i) => {
    const v = shapes[i];
    const arms = [[20, 0], [40, 20], [20, 40], [0, 20]].filter((_, d) => v & (1 << d)).map(([x, y]) => `<path d="M20 20L${x} ${y}"/>`).join('');
    c.querySelector('svg')!.innerHTML = `${arms}<circle cx="20" cy="20" r="${v === 0 ? 0 : 5}"/>`;
  });
  let done = false;
  let timer = 0;
  const draw = () => {
    const live = new Set<number>();
    const q: number[] = [];
    if (tiles[src * n] & 8) {
      q.push(src * n);
      live.add(src * n);
    }
    while (q.length) {
      const c = q.pop()!;
      for (let d = 0; d < 4; d++) {
        if (!(tiles[c] & (1 << d))) continue;
        const x = (c % n) + DX[d];
        const y = Math.floor(c / n) + DY[d];
        if (x < 0 || y < 0 || x >= n || y >= n) continue;
        const k = y * n + x;
        if (tiles[k] & (1 << ((d + 2) % 4)) && !live.has(k)) {
          live.add(k);
          q.push(k);
        }
      }
    }
    cells.forEach((c, i) => {
      c.classList.toggle('live', live.has(i));
      c.style.setProperty('--r', `${turns[i]}deg`);
    });
    let lit = 0;
    for (const s of sinks) {
      const on = live.has(s * n + n - 1) && Boolean(tiles[s * n + n - 1] & 2);
      lamps[s].classList.toggle('on', on);
      if (on) lit++;
    }
    if (lit === sinks.length && !done) {
      done = true;
      timer = window.setTimeout(() => ctx.solve('SOLVED'), 700);
    }
  };
  draw();
  return () => window.clearTimeout(timer);
}

function frequency(host: HTMLElement, level: number, ctx: PuzzleCtx): () => void {
  const names = ['Frekuensi', 'Kekuatan', 'Fase', 'Harmonik'].slice(0, level >= 3 ? 4 : level === 2 ? 3 : 3);
  const goal = names.map(() => 0.15 + Math.random() * 0.7);
  const mine: number[] = names.map((_, i) => (goal[i] > 0.5 ? 0.08 : 0.92));
  host.innerHTML = `
    <canvas class="wave" width="960" height="300"></canvas>
    <div class="lockbar"><i></i></div>
    <div class="knobs">${names.map((n, i) => `<label><span>${n}</span><input type="range" min="0" max="1" step="0.004" value="${mine[i]}" data-k="${i}" /></label>`).join('')}</div>`;
  const cv = host.querySelector('canvas')!;
  const g = cv.getContext('2d')!;
  const bar = host.querySelector<HTMLElement>('.lockbar i')!;
  host.querySelectorAll<HTMLInputElement>('[data-k]').forEach((inp) => {
    const show = () => inp.style.setProperty('--fill', `${Number(inp.value) * 100}%`);
    show();
    inp.addEventListener('input', () => {
      mine[Number(inp.dataset.k)] = Number(inp.value);
      show();
    });
  });
  const f = (p: number[], x: number, t: number) => {
    const w = Math.sin(x * (2 + p[0] * 9) + (p[2] ?? 0) * 6.283 + t) * (0.25 + p[1] * 0.75);
    return p.length > 3 ? w * 0.75 + Math.sin(x * (2 + p[0] * 9) * 2.5 + t * 2) * p[3] * 0.4 : w;
  };
  let raf = 0;
  let lock = 0;
  let last = performance.now();
  let done = false;
  const tol = [0, 0.055, 0.045, 0.038][Math.min(3, level)];
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    g.clearRect(0, 0, 960, 300);
    g.lineWidth = 2;
    g.strokeStyle = 'rgba(251,241,226,0.1)';
    for (let x = 0; x <= 960; x += 60) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, 300);
      g.stroke();
    }
    const t = now / 700;
    const off = goal.map((v, i) => {
      const d = Math.abs(v - mine[i]);
      return i === 2 ? Math.min(d, 1 - d) : d;
    });
    const ok = off.every((d) => d < tol);
    for (const [p, c, w] of [[goal, 'rgba(255,176,102,0.95)', 9], [mine, ok ? '#a6e07c' : '#8fd4f0', 4]] as const) {
      g.strokeStyle = c;
      g.lineWidth = w;
      g.beginPath();
      for (let x = 0; x <= 960; x += 5) g.lineTo(x, 150 - f(p as number[], (x / 960) * 6.283, t) * 118);
      g.stroke();
    }
    lock = Math.max(0, Math.min(1, lock + (ok ? dt / 1.4 : -dt * 1.5)));
    bar.style.transform = `scaleX(${lock})`;
    if (lock >= 1 && !done) {
      done = true;
      ctx.solve('SOLVED');
    }
  };
  raf = requestAnimationFrame(loop);
  return () => cancelAnimationFrame(raf);
}

function gamelan(host: HTMLElement, level: number, ctx: PuzzleCtx): () => void {
  const keys = ['Ji', 'Ro', 'Lu', 'Mo', 'Nem'];
  const rounds = 2 + level;
  const seq: number[] = Array.from({ length: 2 + level + (ctx.role === 'archivist' ? 0 : 1) }, () => Math.floor(Math.random() * 5));
  host.innerHTML = `
    <div class="rounds">${Array.from({ length: rounds }, () => '<i></i>').join('')}</div>
    <div class="keys">${keys.map((k, i) => `<button data-n="${i}"><b>${k}</b><span>${i + 1}</span></button>`).join('')}</div>
    <div class="field-row end"><span class="meta status"></span><button class="btn replay">Dengar lagi</button></div>`;
  const btns = host.querySelectorAll<HTMLElement>('[data-n]');
  const dots = host.querySelectorAll('.rounds i');
  const status = host.querySelector('.status')!;
  let round = 0;
  let at = 0;
  let listening = false;
  const timers: number[] = [];
  const later = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
  const hit = (n: number) => {
    ctx.gong(n);
    btns[n].classList.add('hit');
    later(260, () => btns[n].classList.remove('hit'));
  };
  const play = () => {
    listening = false;
    at = 0;
    status.textContent = 'Dengarkan';
    seq.forEach((n, i) => later(500 + i * 620, () => hit(n)));
    later(500 + seq.length * 620, () => {
      listening = true;
      status.textContent = 'Giliranmu';
    });
  };
  const press = (n: number) => {
    if (!listening) return;
    hit(n);
    if (n !== seq[at]) {
      listening = false;
      status.textContent = 'Sumbang. Dengarkan lagi';
      ctx.fail();
      later(900, play);
      return;
    }
    at++;
    if (at < seq.length) return;
    dots[round].classList.add('on');
    round++;
    if (round >= rounds) {
      listening = false;
      status.textContent = 'Selaras';
      later(800, () => ctx.solve('SOLVED'));
      return;
    }
    seq.push(Math.floor(Math.random() * 5));
    listening = false;
    later(900, play);
  };
  btns.forEach((b) => b.addEventListener('click', () => press(Number(b.dataset.n))));
  host.querySelector('.replay')!.addEventListener('click', () => listening && play());
  const onKey = (e: KeyboardEvent) => {
    const n = Number(e.key) - 1;
    if (n >= 0 && n < 5) press(n);
  };
  window.addEventListener('keydown', onKey);
  play();
  return () => {
    window.removeEventListener('keydown', onKey);
    timers.forEach((t) => window.clearTimeout(t));
  };
}

function keypad(host: HTMLElement, ctx: PuzzleCtx): () => void {
  host.innerHTML = `
    <p class="known">Catatanmu: <b>${ctx.known.split('').map((c) => (c === '_' ? '?' : c)).join(' ')}</b></p>
    <output class="digits"></output>
    <div class="pad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Hapus', '0', 'Buka'].map((k) => `<button data-p="${k}" class="${k === 'Buka' ? 'go' : ''}">${k}</button>`).join('')}</div>`;
  const out = host.querySelector('output')!;
  let v = '';
  const draw = () => (out.textContent = v.padEnd(4, '·').split('').join(' '));
  const press = (k: string) => {
    ctx.tick();
    if (k === 'Hapus' || k === 'Backspace') v = v.slice(0, -1);
    else if (k === 'Buka' || k === 'Enter') {
      if (v.length === 4) ctx.solve(v);
      return;
    } else if (/^\d$/.test(k) && v.length < 4) v += k;
    draw();
  };
  host.querySelectorAll<HTMLElement>('[data-p]').forEach((b) => b.addEventListener('click', () => press(b.dataset.p!)));
  const onKey = (e: KeyboardEvent) => press(e.key);
  window.addEventListener('keydown', onKey);
  draw();
  return () => window.removeEventListener('keydown', onKey);
}

const REAGENT: Record<string, string> = { CYAN: 'Sian-Lumut', SULFUR: 'Sulfur-Merapi', VIOLET: 'Isotop-Ungu' };

function reagents(host: HTMLElement, ctx: PuzzleCtx): () => void {
  host.innerHTML = `
    ${ctx.role === 'archivist' ? '<p class="notice">Kamu ingat papannya: Sian, Sulfur, Ungu.</p>' : ''}
    <ol class="slots"><li></li><li></li><li></li></ol>
    <div class="reagents">${Object.entries(REAGENT).map(([id, n]) => `<button class="reagent ${id.toLowerCase()}" data-rg="${id}"><i></i>${n}</button>`).join('')}</div>
    <div class="field-row end"><button class="btn quiet reset">Kosongkan</button><button class="btn primary mix">Sintesis</button></div>`;
  const slots = host.querySelectorAll<HTMLElement>('.slots li');
  const picked: string[] = [];
  const draw = () =>
    slots.forEach((li, i) => {
      li.className = picked[i]?.toLowerCase() ?? '';
      li.textContent = picked[i] ? REAGENT[picked[i]] : '';
    });
  host.querySelectorAll<HTMLElement>('[data-rg]').forEach((b) =>
    b.addEventListener('click', () => {
      ctx.tick();
      if (picked.length < 3) picked.push(b.dataset.rg!);
      draw();
    })
  );
  host.querySelector('.reset')!.addEventListener('click', () => {
    picked.length = 0;
    draw();
  });
  host.querySelector('.mix')!.addEventListener('click', () => {
    if (picked.length === 3) ctx.solve(picked.join('-') === 'CYAN-SULFUR-VIOLET' ? 'SOLVED' : 'WRONG');
  });
  return () => {};
}
