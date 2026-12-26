import * as THREE from 'three';
import { Atmosphere, atmosUniforms } from '../render/Atmosphere';
import { Builder, rng, roughen } from '../render/Builder';
import { buildPortalRig, MAT } from '../render/Landmarks';
import { createGlowMaterial, createSurfaceMaterial } from '../render/SurfaceMaterial';
import { makeConsoleProp } from '../world/StageTypes';

export interface CutSet {
  scene: THREE.Scene;
  atmosphere: Atmosphere;
  update(timeSec: number, dt: number, alarm: boolean, power: number): void;
}

/** The bunker under Bulaksumur in 2345. Portal at the origin, crew stations around it. */
function lab(renderer: THREE.WebGLRenderer): CutSet {
  const scene = new THREE.Scene();
  const atmosphere = new Atmosphere(scene, 'basement', renderer, { hemiIntensity: 0.7, fogDensity: 0.012, fogColor: 0x1a2430, fogSun: 0x1a2430, exposure: 1.1, ash: 0 });
  const b = new Builder();
  const panel = createSurfaceMaterial({ texture: 'metal', tile: 2.6, color: 0x6a7684, metalness: 0.5 });
  const dark = MAT.darkMetal();
  const floor = createSurfaceMaterial({ texture: 'metal', tile: 3.2, color: 0x4a525c, metalness: 0.6, roughness: 0.6 });
  b.box(30, 0.2, 34, floor, 0, -0.1, 2);
  b.box(30, 0.3, 34, dark, 0, 8.4, 2);
  for (const s of [-1, 1]) {
    b.box(0.5, 8.4, 34, panel, s * 14, 4.2, 2);
    for (let z = -12; z <= 18; z += 5) {
      b.box(1.1, 8.4, 0.7, dark, s * 13.4, 4.2, z);
      b.limb([s * 13.2, 7.2, z], [s * 7, 8.3, z], 0.16, 0.16, dark, 8);
    }
  }
  b.box(30, 8.4, 0.5, panel, 0, 4.2, -13);
  b.box(30, 8.4, 0.5, panel, 0, 4.2, 18);
  b.box(4.4, 4.6, 0.7, MAT.hazard(), 5.4, 2.3, 17.8);
  b.box(3.6, 4, 0.8, dark, 5.4, 2, 17.7);
  for (let i = 0; i < 9; i++) b.tube([[-12 + i * 3, 8.2, -12.6], [-12 + i * 3 + 0.4, 5.5, -9], [-3 + i * 0.75, 6.6, -4], [-1.6 + i * 0.4, 6.9, 0]], 0.08, MAT.iron(), 24);
  scene.add(b.build());
  const strip = createGlowMaterial(0xbfe4ff, 2.4);
  for (const x of [-9, 9]) for (let z = -8; z <= 14; z += 5.5) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 3.2), strip);
    m.position.set(x, 8.1, z);
    scene.add(m);
  }
  const portal = buildPortalRig();
  scene.add(portal.group);
  for (const [x, z, ry, c] of [[-3.8, 1.4, 0.6, 0x8fdcf0], [5, 2.4, -0.5, 0x8fdcf0], [-6.8, 5.6, -0.9, 0xffb347], [7.6, 6, -1.2, 0x8fdcf0], [-8.6, 9, 1.2, 0xffb347]] as const) {
    const con = makeConsoleProp(c);
    con.group.position.set(x, 0, z);
    con.group.rotation.y = ry;
    scene.add(con.group);
  }
  const keyLight = new THREE.PointLight(0xa8d4ff, 60, 26, 1.5);
  keyLight.position.set(-6, 7, 8);
  const ring = new THREE.PointLight(0x6fd0e6, 50, 22, 1.5);
  ring.position.set(0, 3.6, 1.6);
  const fill = new THREE.PointLight(0xffc890, 34, 22, 1.5);
  fill.position.set(8, 5, 9);
  const red = new THREE.PointLight(0xff3a20, 0, 30, 1.4);
  red.position.set(4, 7, 12);
  scene.add(keyLight, ring, fill, red);
  return {
    scene,
    atmosphere,
    update(t, _dt, alarm, power) {
      portal.update(t, power > 40 ? 3 : 2, power);
      ring.intensity = 40 + power * 1.4 + Math.sin(t * 17) * power * 0.12;
      const beat = alarm ? 0.5 + 0.5 * Math.sin(t * 7) : 0;
      red.intensity = beat * 120;
      strip.color.setHex(alarm ? (beat > 0.5 ? 0xff5a40 : 0x3a2020) : 0xbfe4ff);
      keyLight.intensity = alarm ? 18 : 60;
    }
  };
}

/** Yogyakarta in 2345: towers under bombardment. */
function kota(renderer: THREE.WebGLRenderer): CutSet {
  const scene = new THREE.Scene();
  const atmosphere = new Atmosphere(scene, 'erupsi', renderer, { merapiAzimuth: 0.35, merapiHeight: 0.24, lava: 0.6, fogDensity: 0.0062, zenith: 0x10121e, mid: 0x3a2836, horizon: 0xc4583a, ash: 0.4, embers: 0.8, exposure: 1.12, hemiIntensity: 1.1 });
  const r = rng(2345);
  const b = new Builder();
  const steel = createSurfaceMaterial({ texture: 'metal', tile: 7, color: 0x5c6470, metalness: 0.4 });
  const conc = createSurfaceMaterial({ texture: 'concrete', tile: 9, color: 0x8a8680 });
  b.box(400, 1, 400, createSurfaceMaterial({ texture: 'ashGround', tile: 7, color: 0x8a7a72 }), 0, -0.5, 0);
  // Facades with floors of windows, a scattered few still lit
  const facade = (lit: string, dead: string, seed: number): THREE.MeshStandardMaterial => {
    const q = rng(seed);
    const mk = (paint: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture => {
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      paint(c.getContext('2d')!);
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };
    const on = Array.from({ length: 128 }, () => q() > 0.86);
    const cells = (g: CanvasRenderingContext2D, f: (i: number) => string) => {
      for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) {
        g.fillStyle = f(y * 8 + x);
        g.fillRect(x * 32 + 4, y * 16 + 4, 24, 8);
      }
    };
    const map = mk((g) => {
      g.fillStyle = '#6d6a6a';
      g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 40; i++) {
        g.fillStyle = `rgba(20,16,16,${q() * 0.3})`;
        g.fillRect(q() * 256, q() * 256, 10 + q() * 60, 256 * q());
      }
      cells(g, (i) => (on[i] ? lit : dead));
    });
    const glow = mk((g) => {
      g.fillStyle = '#000';
      g.fillRect(0, 0, 256, 256);
      cells(g, (i) => (on[i] ? lit : '#000'));
    });
    const m = createSurfaceMaterial({ map, roughness: 0.7, weather: 0.6 });
    m.emissiveMap = glow;
    m.emissive.setHex(0xffffff);
    m.emissiveIntensity = 1.8;
    m.userData.tile = 16;
    return m;
  };
  const faces = [facade('#ffbd7a', '#1c1f28', 3), facade('#9fdcf5', '#1a1e28', 4), facade('#ffd9a8', '#24242a', 5)];
  for (let i = 0; i < 96; i++) {
    const a = r() * Math.PI * 2;
    const d = 50 + r() * 120;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d - 26;
    if (z > -34 && Math.abs(x) < 52) continue;
    const w = 8 + r() * 10;
    const h = 16 + r() * r() * 78;
    const m = faces[Math.floor(r() * 3)];
    const ry = r() * 0.8;
    const tilt = r() > 0.84 ? (r() - 0.5) * 0.4 : 0;
    b.box(w, h, w * (0.7 + r() * 0.5), m, x, h / 2, z, { ry, rz: tilt });
    if (!tilt) {
      b.box(w * 0.66, h * 0.26, w * 0.6, m, x, h * 1.12, z, { ry });
      b.box(w * 1.06, 1.1, w * 1.1, steel, x, h, z, { ry });
      if (r() > 0.4) b.cyl(0.12, 0.3, 12, steel, x, h * 1.25 + 5, z, {}, 6);
    } else b.add(roughen(new THREE.DodecahedronGeometry(w * 0.7, 1), 0.2, i), conc, x + 5, 1, z + 4);
  }
  for (let i = 0; i < 150; i++) b.add(roughen(new THREE.DodecahedronGeometry(0.4 + r() * 2.2, 1), 0.2, i), conc, (r() - 0.5) * 90, 0.2, (r() - 0.5) * 80 + 10, { ry: r() * 6 });
  // Bunker mouth
  b.box(12, 1, 12, conc, 0, 0.2, 4);
  b.box(8, 4.5, 6, conc, 0, 2.2, 3);
  b.box(4, 3.4, 0.6, MAT.hazard(), 0, 1.7, 6.2);
  for (const s of [-1, 1]) b.box(1.4, 6.5, 8, steel, s * 5, 3, 3.6, { rz: -s * 0.24 });
  scene.add(b.build());
  const bunkerLamp = new THREE.PointLight(0xffa050, 60, 24, 1.5);
  bunkerLamp.position.set(0, 4.6, 9);
  scene.add(bunkerLamp);

  const beamMat = createGlowMaterial(0xff6a4a, 5, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const beamMat2 = createGlowMaterial(0x7fc8ff, 5, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const beams = Array.from({ length: 9 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1, 6), i % 2 ? beamMat : beamMat2);
    m.userData.t = r() * 2;
    scene.add(m);
    return m;
  });
  const blastMat = () => createGlowMaterial(0xffa050, 6, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const blasts = Array.from({ length: 6 }, () => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), blastMat());
    m.userData.t = r() * 3;
    scene.add(m);
    return m;
  });
  const flash = new THREE.PointLight(0xff8a50, 0, 160, 1.1);
  scene.add(flash);
  const up = new THREE.Vector3(0, 1, 0);
  return {
    scene,
    atmosphere,
    update(_t, dt) {
      for (const m of beams) {
        m.userData.t -= dt;
        if (m.userData.t < 0) {
          m.userData.t = 0.5 + r() * 1.4;
          const from = new THREE.Vector3((r() - 0.5) * 190, 24 + r() * 60, -60 - r() * 70);
          const to = new THREE.Vector3((r() - 0.5) * 190, r() * 26, -40 - r() * 80);
          const d = to.clone().sub(from);
          m.position.copy(from).addScaledVector(d, 0.5);
          m.scale.set(1, d.length(), 1);
          m.quaternion.setFromUnitVectors(up, d.normalize());
        }
        m.visible = m.userData.t > 0.32 && m.userData.t < 0.5;
      }
      for (const m of blasts) {
        m.userData.t -= dt;
        if (m.userData.t < 0) {
          m.userData.t = 1.4 + r() * 2.4;
          m.position.set((r() - 0.5) * 170, 3 + r() * 24, -34 - r() * 80);
          m.userData.s = 3 + r() * 8;
          flash.position.copy(m.position);
          flash.intensity = 900;
        }
        const k = Math.max(0, 1 - (m.userData.t % 10) / 1.2);
        m.visible = m.userData.t < 1.2;
        m.scale.setScalar(Math.max(0.01, m.userData.s * (1 - (1 - k) * 0.7) * (1 - k * 0.2)));
        (m.material as THREE.MeshBasicMaterial).opacity = Math.max(0, m.userData.t / 1.2);
      }
      flash.intensity *= Math.exp(-dt * 5);
    }
  };
}

/** Inside the jump. */
function tunnel(renderer: THREE.WebGLRenderer): CutSet {
  const scene = new THREE.Scene();
  const atmosphere = new Atmosphere(scene, 'basement', renderer, { fogDensity: 0.004, fogColor: 0x0a1626, exposure: 1.1, hemiIntensity: 1.6, ash: 0 });
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: atmosUniforms.uTime },
    vertexShader: `varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      varying vec3 vP; uniform float uTime;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
      void main() {
        float a = atan(vP.y, vP.x);
        float z = vP.z * 0.05 + uTime * 1.5;
        vec2 q = vec2(cos(a), sin(a)) * 2.2;
        float n = noise(q * 1.3 + vec2(z, z * 0.7)) * 0.6 + noise(q * 3.4 - vec2(z * 2.0, z)) * 0.4;
        float streak = pow(max(noise(vec2(a * 9.0, z * 0.6)), 0.0), 7.0) * 5.0;
        vec3 c = mix(vec3(0.02, 0.06, 0.16), vec3(0.16, 0.62, 0.85), smoothstep(0.35, 0.8, n));
        c = mix(c, vec3(1.0, 0.45, 0.16), smoothstep(0.62, 0.86, noise(q * 0.9 - z * 0.4)) * 0.7);
        gl_FragColor = vec4(c * (0.3 + n * 0.6) + min(streak, 1.4) * vec3(0.3, 0.42, 0.46), 1.0);
      }`,
    side: THREE.BackSide
  });
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 260, 48, 1, true).rotateX(Math.PI / 2), mat);
  tube.position.z = -90;
  scene.add(tube);
  const end = new THREE.Mesh(new THREE.CircleGeometry(2.6, 40), createGlowMaterial(0xe8fbff, 2.2));
  end.position.z = -200;
  scene.add(end);
  const l1 = new THREE.PointLight(0x8fe0ff, 70, 40, 1.4);
  const l2 = new THREE.PointLight(0xff8a40, 50, 40, 1.4);
  scene.add(l1, l2);
  const b = new Builder();
  const r = rng(5);
  for (let i = 0; i < 26; i++) b.add(roughen(new THREE.BoxGeometry(0.4 + r(), 0.2 + r() * 0.5, 0.3 + r() * 0.8), 0.1, i), MAT.metal(), (r() - 0.5) * 10, (r() - 0.5) * 9, -6 - r() * 40, { rx: r() * 6, ry: r() * 6 });
  const debris = b.build();
  scene.add(debris);
  return {
    scene,
    atmosphere,
    update(t) {
      l1.position.set(Math.cos(t * 2) * 5, Math.sin(t * 2) * 5, -10);
      l2.position.set(Math.cos(t * 2.6 + 3) * 5, Math.sin(t * 2.6 + 3) * 5, -14);
      debris.rotation.z = t * 0.3;
    }
  };
}

export const buildSet = (id: 'lab' | 'kota' | 'tunnel', renderer: THREE.WebGLRenderer): CutSet => (id === 'lab' ? lab(renderer) : id === 'kota' ? kota(renderer) : tunnel(renderer));
