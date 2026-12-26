import * as THREE from 'three';

export function createPS1Material(params: THREE.MeshLambertMaterialParameters & { snapGrid?: number } = {}): THREE.MeshLambertMaterial {
  const { snapGrid = 160.0, ...matParams } = params;
  const mat = new THREE.MeshLambertMaterial({
    flatShading: true,
    ...matParams
  });

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uSnapRes = { value: new THREE.Vector2(snapGrid, snapGrid * 0.75) };
    shader.vertexShader = 'uniform vec2 uSnapRes;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <project_vertex>',
      `
      vec4 mvPosition = vec4( transformed, 1.0 );
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
      #endif
      mvPosition = modelViewMatrix * mvPosition;
      vec4 clipPos = projectionMatrix * mvPosition;
      if (clipPos.w > 0.001) {
        clipPos.xyz /= clipPos.w;
        clipPos.xy = floor(clipPos.xy * uSnapRes) / uSnapRes;
        clipPos.xyz *= clipPos.w;
      }
      gl_Position = clipPos;
      `
    );
  };
  mat.customProgramCacheKey = () => `ps1-lambert-${snapGrid}`;
  return mat;
}
