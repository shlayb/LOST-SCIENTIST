import * as THREE from 'three';
import { Atmosphere } from './Atmosphere';
import { Builder, buildGrass, buildGrove } from './Builder';
import { buildScientistAvatarMesh, updateScientistAvatarPose } from './Characters';
import { addStreetLamp, buildGSPBuilding, buildTuguJogja } from './Landmarks';
import { createSurfaceMaterial } from './SurfaceMaterial';

/**
 * Title shot: the crew on the old boulevard, facing GSP, the Tugu and Merapi against the last light.
 * Composed with the left third left open for the menu.
 */
export function buildMenuDiorama(scene: THREE.Scene, renderer: THREE.WebGLRenderer): Atmosphere {
  const atmosphere = new Atmosphere(scene, 'senja', renderer, {
    sunDir: [-0.5, 0.17, -0.7],
    merapiAzimuth: -0.17,
    merapiHeight: 0.36,
    sunIntensity: 5,
    fogDensity: 0.0075,
    hemiIntensity: 0.95,
    godrays: 0.75
  });

  const ground = new Builder()
    .add(new THREE.PlaneGeometry(420, 420).rotateX(-Math.PI / 2), createSurfaceMaterial({ texture: 'ashGround', tile: 5 }))
    .add(new THREE.PlaneGeometry(7, 120).rotateX(-Math.PI / 2), createSurfaceMaterial({ texture: 'paving', tile: 3.2 }), 2.5, 0.02, -20)
    .build();
  ground.children.forEach((c) => (c.castShadow = false));
  scene.add(ground);

  const gsp = buildGSPBuilding();
  gsp.position.set(27, 0, -38);
  gsp.rotation.y = -0.42;
  const tugu = buildTuguJogja();
  tugu.group.position.set(2.5, 0, -14);
  scene.add(gsp, tugu.group);

  const lamps = new Builder();
  addStreetLamp(lamps, -1.6, 8, false, 0.05);
  addStreetLamp(lamps, 6.6, -2, true);
  addStreetLamp(lamps, -1.6, -26, true);
  scene.add(lamps.build());
  for (const [x, z] of [[6.6, -2], [-1.6, -26]]) {
    const l = new THREE.PointLight(0xffb067, 20, 14, 1.6);
    l.position.set(x, 4, z);
    scene.add(l);
  }

  scene.add(
    buildGrove(
      [
        { x: -17, z: 2, scale: 1.5 }, { x: 19, z: 6, scale: 1.5 }, { x: -28, z: -20, scale: 1.5 }, { x: -38, z: -46 , scale: 1.3 },
        { x: 48, z: -12, scale: 1.4 }, { x: -16, z: -64, scale: 1.2 }, { x: 8, z: -72, scale: 1.1 }, { x: -52, z: -70, scale: 1.4 }
      ],
      { tint: 0xe0b888, foliage: 0.8, seed: 3 }
    ),
    buildGrass(2200, 46, 44, (x, z) => Math.abs(x - 2.5) > 4 && !(x > 6 && z < -24), 0xe6cf9c, 0.65)
  );

  const crew = [
    { role: 'physicist', x: 1.0, z: 18.6, yaw: 0.12, torch: true },
    { role: 'engineer', x: 2.6, z: 17.2, yaw: -0.2, torch: true },
    { role: 'archivist', x: 4.0, z: 19.0, yaw: 0.28, torch: false }
  ] as const;
  for (const c of crew) {
    const rig = buildScientistAvatarMesh(c.role);
    rig.root.position.set(c.x, 0, c.z);
    updateScientistAvatarPose(rig, 0, false, false, false, c.yaw, 0.06, c.torch, 100);
    scene.add(rig.root);
  }
  return atmosphere;
}
