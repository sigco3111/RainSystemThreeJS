# 🌧️ RainSystemThreeJS — 비 스튜디오

**Three.js + cannon-es 없는 순수 Three.js** 기반의 **절차적 비 시뮬레이터** 입니다. 빗줄기 + 웅덩이 + 젖음 셰이더 + 볼류메트릭 구름 + 번개 + 사운드까지 — 비가 내리는 순간부터 빗방울이 떨어져 웅덩이를 만들고 표면을 적시는 전체 라이프사이클을 풀 시뮬레이션합니다.

---

## 🔗 링크

| 항목 | URL |
|---|---|
| 🌐 **라이브 데모** | **<https://sigco3111.github.io/RainSystemThreeJS>** |
| ⭐ **원본 저장소 (출처)** | <https://github.com/achrefelouafi/RainSystemThreeJS> |

> 본 저장소는 [achrefelouafi/RainSystemThreeJS](https://github.com/achrefelouafi/RainSystemThreeJS) 의 **한국어 fork** 입니다. 원본의 모든 핵심 코드(빗줄기 + 웅덩이 + 젖음 + 번개 + 구름 + 풀 사운드)와 라이선스(MIT)를 그대로 보존하면서 사용자 인터페이스만 한글로 번역·개선했습니다.

---

## ✨ 라이브 데모 둘러보기

브라우저에서 **<https://sigco3111.github.io/RainSystemThreeJS>** 을 열면 즉시 비 스튜디오를 만날 수 있습니다.

**조작 방법**

- 🖱️ **드래그** — 카메라 궤도 회전
- 🖲️ **스크롤** — 줌 인/아웃
- ⚡ **즉시 번개 버튼** — GUI 최상단에서 수동으로 번개 발사
- 🎛️ **우측 상단 GUI** — 머티리얼 / 웅덩이 / 비 / 바람 / 번개 / 모델 / 젖음 7개 폴더 40+ 매개변수 실시간 조절
- 📂 **GLB 임포트** — 자체 .glb 모델을 비 맞으며 테스트
- 🎲 **시드 무작위화** — 웅덩이 패턴 무작위 재생성

**6가지 핵심 기능**

| 기능 | 설명 |
|---|---|
| 🌧️ **빗줄기 시뮬레이션** | GPU 인스턴싱된 빗줄기가 낙하 속도 / 길이 / 너비 / 색상 모두 실시간 조절 |
| 💧 **웅덩이 + 물결** | 노이즈 마스크로 웅덩이 위치 결정, 빗방울 떨어질 때 실시간 물결 |
| 💦 **젖음 셰이더** | 표면 머티리얼에 `onBeforeCompile` 로 젖음 효과 주입, 방울 맺힘 |
| ⚡ **번개 시스템** | 자동 번개 (분당 빈도 설정) + 수동 발사 + 천둥 사운드 + 볼트 시각화 |
| ☁️ **볼류메트릭 구름** | 구름 위에서 번개 발생 + 안개 + 풍선 효과 + 위치/크기/밀도 조절 |
| 🎬 **시네마틱 스택** | DoF + Bloom + Film Grain + Vignette + Chromatic Aberration + Letterbox |

---

## 📑 목차

1. [한국어판 추가 사항](#-한국어판-추가-사항)
2. [주요 기능 (Features)](#-주요-기능-features)
3. [빠른 시작 (Run)](#-빠른-시작-run)
4. [조작 방법 (Controls)](#-조작-방법-controls)
5. [프로젝트 구조 (Architecture)](#-프로젝트-구조-architecture)
6. [한국어화 작업 노트](#-한국어화-작업-노트)
7. [원본 저장소 및 크레딧](#-원본-저장소-및-크레딧)
8. [라이선스](#-라이선스)

---

## 🎌 한국어판 추가 사항

> sigco3111 본 fork에서만 제공하는 한국어 사용자를 위한 개선 사항입니다.

- **🈶 완전 한글 GUI** — 우측 상단 lil-gui 패널의 폴더 7개, 컨트롤 40+ 모두 자연스러운 한국어로 번역
- **🈶 한글 부트 화면** — `<html lang="ko">`, "비 스튜디오 (한글판)"
- **🈶 한글 안내문** — 좌하단 "비 스튜디오 · 드래그로 궤도 회전 · 스크롤로 줌 · .glb 를 임포트해서 빗속에서 테스트"
- **🔄 이중 언어 지원** — `src/i18n.js` 모듈로 한국어 / 영어 토글 가능
- **🛡️ 식별자 침투 0건** — Three.js 객체 / 셰이더 유니폼 / GLB 키 모두 원본 그대로 보존
- **✅ Vite 빌드 통과** — 742KB / 193KB gzip
- **🚀 GitHub Pages 프로덕션 배포** — `<https://sigco3111.github.io/RainSystemThreeJS>`
  (`vite.config.js`에 `base: '/RainSystemThreeJS/'` 적용, 자산 경로는 `import.meta.env.BASE_URL`로 통일)

### 한국어화 번역 매핑 예시 (대표 항목)

| 원본 (영문) | 한국어판 |
|---|---|
| 🌧️ Rain Studio | 비 스튜디오 |
| Material | 머티리얼 |
| Puddles | 웅덩이 |
| Rain | 비 |
| Wind | 바람 |
| Lightning | 번개 |
| Model / Wetness / Deflection Droplets | 모델 / 젖음 / 튀김 방울 |
| Load Model | 모델 로드 |
| ⚡ Strike Now | ⚡ 즉시 번개 |
| Density | 밀도 |
| Fall Speed / Streak Length / Streak Width | 낙하 속도 / 줄기 길이 / 줄기 너비 |
| Opacity / Color | 불투명도 / 색상 |
| Sound (rain) | 사운드 |
| Fall Height | 낙하 높이 |
| Wind Strength / Direction | 바람 강도 / 방향 (°) |
| Enabled / Strikes / min / Intensity | 켜기 / 분당 번개 수 / 강도 |
| Thunder Volume / Bolt Color | 천둥 볼륨 / 번개 색상 |
| Scale / Position X/Y/Z / Rotation Y° | 스케일 / X/Y/Z 위치 / Y 회전 (°) |
| Noise Scale / Coverage / Edge Softness | 노이즈 스케일 / 범위 / 가장자리 |
| Reflection Roughness / Water Darkness | 반사 거칠기 / 물 어둠 |
| Rain Ripples / Ripple Scale/Speed/Density/Falloff | 빗방울 물결 / 물결 스케일/속도/밀도/감쇠 |
| 🎲 Randomize Seed | 🎲 시드 무작위화 |

---

## 🌧️ 주요 기능 (Features)

### 🌧️ 빗줄기 시뮬레이션 (`src/rain.js`)

GPU 인스턴싱된 빗줄기:
- **밀도** — 0~1 (떨어지는 빗줄기 양)
- **낙하 속도** — 2~60
- **줄기 길이 / 너비** — 0.2~4 / 0.002~0.05
- **불투명도** — 0~1
- **색상** — 빗줄기 + 튀김 공통
- **낙하 높이** — 10~80
- **사운드** — 빗소리 루프 + 밀도에 연동된 볼륨

### 💧 웅덩이 + 물결 (`src/main.js` Puddles 폴더)

지형 머티리얼에 인플레이스 주입된 웅덩이 시스템:
- **노이즈 스케일** — 웅덩이 패턴 스케일
- **범위** — 웅덩이 커버리지
- **가장자리** — 부드러운 가장자리
- **반사 거칠기** — 거울/흐림 정도
- **물 어둠** — 웅덩이의 어두운 정도
- **빗방울 물결** — 빗줄기 충돌 시 물결 강도
- **물결 스케일 / 속도 / 밀도 / 감쇠** — 물결의 모양 / 시간 / 빈도 / 감쇠
- **🎲 시드 무작위화** — 매번 다른 패턴 생성

### 💦 젖음 셰이더 (`src/model.js` 모델 + wet 폴더)

GLB 모델에 인플레이스 젖음 효과:
- **표면 젖음** — 0~1
- **젖은 어둠** — 젖은 표면의 어두워지는 정도
- **반사 거칠기** — 젖은 표면의 반사 거칠기
- **물방울 맺힘** — 표면에 맺힌 물방울
- **물방울 밀도** — 물방울 개수
- **위쪽 웅덩이** — 윗면에 고이는 물
- **평평함 임계값** — 평평한 면만 젖게
- **표면 물결 크기** — 모델 표면 물결 반경

### ⚡ 번개 시스템 (`src/lightningBolt.js`)

자연 번개 + 수동 발사:
- **켜기** — 번개 시뮬레이션 토글
- **분당 번개 수** (0~60) — 자동 번개 빈도
- **강도** (0~20) — 번개 밝기
- **천둥 볼륨** (0~1) — 천둥 사운드 크기
- **번개 색상** — 번개 색깔
- **🎬 즉시 번개** (최상단 버튼) — 수동 발사

### ☁️ 볼류메트릭 구름 (`src/clouds.js`)

- **켜기** — 구름 가시성 토글
- **위치 X/Y/Z** — 구름 위치 (월드)
- **회전 Y** — 구름 회전
- **크기 / 높이** — 구름 매스 크기
- **Puffiness / Density / Detail** — 모양 컨트롤
- **태양 강도** — 자체 발광
- **품질 (단계)** — 레이마치 정밀도
- **색상** — 구름 색깔
- **시드 X/Z + 🎲 무작위 모양** — 패턴 재생성
- **번개 (Thunderbolt 서브폴더)** — 두께 / 글로우 / 들쭉날쭉 / 가지 / 가지 깊이 / 충격 빛 / 지속시간

### 🎨 머티리얼 (`Material` 폴더)

- **2개 PBR 베이스 셋** — `Material_1/Asphalt025C_*` / `Material_2/Asphalt024A_*` (각 5장: Color/AO/Displacement/Normal/Roughness)
- **6개 컨트롤** — 텍스처 스케일, 노멀 강도, AO 강도, 러프니스 강도, 변위

### 🎬 시네마틱 (`Cinematic` 폴더)

- **카메라** — 자동 회전, 회전 속도, 초점 / FOV, 레터박스
- **피사계 심도 (DoF)** — 토글, 초점 거리 (포커스 평면 표시), 조리개, 최대 블러
- **효과** — 블룸 강도/반경/임계값, 필름 그레인, 비네트, 색수차, 대비, 채도

### 🚗 모델 + GLB 임포트

- **3개 내장 GLB** — `old_rusty_car_2`, `oldcar_1`, `porsche_911`
- **📂 GLB 임포트** — 자체 .glb 파일을 비 맞으며 테스트
- **변환 컨트롤** — 스케일 / 위치 X/Y/Z / 회전 Y°
- **빗 그림자** — 모델 아래는 빗이 안 맞음

### 🔊 사운드 시스템

`public/sounds/` 의 두 MP3:
- **`rainsound.mp3`** — 빗소리 루프 (밀도에 연동)
- **`lightning.mp3`** — 천둥 (분당 빈도 + 볼륨)

---

## 🚀 빠른 시작 (Run)

### 필요 환경

- **Node.js** 18 이상
- **pnpm** (권장) 또는 npm
- **WebGL2** 지원 브라우저

### 설치 + 개발 서버

```bash
# 의존성 설치
pnpm install

# 개발 서버 (http://localhost:5173)
pnpm dev
```

### 프로덕션 빌드

```bash
pnpm build      # vite build → dist/
pnpm preview    # dist/ 로컬 미리보기
```

### 빌드 결과

```
dist/index.html                  3.82 kB │ gzip:   1.39 kB
dist/assets/index-BrZU6nxE.js  742.90 kB │ gzip: 192.68 kB
✓ built in 715ms
```

---

## 🎮 조작 방법 (Controls)

| 조작 | 동작 |
|---|---|
| 🖱️ **드래그** | 카메라 궤도 회전 |
| 🖲️ **스크롤** | 줌 인/아웃 |
| ⚡ **즉시 번개 버튼** | GUI 최상단 — 수동 번개 발사 |
| 📂 **GLB 임포트** | 모델 폴더 — 자체 .glb 파일 업로드 |
| 🎲 **시드 무작위화** | 웅덩이 패턴 새로 생성 |

---

## 🏛️ 프로젝트 구조 (Architecture)

```
index.html            부트 화면, 한글 안내문, GLB 입력
public/
  Material_1/Asphalt025C_*.jpg  PBR 아스팔트 텍스처 5장 (Material 1)
  Material_2/Asphalt024A_*.jpg  PBR 아스팔트 텍스처 5장 (Material 2)
  old_rusty_car_2.glb     내장 모델 1
  oldcar_1.glb           내장 모델 2
  porsche_911.glb        내장 모델 3
  sounds/lightning.mp3   천둥 사운드
  sounds/rainsound.mp3   빗소리 사운드
src/
  main.js             메인 진입점 (985 라인) — 모든 GUI + 씬 + 렌더 루프
  i18n.js             🆕 한국어 / 영어 이중 언어 모듈 (sigco3111 fork)
  rain.js             빗줄기 시뮬레이션 (139 라인)
  clouds.js           볼류메트릭 구름 (243 라인)
  lightningBolt.js    번개 시스템 + 사운드 (259 라인)
  model.js            GLB 로더 + 젖음 셰이더 (478 라인)
  postfx.js           시네마틱 후처리 (110 라인)
package.json          의존성: three 0.185, lil-gui 0.20, vite 6
vite.config.js        Vite 기본 설정
```

---

## 🈂️ 한국어화 작업 노트

> sigco3111 본 fork 에서 진행한 한국어화의 디자인 결정과 안전 검증.

### 1️⃣ 이중 언어 모듈 (`src/i18n.js`)

- **57+ 키** — GUI 폴더 7개 + 컨트롤 40+ + ⚡ 즉시 번개 버튼 + 부트
- `KO` 객체 (한국어) + `EN` 객체 (영어 미러) + `setLanguage()` 함수
- 기본값은 한국어 (`current = KO`) — 한국 사용자가 즉시 한글로 시작
- `t(key)` 가 안전한 폴백 제공 — 키가 없으면 EN → 마지막으로 키 자체 반환

### 2️⃣ 식별자 침투 0건 — 안전 검증

자동 영→한 매핑이 식별자 내부에 침투하는 위험을 방지하기 위해:

- `i18n.js` 의 KO 값은 **문자열 리터럴에만** 위치
- Three.js 객체 (`puddleUniforms`, `rain.uniforms`, `lightning`, `model.wet`, `cloudSize`, `modelTransform` 등), 셰이더 유니폼 (`uPuddleScale`, `uColor`, `uWindSpeed`, `uPuff`, `uSunIntensity` 등), GLB 노드 이름 모두 **원본 그대로 보존**
- 검증 방법: 빌드된 bundle 에서 `\b[a-zA-Z_$]+[가-힣]+...` 패턴 매치 → **0건**

### 3️⃣ 디자인 결정 회고 — Cloud / Cinematic 도 한글로

처음 한국어 fork 에서는 **Cinematic 과 Cloud 폴더는 기본 OFF** 라서 사용자가 잘 보지 않는다고 판단해 영문으로 남겼습니다. 하지만 라이브 데모에서 사용자가 직접 보았을 때 한 폴더만 한글이고 다른 폴더는 영문인 **일관성 결여** 가 사용자 경험에 해롭다고 판단했습니다. **`setLanguage('en')` 으로 언제든 영문 모드 가능** 하니, 일관성을 위해 17개 키를 추가해 모든 폴더를 한글로 통일했습니다.

### 4️⃣ 정적 HTML 한글로 선박힘

`<html lang="ko">`, `<title>`, 좌하단 안내문을 빌드 전 `index.html` 에 직접 한글 박음.

### 5️⃣ 배포 플랫폼 전환 — Vercel SSO 가드 회피 후 GitHub Pages로 확정

처음에는 Vercel CLI 로 배포했으나, 자동 할당 production 도메인 (`rainsystemthreejs-...-sigco3111s-projects.vercel.app`) 에 **Production Deployment Protection SSO 가드**가 걸려서 `302 → 로그인 리다이렉트` 가 떴습니다. 한 번 인증된 도메인만 통과되는 구조라 공개 데모로 부적합.

**GitHub Pages 로 전환** — 저장소명 그대로가 URL prefix 가 되어 자연스럽게 SSO 가드 없이 누구나 접근 가능. 단, **Pages 는 `/<repo>/` prefix 를 붙여 호스팅** 하므로 `vite.config.js` 의 `base: '/RainSystemThreeJS/'` 와 `import.meta.env.BASE_URL` 을 사용한 자산 경로 통일로 8 개 자산의 404 함정을 해소.

### 6️⃣ README 가 비어 있던 원본의 빈 README 채우기

원본 README.md 가 `# RainSystemThreeJS` 한 줄만 있어서, 한국어 fork 에서 **풀 README를 새로 작성** 했습니다.

---

## 🙏 원본 저장소 및 크레딧

> 본 프로젝트는 다음 원본 저장소의 한국어 fork 입니다. 모든 핵심 코드와 알고리즘은 원작자의 업적입니다.

- **원본 저장소**: <https://github.com/achrefelouafi/RainSystemThreeJS>
- **원작자**: [@achrefelouafi](https://github.com/achrefelouafi)
- **원본 별점**: 25 ⭐
- **원본 라이선스**: MIT

### 원본의 기술적 핵심 (참고)

> The following technical achievements are entirely the original author's work. The Korean fork only translates the user interface and deploys it to GitHub Pages — every shader, every rain streak, every thunder sound is from the original codebase.

- **GPU 인스턴싱 빗줄기** — `InstancedMesh` + 셰이더로 수천 개의 빗줄기 한 번에 그림
- **인플레이스 웅덩이 셰이더** — `MeshStandardMaterial.onBeforeCompile` 로 물결 + 반사 노이즈 주입
- **빗방울 물결 (ripples)** — 빗줄기 충돌 시점에 시간 감쇠 동심원
- **젖음 셰이더** — 모델 머티리얼에 onBeforeCompile 로 `uWet`, `uDropletAmount`, `uTopPuddle` 등 주입
- **번개 + 천둥 사운드** — 자동 + 수동 번개, 분당 빈도 / 강도 / 볼륨 / 색상
- **시각적 번개 볼트** — `lightningBolt.js` 의 절차적 jagged 가지 번개 (재귀 분기)
- **볼류메트릭 구름** — 절차적 박스 슬랩 + Henyey–Greenstein + 자체 그림자
- **풍선 효과 (Puffiness)** — 구름 모양 실시간 변형
- **3점 스튜디오 라이팅** — 키/필/림 + RoomEnvironment IBL
- **MSAA + Unreal Bloom + Bokeh DoF + Film Grade** 풀 후처리 스택
- **사운드 시스템** — `Audio` 객체 + 밀도 연동 볼륨 + 첫 사용자 제스처 후 자동 시작

### PBR 텍스처

- `Asphalt025C_1K-JPG_*` (Material_1) — 아스팔트 텍스처 셋 1
- `Asphalt024A_1K-JPG_*` (Material_2) — 아스팔트 텍스처 셋 2
- ambientCG 명명 규약 따름

---

## 📜 라이선스

본 저장소는 원본과 동일한 **MIT License** 하에 배포됩니다.

```
MIT License

Copyright (c) achrefelouafi (원본)
Copyright (c) sigco3111 (한국어 fork)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🌐 한국어 fork 정보

| 항목 | 값 |
|---|---|
| **포크 시작일** | 2026-08-12 |
| **원본 HEAD** | (원본 저장소 마지막 커밋) |
| **한국어 fork HEAD** | (feat: 한글화 + i18n.js) |
| **배포 플랫폼** | GitHub Pages (`gh-pages` 브랜치) |
| **라이브 도메인** | <https://sigco3111.github.io/RainSystemThreeJS> |

🌧️ **즐거운 빗속 시뮬레이션 되세요!**
