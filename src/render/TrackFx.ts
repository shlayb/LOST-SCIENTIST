import * as THREE from 'three';
import type { ScientistRole } from '../net/protocol';
import type { TrackTarget } from '../items/Tracking';
import { atmosUniforms } from './Atmosphere';
import { createGlowMaterial } from './SurfaceMaterial';

const BEAM_GEO = new THREE.CylinderGeometry(0.32, 0.32, 46, 20, 1, true).translate(0, 23, 0);
const DASH_GEO = new THREE.BoxGeometry(0.09, 0.02, 0.5);
const MOTE_GEO = new THREE.IcosahedronGeometry(0.026, 1);
const RING_GEO = new THREE.RingGeometry(0.62, 0.7, 48).rotateX(-Math.PI / 2);
const MAX = 220;

const beamMaterial = (css: string) =>
  new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(css) }, uTime: atmosUniforms.uTime, uK: { value: 1 } },
    vertexShader: `varying vec2 vUv; varying float vF;
      void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec2 vUv; varying float vF; uniform vec3 uColor; uniform float uTime, uK;
      void main() { float p = 0.72 + 0.28 * sin(vUv.y * 90.0 - uTime * 6.0); float a = vF * vF * p * pow(max(1.0 - vUv.y, 0.0), 1.4) * uK; gl_FragColor = vec4(uColor * 1.9 * a, a); }`,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending
  });

/** The caster's own view of a tracking skill. Each profession sees the trail in its own way. */
export class TrackFx {
  readonly group = new THREE.Group();
  private beams = new Map<string, { mesh: THREE.Mesh; mat: THREE.ShaderMaterial; ring: THREE.Mesh }>();
  private dashes = new THREE.InstancedMesh(DASH_GEO, createGlowMaterial(0xffa24a, 3.2, { depthWrite: false }), MAX);
  private motes = new THREE.InstancedMesh(MOTE_GEO, createGlowMaterial(0xa8f08a, 3.4), MAX);
  private samples: THREE.Vector3[] = [];

  constructor() {
    for (const m of [this.dashes, this.motes]) {
      m.count = 0;
      m.frustumCulled = false;
      this.group.add(m);
    }
  }

  /** Resamples a route at even spacing, following the ground. */
  setPath(path: [number, number][], groundY: (x: number, z: number) => number): void {
    this.samples = [];
    if (path.length < 2) return;
    const pts = path.map(([x, z]) => new THREE.Vector3(x, 0, z));
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    const n = Math.min(MAX, Math.max(2, Math.round(curve.getLength() / 0.85)));
    for (const p of curve.getSpacedPoints(n)) this.samples.push(p.setY(groundY(p.x, p.z)));
  }

  update(role: ScientistRole | null, targets: TrackTarget[], timeSec: number, left: number): void {
    const k = Math.min(1, left / 1.5);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);

    // Dr. Aris: tachyon pillars
    const live = new Set<string>();
    if (role === 'physicist') {
      for (const t of targets) {
        live.add(t.id);
        let b = this.beams.get(t.id);
        if (!b) {
          const mat = beamMaterial(t.kind === 'mission' ? '#ffb066' : t.css);
          const mesh = new THREE.Mesh(BEAM_GEO, mat);
          mesh.renderOrder = 5;
          const ring = new THREE.Mesh(RING_GEO, createGlowMaterial(new THREE.Color(t.css).getHex(), 2.4, { transparent: true, side: THREE.DoubleSide, depthWrite: false }));
          b = { mesh, mat, ring };
          this.beams.set(t.id, b);
          this.group.add(mesh, ring);
        }
        b.mesh.position.set(t.x, t.y - 0.8, t.z);
        b.mesh.scale.x = b.mesh.scale.z = t.kind === 'mission' ? 1.5 : 0.8;
        b.mat.uniforms.uK.value = k;
        b.ring.position.set(t.x, Math.max(0.05, t.y - 1.0), t.z);
        b.ring.scale.setScalar(1 + (timeSec % 1.4));
      }
    }
    for (const [id, b] of this.beams) {
      if (live.has(id)) continue;
      this.group.remove(b.mesh, b.ring);
      b.mat.dispose();
      this.beams.delete(id);
    }

    // Ir. Maya: current running along the ground
    this.dashes.count = 0;
    if (role === 'engineer') {
      const n = this.samples.length - 1;
      for (let i = 0; i < n; i++) {
        const a = this.samples[i];
        const b = this.samples[i + 1];
        const pulse = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(i * 0.55 - timeSec * 9), 3);
        q.setFromAxisAngle(up, Math.atan2(b.x - a.x, b.z - a.z));
        const jag = Math.sin(i * 12.9 + Math.floor(timeSec * 14)) * 0.05;
        m.compose(new THREE.Vector3(a.x + jag, a.y + 0.07, a.z - jag), q, new THREE.Vector3(pulse * 1.7 * k, 1, 0.7 + pulse * 0.8));
        this.dashes.setMatrixAt(this.dashes.count++, m);
      }
      this.dashes.instanceMatrix.needsUpdate = true;
    }

    // Dr. Sari: spores drifting toward the source
    this.motes.count = 0;
    if (role === 'biochemist' && this.samples.length > 1) {
      const n = Math.min(MAX, this.samples.length * 3);
      for (let i = 0; i < n; i++) {
        const u = ((i / n + timeSec * (2.6 / this.samples.length)) % 1) * (this.samples.length - 1);
        const j = Math.floor(u);
        const p = this.samples[j].clone().lerp(this.samples[Math.min(j + 1, this.samples.length - 1)], u - j);
        const s = i * 2.399;
        p.x += Math.sin(s + timeSec * 1.7) * 0.42;
        p.y += 0.75 + Math.sin(s * 1.7 + timeSec * 2.1) * 0.4;
        p.z += Math.cos(s * 1.3 + timeSec * 1.4) * 0.42;
        const size = (0.55 + 0.6 * Math.abs(Math.sin(s + timeSec * 4))) * k;
        m.compose(p, q.identity(), new THREE.Vector3(size, size, size));
        this.motes.setMatrixAt(this.motes.count++, m);
      }
      this.motes.instanceMatrix.needsUpdate = true;
    }
  }
}
