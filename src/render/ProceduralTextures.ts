import * as THREE from 'three';

export type TextureName =
  | 'concrete'
  | 'balairungMarble'
  | 'jogloTile'
  | 'rustyMetal'
  | 'bioMoss'
  | 'asphalt'
  | 'tuguWhiteGold'
  | 'labTile'
  | 'woodPlank'
  | 'hazardStripe';

const cache = new Map<string, THREE.CanvasTexture>();

function hashNoise(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

export function getProceduralTexture(name: TextureName, repeatX = 1, repeatY = 1): THREE.CanvasTexture {
  const key = `${name}:${repeatX}:${repeatY}`;
  if (cache.has(key)) return cache.get(key)!;

  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(64, 64);
  const d = img.data;

  for (let y = 0; y < 64; y++) {
    for (let x = 0; x < 64; x++) {
      const i = (y * 64 + x) * 4;
      const n = hashNoise(x, y, 11);
      let r = 90, g = 90, b = 95;

      switch (name) {
        case 'concrete': {
          const v = 68 + Math.floor(n * 30);
          const crack = Math.abs((x + Math.floor(Math.sin(y * 0.35) * 4)) - 31) < 1 && y > 12 && y < 54;
          r = crack ? 28 : v;
          g = crack ? 28 : v - 2;
          b = crack ? 32 : v + 3;
          break;
        }
        case 'balairungMarble': {
          const v = 152 + Math.floor(n * 26);
          const groove = x % 8 === 0;
          const batikBand = y > 54 && ((x + y) % 4 < 2);
          r = batikBand ? 120 : groove ? 95 : v;
          g = batikBand ? 105 : groove ? 98 : v - 4;
          b = batikBand ? 68 : groove ? 92 : v - 10;
          break;
        }
        case 'jogloTile': {
          const tileX = x % 8 === 0;
          const tileY = y % 6 === 0;
          const base = 76 + Math.floor(n * 22);
          r = tileX || tileY ? 38 : base + 24;
          g = tileX || tileY ? 28 : base - 4;
          b = tileX || tileY ? 26 : base - 12;
          break;
        }
        case 'rustyMetal': {
          const grate = (x % 8 < 2) || (y % 8 < 2);
          const rust = hashNoise(Math.floor(x / 3), Math.floor(y / 3), 55) > 0.62;
          r = grate ? 55 : rust ? 122 : 34;
          g = grate ? 58 : rust ? 62 : 38;
          b = grate ? 64 : rust ? 36 : 44;
          break;
        }
        case 'bioMoss': {
          const spore = hashNoise(x, y, 99) > 0.965;
          r = spore ? 45 : 22 + Math.floor(n * 18);
          g = spore ? 245 : 46 + Math.floor(n * 34);
          b = spore ? 215 : 34 + Math.floor(n * 22);
          break;
        }
        case 'asphalt': {
          const v = 36 + Math.floor(n * 20);
          const dash = x >= 29 && x <= 34 && y % 32 < 18;
          r = dash ? 175 : v;
          g = dash ? 145 : v;
          b = dash ? 42 : v + 4;
          break;
        }
        case 'tuguWhiteGold': {
          const goldTrim = y < 6 || y > 57 || (y >= 28 && y <= 35 && (x + y) % 6 < 3);
          const v = 188 + Math.floor(n * 22);
          r = goldTrim ? 208 : v;
          g = goldTrim ? 168 : v - 4;
          b = goldTrim ? 58 : v - 14;
          break;
        }
        case 'labTile': {
          const border = x % 16 === 0 || y % 16 === 0;
          const v = 72 + Math.floor(n * 16);
          r = border ? 32 : v - 6;
          g = border ? 38 : v + 2;
          b = border ? 44 : v + 10;
          break;
        }
        case 'woodPlank': {
          const gap = y % 12 === 0;
          const grain = Math.floor(hashNoise(Math.floor(x / 4), y, 31) * 24);
          r = gap ? 24 : 88 + grain;
          g = gap ? 18 : 60 + Math.floor(grain * 0.7);
          b = gap ? 14 : 38;
          break;
        }
        case 'hazardStripe': {
          const yellow = ((x + y) % 16) < 8;
          r = yellow ? 210 : 28;
          g = yellow ? 158 : 28;
          b = yellow ? 24 : 32;
          break;
        }
      }

      d[i] = r;
      d[i + 1] = g;
      d[i + 2] = b;
      d[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;

  cache.set(key, tex);
  return tex;
}

export function makeSignTexture(title: string, subtitle = '', bg = '#152230', fg = '#e8f4f8'): THREE.CanvasTexture {
  const key = `sign:${title}:${subtitle}:${bg}:${fg}`;
  if (cache.has(key)) return cache.get(key)!;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 96);

  ctx.strokeStyle = '#c8a248';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 88);

  // Dirty volcanic ash speckles
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  for (let i = 0; i < 90; i++) {
    ctx.fillRect((i * 73) % 250, (i * 41) % 90, 4, 4);
  }

  ctx.fillStyle = fg;
  ctx.font = 'bold 20px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(title, 128, subtitle ? 42 : 54);

  if (subtitle) {
    ctx.fillStyle = '#eab308';
    ctx.font = '14px Consolas, monospace';
    ctx.fillText(subtitle, 128, 68);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  cache.set(key, tex);
  return tex;
}
