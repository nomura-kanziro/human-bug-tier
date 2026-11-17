# mobile — 휴버대 티어표 모바일 앱 (React Native · Expo)

<!-- readme-overview -->
<img src="../docs/readme/diagrams/arch-mobile.png" alt="모바일 앱 간편 구조" width="100%" />

### 로직 구조

```mermaid
flowchart LR
    APP["App.js<br/>Auth · Agent Provider"] --> NAV["navigation.jsx<br/>하단 탭 + 화면 쌓기"]
    NAV --> SCR["screens/<br/>홈·티어표·게시판·에이전트·내 정보 …"]
    SCR --> API["src/api.js<br/>fetch · NDJSON 스트림 · 8초 제한"]
    API -->|"/api/*"| CF["Cloudflare Pages<br/>/api 프록시"]
    CF --> BE["Express backend<br/>(웹과 같은 API)"]
    BE --> AI["ai-service"]
    CFG["src/config.js<br/>app.json extra.apiBase"] -.-> API
```
<!-- /readme-overview -->

> **화면 구축 단계**(2026-11-17). 뼈대 위에 실제 화면을 붙였다 — 웹과 같은 `/api` 를 쓴다(앱 전용 서버 없음).
> 기록: [`RDMD/frontend/16-mobile/`](../RDMD/frontend/16-mobile/).

## 한눈에

| 항목 | 값 |
|---|---|
| 프레임워크 | React Native 0.88 + **Expo SDK 58**(JavaScript — 웹 프론트 `root-cloudflare/` 와 같은 언어·React 방식) |
| 대상 | Android · iOS 한 코드로 둘 다(EAS Build 로 APK·AAB·IPA) |
| 앱 ID | `com.humanbugtier.app` (Android package · iOS bundleIdentifier) |
| 서버 | 기본 `https://human-bug-tier.com` (`app.json` → `expo.extra.apiBase`), "서버 연결 상태" 화면에서 바꿀 수 있음 |

## 화면

| 화면 | 내용 |
|---|---|
| 홈 | 바로가기·최근 공지 |
| 티어표(탭) | 공식 1~9티어, 3열 그리드, 캐릭터 상세 |
| 게시판(탭) | 제목/@작성자 검색, 20개씩 무한 스크롤, 게시글 상세(티어 배치 읽기 전용)·추천·댓글 |
| 에이전트(탭) | 말로 시키는 작업 — 티어표 초안·내 티어표 분석·게시판/공지 요약·활동 브리핑·통합 검색. 무료 엔진(하루 20회) / Claude 엔진(모델·effort 선택, 휴버토큰). 회원 전용 |
| 내 정보(탭) | 포인트·출석·휴버토큰, 메뉴, 로그아웃 |
| 커스텀 메이커 | 탭 배치(＋로 고르기, 눌러서 옮기기·빼기), 꾸미기, 자동 저장, 게시판 업로드. 에이전트 초안을 그대로 열 수 있다 |
| 휴버토큰 | 보유량·모델별 요금표·구매/후원 신청·신청 내역·사용 내역 |
| 행운 뽑기 | 오늘의 행운 티어(회원 20회·게스트 24시간 1회) |
| 공지 · 로그인 · 서버 연결 상태 | |

## 파일

```
mobile/
├── App.js                 진입(SafeAreaProvider > AuthProvider > AgentProvider)
├── index.js               진입점(registerRootComponent)
├── app.json · eas.json    앱 설정 · 빌드 프로필
├── assets/icon.png        앱 아이콘(웹 PWA 아이콘과 같은 그림)
├── scripts/sync-tiers.js  웹의 tiers.json 을 앱으로 복사(`npm run sync:tiers`)
└── src/
    ├── config.js          서버 주소 · 요청 시간 제한
    ├── api.js             fetch 래퍼 · NDJSON 스트림(apiStream) · 서버 확인 항목
    ├── auth.js            로그인 상태(토큰은 expo-secure-store)
    ├── agent.js           에이전트 봇 상태(대화·엔진·휴버토큰·스트림 이벤트)
    ├── storage.js · theme.js · ui.js   저장 · 라이트/다크 · 공용 컴포넌트
    ├── navigation.jsx     하단 탭 + 화면 쌓기
    ├── data/tiers.json    공식 티어표(복사본 — 직접 고치지 않는다)
    ├── lib/               tiers · format · tierStyle · maker(커스텀 메이커 저장·업로드 payload)
    ├── components/        RichText(공지) · TierView(티어 읽기 전용)
    └── screens/           Home · Tiers · Notice · Board · Login · My · LuckDraw · CustomMaker · Agent · TokenShop · Status
```

## 가볍게 만든 방법

웹보다 기기 사양·회선이 약하므로 무게를 늘리지 않는다.

- 의존성은 꼭 필요한 것만: Expo 기본 + 화면 이동(React Navigation) + `expo-image`(디스크 캐시) + `expo-secure-store`(로그인 토큰) + `@react-native-async-storage/async-storage`(커스텀 메이커 작업 내용). 아이콘 폰트·차트·상태 관리 라이브러리는 쓰지 않는다(탭 아이콘은 이모지).
- 긴 목록은 `FlatList`/`SectionList`(보이는 줄만 그림). 게시판 목록은 배치 데이터를 뺀 가벼운 API(`GET /api/tierlists?view=list&limit&skip`).
- 이미지는 앱에 넣지 않고 서버에서 받아 디스크에 캐시한다. 공식 티어표 데이터만 복사해 둔다.
- 요청은 8초에 끊는다. 에이전트 봇의 해설 글자는 80ms 마다 모아서 한 번에 그린다.
- 움직이는 배경 이펙트는 앱에서 생략하고 테두리 색·배경색만 입힌다.
- Android 릴리스 빌드에 코드 축소(ProGuard)와 리소스 축소(shrinkResources)를 켰다. JS 는 Hermes 바이트코드.

## 실행

```bash
cd mobile
npm install
npx expo start           # QR 코드 → 휴대폰의 Expo Go 앱으로 열기
```

- 로컬 백엔드에 붙이려면 같은 Wi-Fi 에서 `cd backend && npm start` 후, "서버 연결 상태" 화면의 "서버 주소"에 `http://<PC IP>:5000` 을 넣는다(휴대폰의 `localhost` 는 PC 가 아니다).
- 공식 티어표가 바뀌면 `npm run sync:tiers`(웹의 `tiers.json` 복사).
- 코드가 묶이는지만 볼 때: `npm run check`(Android 번들을 `.expo-check/` 에 만든다, gitignore).
- 화면 확인용 웹 미리보기: `npm run web`(`.expo-web/`, gitignore) — 실제 앱이 아니라 react-native-web 로 레이아웃만 본다.

## 설치 파일 만들기 (Android · iOS)

[EAS Build](https://docs.expo.dev/build/introduction/)(Expo 클라우드 빌드)로 만든다. Expo 계정이 필요하다(`npx eas-cli login`).

| 명령 | 결과 | 용도 |
|---|---|---|
| `npm run build:apk` | Android **APK** | 링크로 바로 내려받아 설치(테스트·지인 배포) |
| `npm run build:android` | Android **AAB** | Google Play 등록 |
| `npm run build:ios` | iOS **IPA** | App Store / TestFlight (Apple 개발자 계정 필요) |

처음 빌드할 때 `eas build:configure` 가 프로젝트 ID 를 `app.json` 에 넣는다. 서명 키는 EAS 가 만들어 보관한다 — 키 파일(`*.jks`, `*.p8`, `credentials.json`)은 커밋하지 않는다(`.gitignore`).

## 지금 상태와 다음 단계

- 확인함: Android 번들 생성, 웹 미리보기(390px)로 모든 화면을 운영 API 와 가짜 에이전트 서버에 붙여 눈으로 확인.
- 운영 서버에는 `GET /api/site/status`·`GET /api/tierlists?view=list`·휴버토큰 엔진이 아직 배포되지 않았다 — 배포 전에도 앱은 옛 응답으로 동작한다(상태 화면 1줄만 빨간색).
- 아직 안 한 것: 실제 기기·에뮬레이터 실행, EAS 빌드(Expo 계정 필요), 커스텀 메이커 PNG/PDF 저장(앱이 무거워져 보류), 포커·랜덤 뽑기(웹으로 안내), 가입·계정 찾기(웹으로 안내).
