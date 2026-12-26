import * as THREE from 'three';
import { atmosUniforms } from './Atmosphere';
import { getSurfaceMaps, SurfaceName } from './ProceduralTextures';

export interface SurfaceOptions {
  texture?: SurfaceName;
  /** World size of one texture repeat, in metres. */
  tile?: number;
  color?: number;
  roughness?: number;
  metalness?: number;
  bump?: number;
  emissive?: number;
  emissiveIntensity?: number;
  side?: THREE.Side;
  transparent?: boolean;
  opacity?: number;
  map?: THREE.Texture;
  alphaTest?: number;
  /** 0 = never collects ash or grime (characters, foliage), 1 = weathered like the ruins. */
  weather?: number;
  /** Sways with the wind; used for foliage and grass. */
  wind?: number;
}

const cache = new Map<string, THREE.MeshStandardMaterial>();

/** Weathered PBR surface: macro grime, settled ash on top faces and sun-aware height fog. */
export function createSurfaceMaterial(o: SurfaceOptions = {}): THREE.MeshStandardMaterial {
  const key = o.map ? '' : JSON.stringify(o);
  if (key && cache.has(key)) return cache.get(key)!;

  const mat = new THREE.MeshStandardMaterial({
    color: o.color ?? 0xffffff,
    roughness: o.roughness ?? (o.texture ? 1 : 0.8),
    metalness: o.metalness ?? 0,
    side: o.side ?? THREE.FrontSide,
    transparent: o.transparent ?? false,
    opacity: o.opacity ?? 1,
    alphaTest: o.alphaTest ?? 0
  });
  if (o.emissive !== undefined) {
    mat.emissive.setHex(o.emissive);
    mat.emissiveIntensity = o.emissiveIntensity ?? 1;
  }
  if (o.map) mat.map = o.map;
  if (o.texture) {
    const maps = getSurfaceMaps(o.texture);
    mat.map = maps.map;
    mat.normalMap = maps.normalMap;
    mat.roughnessMap = maps.roughnessMap;
    const n = o.bump ?? 1;
    mat.normalScale.set(n, n);
  }
  mat.userData.tile = o.tile ?? 3;
  applyAtmosphere(mat, o.weather ?? 1, o.wind ?? 0);
  if (key) cache.set(key, mat);
  return mat;
}

function applyAtmosphere(mat: THREE.MeshStandardMaterial, weather: number, wind: number): void {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, atmosUniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nvarying vec3 vWNrm;\nuniform float uTime;')
      .replace(
        '#include <project_vertex>',
        `
        vec4 wp0 = vec4(transformed, 1.0);
        vec3 wn0 = objectNormal;
        #ifdef USE_INSTANCING
          wp0 = instanceMatrix * wp0;
          wn0 = mat3(instanceMatrix) * wn0;
        #endif
        wp0 = modelMatrix * wp0;
        ${
          wind > 0
            ? `float sway = ${wind.toFixed(3)} * uv.y;
        vec3 windOff = vec3(sin(uTime * 1.3 + wp0.x * 0.35 + wp0.z * 0.2) + 0.4 * sin(uTime * 3.1 + wp0.x * 1.7), 0.0, 0.5 * cos(uTime * 1.1 + wp0.z * 0.4)) * sway;
        wp0.xyz += windOff;`
            : ''
        }
        vWPos = wp0.xyz;
        vWNrm = normalize(mat3(modelMatrix) * wn0);
        vec4 mvPosition = viewMatrix * wp0;
        gl_Position = projectionMatrix * mvPosition;
        `
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vWPos;
        varying vec3 vWNrm;
        uniform vec3 uSunDir, uFogSun, uAshTint;
        uniform float uFogHeight, uAsh;
        float gHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float gNoise(vec3 x) {
          vec3 i = floor(x), f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(gHash(i), gHash(i + vec3(1,0,0)), f.x), mix(gHash(i + vec3(0,1,0)), gHash(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(gHash(i + vec3(0,0,1)), gHash(i + vec3(1,0,1)), f.x), mix(gHash(i + vec3(0,1,1)), gHash(i + vec3(1,1,1)), f.x), f.y), f.z);
        }
        float gAshMask = 0.0;`
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        ${
          weather > 0
            ? `{
          float w = ${weather.toFixed(3)};
          float big = gNoise(vWPos * 0.16);
          float med = gNoise(vWPos * 0.9 + 7.0);
          diffuseColor.rgb *= mix(1.0, 0.72 + 0.42 * big + 0.16 * med, w);
          // Rain-washed dirt creeping up from the ground
          float foot = (1.0 - smoothstep(0.0, 1.1 + 1.2 * big, vWPos.y)) * (1.0 - smoothstep(0.3, 0.8, abs(vWNrm.y)));
          diffuseColor.rgb *= 1.0 - 0.42 * foot * w * step(-0.2, vWPos.y);
          gAshMask = smoothstep(0.45, 0.95, vWNrm.y) * smoothstep(0.75 - uAsh, 1.05 - uAsh * 0.4, 0.55 * med + 0.6 * big + 0.12) * w;
          diffuseColor.rgb = mix(diffuseColor.rgb, uAshTint * (0.72 + 0.4 * med), gAshMask * 0.75);
        }`
            : ''
        }`
      )
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.96, gAshMask);')
      .replace(
        '#include <fog_fragment>',
        `#ifdef USE_FOG
          vec3 fv = vWPos - cameraPosition;
          float fd = length(fv);
          vec3 fdir = fv / max(fd, 1e-3);
          float thin = exp(-max(mix(cameraPosition.y, vWPos.y, 0.6), 0.0) * uFogHeight);
          float fo = 1.0 - exp(-pow(max(fd * fogDensity, 0.0), 1.35) * thin * 1.25);
          float toward = pow(max(dot(fdir, uSunDir), 0.0), 5.0);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(fogColor, uFogSun, toward), fo);
        #endif`
      );
  };
  mat.customProgramCacheKey = () => `surface-${weather}-${wind}`;
}

/** Unlit light source pushed above 1.0 so the bloom pass picks it up. Colour can be changed freely. */
export function createGlowMaterial(hex: number, strength = 2.6, extra: THREE.MeshBasicMaterialParameters = {}): THREE.MeshBasicMaterial {
  const mat = new THREE.MeshBasicMaterial({ color: hex, ...extra });
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `outgoingLight *= ${strength.toFixed(2)};\n#include <opaque_fragment>`
    );
  };
  mat.customProgramCacheKey = () => `glow-${strength}`;
  return mat;
}

export interface GhostMaterial extends THREE.ShaderMaterial {
  uniforms: { uColor: { value: THREE.Color }; uTime: { value: number }; uPower: { value: number }; uFill: { value: number } };
}

/** Rim-lit apparition with drifting interference bands. */
export function createGhostMaterial(hex: number, power = 2.2, fill = 0.08): GhostMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(hex) }, uTime: atmosUniforms.uTime, uPower: { value: power }, uFill: { value: fill } },
    vertexShader: `
      varying vec3 vN; varying vec3 vV; varying vec3 vW;
      uniform float uTime;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        float slip = step(0.93, fract(sin(floor(w.y * 7.0) + floor(uTime * 9.0)) * 43758.5));
        w.x += slip * 0.09;
        vW = w.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(cameraPosition - w.xyz);
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `
      uniform vec3 uColor; uniform float uTime, uPower, uFill;
      varying vec3 vN; varying vec3 vV; varying vec3 vW;
      void main() {
        // Rounding can push the dot product past 1; a negative base would make pow() return NaN
        float rim = pow(clamp(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), uPower);
        float band = 0.7 + 0.3 * sin(vW.y * 42.0 - uTime * 5.0);
        float a = (rim * 1.5 + uFill) * band;
        gl_FragColor = vec4(uColor * 1.9 * a, a);
      }`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending
  }) as GhostMaterial;
}
