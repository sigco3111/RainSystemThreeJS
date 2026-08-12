// ============================================================================
//  한국어 / English i18n — UI 문자열만 노출, 식별자는 절대 건드리지 않음
// ============================================================================

const KO = {
  // ---- 앱 / 부트 ----
  appTitle: '🌧️ 비 스튜디오 (한글판)',
  creditBrand: '비 스튜디오',
  creditHint: '드래그로 궤도 회전 · 스크롤로 줌 · .glb 를 임포트해서 빗속에서 테스트',

  // ---- GUI 최상위 ----
  guiTitle: '🎬 비 스튜디오',
  loadModel: '모델 로드',
  strikeNow: '⚡ 즉시 번개',

  // ---- GUI 폴더 ----
  folderMaterial: '머티리얼',
  folderPuddles: '웅덩이',
  folderRain: '비',
  folderWind: '바람',
  folderLightning: '번개',
  folderModel: '모델',
  folderWetness: '젖음',

  // ---- 머티리얼 ----
  material: '머티리얼',
  textureScale: '텍스처 스케일',
  normalIntensity: '노멀 강도',
  aoIntensity: 'AO 강도',
  roughnessIntensity: '러프니스 강도',
  displacement: '변위',

  // ---- 웅덩이 ----
  puddleNoiseScale: '노이즈 스케일',
  puddleSeedX: '시드 X',
  puddleSeedY: '시드 Y',
  puddleRandomize: '🎲 시드 무작위화',
  puddleCoverage: '범위',
  puddleEdgeSoftness: '가장자리',
  puddleReflectionRoughness: '반사 거칠기',
  puddleWaterDarkness: '물 어둠',
  puddleRainRipples: '빗방울 물결',
  puddleRippleScale: '물결 스케일',
  puddleRippleSpeed: '물결 속도',
  puddleRippleDensity: '물결 밀도',
  puddleRippleFalloff: '물결 감쇠',

  // ---- 비 ----
  rainDensity: '밀도',
  rainFallSpeed: '낙하 속도',
  rainStreakLength: '줄기 길이',
  rainStreakWidth: '줄기 너비',
  rainOpacity: '불투명도',
  rainColor: '색상 (비 + 튀김)',
  rainFallHeight: '낙하 높이',
  rainSound: '사운드',

  // ---- 바람 ----
  windStrength: '강도',
  windDirection: '방향 (°)',

  // ---- 번개 ----
  lightningEnabled: '켜기',
  lightningFrequency: '분당 번개 수',
  lightningIntensity: '강도',
  thunderVolume: '천둥 볼륨',
  boltColor: '번개 색상',

  // ---- 모델 ----
  importGlb: '📂 GLB 임포트…',
  modelScale: '스케일',
  modelPosX: 'X 위치',
  modelPosY: 'Y 위치',
  modelPosZ: 'Z 위치',
  modelRotY: 'Y 회전 (°)',
};

const EN = {
  appTitle: '🌧️ Rain Studio',
  creditBrand: 'RAIN STUDIO',
  creditHint: 'drag to orbit · scroll to zoom · import a .glb to test it in the rain',

  guiTitle: '🎬 Rain Studio',
  loadModel: 'Load Model',
  strikeNow: '⚡ Strike Now',

  folderMaterial: 'Material',
  folderPuddles: 'Puddles',
  folderRain: 'Rain',
  folderWind: 'Wind',
  folderLightning: 'Lightning',
  folderModel: 'Model',
  folderWetness: 'Wetness',

  material: 'Material',
  textureScale: 'Texture Scale',
  normalIntensity: 'Normal Intensity',
  aoIntensity: 'AO Intensity',
  roughnessIntensity: 'Roughness Intensity',
  displacement: 'Displacement',

  puddleNoiseScale: 'Noise Scale',
  puddleSeedX: 'Seed X',
  puddleSeedY: 'Seed Y',
  puddleRandomize: '🎲 Randomize Seed',
  puddleCoverage: 'Coverage',
  puddleEdgeSoftness: 'Edge Softness',
  puddleReflectionRoughness: 'Reflection Roughness',
  puddleWaterDarkness: 'Water Darkness',
  puddleRainRipples: 'Rain Ripples',
  puddleRippleScale: 'Ripple Scale',
  puddleRippleSpeed: 'Ripple Speed',
  puddleRippleDensity: 'Ripple Density',
  puddleRippleFalloff: 'Ripple Falloff',

  rainDensity: 'Density',
  rainFallSpeed: 'Fall Speed',
  rainStreakLength: 'Streak Length',
  rainStreakWidth: 'Streak Width',
  rainOpacity: 'Opacity',
  rainColor: 'Color (rain + splash)',
  rainFallHeight: 'Fall Height',
  rainSound: 'Sound',

  windStrength: 'Strength',
  windDirection: 'Direction °',

  lightningEnabled: 'Enabled',
  lightningFrequency: 'Strikes / min',
  lightningIntensity: 'Intensity',
  thunderVolume: 'Thunder Volume',
  boltColor: 'Bolt Color',

  importGlb: '📂 Import GLB…',
  modelScale: '스케일',
  modelPosX: 'X 위치',
  modelPosY: 'Y 위치',
  modelPosZ: 'Z 위치',
  modelRotY: 'Y 회전 (°)',

  // ---- Cloud (Cloud 폴더는 라이브에서 영문 잔여 → 한글화) ----
  folderCloud: '구름',
  cloudEnabled: '켜기',
  cloudPosX: 'X 위치',
  cloudPosY: 'Y 위치',
  cloudPosZ: 'Z 위치',
  cloudRotY: 'Y 회전',
  cloudSize: '크기',
  cloudHeight: '높이',
  cloudPuffiness: '풍선 정도',
  cloudDensity: '밀도',
  cloudDetail: '디테일',
  cloudSunStrength: '태양 강도',
  cloudQuality: '품질 (단계)',
  cloudColor: '색상',
  cloudSeedX: '시드 X',
  cloudSeedZ: '시드 Z',
  cloudRandomizeShape: '🎲 모양 무작위화',

  // ---- Thunderbolt (서브폴더) ----
  folderThunderbolt: '번개',
  tbEnabled: '켜기',
  tbColor: '색상',
  tbThickness: '두께',
  tbGlow: '글로우',
  tbJaggedness: '들쭉날쭉',
  tbBranchiness: '가지치기',
  tbBranchDepth: '가지 깊이',
  tbImpactLight: '충격 빛',
  tbDuration: '지속시간',

  // ---- Cinematic ----
  folderCinematic: '🎬 시네마틱',
  folderCam: '카메라',
  folderDof: '피사계 심도',
  folderFx: '효과',

  autoOrbit: '자동 회전',
  orbitSpeed: '회전 속도',
  fov: '초점 / FOV',
  letterbox: '레터박스',
  dofEnabled: '피사계 심도 켜기',
  focusDistance: '초점 거리',
  aperture: '조리개',
  maxBlur: '최대 블러',
  bloom: '블룸',
  bloomRadius: '블룸 반경',
  bloomThreshold: '블룸 임계값',
  filmGrain: '필름 그레인',
  vignette: '비네트',
  chromaticAberration: '색수차',
  contrast: '대비',
  saturation: '채도',

  // ---- Lighting ----
  folderLighting: '조명',
  lightingExposure: '노출',
  lightingKey: '키 라이트',
  lightingFill: '필 라이트',
  lightingRim: '림 라이트',
  lightingEnv: '환경 / IBL',
  lightingFog: '안개',
  lightingFogDensity: '안개 밀도',
};

let current = KO;

export function setLanguage(lang) {
  current = lang === 'en' ? EN : KO;
}

export function t(key) {
  const v = current[key];
  if (v !== undefined) return v;
  const e = EN[key];
  if (e !== undefined) return e;
  return key;
}

export const L = {
  KO,
  EN,
  current: () => current,
};
