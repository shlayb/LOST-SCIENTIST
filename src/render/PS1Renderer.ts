import * as THREE from 'three';

const INTERNAL_W = 480;
const INTERNAL_H = 270;

export class PS1Renderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly camera: THREE.PerspectiveCamera;
  private renderTarget: THREE.WebGLRenderTarget;
  private postScene: THREE.Scene;
  private postCamera: THREE.OrthographicCamera;
  private postMat: THREE.ShaderMaterial;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.shadowMap.enabled = false;

    this.camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.12, 190);

    this.renderTarget = new THREE.WebGLRenderTarget(INTERNAL_W, INTERNAL_H, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      format: THREE.RGBAFormat,
      depthBuffer: true
    });

    this.postScene = new THREE.Scene();
    this.postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    this.postMat = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: this.renderTarget.texture },
        uTime: { value: 0 },
        uInstability: { value: 0 },
        uDamageFlash: { value: 0 },
        uScanPulse: { value: 0 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float uTime;
        uniform float uInstability;
        uniform float uDamageFlash;
        uniform float uScanPulse;
        varying vec2 vUv;

        float bayer4x4(vec2 p) {
          int x = int(mod(p.x, 4.0));
          int y = int(mod(p.y, 4.0));
          int idx = x + y * 4;
          if (idx == 0) return -0.5;
          if (idx == 1) return 0.0;
          if (idx == 2) return -0.375;
          if (idx == 3) return 0.125;
          if (idx == 4) return 0.25;
          if (idx == 5) return -0.25;
          if (idx == 6) return 0.375;
          if (idx == 7) return -0.125;
          if (idx == 8) return -0.3125;
          if (idx == 9) return 0.1875;
          if (idx == 10) return -0.4375;
          if (idx == 11) return 0.0625;
          if (idx == 12) return 0.4375;
          if (idx == 13) return -0.0625;
          if (idx == 14) return 0.3125;
          return -0.1875;
        }

        void main() {
          vec2 uv = vUv;

          // Time-Slip horizontal wave & VHS glitch jump
          if (uInstability > 0.02) {
            float wave = sin(uv.y * 48.0 + uTime * 13.0) * 0.007 * uInstability;
            float tear = step(0.985 - uInstability * 0.06, fract(sin(floor(uv.y * 24.0) + floor(uTime * 15.0)) * 43758.5453));
            uv.x += wave + tear * 0.03 * uInstability;
          }

          float ca = 0.0045 * uInstability + 0.003 * uDamageFlash;
          float r = texture2D(tDiffuse, clamp(uv + vec2(ca, 0.0), 0.0, 1.0)).r;
          float g = texture2D(tDiffuse, clamp(uv, 0.0, 1.0)).g;
          float b = texture2D(tDiffuse, clamp(uv - vec2(ca, 0.0), 0.0, 1.0)).b;
          vec3 col = vec3(r, g, b);

          // Chrono-Scanner cyan wave overlay
          if (uScanPulse > 0.01) {
            float ring = abs(distance(vUv, vec2(0.5)) - (1.0 - uScanPulse));
            float glow = smoothstep(0.08, 0.0, ring) * uScanPulse;
            col += vec3(0.08, 0.75, 0.85) * glow;
          }

          // Ordered Bayer 4x4 dithering + 15-bit (32 level) PS1 color quantization
          float dither = bayer4x4(gl_FragCoord.xy) / 26.0;
          col = floor(clamp(col + dither, 0.0, 1.0) * 31.0 + 0.5) / 31.0;

          // Damage red flash
          col = mix(col, vec3(0.85, 0.06, 0.12), uDamageFlash * 0.55);

          // Helmet visor subtle vignette
          float dist = distance(vUv, vec2(0.5));
          col *= smoothstep(0.92, 0.36, dist);

          gl_FragColor = vec4(col, 1.0);
        }
      `
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.postMat);
    this.postScene.add(quad);

    window.addEventListener('resize', () => this.onResize());
  }

  onResize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
  }

  render(
    scene: THREE.Scene,
    timeSec: number,
    instability: number,
    damageFlash: number,
    scanPulse: number,
    clearHex: number
  ): void {
    this.postMat.uniforms.uTime.value = timeSec;
    this.postMat.uniforms.uInstability.value = THREE.MathUtils.clamp(instability, 0, 1);
    this.postMat.uniforms.uDamageFlash.value = THREE.MathUtils.clamp(damageFlash, 0, 1);
    this.postMat.uniforms.uScanPulse.value = THREE.MathUtils.clamp(scanPulse, 0, 1);

    this.renderer.setClearColor(clearHex, 1);
    this.renderer.setRenderTarget(this.renderTarget);
    this.renderer.clear();
    this.renderer.render(scene, this.camera);

    this.renderer.setRenderTarget(null);
    this.renderer.render(this.postScene, this.postCamera);
  }

  projectToScreen(worldPos: THREE.Vector3): { x: number; y: number; visible: boolean } {
    const v = worldPos.clone().project(this.camera);
    const visible = v.z >= -1 && v.z <= 1;
    return {
      x: (v.x * 0.5 + 0.5) * window.innerWidth,
      y: (-v.y * 0.5 + 0.5) * window.innerHeight,
      visible
    };
  }
}
