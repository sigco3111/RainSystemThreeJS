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
  modelScale: 'Scale',
  modelPosX: 'Position X',
  modelPosY: 'Position Y',
  modelPosZ: 'Position Z',
  modelRotY: 'Rotation Y°',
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
