import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { Atmosphere, Mood, MOODS } from './Atmosphere';

export type GraphicsQuality = 'auto' | 'high' | 'light';

/** Render scale (multiplier on CSS pixels) for each step the automatic mode can fall back to. */
const AUTO_STEPS = [1.5, 1.25, 1, 0.8, 0.62, 0.5];

const FINAL_SHADER = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uInstability: { value: 0 },
    uDamage: { value: 0 },
    uScan: { value: 0 },
    uExposure: { value: 1 },
    uShadowTint: { value: new THREE.Color() },
    uHighlightTint: { value: new THREE.Color() },
    uSaturation: { value: 1 },
    uSunScreen: { value: new THREE.Vector3(0.5, 0.5, 0) },
    uAspect: { value: 16 / 9 }
  },
  vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime, uInstability, uDamage, uScan, uExposure, uSaturation, uAspect;
    uniform vec3 uShadowTint, uHighlightTint, uSunScreen;
    varying vec2 vUv;

    float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }

    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;

      // Time-slip: the picture breathes and smears instead of tearing into blocks
      if (uInstability > 0.01) {
        float r = length(c);
        uv += c * sin(r * 16.0 - uTime * 3.2) * 0.012 * uInstability;
        uv.x += sin(uv.y * 9.0 + uTime * 1.7) * 0.005 * uInstability;
      }

      float ca = (0.0006 + 0.006 * uInstability + 0.006 * uDamage) * dot(c, c) * 4.0;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + c * ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - c * ca).b;

      // Light shafts from the low sun
      if (uSunScreen.z > 0.01) {
        vec2 stepv = (uSunScreen.xy - uv) / 18.0 * 0.72;
        vec2 p = uv + stepv * hash(gl_FragCoord.xy);
        float decay = 1.0;
        vec3 shaft = vec3(0.0);
        for (int i = 0; i < 18; i++) {
          p += stepv;
          vec3 s = texture2D(tDiffuse, clamp(p, 0.001, 0.999)).rgb;
          shaft += min(max(s - 1.15, 0.0), vec3(1.6)) * decay;
          decay *= 0.93;
        }
        col += shaft * 0.045 * uSunScreen.z;
      }

      if (uScan > 0.01) {
        float d = length(vec2(c.x * uAspect, c.y));
        float ring = abs(d - (1.0 - uScan) * 1.2);
        col += vec3(0.35, 0.75, 0.8) * smoothstep(0.09, 0.0, ring) * uScan * 0.55;
      }

      col *= uExposure;
      col = aces(col);

      // Split-tone grade
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSaturation);
      col += uShadowTint * 0.085 * (1.0 - smoothstep(0.0, 0.42, l));
      col *= mix(vec3(1.0), uHighlightTint * 1.06, smoothstep(0.35, 0.95, l) * 0.55);

      float v = length(c * vec2(1.0, 0.86));
      col *= 1.0 - 0.42 * smoothstep(0.38, 0.86, v);
      col = mix(col, vec3(0.5, 0.05, 0.04) * (0.4 + l), uDamage * smoothstep(0.12, 0.7, v) * 0.95);
      col = mix(col, vec3(l), uInstability * 0.45);

      col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
      col += (hash(gl_FragCoord.xy + floor(fract(uTime) * 24.0) * 37.0) - 0.5) * 0.026;
      gl_FragColor = vec4(col, 1.0);
    }
  `
};

/**
 * Drops NaN and infinite pixels before bloom. The blur would otherwise smear a single bad pixel
 * across most of the screen as a solid black rectangle.
 */
const SANITIZE_SHADER = {
  uniforms: { tDiffuse: { value: null as THREE.Texture | null } },
  vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    bool bad(vec3 c) { return any(isnan(c)) || any(isinf(c)); }
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      if (bad(c)) {
        // Borrow a healthy neighbour so the repair is invisible
        vec2 px = 2.0 / vec2(textureSize(tDiffuse, 0));
        c = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb;
        if (bad(c)) c = texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb;
        if (bad(c)) c = texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb;
        if (bad(c)) c = vec3(0.0);
      }
      gl_FragColor = vec4(clamp(c, 0.0, 200.0), 1.0);
    }
  `
};

export class CinematicRenderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly camera: THREE.PerspectiveCamera;
  private composer: EffectComposer;
  private scenePass: RenderPass;
  private bloom: UnrealBloomPass;
  private final: ShaderPass;
  private atmosphere: Atmosphere | null = null;
  private quality: GraphicsQuality = 'auto';
  private autoStep = 1;
  private frameAvg = 16;
  private sampleTime = 0;
  private lastFrame = 0;
  private frame = 0;
  private lastScene: THREE.Scene | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.NoToneMapping;

    this.camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.08, 420);
    const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(this.renderer, target);
    this.scenePass = new RenderPass(new THREE.Scene(), this.camera);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.42, 0.72, 1.05);
    this.final = new ShaderPass(FINAL_SHADER);
    this.composer.addPass(this.scenePass);
    this.composer.addPass(new ShaderPass(SANITIZE_SHADER));
    this.composer.addPass(this.bloom);
    this.composer.addPass(this.final);

    window.addEventListener('resize', () => this.applySize());
    this.applySize();
  }

  setFov(fov: number): void {
    this.camera.fov = fov;
    this.camera.updateProjectionMatrix();
  }

  setQuality(q: GraphicsQuality): void {
    this.quality = q;
    const samples = q === 'light' ? 0 : 4;
    for (const t of [this.composer.renderTarget1, this.composer.renderTarget2]) {
      if (t.samples !== samples) {
        t.samples = samples;
        t.dispose();
      }
    }
    this.applySize();
  }

  setAtmosphere(a: Atmosphere): void {
    this.atmosphere = a;
  }

  private renderScale(): number {
    const dpr = window.devicePixelRatio || 1;
    if (this.quality === 'high') return Math.min(2, Math.max(1, dpr));
    if (this.quality === 'light') return 0.7;
    return Math.min(AUTO_STEPS[this.autoStep], Math.max(1, dpr));
  }

  private applySize(): void {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const s = this.renderScale();
    this.renderer.setPixelRatio(s);
    this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(s);
    this.composer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  /** Steps the internal resolution down when the machine cannot hold a comfortable frame rate. */
  private tuneAuto(now: number): void {
    const ft = now - this.lastFrame;
    this.lastFrame = now;
    if (this.quality !== 'auto' || ft > 400 || ft <= 0) return;
    this.frameAvg += (ft - this.frameAvg) * 0.05;
    this.sampleTime += ft;
    if (this.sampleTime < 2500) return;
    this.sampleTime = 0;
    if (this.frameAvg > 25 && this.autoStep < AUTO_STEPS.length - 1) {
      this.autoStep++;
      this.applySize();
    }
  }

  render(scene: THREE.Scene, timeSec: number, instability: number, damage: number, scan: number): void {
    this.tuneAuto(performance.now());
    const mood: Mood = this.atmosphere?.mood ?? MOODS.senja;
    const u = this.final.uniforms;
    u.uTime.value = timeSec % 1000;
    u.uInstability.value = THREE.MathUtils.clamp(instability, 0, 1);
    u.uDamage.value = THREE.MathUtils.clamp(damage, 0, 1);
    u.uScan.value = THREE.MathUtils.clamp(scan, 0, 1);
    u.uExposure.value = mood.exposure;
    u.uSaturation.value = mood.saturation;
    u.uShadowTint.value.setHex(mood.shadowTint);
    u.uHighlightTint.value.setHex(mood.highlightTint, THREE.LinearSRGBColorSpace);
    u.uAspect.value = this.camera.aspect;

    this.camera.updateMatrixWorld();
    const sun = u.uSunScreen.value as THREE.Vector3;
    sun.z = 0;
    if (mood.godrays > 0 && this.quality !== 'light') {
      const dir = new THREE.Vector3(...mood.sunDir).normalize();
      const facing = dir.dot(this.camera.getWorldDirection(new THREE.Vector3()));
      if (facing > 0.1) {
        const p = dir.multiplyScalar(100).add(this.camera.position).project(this.camera);
        sun.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5, mood.godrays * THREE.MathUtils.smoothstep(facing, 0.1, 0.6));
      }
    }

    // The sun barely moves: refreshing its shadow map every few frames halves the geometry work
    const sunLight = this.atmosphere?.sun;
    if (sunLight) {
      sunLight.shadow.autoUpdate = false;
      if (scene !== this.lastScene || this.frame % (this.quality === 'high' ? 1 : this.quality === 'light' ? 4 : 2) === 0) sunLight.shadow.needsUpdate = true;
    }
    this.frame++;
    this.lastScene = scene;
    this.scenePass.scene = scene;
    this.composer.render();
  }

  /** Like projectToScreen, but keeps points outside the view pinned to the screen edge. */
  projectToEdge(worldPos: THREE.Vector3, margin: number): { x: number; y: number; off: boolean; angle: number } {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const local = worldPos.clone().applyMatrix4(this.camera.matrixWorldInverse);
    const v = worldPos.clone().project(this.camera);
    const behind = local.z > -0.1;
    const x = (v.x * 0.5 + 0.5) * w;
    const y = (-v.y * 0.5 + 0.5) * h;
    if (!behind && x > margin && x < w - margin && y > margin && y < h * 0.96) return { x, y, off: false, angle: 0 };
    // Direction on screen from the centre; points behind go to the lower edge
    const dx = behind ? local.x : x - w / 2;
    const dy = behind ? Math.max(Math.abs(local.x) * 0.35, Math.abs(local.z) * 0.6) : y - h / 2;
    const k = Math.min((w / 2 - margin) / Math.max(1e-3, Math.abs(dx)), (h * (dy > 0 ? 0.2 : 0.4)) / Math.max(1e-3, Math.abs(dy)));
    return { x: w / 2 + dx * k, y: h / 2 + dy * k, off: true, angle: Math.atan2(dy, dx) };
  }

  projectToScreen(worldPos: THREE.Vector3): { x: number; y: number; visible: boolean } {
    const v = worldPos.clone().project(this.camera);
    return {
      x: (v.x * 0.5 + 0.5) * window.innerWidth,
      y: (-v.y * 0.5 + 0.5) * window.innerHeight,
      visible: v.z >= -1 && v.z <= 1
    };
  }
}
