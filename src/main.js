import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import GUI from 'lil-gui';

/* -------------------------------------------------------------------------- */
/*  Renderer                                                                   */
/* -------------------------------------------------------------------------- */
const canvas = document.getElementById('app');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;

/* -------------------------------------------------------------------------- */
/*  Scene & Camera                                                             */
/* -------------------------------------------------------------------------- */
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05060a);
scene.fog = new THREE.FogExp2(0x05060a, 0.012);

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  500
);
camera.position.set(6, 5, 8);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxPolarAngle = Math.PI * 0.495; // don't go below the ground
controls.minDistance = 2;
controls.maxDistance = 40;
controls.target.set(0, 0, 0);

/* -------------------------------------------------------------------------- */
/*  Image-based lighting (soft, neutral reflections)                          */
/* -------------------------------------------------------------------------- */
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;

/* -------------------------------------------------------------------------- */
/*  Cinematic lighting rig                                                     */
/* -------------------------------------------------------------------------- */
// Key light — warm, hard, casts the shadows.
const keyLight = new THREE.DirectionalLight(0xfff1dd, 3.0);
keyLight.position.set(8, 12, 6);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 1;
keyLight.shadow.camera.far = 60;
keyLight.shadow.camera.left = -15;
keyLight.shadow.camera.right = 15;
keyLight.shadow.camera.top = 15;
keyLight.shadow.camera.bottom = -15;
keyLight.shadow.bias = -0.0002;
keyLight.shadow.normalBias = 0.02;
scene.add(keyLight);

// Fill light — cool, soft, lifts the shadows from the opposite side.
const fillLight = new THREE.DirectionalLight(0x4a6cff, 0.6);
fillLight.position.set(-9, 5, -4);
scene.add(fillLight);

// Rim / back light — separates the surface from the background.
const rimLight = new THREE.SpotLight(0xffd9a0, 120, 50, Math.PI * 0.25, 0.4, 1.2);
rimLight.position.set(-6, 8, -10);
rimLight.target.position.set(0, 0, 0);
scene.add(rimLight);
scene.add(rimLight.target);

// Gentle ambient so nothing reads as pure black.
const ambient = new THREE.AmbientLight(0x223044, 0.4);
scene.add(ambient);

/* -------------------------------------------------------------------------- */
/*  Asphalt material                                                          */
/* -------------------------------------------------------------------------- */
const BASE = '/Material_1/';
const loader = new THREE.TextureLoader();

const colorMap = loader.load(BASE + 'Asphalt025C_1K-JPG_Color.jpg');
const aoMap = loader.load(BASE + 'Asphalt025C_1K-JPG_AmbientOcclusion.jpg');
const roughnessMap = loader.load(BASE + 'Asphalt025C_1K-JPG_Roughness.jpg');
const normalMap = loader.load(BASE + 'Asphalt025C_1K-JPG_NormalGL.jpg');
const displacementMap = loader.load(BASE + 'Asphalt025C_1K-JPG_Displacement.jpg');

// Color must be decoded as sRGB; the rest are linear data maps.
colorMap.colorSpace = THREE.SRGBColorSpace;

const allMaps = [colorMap, aoMap, roughnessMap, normalMap, displacementMap];
for (const map of allMaps) {
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = renderer.capabilities.getMaxAnisotropy();
}

const material = new THREE.MeshStandardMaterial({
  map: colorMap,
  aoMap: aoMap,
  roughnessMap: roughnessMap,
  normalMap: normalMap,
  normalMapType: THREE.TangentSpaceNormalMap, // textures are OpenGL (GL) normals
  displacementMap: displacementMap,

  roughness: 1.0,
  metalness: 0.0,

  aoMapIntensity: 1.0,
  normalScale: new THREE.Vector2(1, 1),
  displacementScale: 0.0, // off by default — turn it up in the GUI
  displacementBias: 0.0,

  // Lets the water puddles catch crisp environment reflections.
  envMapIntensity: 1.0,
});

/* -------------------------------------------------------------------------- */
/*  Water puddle system (noise-driven wet mask)                                */
/* -------------------------------------------------------------------------- */
//  A procedural FBM noise mask in world space decides where the road is wet.
//  Inside a puddle we override the asphalt: flatten the normal, drop roughness
//  to near-mirror, and darken the albedo — so the same surface blends smoothly
//  between dry asphalt and reflective standing water.
const puddleUniforms = {
  uPuddleScale: { value: 0.18 }, // noise frequency (smaller = bigger puddles)
  uPuddleSeed: { value: new THREE.Vector2(13.7, 4.2) }, // pan the noise field
  uPuddleCoverage: { value: 0.52 }, // 0 = bone dry, 1 = flooded
  uPuddleEdge: { value: 0.06 }, // shoreline softness
  uPuddleRoughness: { value: 0.04 }, // water reflection roughness
  uWaterDarkness: { value: 0.55 }, // how much water darkens the asphalt
};

const PUDDLE_HEADER = /* glsl */ `
#include <common>
varying vec3 vWorldPosition;
uniform float uPuddleScale;
uniform vec2  uPuddleSeed;
uniform float uPuddleCoverage;
uniform float uPuddleEdge;
uniform float uPuddleRoughness;
uniform float uWaterDarkness;

// --- Ashima 2D simplex noise -------------------------------------------------
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// Fractal Brownian motion for organic, blotchy puddle shapes.
float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amp * snoise(p);
    p *= 2.0;
    amp *= 0.5;
  }
  return value;
}

// Returns 0 (dry asphalt) .. 1 (deep water) for a world-space XZ position.
float puddleMaskAt(vec2 worldXZ) {
  vec2 p = worldXZ * uPuddleScale + uPuddleSeed;
  float n = fbm(p) * 0.5 + 0.5;               // -> 0..1
  float threshold = 1.0 - uPuddleCoverage;    // more coverage = lower bar
  return smoothstep(threshold - uPuddleEdge, threshold + uPuddleEdge, n);
}
`;

material.onBeforeCompile = (shader) => {
  Object.assign(shader.uniforms, puddleUniforms);

  // Carry world position into the fragment stage.
  shader.vertexShader = shader.vertexShader
    .replace(
      '#include <common>',
      '#include <common>\nvarying vec3 vWorldPosition;'
    )
    .replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\nvWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;'
    );

  shader.fragmentShader = shader.fragmentShader
    // Inject noise helpers + uniforms (keeps the original <common> include).
    .replace('#include <common>', PUDDLE_HEADER)
    // Compute the mask once and darken the albedo where it's wet.
    .replace(
      '#include <map_fragment>',
      `#include <map_fragment>
      float puddleMask = puddleMaskAt(vWorldPosition.xz);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * (1.0 - uWaterDarkness), puddleMask);`
    )
    // Water is smooth: blend roughness toward a near-mirror value.
    .replace(
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor, uPuddleRoughness, puddleMask);`
    )
    // Flatten the surface normal inside puddles so reflections stay coherent.
    .replace(
      '#include <normal_fragment_maps>',
      `#include <normal_fragment_maps>
      normal = normalize(mix(normal, nonPerturbedNormal, puddleMask));`
    );
};
// Distinct cache key so this program isn't shared with a plain StandardMaterial.
material.customProgramCacheKey = () => 'asphalt-puddle-v1';

/* -------------------------------------------------------------------------- */
/*  Plane                                                                      */
/* -------------------------------------------------------------------------- */
// Segments give the displacement map something to push around.
const geometry = new THREE.PlaneGeometry(20, 20, 256, 256);
// aoMap reads from the 2nd UV set — reuse the existing UVs.
geometry.setAttribute('uv1', geometry.attributes.uv);

const plane = new THREE.Mesh(geometry, material);
plane.rotation.x = -Math.PI / 2;
plane.receiveShadow = true;
plane.castShadow = true;
scene.add(plane);

/* -------------------------------------------------------------------------- */
/*  GUI controls                                                               */
/* -------------------------------------------------------------------------- */
const params = {
  textureScale: 4, // tiles across the plane
  normalIntensity: 1.0,
  aoIntensity: 1.0,
  roughnessIntensity: 1.0,
  displacementScale: 0.0,
};

function applyTextureScale(scale) {
  for (const map of allMaps) {
    map.repeat.set(scale, scale);
  }
}
applyTextureScale(params.textureScale);

const gui = new GUI({ title: 'Asphalt Material' });

const fMat = gui.addFolder('Material');
fMat
  .add(params, 'textureScale', 0.5, 20, 0.1)
  .name('Texture Scale')
  .onChange(applyTextureScale);
fMat
  .add(params, 'normalIntensity', 0, 3, 0.01)
  .name('Normal Intensity')
  .onChange((v) => material.normalScale.set(v, v));
fMat
  .add(params, 'aoIntensity', 0, 3, 0.01)
  .name('AO Intensity')
  .onChange((v) => (material.aoMapIntensity = v));
fMat
  .add(params, 'roughnessIntensity', 0, 2, 0.01)
  .name('Roughness Intensity')
  .onChange((v) => (material.roughness = v));
fMat
  .add(params, 'displacementScale', 0, 1, 0.001)
  .name('Displacement')
  .onChange((v) => (material.displacementScale = v));
fMat.open();

const fPud = gui.addFolder('Puddles');
fPud
  .add(puddleUniforms.uPuddleScale, 'value', 0.02, 0.8, 0.001)
  .name('Noise Scale');
fPud
  .add(puddleUniforms.uPuddleSeed.value, 'x', -50, 50, 0.1)
  .name('Seed X')
  .listen();
fPud
  .add(puddleUniforms.uPuddleSeed.value, 'y', -50, 50, 0.1)
  .name('Seed Y')
  .listen();
fPud
  .add(
    {
      randomize: () =>
        puddleUniforms.uPuddleSeed.value.set(
          (Math.random() - 0.5) * 100,
          (Math.random() - 0.5) * 100
        ),
    },
    'randomize'
  )
  .name('🎲 Randomize Seed');
fPud
  .add(puddleUniforms.uPuddleCoverage, 'value', 0, 1, 0.01)
  .name('Coverage');
fPud
  .add(puddleUniforms.uPuddleEdge, 'value', 0.001, 0.3, 0.001)
  .name('Edge Softness');
fPud
  .add(puddleUniforms.uPuddleRoughness, 'value', 0, 0.5, 0.001)
  .name('Reflection Roughness');
fPud
  .add(puddleUniforms.uWaterDarkness, 'value', 0, 1, 0.01)
  .name('Water Darkness');
fPud.open();

const fLight = gui.addFolder('Lighting');
fLight.add(renderer, 'toneMappingExposure', 0, 3, 0.01).name('Exposure');
fLight.add(keyLight, 'intensity', 0, 8, 0.01).name('Key');
fLight.add(fillLight, 'intensity', 0, 4, 0.01).name('Fill');
fLight.add(rimLight, 'intensity', 0, 400, 1).name('Rim');
fLight.add(scene, 'environmentIntensity', 0, 2, 0.01).name('Env / IBL');
fLight.close();

/* -------------------------------------------------------------------------- */
/*  Resize & render loop                                                       */
/* -------------------------------------------------------------------------- */
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(scene, camera);
});
