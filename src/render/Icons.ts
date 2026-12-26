import * as THREE from 'three';
import { ITEM_IDS, ItemId } from '../items/ItemDefs';
import { ALL_ROLES, ScientistRole } from '../net/protocol';
import { atmosUniforms } from './Atmosphere';
import { buildScientistAvatarMesh, updateScientistAvatarPose } from './Characters';
import { buildItemModel, buildTorchModel } from './ItemModels';

export interface GameArt {
  items: Record<ItemId | 'torch', string>;
  portraits: Record<ScientistRole, string>;
}

/** Photographs the actual game models, so icons and portraits always match what is in the world. */
export function renderArt(renderer: THREE.WebGLRenderer): GameArt {
  const S = 288;
  const target = new THREE.WebGLRenderTarget(S, S, { samples: 4, colorSpace: THREE.NoColorSpace });
  const buf = new Uint8Array(S * S * 4);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext('2d')!;
  const oldAsh = atmosUniforms.uAsh.value;
  const oldTarget = renderer.getRenderTarget();
  const oldAlpha = renderer.getClearAlpha();
  atmosUniforms.uAsh.value = 0;
  renderer.setClearAlpha(0);

  const shoot = (setup: (scene: THREE.Scene) => THREE.Camera): string => {
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x6a4a38, 2.2));
    const keyLight = new THREE.DirectionalLight(0xffe2bd, 3.4);
    keyLight.position.set(-2, 3, 3);
    const rim = new THREE.DirectionalLight(0xff9a55, 3.2);
    rim.position.set(3, 1.4, -2.4);
    scene.add(keyLight, rim);
    const cam = setup(scene);
    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(scene, cam);
    renderer.readRenderTargetPixels(target, 0, 0, S, S, buf);
    const img = ctx.createImageData(S, S);
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const s = ((S - 1 - y) * S + x) * 4;
        const d = (y * S + x) * 4;
        const a = buf[s + 3] / 255;
        for (let c = 0; c < 3; c++) img.data[d + c] = a > 0 ? 255 * Math.pow(Math.min(1, buf[s + c] / 255 / Math.max(a, 0.01)), 1 / 2.2) : 0;
        img.data[d + 3] = buf[s + 3];
      }
    }
    ctx.putImageData(img, 0, 0);
    scene.traverse((o) => (o as THREE.Mesh).isMesh && (o as THREE.Mesh).geometry.dispose());
    return canvas.toDataURL('image/png');
  };

  const items = {} as GameArt['items'];
  for (const id of [...ITEM_IDS, 'torch'] as const) {
    items[id] = shoot((scene) => {
      const m = id === 'torch' ? buildTorchModel().group : buildItemModel(id);
      const holder = new THREE.Group();
      holder.add(m);
      m.rotation.set(0.25, id === 'crowbar' ? 1.1 : -0.45, id === 'medkit' || id === 'kopi' ? -0.08 : -0.55);
      scene.add(holder);
      const box = new THREE.Box3().setFromObject(holder);
      const c = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const half = Math.max(size.x, size.y) * 0.54;
      const cam = new THREE.OrthographicCamera(-half, half, half, -half, 0.01, 10);
      cam.position.set(c.x, c.y, c.z + 2);
      return cam;
    });
  }

  const portraits = {} as GameArt['portraits'];
  for (const role of ALL_ROLES) {
    portraits[role] = shoot((scene) => {
      const rig = buildScientistAvatarMesh(role);
      updateScientistAvatarPose(rig, 0, false, false, false, Math.PI - 0.5, 0, false, 100);
      rig.headGroup.rotation.y = 0.18;
      scene.add(rig.root);
      const cam = new THREE.PerspectiveCamera(25, 1, 0.1, 20);
      cam.position.set(0, 1.5, 2.15);
      cam.lookAt(0, 1.38, 0);
      return cam;
    });
  }

  atmosUniforms.uAsh.value = oldAsh;
  renderer.setClearAlpha(oldAlpha);
  renderer.setRenderTarget(oldTarget);
  target.dispose();
  return { items, portraits };
}
