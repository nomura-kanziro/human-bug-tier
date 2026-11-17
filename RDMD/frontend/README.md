# RDMD / frontend — 프론트엔드 작업 기록

<!-- readme-overview -->
### 로직 구조 — 일지를 찾는 법

```mermaid
flowchart LR
    Q["찾는 화면"] --> N["번호 폴더 = 기능 대역"]
    N --> R["NN-이름-record.md<br/>작업 상세"]
    R --> C["../commit_history<br/>해당 커밋"]
    R --> F["../features<br/>현재 동작"]
```

> 코드 작업 대상은 `root-cloudflare/`(React)입니다. 바닐라 시절 일지는 `root-render/` 기준이니 이력으로만 읽습니다.
<!-- /readme-overview -->

프론트엔드 커밋·작업 상세 일지입니다.  
기능별 폴더 + 순서 번호 + `*-record.md` 파일명으로 관리합니다.

- 일부 파일 상단 YAML의 `legacy_id` 는 옛 번호 체계 참고용 (루트 `information*.md` 는 **삭제됨**)
- 백엔드 일지: [`../backend/README.md`](../backend/README.md) (기능 폴더 + `*-record.md`)
- RDMD 전체 소개: [`../README.md`](../README.md)

## 폴더 구조 (번호 = 기능 대역 순서)

```
RDMD/frontend/
├── README.md
├── 01-common/           # 공통 UI · JWT 유틸 · 전역 변경 · 헤더/사이드 메뉴
├── 02-tier-class/       # 공식 티어 페이지 (인덱스 기록)
├── 03-custom-maker/     # 제작 · 게시판 · 상세 · 업로드 · 꾸미기
├── 04-notice/           # 공지 · 새 소식
├── 05-auth/             # 로그인 · 가입 · 비번 재설정
├── 06-inquiry/          # 문의하기 (Contact_us)
├── 07-admin/            # 관리자 UI · 신고 · 차단 · 행운 뽑기 관리 · 이벤트 디자인
├── 08-notifications/    # 헤더 알림 (교차 참조)
├── 09-deploy-path/      # getBasePath · API Base · 배포 경로
├── 10-luck-draw/        # 행운 뽑기 (오늘의 행운 티어)
├── 11-my-page/          # 유저 프로필 드롭다운 + 마이페이지
├── 12-react/            # 정식 버전 React 이식 (root-cloudflare)
├── 13-event/            # 이벤트 페이지 (퀴즈 · 티어표 공개 · 메모리 게임)
├── 14-guide/            # 가이드 페이지(/guide) + 게임식 가이드 모드
├── 15-ai/               # AI 도우미 화면(/ai) · 에이전트 봇 화면(원형 버튼·모달) — AI 전용 서비스의 프론트 조각
├── 16-docs/             # README 개편 · 이미지 재생성 도구
└── 16-mobile/           # 모바일 앱 mobile/ (React Native · Expo) — 뼈대 · 화면
```

파일명 규칙: `{순서}-{기능키워드}-record.md`

---

## 01-common

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-header-footer-getbasepath-record.md](./01-common/01-header-footer-getbasepath-record.md) | 1 | Header/Footer, getBasePath, 이벤트 |
| [02-project-structure-overview-record.md](./01-common/02-project-structure-overview-record.md) | 2 | 프로젝트 구조·기능 스냅샷 |
| [03-misc-feature-changelog-record.md](./01-common/03-misc-feature-changelog-record.md) | 5 | 기능 추가·수정 요약 |
| [04-jwt-auth-utils-commonjs-record.md](./01-common/04-jwt-auth-utils-commonjs-record.md) | 22 | common.js JWT 유틸·로그아웃 |
| [05-header-sponsor-coffee-btn-record.md](./01-common/05-header-sponsor-coffee-btn-record.md) | — | 헤더 후원(커피) 버튼 · URL 상수 |
| [06-admin-profile-dropdown-record.md](./01-common/06-admin-profile-dropdown-record.md) | — | 어드민도 유저 프로필 드롭다운 사용(전체화면 모달 제거) |
| [07-dropdown-mutual-exclusion-fix-record.md](./01-common/07-dropdown-mutual-exclusion-fix-record.md) | — | 알림 벨↔프로필 드롭다운 동시 열림 버그 수정 (stopPropagation 함정) |
| [08-home-preview-and-quick-nav-record.md](./01-common/08-home-preview-and-quick-nav-record.md) | — | 메인 퀵 스크롤·메이커 미리보기·가로 폭 |
| [09-design-system-refresh-record.md](./01-common/09-design-system-refresh-record.md) | — | 디자인 고도화 1차 — 서체(Pretendard)·디자인 토큰·공용 마감 + 인증/게시판/행운 뽑기 정리 |
| [10-theme-auto-switch-seoul-record.md](./01-common/10-theme-auto-switch-seoul-record.md) | — | 테마 자동 전환 — 서울 시각 기준 + 수동 선택은 다음 전환 시각까지만 유지 |
| [11-loading-screen-record.md](./01-common/11-loading-screen-record.md) | — | 로딩 화면 — 정적 오버레이로 실제 대기 구간에 보이게(지연 없이 즉시 제거) + 로고/폰트 대역폭 경쟁 해소 |
| [12-design-modernization-2-record.md](./01-common/12-design-modernization-2-record.md) | — | 디자인 현대화 2차 — 전 페이지 순회(공통 헤더·푸터·404, 티어표, 공지, 문의, 게시글 상세, 알림, 마이페이지, 메이커, 관리자) |
| [13-header-menu-expand-record.md](./01-common/13-header-menu-expand-record.md) | — | 헤더 메뉴 3개 → 5개 — 이벤트 독립 + 공지·소식(공지사항·새 소식) 신설(맨 앞 배치), 좁은 데스크톱 넘침 수정 |
| [14-header-dropdown-click-record.md](./01-common/14-header-dropdown-click-record.md) | — | 헤더 드롭다운 hover → 클릭식(바깥 클릭·Esc 닫기) + 사이드 메뉴 하위 항목 간격 83→46px |
| [15-quick-card-submenu-gap-record.md](./01-common/15-quick-card-submenu-gap-record.md) | — | 메인 화면 퀵카드(커스텀 메이커·행운 뽑기) 하위 링크 간격 0→8px |
| [16-theme-contrast-audit-record.md](./01-common/16-theme-contrast-audit-record.md) | — | 전 페이지 라이트/다크 색 겹침 전수 점검 — 다크 티어표 6~9등급 이름·노란 버튼 파란 글자·찾기 탭 등 수정 |
| [17-agent-folders-authority-record.md](./01-common/17-agent-folders-authority-record.md) | — | 에이전트 폴더 대문자화 · 구조 통일 · 최고 권한 확대 |
| [18-agent-folders-five-record.md](./01-common/18-agent-folders-five-record.md) | — | 실무 에이전트 폴더 5종(Gemini·Ollama·Opencode·Kimi·Windsurf) 추가, 12종으로 문서 정렬 |
| [14-side-menu-account-mobile-header-record.md](./01-common/14-side-menu-account-mobile-header-record.md) | — | 사이드 메뉴 맨 아래 계정 영역(비로그인 로그인 / 로그인 프로필·내 게시글·로그아웃) + 모바일 헤더 버튼·테마 스위치 축소 (1.0.2) |

## 02-tier-class

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-tier-pages-layout-index-record.md](./02-tier-class/01-tier-pages-layout-index-record.md) | 1 (교차) | 티어 페이지 레이아웃 관련 인덱스 |
| [02-tier6-9-images-placement-record.md](./02-tier-class/02-tier6-9-images-placement-record.md) | — | 6~9티어 이미지 연결, 1·2티어 재배치 |
| [03-kita-kintaro-2tier-record.md](./02-tier-class/03-kita-kintaro-2tier-record.md) | — | 2티어 키타 킨타로 추가 |
| [04-tier1-heiji-satake-images-record.md](./02-tier-class/04-tier1-heiji-satake-images-record.md) | — | 1티어 헤이지 jpg 교체 · 사타케 이미지 |
| [05-satake-hirohumi-9tier-record.md](./02-tier-class/05-satake-hirohumi-9tier-record.md) | — | 사타케 히로후미 9티어 표 추가 |
| [06-tier1-2-reorder-record.md](./02-tier-class/06-tier1-2-reorder-record.md) | — | 1·2티어 순서 재배치 |
| [07-sergio-hozaki-reorder-record.md](./02-tier-class/07-sergio-hozaki-reorder-record.md) | — | 세르지오 1정(라이덴 뒤)·호자키 2갑(다비츠 뒤) |
| [08-hayami-taiki-duplicate-record.md](./02-tier-class/08-hayami-taiki-duplicate-record.md) | — | 5티어 하야미 타이키(이미지 없는 상자) · 7티어 카타쿠라 중복 제거 |
| [09-tier1-2-update-record.md](./02-tier-class/09-tier1-2-update-record.md) | — | 1·2티어 수정(우류 1장·츠루기 갑급·세르지오 정급 맨 앞·이미지 교체)·9티어 야시키 중복 + 티어 데이터 정본은 `tiers.json`(extract 금지) |
| [10-tier7-9-fix-record.md](./02-tier-class/10-tier7-9-fix-record.md) | — | 7~9티어 이름·이미지 정정(가짜 미도·마네다·요네쿠라 추가, 야시키 마사나리 오타, 사진 교체) |
| [11-tier2-mu-grade-record.md](./02-tier-class/11-tier2-mu-grade-record.md) | — | 2티어 무급 신설, 6명 이동(이미지는 그대로), 행운 뽑기 풀·AI 지식 반영 |

## 03-custom-maker

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-maker-page-complete-record.md](./03-custom-maker/01-maker-page-complete-record.md) | 4 | 제작 페이지 완료 |
| [02-board-frontend-record.md](./03-custom-maker/02-board-frontend-record.md) | 8 | 게시판 프론트 |
| [03-post-detail-frontend-record.md](./03-custom-maker/03-post-detail-frontend-record.md) | 9 | 포스트 상세 프론트 |
| [04-board-api-search-report-record.md](./03-custom-maker/04-board-api-search-report-record.md) | 19 | 게시판 API·검색·신고 |
| [05-post-detail-comments-likes-record.md](./03-custom-maker/05-post-detail-comments-likes-record.md) | 20 | 상세·댓글·좋아요 |
| [06-maker-upload-to-board-record.md](./03-custom-maker/06-maker-upload-to-board-record.md) | 21 | 제작→게시판 업로드 |
| [07-post-edit-and-mobile-tap-record.md](./03-custom-maker/07-post-edit-and-mobile-tap-record.md) | — | 본인 글 수정 · 모바일 탭 배치 |
| [08-post-edit-button-between-share-report-record.md](./03-custom-maker/08-post-edit-button-between-share-report-record.md) | — | 공유·신고 사이 수정하기 |
| [09-upload-modal-title-content-thumb-record.md](./03-custom-maker/09-upload-modal-title-content-thumb-record.md) | — | 업로드 모달·상세 내용 |
| [10-pool-viewport-arrows-record.md](./03-custom-maker/10-pool-viewport-arrows-record.md) | — | 캐릭터 풀 뷰포트 화살표(티어표·풀 끝) |
| [11-tier-decorate-record.md](./03-custom-maker/11-tier-decorate-record.md) | — | 티어표 꾸미기(테두리 색·배경 이펙트·등급별 테마) |
| [12-maker-select-search-record.md](./03-custom-maker/12-maker-select-search-record.md) | — | 메이커 Ctrl/Shift 다중 선택 · 풀 검색(추천 5명) · 드래그 자동 스크롤·▲▼ React 이식 · 이벤트 참여 버튼 |
| [13-png-skip-empty-tier-record.md](./03-custom-maker/13-png-skip-empty-tier-record.md) | — | PNG 저장 시 캐릭터가 없는 등급 건너뛰기(PDF는 그대로 9쪽 포함) |
| [14-decorate-halloween-fx-color-record.md](./03-custom-maker/14-decorate-halloween-fx-color-record.md) | — | 꾸미기 — 배경 이펙트 "할로윈" 추가 + 이펙트 색 고르기(기본색·스와치·직접 선택, 짝색 자동) |

## 04-notice

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-notice-modal-frontend-record.md](./04-notice/01-notice-modal-frontend-record.md) | 6 | 공지 섹션·모달 |
| [02-notice-folder-pages-record.md](./04-notice/02-notice-folder-pages-record.md) | 10 | notice 폴더·페이지 |
| [03-notice-system-integration-record.md](./04-notice/03-notice-system-integration-record.md) | 18 | 공지 시스템 연동·상세 |
| [04-youtube-news-images-record.md](./04-notice/04-youtube-news-images-record.md) | — | 유튜브 새 소식 이미지·링크 |
| [05-notice-title-dot-gap-record.md](./04-notice/05-notice-title-dot-gap-record.md) | — | 전체 공지·새 소식 목록 제목 앞 점과 글자 간격 |

## 05-auth

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-login-signup-find-pages-record.md](./05-auth/01-login-signup-find-pages-record.md) | 11 | 로그인/가입/찾기 페이지 |
| [02-login-api-profile-ui-record.md](./05-auth/02-login-api-profile-ui-record.md) | 12 | 로그인 API·프로필 UI |
| [03-user-auth-jwt-frontend-record.md](./05-auth/03-user-auth-jwt-frontend-record.md) | 23 | 유저 인증 프론트 API |
| [04-password-reset-frontend-record.md](./05-auth/04-password-reset-frontend-record.md) | 25 | 비밀번호 재설정 |

## 06-inquiry

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-contact-api-first-link-record.md](./06-inquiry/01-contact-api-first-link-record.md) | 13 | Contact 1차 API 연동 |
| [02-inquiry-edit-delete-report-record.md](./06-inquiry/02-inquiry-edit-delete-report-record.md) | 15 | 수정·삭제·신고 |
| [03-answers-report-ui-record.md](./06-inquiry/03-answers-report-ui-record.md) | 16 | 답변·신고 UI |

## 07-admin

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-comment-management-ui-record.md](./07-admin/01-comment-management-ui-record.md) | 3 | 댓글 관리 UX |
| [02-comment-detail-filters-block-record.md](./07-admin/02-comment-detail-filters-block-record.md) | 7 | 상세·필터·차단 |
| [03-admin-login-frontend-record.md](./07-admin/03-admin-login-frontend-record.md) | 14 | 관리자 로그인 |
| [04-comment-user-block-api-ui-record.md](./07-admin/04-comment-user-block-api-ui-record.md) | 17 | 유저·차단 API UI |
| [05-jwt-login-tier-report-ui-record.md](./07-admin/05-jwt-login-tier-report-ui-record.md) | 24 | JWT + 티어 신고 UI |
| [06-admin-api-custom-display-fix-record.md](./07-admin/06-admin-api-custom-display-fix-record.md) | 26 | admin_api · 표시 수정 |
| [07-auth-middleware-admin-routes-record.md](./07-admin/07-auth-middleware-admin-routes-record.md) | 28 | requireAdmin 연동 노트 |
| [08-comment-notice-ui-polish-record.md](./07-admin/08-comment-notice-ui-polish-record.md) | 29 | 댓글/공지 관리 UI 강화 |
| [09-user-delete-button-record.md](./07-admin/09-user-delete-button-record.md) | — | 등록 회원 삭제 버튼 |
| [10-admin-button-spacing-record.md](./07-admin/10-admin-button-spacing-record.md) | — | 관리자 페이지 버튼 간격 확대(표 조작 버튼 8px · 툴바 8px, 좁은 쌍 50→0건) |
| [11-admin-quicknav-record.md](./07-admin/11-admin-quicknav-record.md) | — | 관리자 "빠른 이동" 태그 바 — 누르면 해당 기능으로 스크롤(sticky·스크롤 스파이·해시 연동) |
| [12-admin-luck-manager-record.md](./07-admin/12-admin-luck-manager-record.md) | — | 관리자 "행운 뽑기 관리" — 회원 목록·기록 탭 4개·포인트 내역, [관리자]·[탈퇴] 배지 |
| [13-event-design-record.md](./07-admin/13-event-design-record.md) | — | 관리자 "이벤트 디자인 적용" — 할로윈·크리스마스 사이트 배경 ON/OFF(한 번에 하나), 휴버대 모티프 |

## 08-notifications

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-header-notification-ui-index-record.md](./08-notifications/01-header-notification-ui-index-record.md) | cross-ref | 헤더 알림 UI 인덱스 |
| [02-notifications-detail-page-record.md](./08-notifications/02-notifications-detail-page-record.md) | — | 알림 상세 페이지(탭 4개 + 정렬/필터 select) |

## 09-deploy-path

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-getbasepath-api-base-deploy-frontend-record.md](./09-deploy-path/01-getbasepath-api-base-deploy-frontend-record.md) | 27 | 경로·API Base·배포 프론트 |
| [02-cloudflare-pages-static-preview-record.md](./09-deploy-path/02-cloudflare-pages-static-preview-record.md) | — | Cloudflare Pages 정적 미리보기 (`human-bug-tier`) |
| [03-root-cloudflare-split-record.md](./09-deploy-path/03-root-cloudflare-split-record.md) | — | 루트 프론트 → `root-cloudflare/` · `root-render/` |
| [04-react-rewrite-plan-record.md](./09-deploy-path/04-react-rewrite-plan-record.md) | — | React 정식 기획 · Cloudflare 작업 중지 |
| [05-cloudflare-pages-api-proxy-record.md](./09-deploy-path/05-cloudflare-pages-api-proxy-record.md) | — | Pages `/api` → Oracle 백엔드 프록시(Pages Function) · 워크플로 빌드 후 `dist` 배포 · CI 시크릿 누락 |

## 10-luck-draw

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-luck-draw-record.md](./10-luck-draw/01-luck-draw-record.md) | — | 오늘의 행운 티어 프론트 연동·게스트 체크 모드 |
| [02-home-luck-widget-record.md](./10-luck-draw/02-home-luck-widget-record.md) | — | 메인 행운 뽑기 위젯·스테이지 |

## 11-my-page

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-my-page-record.md](./11-my-page/01-my-page-record.md) | — | 유저 프로필 드롭다운 + 마이페이지(게시글·뽑기 집계) |
| [02-profile-management-record.md](./11-my-page/02-profile-management-record.md) | — | 마이페이지 프로필 관리(사진 리사이즈·닉네임 변경) |

## 12-react

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-react-phase1-3-record.md](./12-react/01-react-phase1-3-record.md) | — | root-cloudflare 를 Vite+React 로 교체 — 1~3단계(스캐폴드·레이아웃·홈/티어/공지) |
| [02-react-tier-maker-luck-record.md](./12-react/02-react-tier-maker-luck-record.md) | — | 공식 티어표 단일 페이지 navbar + 커스텀 메이커·행운 뽑기 React 이식 |
| [03-react-parity-complete-record.md](./12-react/03-react-parity-complete-record.md) | — | 바닐라 기능 100% 반영 — sync:render 스크립트 · 꾸미기 · 인증 · 게시판 · 마이페이지 · 알림 · 문의 · 관리자 |

## 13-event

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-event-page-record.md](./13-event/01-event-page-record.md) | — | 이벤트 페이지 신설 — 매일 간단 퀴즈 · 티어표 공개(뼈대·관리자 전용) · 메모리 게임 + 로고 조명 다크 모드 한정 |
| [02-admin-event-management-record.md](./13-event/02-admin-event-management-record.md) | — | 관리자 페이지 "이벤트 관리" — 메모리 기록 이벤트를 관리자가 열기/닫기/정산 + 티어표 공개 관리 이전 |
| [03-showcase-launch-record.md](./13-event/03-showcase-launch-record.md) | — | 티어표 공개 정식 오픈 — 회원 출품(새로 제작/올린 글)·투표 + 관리자 접수 시작 예약·우승작 직접 선정 |

## 14-guide

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-guide-mode-record.md](./14-guide/01-guide-mode-record.md) | — | 가이드 전용 페이지(`/guide`) + 게임식 "가이드 모드"(어둡게·강조·말풍선·왼쪽 아래 ✕ 종료), 스테이지 5개 |

## 15-ai

AI 기능은 프론트·백엔드·AI 서비스에 걸쳐 있어 **세 곳에 나눠 기록**한다(서로 링크): 화면(여기) · [`../backend/10-ai/`](../backend/README.md) · 서비스 [`../ai/`](../ai/README.md).

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-ai-helper-page-record.md](./15-ai/01-ai-helper-page-record.md) | — | AI 도우미 화면(`/ai`) — 휴버봇 대화창·추천 질문 3개·출처/fallback 배지, 대화는 브라우저 탭에만 |
| (이어서) [`../ai/07-agent-engines-hubertoken-record.md`](../ai/07-agent-engines-hubertoken-record.md) | `dc9f084` | 엔진 고르기(무료 / Claude 모델·effort)·휴버토큰 충전 패널(`AgentBotPanels.jsx`)·관리자 휴버토큰 관리(`AdminAiTokens.jsx`) |
| [02-agent-bot-ui-record.md](./15-ai/02-agent-bot-ui-record.md) | `3559ed2` | 휴버대 에이전트 봇 화면 — 오른쪽 아래 원형 버튼·대형 모달, 라우트 바깥 상태(닫아도 작업 계속), 요금표 상시 표시, 결과 카드 5종, 초안을 커스텀 메이커로 열기, NDJSON 스트림(`apiStream`) |

---

## informationN → 새 경로

| N | 경로 |
|---|------|
| 1 | `01-common/01-header-footer-getbasepath-record.md` (+ tier-class 교차) |
| 2 | `01-common/02-project-structure-overview-record.md` |
| 3 | `07-admin/01-comment-management-ui-record.md` |
| 4 | `03-custom-maker/01-maker-page-complete-record.md` |
| 5 | `01-common/03-misc-feature-changelog-record.md` |
| 6 | `04-notice/01-notice-modal-frontend-record.md` |
| 7 | `07-admin/02-comment-detail-filters-block-record.md` |
| 8 | `03-custom-maker/02-board-frontend-record.md` |
| 9 | `03-custom-maker/03-post-detail-frontend-record.md` |
| 10 | `04-notice/02-notice-folder-pages-record.md` |
| 11 | `05-auth/01-login-signup-find-pages-record.md` |
| 12 | `05-auth/02-login-api-profile-ui-record.md` |
| 13 | `06-inquiry/01-contact-api-first-link-record.md` |
| 14 | `07-admin/03-admin-login-frontend-record.md` |
| 15 | `06-inquiry/02-inquiry-edit-delete-report-record.md` |
| 16 | `06-inquiry/03-answers-report-ui-record.md` |
| 17 | `07-admin/04-comment-user-block-api-ui-record.md` |
| 18 | `04-notice/03-notice-system-integration-record.md` |
| 19 | `03-custom-maker/04-board-api-search-report-record.md` |
| 20 | `03-custom-maker/05-post-detail-comments-likes-record.md` |
| 21 | `03-custom-maker/06-maker-upload-to-board-record.md` |
| 22 | `01-common/04-jwt-auth-utils-commonjs-record.md` |
| 23 | `05-auth/03-user-auth-jwt-frontend-record.md` |
| 24 | `07-admin/05-jwt-login-tier-report-ui-record.md` |
| 25 | `05-auth/04-password-reset-frontend-record.md` |
| 26 | `07-admin/06-admin-api-custom-display-fix-record.md` |
| 27 | `09-deploy-path/01-getbasepath-api-base-deploy-frontend-record.md` |
| 28 | `07-admin/07-auth-middleware-admin-routes-record.md` |
| 29 | `07-admin/08-comment-notice-ui-polish-record.md` |

---

## 새 프론트 기록 추가

1. 기능 폴더 선택 (없으면 `10-…` 추가 후 이 README 갱신)
2. 폴더 안 다음 번호: `NN-키워드-record.md`
3. 상단 YAML 예:

```yaml
---
source: (optional commit note)
area: frontend
---
```

4. 본문 템플릿: [`../guides/rdmd-writing.md`](../guides/rdmd-writing.md)  
5. 큰 변경이면 [`../summary/work-history.md`](../summary/work-history.md) · 이 README 표 한 줄 갱신

## 16-docs

| 문서 | 번호 | 내용 |
|------|------|------|
| [01-readme-overhaul-record.md](./16-docs/01-readme-overhaul-record.md) | — | README 전면 개편 — 실제 화면 GIF · PNG, 프레임워크 그림, 전 README 로직 다이어그램, 격리 캡처 도구 |
| [02-legal-docs-overhaul-record.md](./16-docs/02-legal-docs-overhaul-record.md) | — | LICENSE · SECURITY · CONTRIBUTING 고도화 — 라이선스 조항, 비공개 제보 채널, 적용된 보안 장치, 관리자 지정·오프보딩 |

## 16-mobile

모바일 앱(`mobile/`, React Native · Expo SDK 58)은 프론트의 한 갈래로 여기 기록한다. 사용법은 [`../../mobile/README.md`](../../mobile/README.md).

| 파일 | legacy | 요약 |
|------|--------|------|
| [01-mobile-skeleton-record.md](./16-mobile/01-mobile-skeleton-record.md) | `97e2372` | 모바일 앱 뼈대 — 서버 연결 상태 확인 화면, Expo 선택 이유, 경량화(의존성 6개·Hermes 1.5MB·축소 빌드), EAS 빌드 프로필, `/api/site/status` |
| [02-mobile-screens-record.md](./16-mobile/02-mobile-screens-record.md) | — | 모바일 화면 구축 — 하단 탭·홈·티어표·공지·게시판·로그인·내 정보·행운 뽑기·커스텀 메이커·에이전트 봇·휴버토큰, 경량화 판단, 웹 미리보기 확인 |
