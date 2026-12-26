import * as THREE from 'three';

/**
 * Every outdoor stage shares one sky model (dusk gradient, ash clouds, Merapi with its plume)
 * and one fog model. Only the preset changes, so the expedition reads as a single evening:
 * golden dusk -> blue hour -> underground -> magenta night -> eruption.
 */
export type MoodId = 'senja' | 'jamBiru' | 'basement' | 'malamTugu' | 'erupsi';

export interface Mood {
  indoor: boolean;
  zenith: number;
  mid: number;
  horizon: number;
  glow: number;
  glowStrength: number;
  sunDir: [number, number, number];
  sunColor: number;
  sunIntensity: number;
  sunDisc: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  envIntensity: number;
  fogColor: number;
  fogSun: number;
  fogDensity: number;
  /** How quickly fog thins out with altitude (1/m). */
  fogHeight: number;
  stars: number;
  lava: number;
  cloudCover: number;
  /** Merapi's bearing in radians clockwise from north (-Z). */
  merapiAzimuth: number;
  merapiHeight: number;
  /** Amount of volcanic ash settled on upward-facing surfaces. */
  ash: number;
  ashTint: number;
  exposure: number;
  shadowTint: number;
  highlightTint: number;
  saturation: number;
  embers: number;
  godrays: number;
}

export const MOODS: Record<MoodId, Mood> = {
  senja: {
    indoor: false,
    zenith: 0x2b4468,
    mid: 0x8a7a94,
    horizon: 0xf0a06a,
    glow: 0xff8a3c,
    glowStrength: 1.5,
    sunDir: [-0.86, 0.2, 0.34],
    sunColor: 0xffa663,
    sunIntensity: 4.6,
    sunDisc: 1,
    hemiSky: 0x8fa3cc,
    hemiGround: 0x6b4c3a,
    hemiIntensity: 0.75,
    envIntensity: 0.6,
    fogColor: 0xb08a80,
    fogSun: 0xffa666,
    fogDensity: 0.0088,
    fogHeight: 0.045,
    stars: 0.03,
    lava: 0.7,
    cloudCover: 0.5,
    merapiAzimuth: -0.6,
    merapiHeight: 0.27,
    ash: 0.55,
    ashTint: 0x9a8f88,
    exposure: 0.92,
    shadowTint: 0x24406a,
    highlightTint: 0xffd9a8,
    saturation: 1.08,
    embers: 0,
    godrays: 0.5
  },
  jamBiru: {
    indoor: false,
    zenith: 0x14294a,
    mid: 0x3f6687,
    horizon: 0xc9a58e,
    glow: 0xff9660,
    glowStrength: 0.8,
    sunDir: [-0.8, 0.3, -0.42],
    sunColor: 0xa9c8f2,
    sunIntensity: 2.3,
    sunDisc: 0,
    hemiSky: 0x7fa8c4,
    hemiGround: 0x5a6a50,
    hemiIntensity: 1.5,
    envIntensity: 0.8,
    fogColor: 0x5a7884,
    fogSun: 0xc2ab98,
    fogDensity: 0.0165,
    fogHeight: 0.11,
    stars: 0.35,
    lava: 0.8,
    cloudCover: 0.42,
    merapiAzimuth: 0.35,
    merapiHeight: 0.26,
    ash: 0.22,
    ashTint: 0x7f8c8a,
    exposure: 0.98,
    shadowTint: 0x123a4c,
    highlightTint: 0xe6f0dc,
    saturation: 1.05,
    embers: 0,
    godrays: 0.25
  },
  basement: {
    indoor: true,
    zenith: 0x20262e,
    mid: 0x2a313a,
    horizon: 0x3a3a38,
    glow: 0xffb066,
    glowStrength: 0.2,
    sunDir: [0.2, 0.9, 0.2],
    sunColor: 0xffffff,
    sunIntensity: 0,
    sunDisc: 0,
    hemiSky: 0x7b93a8,
    hemiGround: 0x3b332a,
    hemiIntensity: 0.85,
    envIntensity: 0.55,
    fogColor: 0x161b20,
    fogSun: 0x161b20,
    fogDensity: 0.017,
    fogHeight: 0,
    stars: 0,
    lava: 0,
    cloudCover: 0,
    merapiAzimuth: 0,
    merapiHeight: 0,
    ash: 0.12,
    ashTint: 0x6f6a62,
    exposure: 1.08,
    shadowTint: 0x153040,
    highlightTint: 0xffe2b4,
    saturation: 1.0,
    embers: 0,
    godrays: 0
  },
  malamTugu: {
    indoor: false,
    zenith: 0x141d3e,
    mid: 0x4c4468,
    horizon: 0xe08878,
    glow: 0xff7a5c,
    glowStrength: 1.0,
    sunDir: [-0.72, 0.42, 0.5],
    sunColor: 0xc2c0e4,
    sunIntensity: 1.7,
    sunDisc: 0,
    hemiSky: 0x8c90ac,
    hemiGround: 0x5c4a44,
    hemiIntensity: 1.0,
    envIntensity: 0.35,
    fogColor: 0x5c4c62,
    fogSun: 0xb4766e,
    fogDensity: 0.0085,
    fogHeight: 0.05,
    stars: 1,
    lava: 1.2,
    cloudCover: 0.4,
    merapiAzimuth: 0,
    merapiHeight: 0.25,
    ash: 0.4,
    ashTint: 0x8c8090,
    exposure: 1.02,
    shadowTint: 0x1a2a4c,
    highlightTint: 0xffe0c0,
    saturation: 1.0,
    embers: 0.15,
    godrays: 0
  },
  erupsi: {
    indoor: false,
    zenith: 0x1a1016,
    mid: 0x4c2e30,
    horizon: 0xcf6a3c,
    glow: 0xff5a22,
    glowStrength: 0.95,
    sunDir: [-0.5, 0.42, -0.74],
    sunColor: 0xff9a62,
    sunIntensity: 2.6,
    sunDisc: 0,
    hemiSky: 0x98908e,
    hemiGround: 0x4e3a34,
    hemiIntensity: 0.85,
    envIntensity: 0.3,
    fogColor: 0x5c3c36,
    fogSun: 0xb0603c,
    fogDensity: 0.0105,
    fogHeight: 0.04,
    stars: 0,
    lava: 3,
    cloudCover: 0.72,
    merapiAzimuth: -0.62,
    merapiHeight: 0.33,
    ash: 0.7,
    ashTint: 0x6f625e,
    exposure: 1.0,
    shadowTint: 0x1e2c40,
    highlightTint: 0xffc890,
    saturation: 0.98,
    embers: 1,
    godrays: 0
  }
};

export const STAGE_MOOD: Record<number, MoodId> = { 1: 'senja', 2: 'jamBiru', 3: 'basement', 4: 'malamTugu', 5: 'erupsi' };

/** Shared by reference with every surface shader, so switching mood never recompiles materials. */
export const atmosUniforms = {
  uSunDir: { value: new THREE.Vector3(0, 1, 0) },
  uFogSun: { value: new THREE.Color() },
  uFogHeight: { value: 0 },
  uAsh: { value: 0 },
  uAshTint: { value: new THREE.Color() },
  uTime: { value: 0 }
};

const SKY_FRAG = /* glsl */ `
  varying vec3 vDir;
  uniform vec3 uZenith, uMid, uHorizon, uGlow, uSun, uFog;
  uniform vec3 uSunDir;
  uniform float uGlowStrength, uSunDisc, uStars, uLava, uCover, uTime, uMerapiAz, uMerapiH, uIndoor;

  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float a = 0.5, s = 0.0;
    for (int i = 0; i < 5; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; }
    return s;
  }
  float ridge(float az, float seed) { return fbm(vec2(az * 9.0 + seed, seed)) - 0.5; }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uMid, smoothstep(-0.02, 0.26, h));
    col = mix(col, uZenith, smoothstep(0.14, 0.75, h));
    if (uIndoor > 0.5) { gl_FragColor = vec4(mix(col, uGlow, 0.25 * smoothstep(0.7, 1.0, h)), 1.0); return; }

    vec2 sunFlat = normalize(uSunDir.xz);
    float toSun = max(dot(normalize(d.xz + 1e-5), sunFlat), 0.0);
    float sunAmt = max(dot(d, normalize(uSunDir)), 0.0);
    col += uGlow * uGlowStrength * (pow(toSun, 3.0) * exp(-max(h, 0.0) * 5.5) * 0.55 + pow(sunAmt, 14.0) * 0.4);

    // Stars sit behind everything else.
    vec2 sp = d.xz / (1.0 + abs(d.y)) * 190.0;
    float st = hash(floor(sp));
    float tw = 0.7 + 0.3 * sin(uTime * 2.0 + st * 90.0);
    col += vec3(0.9, 0.93, 1.0) * step(0.9935, st) * smoothstep(0.45, 0.0, length(fract(sp) - 0.5)) * tw * uStars * smoothstep(0.08, 0.4, h);

    // Sun disc
    float disc = smoothstep(0.9988, 0.9994, sunAmt);
    col += uSun * disc * 14.0 * uSunDisc + uSun * pow(sunAmt, 220.0) * 1.6 * uSunDisc;

    // Long, wind-combed ash clouds
    if (h > 0.0) {
      vec2 cp = d.xz / (h + 0.16);
      cp = mat2(0.92, 0.39, -0.39, 0.92) * cp;
      cp.x *= 0.42;
      float c = fbm(cp * 1.7 + vec2(uTime * 0.006, 0.0));
      c = smoothstep(1.0 - uCover - 0.16, 1.0 - uCover + 0.3, c + 0.1 * fbm(cp * 6.0));
      float lit = fbm(cp * 1.7 + sunFlat * 0.16 + vec2(uTime * 0.006, 0.0));
      vec3 cloudShade = mix(uMid * 0.55, uZenith * 0.8, 0.45);
      vec3 cloudLit = mix(uHorizon, uGlow, 0.45) * (0.6 + 0.9 * toSun * uGlowStrength);
      vec3 cc = mix(cloudLit, cloudShade, smoothstep(0.32, 0.68, lit));
      col = mix(col, cc, c * smoothstep(0.015, 0.16, h) * 0.85);
    }

    // ---- Gunung Merapi -------------------------------------------------
    float az = atan(d.x, -d.z) - uMerapiAz;
    az = mod(az + 3.14159265, 6.2831853) - 3.14159265;
    float a = abs(az + 0.012);
    float cone = uMerapiH * (0.86 * exp(-a * 4.1) + 0.2 * exp(-a * 1.3));
    cone = min(cone, uMerapiH * (0.965 + 0.12 * az)) + ridge(az, 3.0) * 0.022 * smoothstep(0.0, 0.25, a);
    // Merbabu, lower and hazier behind the western flank
    float b = abs(az + 0.62);
    float hills = uMerapiH * 0.42 * exp(-b * b * 7.0) + 0.022 + ridge(az, 11.0) * 0.045;

    // Plume: rises from the summit and is pushed east
    float ph = h - uMerapiH * 0.93;
    if (ph > -0.01) {
      float lean = 0.02 + ph * 0.55 + ph * ph * 1.6;
      float wide = 0.022 + ph * 0.42;
      vec2 pp = vec2((az - lean) / wide, ph);
      float body = 1.0 - smoothstep(0.35, 1.25, abs(pp.x) + (fbm(vec2(az * 13.0, h * 13.0 - uTime * 0.02)) - 0.5) * 1.3);
      float puff = fbm(vec2(az * 22.0 - uTime * 0.012, h * 22.0 - uTime * 0.035));
      body *= smoothstep(0.62, 0.05, ph) * smoothstep(-0.01, 0.01, ph);
      vec3 plume = mix(uMid * 0.42, mix(uMid, uHorizon, 0.62) * 0.92, smoothstep(0.25, 0.75, puff - pp.x * 0.22 * sign(-uSunDir.x + 0.001)));
      plume += vec3(1.0, 0.28, 0.06) * uLava * exp(-ph * 16.0) * puff * 1.3;
      col = mix(col, plume, clamp(body, 0.0, 1.0) * 0.92);
    }

    if (h < hills) col = mix(uMid * 0.75, uFog, 0.45 + 0.5 * exp(-max(h, 0.0) * 22.0));
    if (h < cone) {
      float g = fbm(vec2(az * 26.0 + h * 9.0 * sign(az), h * 5.0 + 4.0));
      float side = smoothstep(0.1, -0.12, az * sign(-uSunDir.x));
      vec3 rock = mix(uZenith * 0.55, uMid * 0.5, g);
      rock += uGlow * uGlowStrength * 0.32 * side * smoothstep(0.4, 0.75, g);
      float down = (uMerapiH - h) / uMerapiH;
      // Glowing gullies near the summit
      float gully = abs(az + 0.02 + (fbm(vec2(h * 30.0, 2.0)) - 0.5) * 0.07 * (0.3 + down) - down * 0.06);
      float flow = smoothstep(0.0045, 0.0, gully) * smoothstep(0.62, 0.05, down);
      float flow2 = smoothstep(0.0035, 0.0, abs(gully - 0.035 * (0.4 + down))) * smoothstep(0.4, 0.05, down);
      rock += vec3(1.0, 0.17, 0.025) * (flow + 0.6 * flow2 + 0.25 * exp(-down * 12.0)) * uLava * 1.7;
      col = mix(rock, uFog, 0.18 + 0.82 * exp(-max(h, 0.0) * 13.0));
    }
    col = mix(col, uFog, smoothstep(0.035, -0.03, h));
    gl_FragColor = vec4(col, 1.0);
  }
`;

const DUST_VERT = /* glsl */ `
  attribute float aSeed;
  uniform float uTime, uPx, uFall, uSize;
  uniform vec3 uBox;
  varying float vA;
  void main() {
    vec3 p = position * uBox;
    p.y -= uTime * uFall * (0.6 + aSeed * 0.8);
    p.x += sin(uTime * 0.35 + aSeed * 40.0) * 1.2 + uTime * 0.5;
    p.z += cos(uTime * 0.28 + aSeed * 70.0) * 1.2;
    p = mod(p - cameraPosition + uBox * 0.5, uBox) - uBox * 0.5 + cameraPosition;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    float dist = -mv.z;
    vA = smoothstep(uBox.x * 0.5, uBox.x * 0.25, dist) * smoothstep(0.4, 1.6, dist);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(uSize * (0.5 + aSeed) * uPx / max(dist, 0.1), 1.0, uPx * 0.012);
  }
`;

const DUST_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vA;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.1, r) * vA * uOpacity);
  }
`;

function makeDust(count: number, box: THREE.Vector3, color: THREE.Color, size: number, fall: number, opacity: number, additive: boolean): THREE.Points {
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = Math.random();
    pos[i * 3 + 1] = Math.random();
    pos[i * 3 + 2] = Math.random();
    seed[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const pts = new THREE.Points(
    geo,
    new THREE.ShaderMaterial({
      uniforms: {
        uTime: atmosUniforms.uTime,
        uPx: { value: 720 },
        uFall: { value: fall },
        uSize: { value: size },
        uBox: { value: box },
        uColor: { value: color },
        uOpacity: { value: opacity }
      },
      vertexShader: DUST_VERT,
      fragmentShader: DUST_FRAG,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
    })
  );
  pts.frustumCulled = false;
  pts.onBeforeRender = (renderer) => {
    const size2 = renderer.getDrawingBufferSize(new THREE.Vector2());
    (pts.material as THREE.ShaderMaterial).uniforms.uPx.value = size2.y;
  };
  return pts;
}

const envCache = new Map<MoodId, THREE.Texture>();
const SHADOW_HALF = 46;

export class Atmosphere {
  readonly mood: Mood;
  readonly hemi: THREE.HemisphereLight;
  readonly sun: THREE.DirectionalLight;
  private sky: THREE.Mesh;
  private skyUniforms: Record<string, THREE.IUniform>;

  constructor(scene: THREE.Scene, id: MoodId, renderer: THREE.WebGLRenderer, overrides: Partial<Mood> = {}) {
    const m: Mood = { ...MOODS[id], ...overrides };
    this.mood = m;
    const sunDir = new THREE.Vector3(...m.sunDir).normalize();
    const c = (hex: number) => ({ value: new THREE.Color(hex) });

    this.skyUniforms = {
      uZenith: c(m.zenith),
      uMid: c(m.mid),
      uHorizon: c(m.horizon),
      uGlow: c(m.glow),
      uSun: c(m.sunColor),
      uFog: c(m.fogColor),
      uSunDir: { value: sunDir },
      uGlowStrength: { value: m.glowStrength },
      uSunDisc: { value: m.sunDisc },
      uStars: { value: m.stars },
      uLava: { value: m.lava },
      uCover: { value: m.cloudCover },
      uMerapiAz: { value: m.merapiAzimuth },
      uMerapiH: { value: m.merapiHeight },
      uIndoor: { value: m.indoor ? 1 : 0 },
      uTime: atmosUniforms.uTime
    };
    this.sky = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 32),
      new THREE.ShaderMaterial({
        uniforms: this.skyUniforms,
        vertexShader: `varying vec3 vDir;
          void main() {
            vDir = position;
            vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
            gl_Position = p.xyww;
          }`,
        fragmentShader: SKY_FRAG,
        side: THREE.BackSide,
        depthWrite: false
      })
    );
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -10;

    // Image-based ambient light baked from this very sky, so shade picks up its colours.
    if (!envCache.has(id)) {
      const envScene = new THREE.Scene();
      envScene.add(this.sky);
      const pmrem = new THREE.PMREMGenerator(renderer);
      envCache.set(id, pmrem.fromScene(envScene, 0.02).texture);
      pmrem.dispose();
    }
    scene.environment = envCache.get(id)!;
    scene.environmentIntensity = m.envIntensity;
    scene.add(this.sky);
    this.sky.visible = !m.indoor;

    scene.fog = new THREE.FogExp2(m.fogColor, m.fogDensity);
    this.apply();

    this.hemi = new THREE.HemisphereLight(m.hemiSky, m.hemiGround, m.hemiIntensity);
    this.sun = new THREE.DirectionalLight(m.sunColor, m.sunIntensity);
    this.sun.visible = m.sunIntensity > 0;
    this.sun.castShadow = m.sunIntensity > 0;
    this.sun.shadow.mapSize.set(2048, 2048);
    const cam = this.sun.shadow.camera;
    cam.left = cam.bottom = -SHADOW_HALF;
    cam.right = cam.top = SHADOW_HALF;
    cam.near = 1;
    cam.far = 220;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.06;
    scene.add(this.hemi, this.sun, this.sun.target);

    if (!m.indoor) {
      scene.add(makeDust(700, new THREE.Vector3(46, 22, 46), new THREE.Color(m.ashTint).multiplyScalar(1.15), 0.05, 0.55, 0.55, false));
    } else {
      scene.add(makeDust(260, new THREE.Vector3(18, 5, 18), new THREE.Color(0.5, 0.48, 0.42), 0.018, 0.05, 0.35, false));
    }
    if (m.embers > 0) {
      scene.add(makeDust(Math.round(420 * m.embers), new THREE.Vector3(50, 24, 50), new THREE.Color(6, 1.9, 0.45), 0.045, -0.7, 0.95, true));
    }
    this.follow(new THREE.Vector3());
  }

  /** Points the shared surface uniforms at this mood; needed again after another scene was shown. */
  apply(): void {
    const m = this.mood;
    atmosUniforms.uSunDir.value.set(...m.sunDir).normalize();
    atmosUniforms.uFogSun.value.setHex(m.fogSun);
    atmosUniforms.uFogHeight.value = m.fogHeight;
    atmosUniforms.uAsh.value = m.ash;
    atmosUniforms.uAshTint.value.setHex(m.ashTint);
  }

  /** Keeps the shadow frustum centred on the viewer, snapped to texels so edges do not crawl. */
  follow(p: THREE.Vector3): void {
    const texel = (SHADOW_HALF * 2) / 2048;
    const dir = atmosUniforms.uSunDir.value;
    const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), dir).normalize();
    const up = new THREE.Vector3().crossVectors(dir, right);
    const a = Math.round(p.dot(right) / texel) * texel;
    const b = Math.round(p.dot(up) / texel) * texel;
    const center = right.multiplyScalar(a).addScaledVector(up, b).addScaledVector(dir, p.dot(dir));
    this.sun.target.position.copy(center);
    this.sun.position.copy(center).addScaledVector(dir, 110);
  }
}
