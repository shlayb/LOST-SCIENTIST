import * as THREE from 'three';
import { Builder } from './Builder';
import { buildItemModel } from './ItemModels';
import { MAT } from './Landmarks';
import { createGhostMaterial, createGlowMaterial, createSurfaceMaterial } from './SurfaceMaterial';

/** Visual for anything placed in the world. userData.update(timeSec, secondsLeft) animates it. */
export function buildDeployVisual(kind: 'tesla' | 'flare' | 'holo' | 'petasan'): THREE.Group {
  const g = new THREE.Group();

  if (kind === 'tesla') {
    const b = new Builder();
    const copper = createSurfaceMaterial({ color: 0xc87b4a, roughness: 0.3, metalness: 0.85, weather: 0 });
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      b.limb([Math.cos(a) * 0.4, 0, Math.sin(a) * 0.4], [Math.cos(a) * 0.08, 0.55, Math.sin(a) * 0.08], 0.035, 0.03, MAT.darkMetal(), 8);
    }
    b.cyl(0.1, 0.13, 0.16, MAT.metal(), 0, 0.58, 0);
    b.cyl(0.05, 0.06, 0.6, MAT.darkMetal(), 0, 0.92, 0);
    for (let i = 0; i < 9; i++) b.add(new THREE.TorusGeometry(0.075, 0.012, 6, 22), copper, 0, 0.72 + i * 0.05, 0, { rx: Math.PI / 2 });
    g.add(b.build());
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), createGlowMaterial(0x9fd8ff, 2.6));
    orb.position.y = 1.32;
    const range = new THREE.Mesh(
      new THREE.RingGeometry(6.94, 7, 96).rotateX(-Math.PI / 2),
      createGlowMaterial(0xffa24a, 1.2, { transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false })
    );
    range.position.y = 0.05;
    const arcMat = createGlowMaterial(0xbfe6ff, 4);
    const arcs = Array.from({ length: 4 }, () => new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(21), 3)), arcMat));
    arcs.forEach((a) => {
      a.position.y = 1.32;
      a.frustumCulled = false;
    });
    g.add(orb, range, ...arcs);
    g.userData.update = (t: number, left: number) => {
      orb.scale.setScalar(1 + Math.sin(t * 21) * 0.08);
      orb.visible = left > 2 || Math.sin(t * 18) > 0;
      for (const a of arcs) {
        const p = a.geometry.attributes.position as THREE.BufferAttribute;
        const th = Math.random() * 6.28;
        const el = Math.random() * 1.4 - 0.5;
        for (let i = 0; i < 7; i++) {
          const r = 0.1 + i * 0.07;
          const j = i ? 0.05 : 0;
          p.setXYZ(i, Math.cos(th) * r + (Math.random() - 0.5) * j, el * r + (Math.random() - 0.5) * j, Math.sin(th) * r + (Math.random() - 0.5) * j);
        }
        p.needsUpdate = true;
      }
    };
  } else if (kind === 'flare') {
    const stick = buildItemModel('flare');
    stick.rotation.z = Math.PI / 2 - 0.12;
    stick.position.y = 0.03;
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), createGlowMaterial(0xff5a34, 9));
    flame.position.set(-0.14, 0.06, 0);
    const halo = new THREE.Mesh(
      new THREE.CircleGeometry(6.5, 64).rotateX(-Math.PI / 2),
      new THREE.ShaderMaterial({
        vertexShader: `varying vec2 vP; void main() { vP = position.xz / 6.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `varying vec2 vP; uniform float uK; void main() { float r = length(vP); float a = (pow(max(1.0 - r, 0.0), 1.6) * 0.75 + smoothstep(0.97, 0.985, r) * 0.35) * uK; gl_FragColor = vec4(vec3(1.0, 0.2, 0.08) * a, a); }`,
        uniforms: { uK: { value: 1 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    halo.position.y = 0.06;
    const smoke = Array.from({ length: 7 }, (_, i) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xff8a6a, transparent: true, opacity: 0.16, depthWrite: false, map: puff() }));
      s.userData.o = i / 7;
      return s;
    });
    g.add(stick, flame, halo, ...smoke);
    g.userData.update = (t: number, left: number) => {
      const k = Math.min(1, left / 3) * (0.82 + 0.18 * Math.sin(t * 31) * Math.sin(t * 17));
      flame.scale.setScalar(0.7 + k * 0.6);
      (halo.material as THREE.ShaderMaterial).uniforms.uK.value = k;
      for (const s of smoke) {
        const a = (t * 0.32 + s.userData.o) % 1;
        s.position.set(-0.14 + a * 0.5, 0.15 + a * 2.4, Math.sin(a * 6 + s.userData.o * 9) * 0.16);
        s.scale.setScalar(0.25 + a * 1.3);
        s.material.opacity = 0.24 * (1 - a) * k;
      }
    };
  } else if (kind === 'holo') {
    const m = createGhostMaterial(0xffcf6a, 1.4, 0.16);
    const b = new Builder();
    b.sphere(0.2, m, 0, 1.56, 0);
    b.lathe([[0, 0], [0.19, 0.02], [0.2, 0.12], [0.17, 0.22], [0.22, 0.42], [0.225, 0.52], [0.13, 0.62], [0, 0.64]], m, 0, 0.78, 0, { s: [1.05, 1, 0.78] });
    b.rbox(0.36, 0.5, 0.17, 0.05, m, 0, 1.12, 0.22);
    for (const s of [-1, 1]) {
      b.limb([s * 0.12, 0.84, 0], [s * 0.13, 0.04, 0], 0.1, 0.075, m);
      b.limb([s * 0.29, 1.3, 0], [s * 0.34, 0.76, -0.12], 0.085, 0.06, m);
    }
    const body = b.build(false);
    const base = new Builder().cyl(0.26, 0.3, 0.06, MAT.darkMetal(), 0, 0.03, 0).build();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.012, 8, 40).rotateX(Math.PI / 2), createGlowMaterial(0xffc861, 3));
    ring.position.y = 0.065;
    g.add(body, base, ring);
    g.userData.update = (t: number, left: number) => {
      body.position.y = 0.05 + Math.sin(t * 2) * 0.02;
      body.rotation.y = Math.sin(t * 0.9) * 0.5;
      body.visible = left > 1.5 || Math.sin(t * 30) > 0;
    };
  } else {
    const sparks = Array.from({ length: 10 }, () => new THREE.Mesh(new THREE.OctahedronGeometry(0.035, 0), createGlowMaterial(0xffb050, 6)));
    const smoke = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xcabfae, transparent: true, opacity: 0.3, depthWrite: false, map: puff() }));
    smoke.position.y = 0.5;
    smoke.scale.setScalar(1.8);
    g.add(...sparks, smoke);
    g.userData.update = (t: number, left: number) => {
      sparks.forEach((s, i) => {
        const a = (t * 3.1 + i * 0.37) % 1;
        const th = i * 2.4 + Math.floor(t * 3.1 + i * 0.37);
        s.position.set(Math.cos(th) * a * 0.8, 0.05 + a * (1 - a) * 2.2, Math.sin(th) * a * 0.8);
        s.scale.setScalar((1 - a) * Math.min(1, left / 2));
      });
      smoke.material.opacity = 0.3 * Math.min(1, left / 5);
    };
  }
  return g;
}

let puffTex: THREE.CanvasTexture | null = null;
function puff(): THREE.CanvasTexture {
  if (puffTex) return puffTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d')!;
  const r = x.createRadialGradient(32, 32, 1, 32, 32, 31);
  r.addColorStop(0, 'rgba(255,255,255,0.8)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = r;
  x.fillRect(0, 0, 64, 64);
  puffTex = new THREE.CanvasTexture(c);
  return puffTex;
}
