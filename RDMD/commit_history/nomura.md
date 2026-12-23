# nomura — 커밋 기록 (전체)

| 항목 | 내용 |
|------|------|
| **작성자** | nomura |
| **역할** | 창시자 / 메인 작업자 |
| **git user** | nomura (일부 PR merge: nomura-kanziro) |
| **저장소** | human-bug-tier |
| **정렬** | **과거 → 현재** (위 = 오래됨, 아래 = 최신) |
| **커밋 수** | 432 |
| **기간** | 2026-03-20 ~ 2026-12-23 |
| **명세** | [README.md](./README.md) 필드·템플릿 준수 |

> 폴더 안내: [README.md](./README.md)  ·  상세 기능 일지: [../frontend/](../frontend/README.md) · [../backend/](../backend/README.md)
>
> 목차 링크는 각 커밋 단축 해시 앵커(`#c70f64f`)로 이동합니다.
>
> **필수 규칙**: 커밋·푸시 **전** 이 파일에 작성 후 스테이징에 포함 ([README 필수 절차](./README.md)).
>
> **새 커밋 추가 위치**: 목차 표 **맨 아래 행** + 커밋 상세 **맨 아래 블록**.
>
> **message** = git 커밋 메시지 **원문**.  **요약** = 그 커밋이 한 일을 사람이 읽기 쉽게 풀어 쓴 설명(메시지 복붙 아님).
>
> **범위·요약·주요 파일** 은 메시지/변경 경로로 자동 생성했습니다. 더 정확한 요약이 필요하면 수동 수정하세요.

---

## 목차

| # | 날짜 | hash | 메시지 |
|--:|------|------|--------|
| 1 | 2026-03-20 | [`c70f64f`](#c70f64f) | 프런트 대략 모습 |
| 2 | 2026-05-06 | [`32a2dce`](#32a2dce) | feat : [와나카, 이쥬인, 푸트라, 디아블로, 스포야마 추락] [샤모 떡상] |
| 3 | 2026-05-06 | [`557521e`](#557521e) | feat : Contact us -> Contact_us로 폴더 변경 |
| 4 | 2026-05-09 | [`2e6b683`](#2e6b683) | feat, fix : 홈페이지 : html헤더 및 푸터 상속 방식으로 변경 css도 따로 Header_Footer.css를 만들어서 헤더 ... |
| 5 | 2026-05-10 | [`e683ac3`](#e683ac3) | feat, fix : tier-class에서 2티어 부터 다 가운데 정렬 위치를 바꿈 Contact_us에다 통합 헤더, 푸터 기능 달음.... |
| 6 | 2026-05-10 | [`402b1cd`](#402b1cd) | feat, fix : 어드민 전용 페이지 만듦. 그리고 현재 common.js에서 admin/comments 폴더로 상속을 하려는데 차질이 생김 |
| 7 | 2026-05-10 | [`97dd4b0`](#97dd4b0) | feat, fix : 헤더, 푸터 링크 기능 및 로고 이미지 구현 문제 해결 |
| 8 | 2026-05-10 | [`4f2e22d`](#4f2e22d) | feat, fix : 어드민 로그인 구현 netlify function -> node.js로 변경 로그인 관련하여 헤더에 햄버거 바로 왼쪽... |
| 9 | 2026-05-10 | [`da9eb6a`](#da9eb6a) | fix : 모달 관련하여 관리자 페이지 링크 클릭 시 404가 뜨는 문제가 생겨서 고침 |
| 10 | 2026-05-13 | [`dda14b0`](#dda14b0) |  feat: 관리자 댓글 상세 페이지 + 필터/검색/토글 기능 완성 |
| 11 | 2026-05-13 | [`f83a2eb`](#f83a2eb) | fix : 이름 변경 home.html -> index.html |
| 12 | 2026-05-13 | [`ab09e09`](#ab09e09) | Merge pull request #1 from nomura-kanziro/main |
| 13 | 2026-05-13 | [`2e11628`](#2e11628) | feat : 관리자 댓글 관리 페이지에 파란 네비게이션 + 필터 + 검색 + 정렬 + 페이지네이션 추가 |
| 14 | 2026-05-13 | [`6c001a2`](#6c001a2) | Merge branch 'master' of https://github.com/nomura-kanziro/human-bug-tier |
| 15 | 2026-05-13 | [`4497f7e`](#4497f7e) | config : information3.md 추가 |
| 16 | 2026-05-15 | [`a746539`](#a746539) | feat(custom-maker): 커스텀 티어 메이커 페이지 완성 |
| 17 | 2026-05-15 | [`dd60eed`](#dd60eed) | config : 커스텀 메이커 페이지 보고서 정리한 md 파일 제작 |
| 18 | 2026-05-23 | [`87ca4aa`](#87ca4aa) | 공통 레이아웃(header/footer) 동적 로드 및 경로 자동 보정 기능 추가 - header.html, footer.html 분리 및... |
| 19 | 2026-05-23 | [`7b9f102`](#7b9f102) | feat : index..html, common.css, common.js 에서 상세 모달 페이지 기능 구현 |
| 20 | 2026-05-23 | [`760cc00`](#760cc00) | feat : 공지사항 섹션 (대칭 맞춤 버전) |
| 21 | 2026-05-24 | [`36c49d1`](#36c49d1) | feat, fix : 댓글 관리/상세(comment-management.js, comment-detail.js) - 상세 페이지 답변 필터... |
| 22 | 2026-05-30 | [`66c3100`](#66c3100) | config : backend 관련 md 파일 업로드 |
| 23 | 2026-05-30 | [`c46503a`](#c46503a) | feat : node_modules/ 추가 |
| 24 | 2026-05-30 | [`345a4d6`](#345a4d6) | feat : 기본 서버 제작 후mongoDB 연결 성공 |
| 25 | 2026-05-30 | [`01f3a3d`](#01f3a3d) | feat: 경로 보정 및 커스텀 메이커 게시판 페이지 추가 |
| 26 | 2026-05-30 | [`78d086a`](#78d086a) | style: 커스텀 메이커 게시판 UI 스타일링 개선 |
| 27 | 2026-05-31 | [`68285e4`](#68285e4) | feat: 게시판 헤더에 눈 아이콘 추가 및 스타일 개선 |
| 28 | 2026-05-31 | [`e637e4d`](#e637e4d) | feat(frontend): 커스텀 메이커 게시판 프론트엔드 구조 완성 |
| 29 | 2026-06-01 | [`721ea20`](#721ea20) | docs: 주요 프론트엔드/백엔드 작업 내역 문서화 (RDMD 폴더) |
| 30 | 2026-06-01 | [`d24d833`](#d24d833) | feat: 커스텀 메이커 게시판 상세(포스트) 페이지 프론트엔드 구조 완성 |
| 31 | 2026-06-01 | [`9d003eb`](#9d003eb) | docs: 커스텀 메이커 게시판 상세(포스트) 페이지 작업 내역 문서화 |
| 32 | 2026-06-02 | [`819b2a5`](#819b2a5) | feat(post): 커스텀 메이커 게시판 상세 페이지 프론트엔드 구현 |
| 33 | 2026-06-02 | [`120e986`](#120e986) | style(contact): Contact_us 입력창 스타일 정리 및 간격 조정 |
| 34 | 2026-06-03 | [`c8971d0`](#c8971d0) | docx : information9.md << 업데이트 |
| 35 | 2026-06-05 | [`7a0f861`](#7a0f861) | style(post): post-detail 제목과 액션 버튼 중앙 정렬 |
| 36 | 2026-06-05 | [`7c79dce`](#7c79dce) | feat : index.html에 메인 페이지 퀵 네비게이션 블록 추가 커스텀 메이커, 티어표, 행운 뽑기 섹션을 카드형 UI로 구성 공지... |
| 37 | 2026-06-06 | [`835762b`](#835762b) | feat : notice 폴더 구조 완성: notice.html, all_notices.html, news.html 페이지 추가 공지사항 ... |
| 38 | 2026-06-06 | [`767e829`](#767e829) | docx : information10.md 추가후 공지사항 파일 제작 완료 |
| 39 | 2026-06-07 | [`de28858`](#de28858) | feat(contact): Contact_us 로그인 이동 처리 함수 추가 |
| 40 | 2026-06-07 | [`68b3b84`](#68b3b84) | feat(auth): 아이디/비밀번호 찾기 페이지 추가 및 로그인 네비게이션 개선 |
| 41 | 2026-06-07 | [`dadb2d9`](#dadb2d9) | feat(notice): 공지 목록 UI 개선 및 전체/새소식 목록 페이지 추가 |
| 42 | 2026-06-07 | [`e2705ac`](#e2705ac) | docx : commit: dadb2d9 << 관련 내용 추가 작성 |
| 43 | 2026-06-07 | [`c4eee33`](#c4eee33) | docx : login 관련 내용의 대해서 내용 작성 |
| 44 | 2026-06-08 | [`675a158`](#675a158) | feat(api): 티어리스트 CRUD 시작 — 모델, 컨트롤러, 라우트 및 서버 연결 추가 |
| 45 | 2026-06-08 | [`3a1f9c9`](#3a1f9c9) | feat(models): 티어리스트 모델 추가 (TierList) |
| 46 | 2026-06-08 | [`02cf378`](#02cf378) | feat(auth): 사용자 모델 추가 (User) |
| 47 | 2026-06-09 | [`8ca982b`](#8ca982b) | feat(auth): 로그인 기능 백엔드 연동 및 일반 사용자 프로필 UI 개선 |
| 48 | 2026-06-10 | [`5565dae`](#5565dae) | feat(Contact_us): 문의 페이지 프론트엔드 백엔드 1차 연동 |
| 49 | 2026-06-10 | [`7a6a8b7`](#7a6a8b7) | feat(api): 문의(Inquiry) CRUD 및 답변 기능 추가 — 모델, 컨트롤러, 라우트 및 서버 연결 |
| 50 | 2026-06-11 | [`1539d6e`](#1539d6e) | feat(admin): MongoDB 기반 관리자 로그인 API 및 프론트 연동 |
| 51 | 2026-06-11 | [`482313c`](#482313c) | feat(inquiry): 문의사항 수정/삭제/신고 기능 백엔드 API 연동 |
| 52 | 2026-06-11 | [`04167c5`](#04167c5) | chore(gitignore): mcps 디렉토리 제외 추가 |
| 53 | 2026-06-11 | [`f0ca6ad`](#f0ca6ad) | chore(deps): backend 의존성 lockfile 업데이트 |
| 54 | 2026-06-12 | [`4d415a8`](#4d415a8) | feat(Contact_us): 문의/답변 백엔드 API 연동 |
| 55 | 2026-06-12 | [`9d9066e`](#9d9066e) | feat(inquiry): 답변 등록/신고/삭제 API 추가 |
| 56 | 2026-06-15 | [`297a0e5`](#297a0e5) | feat: 어드민 댓글·유저 관리 페이지 백엔드 연동 및 차단 기능 구현 |
| 57 | 2026-06-15 | [`fbdcd19`](#fbdcd19) | feat: 공지사항 시스템 프론트엔드·백엔드 연동 및 상세 페이지 구현 |
| 58 | 2026-06-15 | [`649ce6a`](#649ce6a) | docs : frontend, backend 파일 관련 정리 md 작성 |
| 59 | 2026-06-16 | [`3e82458`](#3e82458) | feat(custom-maker): 게시판 댓글·상세 페이지·본인 글 삭제 |
| 60 | 2026-06-16 | [`8fbbe60`](#8fbbe60) | feat(auth): JWT 인증, 좋아요 중복 방지, 계정 복구, 관리자 티어 신고 |
| 61 | 2026-06-16 | [`91cb6ab`](#91cb6ab) | feat : 3티어표에 추가할 인물들 |
| 62 | 2026-06-16 | [`3c80203`](#3c80203) | docs : frontend, backend 관련 문서 기록 정리 |
| 63 | 2026-06-16 | [`bfee66d`](#bfee66d) | fix(auth): 비밀번호 찾기 실패 수정 — getJwtSecret export 추가 |
| 64 | 2026-06-16 | [`d49ca7d`](#d49ca7d) | feat(custom-maker): 로그인 유저 내 게시글 보기 연동 |
| 65 | 2026-06-16 | [`d38f58e`](#d38f58e) | fix : quick-card << 공유 티어 -> 이벤트 << 변경 |
| 66 | 2026-06-16 | [`f102dcd`](#f102dcd) | feat : 우룡, 발로 << 이미지 추가 |
| 67 | 2026-06-16 | [`2a522eb`](#2a522eb) | 어드민 커스텀 게시판 관리로 변경 |
| 68 | 2026-06-17 | [`77e1002`](#77e1002) | feat(backend): 알림 API·모델·설정 기반 구축 |
| 69 | 2026-06-17 | [`849dc03`](#849dc03) | feat(backend): 문의·티어·공지 알림 트리거 연동 |
| 70 | 2026-06-17 | [`cd5d8bc`](#cd5d8bc) | feat(frontend): 헤더 로그인 버튼 및 알림 벨 UI |
| 71 | 2026-06-17 | [`d45acea`](#d45acea) | feat(frontend): 어드민 숨김 로그인 진입 추가 |
| 72 | 2026-06-17 | [`c3be96c`](#c3be96c) | feat(frontend): 알림 딥링크 커스텀 메이커 댓글 스크롤 |
| 73 | 2026-06-17 | [`493e2bc`](#493e2bc) | feat(frontend): 알림 딥링크 문의사항 답변 스크롤 |
| 74 | 2026-06-18 | [`150e556`](#150e556) | fix : logo 배경제거 |
| 75 | 2026-06-18 | [`8ecfddc`](#8ecfddc) | fix(auth): 비밀번호 재설정 링크 만료 오류 수정 |
| 76 | 2026-06-18 | [`a3ee179`](#a3ee179) | fix(admin): 어드민 커스텀 메이커 게시글/댓글 미표시 문제 수정 |
| 77 | 2026-06-19 | [`01bddd4`](#01bddd4) | fix(deploy): GitHub Pages 경로 및 API 설정 지원 |
| 78 | 2026-06-19 | [`3ca3e66`](#3ca3e66) | Revert "fix(deploy): GitHub Pages 경로 및 API 설정 지원" |
| 79 | 2026-06-20 | [`6afed99`](#6afed99) | chore(deploy): add render.yaml for Render.com deployment |
| 80 | 2026-06-20 | [`7c328f6`](#7c328f6) | fix(deploy): unify get*ApiBase() logic for local + Render.com (relative URLs ... |
| 81 | 2026-06-20 | [`4f78c6e`](#4f78c6e) | chore(deploy): prepare for Render.com deployment |
| 82 | 2026-06-20 | [`437dfbf`](#437dfbf) | feat(middleware): introduce proper auth middleware and secure admin routes |
| 83 | 2026-06-20 | [`90b90d8`](#90b90d8) | feat(admin): enhance admin comment and tier board management |
| 84 | 2026-06-20 | [`77dadaa`](#77dadaa) | fix(deploy): GitHub Actions / GitHub Pages header/footer 404 + nav links 해결 (... |
| 85 | 2026-06-20 | [`42a15d5`](#42a15d5) | docs(RDMD): 6월 18일 이후 작업 로그 정리 (프론트엔드 information25-29, 백엔드 backend_25-29) |
| 86 | 2026-06-20 | [`2484719`](#2484719) | config : node.js 기반으로 ignore 기능 추가 |
| 87 | 2026-06-20 | [`56d8bd6`](#56d8bd6) | docs: add comprehensive README files |
| 88 | 2026-06-20 | [`180f8f5`](#180f8f5) | fix(deploy): GitHub Pages static preview에서 백엔드 API 호출 오류 방지 |
| 89 | 2026-06-20 | [`b7d51ae`](#b7d51ae) | fix(deploy): GitHub Pages 배포에서 header/footer 로드 안 되는 문제 해결 |
| 90 | 2026-06-20 | [`fbc047c`](#fbc047c) | fix: admin login redirect and inquiry answer auth for admin users |
| 91 | 2026-06-20 | [`341a2d1`](#341a2d1) | feat : 야기라 카즈미츠 추가 |
| 92 | 2026-06-20 | [`9dc97ed`](#9dc97ed) | Add tier 4-5 character images |
| 93 | 2026-06-20 | [`c673e86`](#c673e86) | Update tier 4-5 HTML with character images |
| 94 | 2026-06-25 | [`9112e56`](#9112e56) | fix : goHome() << 메인 파일 이름이 변경 됨으로써 home.html -> index.html 변경하여 홈 페이지 접근 문제 해결 |
| 95 | 2026-06-25 | [`c80f16e`](#c80f16e) | Merge branch 'master' of https://github.com/nomura-kanziro/human-bug-tier |
| 96 | 2026-07-18 | [`fe9ade9`](#fe9ade9) | docs(RDMD): restructure frontend work logs into feature folders |
| 97 | 2026-07-18 | [`026a38a`](#026a38a) | docs(RDMD): restructure backend work logs into feature folders |
| 98 | 2026-07-18 | [`0f3c4ac`](#0f3c4ac) | docs(RDMD): add features, guides, and summary documentation |
| 99 | 2026-07-18 | [`6e05d23`](#6e05d23) | docs(RDMD): add commit_history author log and mandatory pre-commit rule |
| 100 | 2026-07-18 | [`c6f862e`](#c6f862e) | docs(agents): add .agents common rules and canonical feature skills |
| 101 | 2026-07-18 | [`a1c43f8`](#a1c43f8) | docs(team): add human worker rules for vibe and hardcoding |
| 102 | 2026-07-18 | [`717afd1`](#717afd1) | docs(claude): add CLAUDE.md and .claude feature skills |
| 103 | 2026-07-18 | [`14b3c29`](#14b3c29) | docs(groks): add Grok Admin AI skill pack |
| 104 | 2026-07-18 | [`fc6c611`](#fc6c611) | docs(codex): add Codex skills, root AGENTS.md, and README map |
| 105 | 2026-07-18 | [`0ec285b`](#0ec285b) | fix(ui): mobile responsive layout for header auth board inquiry |
| 106 | 2026-07-18 | [`25c3e8c`](#25c3e8c) | feat(pwa): add web manifest, service worker, and install icons |
| 107 | 2026-07-18 | [`7a6b1d5`](#7a6b1d5) | docs(RDMD): add mobile and PWA usage guide |
| 108 | 2026-07-18 | [`28b4d6d`](#28b4d6d) | docs(env): add root and backend .env.example with dual dotenv load |
| 109 | 2026-07-18 | [`d43cf11`](#d43cf11) | feat(custom-maker): mobile tap-to-place characters and maker layout |
| 110 | 2026-07-18 | [`7fa3438`](#7fa3438) | fix(ui): goHome always to index, tier mobile CSS, coming-soon nav |
| 111 | 2026-07-19 | [`8aa6410`](#8aa6410) | fix(backend): load backend .env with override so MONGO_URI is not blanked by ... |
| 112 | 2026-07-19 | [`361f2d6`](#361f2d6) | fix(auth): stack logo above login box on mobile portrait |
| 113 | 2026-07-19 | [`fa3de2d`](#fa3de2d) | fix(auth): require email config for account recovery and surface send failures |
| 114 | 2026-07-19 | [`f883c33`](#f883c33) | feat(admin): add notice edit (PUT/PATCH) on management page |
| 115 | 2026-07-19 | [`d9a4666`](#d9a4666) | 문서(규칙): 커밋 메시지 한국어 필수·영어 전용 작성 금지 |
| 116 | 2026-07-19 | [`ef43300`](#ef43300) | feat(custom-maker): 본인 게시글 수정(PUT) 및 상세·메이커 연동 |
| 117 | 2026-07-19 | [`603a962`](#603a962) | docs(rules): 커밋 메시지 type 영어·콜론 뒤 한국어로 정리 |
| 118 | 2026-07-19 | [`420b790`](#420b790) | feat(custom-maker): 게시글 전용 수정 페이지와 수정완료 후 게시판 이동 |
| 119 | 2026-08-18 | [`73dd9bd`](#73dd9bd) | feat(tier-class): 공식 6~9티어 캐릭터 이미지 추가 |
| 120 | 2026-08-20 | [`13186fd`](#13186fd) | feat(tier-class): 6~9티어 이미지 연결 및 1·2티어 배치 변동 |
| 121 | 2026-08-20 | [`b775584`](#b775584) | docs(RDMD): 현재 기능에 맞춰 features·README·일지 갱신 |
| 122 | 2026-08-20 | [`3be6903`](#3be6903) | docs(agents): 바뀐 기능을 에이전트 스킬에 반영 |
| 123 | 2026-08-21 | [`f9ec591`](#f9ec591) | docs(commit_history): 에이전트 스킬 반영 커밋 해시 기입 |
| 124 | 2026-08-22 | [`42ce137`](#42ce137) | feat(tier-class): 2티어에 키타 킨타로 추가 |
| 125 | 2026-08-22 | [`a70defd`](#a70defd) | docs(commit_history): 키타 킨타로 추가 커밋 해시 기입 |
| 126 | 2026-08-22 | [`07104d3`](#07104d3) | docs(commit_history): 키타 킨타로 문서 커밋 반영 |
| 127 | 2026-08-23 | [`ad2aef0`](#ad2aef0) | feat(custom-maker): 모바일 탭 배치 시 빈 칸(고스트 슬롯) 추가 |
| 128 | 2026-08-23 | [`afa7cbf`](#afa7cbf) | feat(tier-class): 2티어 배치 변동 (하카마다·햐쿠타·다비츠 재배치) |
| 129 | 2026-08-23 | [`43b26d5`](#43b26d5) | feat(notice): 공지 내용에 굵게·목록 서식 렌더링 지원 |
| 130 | 2026-08-23 | [`e34524f`](#e34524f) | feat(notice): 관리자 공지 서식 툴바와 실시간 미리보기 추가 |
| 131 | 2026-08-23 | [`98ae5ce`](#98ae5ce) | fix(deploy): Render 자동 URL로 APP_URL 미설정 보완 및 진단 개선 |
| 132 | 2026-08-23 | [`269b2c3`](#269b2c3) | fix(auth): Render 콜드스타트 중 버튼 무반응 개선 - 클릭 즉시 로딩 상태 표시 |
| 133 | 2026-08-23 | [`ce4d2c7`](#ce4d2c7) | perf(mail): SMTP 연결 풀링 및 타임아웃 설정으로 발송 지연 개선 |
| 134 | 2026-08-23 | [`f38297c`](#f38297c) | fix(mail): Gmail 발송 실패 시 정확한 원인(responseCode) 로그 추가 |
| 135 | 2026-08-23 | [`fda9890`](#fda9890) | fix(mail): EMAIL_APP_PASSWORD 중간 공백 제거 (Google 표시 형식 그대로 붙여넣어도 동작) |
| 136 | 2026-08-23 | [`c0ea977`](#c0ea977) | fix(mail): Gmail SMTP IPv4 강제 연결로 Render ETIMEDOUT 문제 해결 |
| 137 | 2026-08-23 | [`f33f4d8`](#f33f4d8) | fix(mail): dns.setDefaultResultOrder(ipv4first)로 Render IPv6 ENETUNREACH 근본 해결 |
| 138 | 2026-08-23 | [`9114e81`](#9114e81) | docs(commit-history): 137번 커밋까지 문서화 |
| 139 | 2026-08-23 | [`bc332a7`](#bc332a7) | fix(mail): smtp.gmail.com IPv4 주소 직접 조회로 Render ENETUNREACH 해결 |
| 140 | 2026-08-24 | [`8c4d171`](#8c4d171) | fix(mail): 465 포트 차단 대비 587(STARTTLS) 자동 폴백 추가 |
| 141 | 2026-08-24 | [`62ab216`](#62ab216) | feat(mail): 이메일 발송 실패 시 SMTP 에러 코드를 화면 alert에 노출 |
| 142 | 2026-08-24 | [`eb02847`](#eb02847) | feat(mail): Resend HTTPS API 지원 추가 (Render SMTP 포트 차단 우회) |
| 143 | 2026-08-25 | [`5da6326`](#5da6326) | feat(mail): /health에 emailProvider(resend\|gmail-smtp\|none) 진단 필드 추가 |
| 144 | 2026-08-25 | [`143a022`](#143a022) | feat(mail): Resend 실패 시 responseCode(HTTP 상태)까지 화면 alert에 노출 |
| 145 | 2026-08-25 | [`64a85d6`](#64a85d6) | feat(mail): 회원가입 인증 메일 실패 시에도 에러 코드 화면에 노출 (누락된 부분 통일) |
| 146 | 2026-08-25 | [`b0e1cf7`](#b0e1cf7) | feat(mail): Brevo API 지원 추가 (도메인 없이 발신자 1개 인증만으로 임의 수신자 발송 가능) |
| 147 | 2026-08-27 | [`689ee4c`](#689ee4c) | feat(common): 헤더에 후원 커피 버튼 추가 |
| 148 | 2026-08-27 | [`1d78856`](#1d78856) | docs(RDMD): commit_history 일회성 Python 스크립트 제거 |
| 149 | 2026-08-28 | [`cf20e66`](#cf20e66) | fix(mail): Brevo 403 시 인증된 발신자 사용 및 거절 사유 표시 |
| 150 | 2026-08-28 | [`23b8d0f`](#23b8d0f) | chore(common): 푸터 사이트 버전을 0.3.1로 변경 |
| 151 | 2026-08-28 | [`b28865a`](#b28865a) | style(admin): 커스텀 메이커 관리 삭제 버튼을 다른 관리 버튼과 통일 |
| 152 | 2026-08-28 | [`50fa6f1`](#50fa6f1) | feat(admin): 관리자 페이지에서 회원 삭제 기능 추가 |
| 153 | 2026-08-28 | [`cecf5a4`](#cecf5a4) | feat(tier-class): 1티어 헤이지 이미지 교체 및 사타케 히로후미 이미지 추가 |
| 154 | 2026-08-28 | [`a187616`](#a187616) | feat(tier-class): 사타케 히로후미를 9티어 표에 추가 |
| 155 | 2026-08-30 | [`6fa29f3`](#6fa29f3) | feat(notice): 유튜브 커뮤니티 글을 새 소식에 자동 연동 |
| 156 | 2026-08-30 | [`52a9791`](#52a9791) | feat(notice): 유튜브 커뮤니티 일본어 글을 한국어로 번역 |
| 157 | 2026-08-30 | [`a5a2e3f`](#a5a2e3f) | feat(custom-maker): 본인 글 수정하기를 공유·신고 사이에 배치 |
| 158 | 2026-08-30 | [`ad6baf7`](#ad6baf7) | feat(custom-maker): 업로드 모달에 제목·내용·썸네일 입력 추가 |
| 159 | 2026-08-30 | [`9a99612`](#9a99612) | style(custom-maker): 상세 내용 박스를 티어표 너비·색·간격에 맞춤 |
| 160 | 2026-08-30 | [`5ba7f40`](#5ba7f40) | feat(tier-class): 1~5티어 칸 순서를 재배치하고 5정을 추가 |
| 161 | 2026-08-31 | [`58620ef`](#58620ef) | fix(notifications): 공지/새소식 알림 클릭 시 sessionStorage 폴백 추가 |
| 162 | 2026-08-31 | [`7ba90c8`](#7ba90c8) | chore(common): 푸터 사이트 버전을 0.3.2로 변경 |
| 163 | 2026-08-31 | [`5479732`](#5479732) | feat(luck-draw): 오늘의 행운 티어 백엔드 모델·API 추가 |
| 164 | 2026-08-31 | [`daf1606`](#daf1606) | feat(luck-draw): 오늘의 행운 티어 프론트 페이지와 헤더·인덱스 메뉴 연결 |
| 165 | 2026-08-31 | [`8144c78`](#8144c78) | docs(luck-draw): 행운 뽑기 RDMD 기록과 스킬팩 추가 |
| 166 | 2026-08-31 | [`e185dbd`](#e185dbd) | feat(luck-draw): 행운 뽑기 모델·API·프론트엔드 구현 |
| 167 | 2026-08-31 | [`e724361`](#e724361) | feat(my-page): 마이페이지 및 내 게시글 필터 기능 |
| 168 | 2026-08-31 | [`93894b2`](#93894b2) | docs(agents): 행운 뽑기·마이페이지 에이전트 스킬 추가 |
| 169 | 2026-08-31 | [`793266e`](#793266e) | docs(RDMD): 행운 뽑기·마이페이지 작업 기록 문서화 |
| 170 | 2026-08-31 | [`4ac9450`](#4ac9450) | chore: 알림·스타일·README 업데이트 |
| 171 | 2026-08-31 | [`b137a5c`](#b137a5c) | docs(admin): 관리자 프로필 드롭다운 스킬·기록 추가 |
| 172 | 2026-08-31 | [`1f2bfdb`](#1f2bfdb) | docs(my-page): 마이페이지 스킬 업데이트 및 기능 문서화 |
| 173 | 2026-08-31 | [`b8f9c93`](#b8f9c93) | style(luck-draw): 행운뽑기 UI·기능 개선 |
| 174 | 2026-08-31 | [`4adaea3`](#4adaea3) | chore(common): 알림·스타일·공통 스킬 업데이트 |
| 175 | 2026-08-31 | [`c3f6163`](#c3f6163) | fix(luck-draw): 행운뽑기 컨트롤러 로직 개선 |
| 176 | 2026-09-01 | [`93de8f6`](#93de8f6) | feat(notifications): 알림 상세 페이지 추가 및 프로필 드롭다운 어드민 통합 마무리 |
| 177 | 2026-09-01 | [`ef36535`](#ef36535) | feat(luck-draw): 오늘의 행운 티어 확률 재조정 |
| 178 | 2026-09-01 | [`fd41c85`](#fd41c85) | fix(luck-draw): 4티어 확률 2%↓, 7티어 확률 2%↑ |
| 179 | 2026-09-01 | [`1fd8e84`](#1fd8e84) | fix(common): 알림 벨 클릭 시 유저 프로필 드롭다운도 같이 닫히도록 수정 |
| 180 | 2026-09-01 | [`fa72c7d`](#fa72c7d) | docs(common): 드롭다운 상호배타 버그 기록 및 관련 스킬 문서 전면 갱신 |
| 181 | 2026-09-01 | [`2677aea`](#2677aea) | fix(auth): 이메일 발송 시 설정된 provider 전부 순서대로 시도(Brevo→Resend→Gmail 자동 대체) |
| 182 | 2026-09-01 | [`94b7ce8`](#94b7ce8) | fix(auth): Gmail SMTP ETIMEDOUT 원인(Render 포트 차단) 확인 및 진단 힌트 추가 |
| 183 | 2026-09-01 | [`b80a9fc`](#b80a9fc) | fix(auth): 이메일 발송 실패 시 시도한 provider 전부의 원인을 합쳐서 표시 |
| 184 | 2026-09-01 | [`7532ffe`](#7532ffe) | docs(deploy): Cloudflare 배포 정본 CLOUDFLARE.md 추가 |
| 185 | 2026-09-01 | [`fe2369c`](#fe2369c) | feat(deploy): Render 전용 프론트 root-render 추가 |
| 186 | 2026-09-01 | [`9b82a7a`](#9b82a7a) | feat(deploy): Cloudflare 전용 프론트 root-cloudflare 추가 |
| 187 | 2026-09-01 | [`fdc0237`](#fdc0237) | refactor(deploy): 루트 프론트 제거 후 서버가 전용 폴더를 서빙 |
| 188 | 2026-09-01 | [`7f6487f`](#7f6487f) | ci(deploy): Cloudflare Pages 워크플로 추가 |
| 189 | 2026-09-01 | [`23770a2`](#23770a2) | docs(deploy): 폴더별 실행 안내와 배포 기록 정리 |
| 190 | 2026-09-01 | [`d2e54f5`](#d2e54f5) | chore(common): 푸터 사이트 버전을 0.4.1로 변경 |
| 191 | 2026-09-01 | [`2f98421`](#2f98421) | docs(react-rewrite): 정식 버전 React 기획 및 Cloudflare 작업 중지 인수인계 |
| 192 | 2026-09-01 | [`f1229e4`](#f1229e4) | docs(deploy): 현재 실무는 Render.com만이라고 선언 |
| 193 | 2026-09-02 | [`682c21c`](#682c21c) | feat(custom-maker): 캐릭터 풀 화살표로 티어표·풀 이동 |
| 194 | 2026-09-02 | [`59fc3e5`](#59fc3e5) | feat(index): 퀵 카드 클릭 시 관련 섹션으로 이동 |
| 195 | 2026-09-02 | [`45b0d94`](#45b0d94) | feat(index): 메인 커스텀 메이커 미리보기 |
| 196 | 2026-09-02 | [`a1164fa`](#a1164fa) | feat(index): 메인 행운 뽑기 위젯 |
| 197 | 2026-09-02 | [`57a9298`](#57a9298) | feat(index): 공식 티어표 제목 및 메인 가로 폭 통일 |
| 198 | 2026-09-02 | [`2ab62c8`](#2ab62c8) | feat(tier-class): 세르지오 1병에서 1정으로 추락 |
| 199 | 2026-09-02 | [`b3c185c`](#b3c185c) | feat(index): 메인 행운 뽑기 위젯 스테이지 정리 |
| 200 | 2026-09-02 | [`a494cb7`](#a494cb7) | feat(tier-class): 세르지오를 라이덴 바로 뒤로 재배치 |
| 201 | 2026-09-02 | [`828d0b7`](#828d0b7) | feat(tier-class): 호자키 킷페이 2을에서 2갑으로 상승 |
| 202 | 2026-09-02 | [`b91c233`](#b91c233) | docs(rdmd): 최근 홈·풀 화살표·티어 재배치 반영 |
| 203 | 2026-09-02 | [`9bc6cdd`](#9bc6cdd) | feat(tier-class): 1티어 표 구조 통일 및 하늘색 보석 연출 |
| 204 | 2026-09-02 | [`dae05b2`](#dae05b2) | feat(tier-class): 5을 토비구치~에비하라를 5정으로 추락 |
| 205 | 2026-09-02 | [`4ebfef4`](#4ebfef4) | feat(tier-class): 이전·다음 티어표 페이지 네비 |
| 206 | 2026-09-02 | [`9fcdcc8`](#9fcdcc8) | chore(common): 사이트 버전을 0.4.2로 변경 |
| 207 | 2026-09-03 | [`be363bc`](#be363bc) | feat(tier-class): 등급 제목에 티어 아이콘 색 윤광 |
| 208 | 2026-09-03 | [`7a27872`](#7a27872) | chore: 최근 홈·티어 네비·풀 화살표 주석 |
| 209 | 2026-09-03 | [`9a8dc9d`](#9a8dc9d) | chore(render-sync): 행운 뽑기 프론트엔드 root-render 반영 |
| 210 | 2026-09-03 | [`8bfeaa9`](#8bfeaa9) | chore(render-sync): 마이페이지 root-render 반영 |
| 211 | 2026-09-03 | [`a8025be`](#a8025be) | chore(render-sync): 공지·새소식·알림 root-render 반영 |
| 212 | 2026-09-03 | [`f938dfe`](#f938dfe) | chore(render-sync): 커스텀 메이커·게시판 root-render 반영 |
| 213 | 2026-09-03 | [`b62a7f5`](#b62a7f5) | chore(render-sync): 관리자 페이지·댓글 관리 root-render 반영 |
| 214 | 2026-09-03 | [`78515a9`](#78515a9) | chore(render-sync): 인증(로그인·가입·비번찾기)·문의 root-render 반영 |
| 215 | 2026-09-03 | [`a9a2a08`](#a9a2a08) | chore(render-sync): 공식 티어표(1~9티어) root-render 반영 |
| 216 | 2026-09-03 | [`f2cfa65`](#f2cfa65) | chore(render-sync): 공통 스크립트·헤더/푸터·홈·PWA root-render 반영 |
| 217 | 2026-09-03 | [`87d9803`](#87d9803) | docs(backend): 서버 진입점·라우트에 기능 설명 주석 추가 |
| 218 | 2026-09-03 | [`c7dab90`](#c7dab90) | docs(backend): 모델(Mongoose 스키마)에 기능 설명 주석 추가 |
| 219 | 2026-09-03 | [`99ab058`](#99ab058) | docs(backend): 미들웨어·유틸리티에 기능 설명 주석 추가 |
| 220 | 2026-09-03 | [`82ccf99`](#82ccf99) | docs(backend): 인증·관리자·차단 컨트롤러에 기능 설명 주석 추가 |
| 221 | 2026-09-03 | [`4693334`](#4693334) | docs(backend): 행운 뽑기·공지·알림 컨트롤러에 기능 설명 주석 추가 |
| 222 | 2026-09-03 | [`fb053dc`](#fb053dc) | docs(backend): 티어·문의 컨트롤러에 기능 설명 주석 추가 |
| 223 | 2026-09-04 | [`4ac9dce`](#4ac9dce) | style(home): 홈 화면 퀵 네비게이션 카드 디자인 개선 |
| 224 | 2026-09-04 | [`50c81fc`](#50c81fc) | chore(assets): root-render tier-image 폴더를 tier-media로 이름 변경 |
| 225 | 2026-09-04 | [`2f17ad8`](#2f17ad8) | refactor(frontend): 이미지 경로를 tier-media 기준으로 갱신 |
| 226 | 2026-09-04 | [`b0ff2ef`](#b0ff2ef) | fix(backend): tier-image·tier-media 폴더명 배포 root별 자동 분기 |
| 227 | 2026-09-04 | [`a8242db`](#a8242db) | feat(theme): 라이트/다크 테마 엔진 구축 |
| 228 | 2026-09-04 | [`4a16519`](#4a16519) | feat(theme): 헤더 테마 토글 버튼과 동기화 로직 연동 |
| 229 | 2026-09-04 | [`ce82f68`](#ce82f68) | style(theme): 공통 헤더/푸터·홈 화면 다크 모드 색상 보정 |
| 230 | 2026-09-04 | [`c1e2dcb`](#c1e2dcb) | feat(theme): 전 페이지에 테마 스크립트·스타일·토글 삽입 |
| 231 | 2026-09-04 | [`79c25e7`](#79c25e7) | style(theme): 공식 티어표 다크 모드 색상 보정 |
| 232 | 2026-09-04 | [`d93cc0c`](#d93cc0c) | style(theme): 커스텀 메이커·게시판 다크 모드 색상 보정 |
| 233 | 2026-09-04 | [`35aeb29`](#35aeb29) | style(theme): 관리자 페이지 다크 모드 색상 보정 |
| 234 | 2026-09-04 | [`09ce365`](#09ce365) | style(theme): 로그인·회원가입 다크 모드 색상 보정 |
| 235 | 2026-09-04 | [`a5a2a90`](#a5a2a90) | style(theme): 공지·행운뽑기·마이페이지·알림·문의 다크 모드 색상 보정 |
| 236 | 2026-09-04 | [`97d8649`](#97d8649) | feat(auth): 가입 메일 Gmail 우선 및 관리자 직접 인증 |
| 237 | 2026-09-04 | [`a43060c`](#a43060c) | feat(admin): 회원 목록에 가입일 표시 |
| 238 | 2026-09-04 | [`5a20c8d`](#5a20c8d) | fix(admin): 회원 인증하기 요청과 저장 수정 |
| 239 | 2026-09-04 | [`e5e84f7`](#e5e84f7) | fix(server): API 우선 등록 및 파비콘·확장 콘솔 정리 |
| 240 | 2026-09-04 | [`3369978`](#3369978) | chore(backend): server.js 설명 주석 복원 |
| 241 | 2026-09-04 | [`09dfe6c`](#09dfe6c) | docs: 기존 주석 삭제 금지 인수인계 |
| 242 | 2026-09-04 | [`fd1bf0d`](#fd1bf0d) | chore(common): 사이트 버전을 0.4.3으로 변경 |
| 243 | 2026-09-04 | [`e2a3af0`](#e2a3af0) | chore(assets): tier-media 안에 tier-image 서브폴더로 이미지 재정리 |
| 244 | 2026-09-04 | [`4e083b0`](#4e083b0) | refactor(frontend): 이미지 경로를 tier-media/tier-image 기준으로 갱신 |
| 245 | 2026-09-04 | [`7e2e1ea`](#7e2e1ea) | fix(backend): tier-media/tier-image 3단계 폴더 이력 자동 분기 |
| 246 | 2026-09-05 | [`ac8e778`](#ac8e778) | feat(theme): 사이트 전체 초기 로딩 화면(네온 링) 신규 파일 |
| 247 | 2026-09-05 | [`1a6ec54`](#1a6ec54) | feat(common): 헤더/푸터 삽입 완료 시 로딩 화면 숨김 신호 연동 |
| 248 | 2026-09-05 | [`d4051c0`](#d4051c0) | feat(frontend): 전 페이지에 로딩 화면 마크업·스크립트 삽입 |
| 249 | 2026-09-05 | [`a60185a`](#a60185a) | chore(assets): tier-media 안에 tier-video 폴더 추가 |
| 250 | 2026-09-05 | [`4616abe`](#4616abe) | refactor(react): root-cloudflare 바닐라 프론트 제거 및 Vite+React 스캐폴드 |
| 251 | 2026-09-05 | [`ab3e5c6`](#ab3e5c6) | feat(react): API 클라이언트·인증 컨텍스트·테마·경로 유틸 |
| 252 | 2026-09-05 | [`eb35006`](#eb35006) | feat(react): 레이아웃 — 헤더/푸터/알림벨/프로필 드롭다운/로딩 화면 |
| 253 | 2026-09-05 | [`62fdf77`](#62fdf77) | feat(react): 공개 페이지 — 홈·공식 티어 1~9·공지 + 옴 URL 리다이렉트 |
| 254 | 2026-09-05 | [`8f32cc2`](#8f32cc2) | feat(backend): React dist 기본 서빙 및 SPA 폴백 |
| 255 | 2026-09-05 | [`ead20ee`](#ead20ee) | docs(react): README·react-rewrite 현황·스킬·RDMD 기록 갱신 |
| 256 | 2026-09-05 | [`085f457`](#085f457) | refactor(react): 티어별 CSS 9개를 변수 기반 tier-board.css 하나로 통합 |
| 257 | 2026-09-05 | [`9178968`](#9178968) | feat(react): 공식 티어표를 한 페이지 + 내부 navbar 로 전환 |
| 258 | 2026-09-05 | [`53dd8cf`](#53dd8cf) | feat(react): 커스텀 메이커 React 내부 구현 |
| 259 | 2026-09-05 | [`b7316b9`](#b7316b9) | feat(react): 행운 뽑기 React 내부 구현 |
| 260 | 2026-09-05 | [`6cf73ae`](#6cf73ae) | docs(react): 티어표·메이커·뽑기 이식 문서·스킬 갱신 |
| 261 | 2026-09-05 | [`35b0fe6`](#35b0fe6) | chore(common): 사이트 버전을 0.4.4로 변경 |
| 262 | 2026-09-07 | [`924dd53`](#924dd53) | chore(common): 사이트 버전을 0.4.5로 변경 |
| 263 | 2026-09-07 | [`28c7cfb`](#28c7cfb) | feat(home): 퀵카드 하위 메뉴 hover 시 전용 아이콘 교체 애니메이션 |
| 264 | 2026-09-07 | [`25c4f34`](#25c4f34) | fix(auth): 미인증 계정 재가입 시 이메일 영구 차단 문제 수정 |
| 265 | 2026-09-10 | [`1c7f473`](#1c7f473) | fix(auth): 가입 인증 메일도 Brevo→Resend→Gmail 표준 순서를 기본으로 사용 |
| 266 | 2026-09-10 | [`04f2599`](#04f2599) | fix(custom-maker): PNG 다운로드 이미지에 등급 제목 표시 |
| 267 | 2026-09-10 | [`d760691`](#d760691) | fix(tier-class): 3티어에서 마피 캐릭터 제거 |
| 268 | 2026-09-10 | [`201556c`](#201556c) | chore(common): 사이트 버전을 0.4.6으로 변경 |
| 269 | 2026-09-11 | [`8ef92cf`](#8ef92cf) | feat(tier-class): 5티어에 하야미 타이키 추가 |
| 270 | 2026-09-11 | [`39218a6`](#39218a6) | chore(common): 사이트 버전을 0.4.7로 변경 |
| 271 | 2026-09-17 | [`8e777db`](#8e777db) | feat(custom-maker): 티어표 꾸미기와 원래 상태 복원 추가 |
| 272 | 2026-09-17 | [`bdb2e6f`](#bdb2e6f) | chore(common): 사이트 버전을 0.5.0으로 변경 |
| 273 | 2026-09-18 | [`07fbb36`](#07fbb36) | chore(react): 동기화 스크립트 신설 및 CSS·티어데이터·이미지 최신화 |
| 274 | 2026-09-18 | [`4ae72d5`](#4ae72d5) | fix(react): 티어 이미지 경로 이중 인코딩(%2520) 404 수정 |
| 275 | 2026-09-18 | [`f539d3f`](#f539d3f) | feat(react): 홈 퀵카드 하위 메뉴 아이콘 반영 |
| 276 | 2026-09-18 | [`441b4ac`](#441b4ac) | feat(react): 로그인·회원가입·아이디 및 비밀번호 찾기 페이지 이식 |
| 277 | 2026-09-18 | [`30277f5`](#30277f5) | feat(react): 커스텀 메이커 꾸미기 및 게시판(목록·상세·본인 글 수정) 이식 |
| 278 | 2026-09-18 | [`dda6bb7`](#dda6bb7) | feat(react): 마이페이지·알림·문의 페이지 이식 |
| 279 | 2026-09-18 | [`e0e7267`](#e0e7267) | feat(react): 관리자 로그인·대시보드·문의 상세 이식 |
| 280 | 2026-09-18 | [`d65beef`](#d65beef) | feat(react): 신규 페이지 라우트 연결 |
| 281 | 2026-09-18 | [`6baf912`](#6baf912) | docs(react): 바닐라 기능 100% 반영 완료 문서·스킬팩 갱신 |
| 282 | 2026-09-18 | [`5a9b388`](#5a9b388) | fix(react): 홈 퀵카드 hover 아이콘 교체가 React 라우트에서 안 되던 문제 수정 |
| 283 | 2026-09-19 | [`515117f`](#515117f) | feat(luck-draw): 행운 티어 포커 배팅 게임 추가 |
| 284 | 2026-09-19 | [`3221d2a`](#3221d2a) | fix(luck-draw): 오늘의 행운 티어 포인트 0 미만 방지 |
| 285 | 2026-09-19 | [`e9573bb`](#e9573bb) | fix(luck-draw): 기존 마이너스 포인트 프로필 0으로 보정하는 마이그레이션 스크립트 추가 |
| 286 | 2026-09-19 | [`6d61815`](#6d61815) | feat(custom-maker): 등급 이동 UI를 화살표+숫자 페이지네이션으로 개선 |
| 287 | 2026-09-19 | [`a6dcde4`](#a6dcde4) | fix(board): React 게시판 검색창/레이아웃 CSS 누락 보정 |
| 288 | 2026-09-19 | [`31bf0b2`](#31bf0b2) | feat(auth): 로그인 1시간 경과 시 클라이언트 자동 로그아웃 |
| 289 | 2026-09-19 | [`887c5e0`](#887c5e0) | fix(theme): 다크 테마에서 로고/게시판 제목이 안 보이던 문제 보정 |
| 290 | 2026-09-19 | [`5d735ba`](#5d735ba) | docs(policy): root-render 베타 종료 선언 및 작업 금지·변경 원복 |
| 291 | 2026-09-20 | [`e953970`](#e953970) | feat(luck-draw): 랜덤 뽑기(사다리 게임 스타일) 추가 |
| 292 | 2026-09-20 | [`356652c`](#356652c) | refactor(luck-draw): 랜덤 뽑기를 5분 자동 공용 라운드 방식으로 재설계 |
| 293 | 2026-09-20 | [`9e610fe`](#9e610fe) | fix(luck-draw): 오늘의 행운 티어 티어별 당첨 확률 가중치 조정 |
| 294 | 2026-09-20 | [`26b31a5`](#26b31a5) | tweak(luck-draw): 랜덤 뽑기 배팅 옵션 순서·묶음 티어 배수 조정 |
| 295 | 2026-09-20 | [`8f1aaf7`](#8f1aaf7) | feat(luck-draw): 랜덤 뽑기 라운드 마감 결과 공개 애니메이션 추가 |
| 296 | 2026-09-20 | [`62868c2`](#62868c2) | fix(custom-maker,auth): 드롭존 우측 오버플우·관리자 로그인 입력창 정렬 버그 수정 |
| 297 | 2026-09-20 | [`4366901`](#4366901) | feat(home): 메인 화면 행운 뽑기 소개를 오늘의 행운 티어·행운 티어 포커·랜덤 뽑기 3모드 안내로 개편 |
| 298 | 2026-09-20 | [`2555c8f`](#2555c8f) | style(common): 헤더 햄버거 버튼 → X 모양 애니메이션 추가 |
| 299 | 2026-09-20 | [`4627055`](#4627055) | fix(common): 사이드 메뉴가 헤더를 가리지 않고 그 아래에서 열리도록 수정 |
| 300 | 2026-09-20 | [`6550b47`](#6550b47) | style(common): 사이드 메뉴 내 X 닫기 버튼 제거 |
| 301 | 2026-09-20 | [`7ae5de6`](#7ae5de6) | feat(auth): 로그인 후 1시간 경과 로그아웃을 방치(무활동) 1시간 자동 로그아웃으로 변경 |
| 302 | 2026-09-20 | [`a58b7fe`](#a58b7fe) | style(custom-maker): 티어 이름표(tier-name)를 강조색 명패 디자인으로 개선 |
| 303 | 2026-09-20 | [`00e18fd`](#00e18fd) | style(custom-maker): 티어표 테이블(줄 카드·드롭존·캐릭터 카드·캡처 프레임) 디자인 개선 |
| 304 | 2026-09-20 | [`7de57bf`](#7de57bf) | feat(luck-draw): 포커·랜덤 뽑기 배팅 상한을 보유 포인트로, 패배 시 배팅액만 손실, 포커 카드 한 장씩 딜링 연출 |
| 305 | 2026-09-20 | [`1929a5c`](#1929a5c) | feat(luck-draw): 행운 티어 포커를 공개 후보 3장 직접 선택식으로 변경(4·5번째는 2초 턴 자동) |
| 306 | 2026-09-20 | [`e6478dd`](#e6478dd) | fix(tier-class): 9티어 카제타니·카모카와 이미지를 jpg로 교체하고 카제티니 오타를 카제타니로 수정 |
| 307 | 2026-09-20 | [`0ba93ea`](#0ba93ea) | fix(tier-class): 5티어 스가모 캐릭터 제거 |
| 308 | 2026-09-20 | [`7acfd1c`](#7acfd1c) | feat(my-page): 마이페이지에서 최근 행운 뽑기 기록 목록 제거 |
| 309 | 2026-09-20 | [`7f3d58d`](#7f3d58d) | feat(my-page): 마이페이지에서 프로필 사진·닉네임 변경 (닉네임 변경 API·복사본 전파·옛 토큰 거부) |
| 310 | 2026-09-20 | [`22ec329`](#22ec329) | style(design): 디자인 고도화 1차 — Pretendard 서체·디자인 토큰·공용 마감 레이어 + 인증/게시판/행운 뽑기 정리 |
| 311 | 2026-09-20 | [`3cdbc2d`](#3cdbc2d) | fix(theme): 자동 다크/라이트 전환을 서울 시각 기준으로, 수동 선택은 다음 전환 시각까지만 유지 |
| 312 | 2026-09-21 | [`eee7550`](#eee7550) | fix(loading): React 로딩 오버레이를 정적 마크업으로 옮겨 실제 대기 구간에 보이게(지연 없이 즉시 제거) |
| 313 | 2026-09-21 | [`890f6b1`](#890f6b1) | style(design): 디자인 현대화 2차 — 전 페이지 순회(공통 헤더·푸터·404, 티어표, 공지, 문의, 게시글 상세, 알림, 마이페이지, 메이커, 관리자) |
| 314 | 2026-09-21 | [`dd17575`](#dd17575) | feat(event): 이벤트 페이지 신설 — 매일 간단 퀴즈 · 제작 티어표 공개(뼈대·관리자 전용) · 메모리 게임 + 다크 모드 전용 로고 조명 |
| 315 | 2026-09-21 | [`68baa9d`](#68baa9d) | feat(header): 상단 메뉴 3개 → 5개 — 이벤트를 자체 드롭다운으로 독립, 공지·소식(공지사항/새 소식/문의하기) 신설 |
| 316 | 2026-09-21 | [`1457385`](#1457385) | fix(header): 공지·소식 메뉴에서 문의하기 제거 — 문의는 푸터로 충분 |
| 317 | 2026-09-21 | [`0c27b37`](#0c27b37) | feat(header): 데스크톱 드롭다운을 hover → 클릭식으로 + 사이드 메뉴 하위 항목 간격 축소(83→46px) |
| 318 | 2026-09-21 | [`5cc05ee`](#5cc05ee) | refactor(header): 공지·소식 메뉴를 맨 앞으로 이동 |
| 319 | 2026-09-21 | [`8ef5db4`](#8ef5db4) | fix(tier-class): 5티어 하야미 타이키 중복 항목(이미지 없는 상자) 제거 |
| 320 | 2026-09-21 | [`8f75701`](#8f75701) | fix(tier-class): 7티어 카타쿠라 중복 항목 제거 |
| 321 | 2026-09-21 | [`6e2f83d`](#6e2f83d) | feat(event): 관리자 페이지 "이벤트 관리" 신설 — 메모리 게임 기록 이벤트를 관리자가 열고 닫고 정산 + 티어표 공개 관리를 관리자 페이지로 이전 |
| 322 | 2026-09-22 | [`057c870`](#057c870) | style(admin): 관리자 페이지 버튼 간격 확대 — 표 안 조작 버튼 8px 공통 규칙, 공지 에디터 툴바 8px |
| 323 | 2026-09-22 | [`59ca426`](#59ca426) | feat(admin): 관리자 전용 "빠른 이동" 태그 바 — 기능 태그를 누르면 해당 섹션으로 스크롤(sticky·스크롤 스파이·해시 연동) |
| 324 | 2026-09-22 | [`76be645`](#76be645) | feat(event): 제작한 티어표 공개 정식 오픈 — 회원 출품(새로 제작/올린 글)·투표, 관리자 접수 시작 예약·우승작 직접 선정 또는 투표 자동 집계 발표 |
| 325 | 2026-09-23 | [`9ced54e`](#9ced54e) | feat(custom-maker): 바닐라 기능 이식(드래그 자동 스크롤·풀 ▲▼) + Ctrl/Shift 다중 선택 · 풀 검색 · 메이커에서 이벤트 참여 |
| 326 | 2026-09-23 | [`55b2dff`](#55b2dff) | feat(custom-maker): PNG 저장 시 캐릭터가 없는 등급은 건너뛰기(PDF는 영향 없음) |
| 327 | 2026-09-23 | [`d9a0655`](#d9a0655) | fix(custom-maker): "이벤트 참여" 버튼을 업로드 버튼 오른쪽으로 옮기고, 로그인 여부와 무관하게 접수 기간이면 노출 |
| 328 | 2026-09-23 | [`f314d5e`](#f314d5e) | fix(common): 메인 화면 퀵카드(커스텀 메이커·행운 뽑기) 하위 링크 간격 0→8px |
| 329 | 2026-09-23 | [`c62af0f`](#c62af0f) | feat(event): 티어표 공개 — 접수 시작 시 전체 회원 알림 + 결과 발표 36시간 뒤 자동 삭제(원 상태로 초기화) |
| 330 | 2026-09-23 | [`e298623`](#e298623) | fix(theme): 전 페이지 라이트/다크 색 겹침 전수 점검 — 다크 티어표 6~9등급 이름·노란 버튼 파란 글자·찾기 탭 등 대비 수정 |
| 331 | 2026-09-23 | [`15ec50b`](#15ec50b) | feat(event): 메모리 게임 기록 이벤트도 열리면 회원 전체 알림 — 공용 notifyAllMembers + 열기 원자화 + 관리자 확인 문구 |
| 332 | 2026-09-24 | [`c404b92`](#c404b92) | chore(footer): 사이트 버전 표시 0.5.0 → 1.0.0 |
| 333 | 2026-09-24 | [`6d5b7d5`](#6d5b7d5) | chore(deploy): Oracle Cloud 배포 준비 — 로컬 코드 묶어 scp 배포 스크립트·VM 준비·pm2·nginx·가이드 |
| 334 | 2026-09-24 | [`3ba0db3`](#3ba0db3) | chore(deploy): 배포 셸 스크립트·nginx 설정 LF 고정(.gitattributes) |
| 335 | 2026-09-28 | [`56b6eba`](#56b6eba) | fix(deploy): Oracle VM 준비 스크립트 — iptables 허용 규칙을 REJECT 앞에 넣고 스왑 2GB 추가 |
| 336 | 2026-09-28 | [`e901894`](#e901894) | feat(deploy): Cloudflare Pages 에서 /api 를 Oracle 백엔드로 프록시하고 React 빌드본(dist)을 배포 |
| 337 | 2026-09-28 | [`9702e06`](#9702e06) | docs(deploy): Oracle 운영 서버·HTTPS·Cloudflare Pages /api 프록시 반영 — 배포 정본·스킬·가이드·RDMD 기록 갱신 |
| 338 | 2026-09-28 | [`9d1426b`](#9d1426b) | docs(deploy): Cloudflare Pages 연동 빌드 Root directory(root-cloudflare) 수정 내용 인수인계 — 에이전트 배포 스킬·체크리스트·기록 갱신 |
| 339 | 2026-09-29 | [`d549b2c`](#d549b2c) | feat(auth): 회원가입·아이디 찾기·비밀번호 재설정 메일을 예시문 템플릿으로 통일 — 로고·안내·문의 링크·발신전용 문구 |
| 340 | 2026-09-29 | [`917e9de`](#917e9de) | style(auth): 인증 메일 로고를 움직이는 GIF(human_bug_eyes_icon)로 바꾸고 회색 배경·테두리 제거 |
| 341 | 2026-09-29 | [`3ab8238`](#3ab8238) | fix(auth): 인증 메일 발신전용 안내 문구의 카카오디벨로퍼스를 휴먼버그대학교로 정정 |
| 342 | 2026-10-01 | [`ca7736c`](#ca7736c) | fix(tier-class): 1·2티어 수정 — 토마·코사카·호자키 이미지 교체, 우류 1장만 표시, 츠루기 갑급·세르지오 정급 맨 앞, 9티어 야시키 마시나리 중복 제거 |
| 343 | 2026-10-01 | [`4dd0282`](#4dd0282) | style(notice): 전체 공지·새 소식 목록 제목 앞 점과 글자 사이 간격 확대 |
| 344 | 2026-10-01 | [`ab1728b`](#ab1728b) | feat(event): 매일 퀴즈 기록을 회원당 최근 15개만 남기고 오래된 것부터 자동 삭제 |
| 345 | 2026-10-01 | [`a9df3ba`](#a9df3ba) | feat(admin): 행운 뽑기 관리 신설 — 회원별 뽑기 기록과 포인트 증감 원장 조회 |
| 346 | 2026-10-01 | [`c3bcd9a`](#c3bcd9a) | chore(footer): 사이트 버전 표시 1.0.0 → 1.0.1 |
| 347 | 2026-10-02 | [`463aa47`](#463aa47) | docs(deploy): 정식 주소 human-bug-tier.com·APP_URL 변경 반영 — duckdns 는 서버 직접 주소(프록시 대상·헬스 확인)로 정리 |
| 348 | 2026-10-02 | [`d823a2d`](#d823a2d) | docs(luck-draw): 행운 뽑기 문서 현행화 — 포인트표·0 하한·포커·랜덤 뽑기 반영, 포커·랜덤 뽑기와 포인트 원장 기록 추가 |
| 349 | 2026-10-02 | [`13c9e8e`](#13c9e8e) | docs(admin): 관리자 문서 React 기준 현행화 — 화면 구성·이벤트 관리·행운 뽑기 관리 반영, 관리자 스킬 4종 동기화 |
| 350 | 2026-10-02 | [`050cf56`](#050cf56) | docs(backend): 백엔드 API·모델 맵 현행화 — 행운 뽑기·이벤트·프로필 API와 모델·유틸 추가, 백엔드 스킬 4종 공통 규칙 반영 |
| 351 | 2026-10-02 | [`5ed4e09`](#5ed4e09) | docs(auth): 인증 메일 공용 템플릿 기록 추가, 가입 메일 발송 순서 정정 — 인증 기능 문서 React 기준·인증 스킬 4종·.env.example 주석 |
| 352 | 2026-10-02 | [`64c22c0`](#64c22c0) | docs(tier-class): 티어 데이터 정본을 tiers.json 으로 정정(extract·sync 실행 금지) — 티어표 문서·스킬 React 기준 재작성, 1·2·9티어 수정 기록 |
| 353 | 2026-10-02 | [`2e41a4f`](#2e41a4f) | docs(event): 매일 퀴즈 기록 15건 보관 기록 추가 |
| 354 | 2026-10-02 | [`8ab08e9`](#8ab08e9) | docs(notice): 공지 목록 제목 점 간격 기록 추가 |
| 355 | 2026-10-02 | [`50cce47`](#50cce47) | docs(summary): 작업 이력 요약 갱신 — 9/3~9/24 사후 요약(Phase 8b)·Phase 10 추가, 운영 주소·배포 상태·체크리스트·제약 현행화 |
| 356 | 2026-10-02 | [`04c5007`](#04c5007) | docs: 깨진 링크 정정 — README 의 .groks·.codex 폴더 링크, 행운 뽑기 관리 기록의 배지 표기 |
| 357 | 2026-10-02 | [`f84b446`](#f84b446) | feat(header): 사이드 메뉴 하단 계정 영역(비로그인 로그인 버튼 / 로그인 프로필·로그아웃) + 모바일 헤더 버튼 크기 축소 |
| 358 | 2026-10-02 | [`269db5b`](#269db5b) | chore(footer): 사이트 버전 표시 1.0.1 → 1.0.2 |
| 359 | 2026-10-03 | [`0d35b80`](#0d35b80) | feat(mail): 사이트 전용 SMTP(Oracle Email Delivery) 발송 추가 — 사이트 도메인 주소로 발송, 개인 Gmail 주소 숨김 |
| 360 | 2026-10-08 | [`acda3d3`](#acda3d3) | fix(tier-class): 7~9티어 이름·이미지 정정 — 가짜 미도·야시키 마사나리·마네다, 요네쿠라 추가, 니시키도·미츠이케·코모리·미도·야마미소 사진 교체 |
| 361 | 2026-10-17 | [`93170c6`](#93170c6) | feat(event-design): 관리자 "이벤트 디자인 적용" — 할로윈·크리스마스 사이트 배경 on/off(한 번에 하나만) |
| 362 | 2026-10-17 | [`4597abb`](#4597abb) | docs(event-design): 이벤트 디자인 적용 기록 추가 — 관리자 기능 문서·API 맵 반영 |
| 363 | 2026-10-18 | [`6d8c4ac`](#6d8c4ac) | style(event-design): 계절 배경 고도화 — 달 속 눈을 한 묶음으로 움직이게 하고, 고딕 학교 건물·울타리·나무 등 층층의 휴버대 풍경으로 재작성 |
| 364 | 2026-10-18 | [`4685f36`](#4685f36) | docs(event-design): 계절 배경 고도화 내용 기록 — 눈 한 묶음 움직임·층 구조·학교 건물·확인 방법 |
| 365 | 2026-10-18 | [`b12b7ce`](#b12b7ce) | feat(event-design): 밝은 테마에서는 달 대신 태양 — 할로윈 보름달은 눈이 든 태양, 크리스마스 초승달은 작은 태양 |
| 366 | 2026-10-18 | [`fe99e6f`](#fe99e6f) | docs(event-design): 밝은 테마 태양 전환 내용 기록 |
| 367 | 2026-10-18 | [`c4e97b0`](#c4e97b0) | feat(custom-maker): 꾸미기 배경 이펙트에 할로윈 추가 + 이펙트 색 고르기 |
| 368 | 2026-10-18 | [`175403b`](#175403b) | docs(custom-maker): 할로윈 배경 이펙트·이펙트 색 기록 |
| 369 | 2026-10-18 | [`f0837f1`](#f0837f1) | chore(footer): 사이트 버전 표시 1.0.2 → 1.0.5 |
| 370 | 2026-10-18 | [`f69d96c`](#f69d96c) | feat(guide): 가이드 전용 페이지(/guide) + 게임식 가이드 모드 — 어둡게·강조·말풍선, 왼쪽 아래 ✕ 로 종료 |
| 371 | 2026-10-18 | [`d54a2bf`](#d54a2bf) | docs(guide): 가이드 모드 기록 추가 |
| 372 | 2026-10-18 | [`3b3853f`](#3b3853f) | feat(attendance): 로그인 시 하루(KST) 1회 출석체크 10포인트 자동 지급 |
| 373 | 2026-10-18 | [`29e2543`](#29e2543) | docs(attendance): 출석체크 기록 추가 |
| 374 | 2026-10-18 | [`e151475`](#e151475) | feat(attendance): 연속 출석 일차별 포인트(10·10·10·25·10·10·50) + 마이페이지 출석판 |
| 375 | 2026-10-18 | [`da8c9a5`](#da8c9a5) | docs(attendance): 출석 기록을 연속 일차·출석판 기준으로 갱신 |
| 376 | 2026-10-18 | [`b869898`](#b869898) | feat(ai-service): AI 전용 서비스 신설 — FastAPI · LangChain · LangGraph · RAG(사이트 지식 + 공식 티어표) |
| 377 | 2026-10-18 | [`4e50a22`](#4e50a22) | feat(ai): Express /api/ai 프록시 — 입력 검사·IP당 요청 제한·공유 키·AI 서비스 장애 격리 |
| 378 | 2026-10-18 | [`77cafa9`](#77cafa9) | feat(ai): AI 도우미 화면(/ai) — 휴버봇 챗봇 + 랜덤 추천 질문 3개, 푸터·가이드 링크 |
| 379 | 2026-10-18 | [`33d9991`](#33d9991) | docs(ai): AI 전용 서비스 문서 대규모 업데이트 — 기능 문서·RDMD/ai·작업 이력·가이드·AI 스킬 3종·진입 문서 |
| 380 | 2026-10-18 | [`f3d32f8`](#f3d32f8) | docs(rdmd): 10-02~10-18 누락 기록 보충 — 사이드 메뉴·모바일 헤더, 사이트 전용 SMTP, 7~9티어 정정, 사이트 설정(계절 배경) 백엔드 |
| 381 | 2026-10-18 | [`84ff75e`](#84ff75e) | docs(rdmd): 기록 규칙에 맞게 정리 — AI 기록을 frontend/15-ai·backend/10-ai·ai/ 로 나누고 인덱스(README) 트리·표·타임라인 갱신 |
| 382 | 2026-10-18 | [`6ddd0ac`](#6ddd0ac) | docs(features): 공통 인프라·전체 기능 맵을 React 기준으로 재작성하고 기능 문서·작업 이력 현행화 |
| 383 | 2026-10-18 | [`218089e`](#218089e) | docs(guides): AI 전용 서비스 배포 체크리스트·보안 가이드 추가 |
| 384 | 2026-10-18 | [`6ed94a8`](#6ed94a8) | docs(agents): Codex 팩에 ai-service 스킬 추가, 숨김 폴더 이름(.codex·.groks) 링크 정정 |
| 385 | 2026-10-18 | [`fe29c16`](#fe29c16) | docs(mail): utils/mail.js 머리 주석에 사이트 전용 SMTP(0순위) 반영 |
| 386 | 2026-10-18 | [`44354b5`](#44354b5) | refactor(ai-service): 가이드 전용 챗봇 코드를 app/guidans_Chat/ 으로 분리하고 에이전트 봇 자리 app/Agent-Bot/ 추가 |
| 387 | 2026-10-18 | [`44c140e`](#44c140e) | docs(ai-service): 챗봇 폴더 구분(guidans_Chat·Agent-Bot) 반영 — README·기능 문서·기록·AI 스킬 4종·작업 이력 |
| 388 | 2026-10-18 | [`eee4854`](#eee4854) | refactor(ai-service): 챗봇 폴더마다 schema·router·service·models·repository·database 6개 층으로 재구성 + Oracle 연결 층(MongoDB 미사용) |
| 389 | 2026-10-18 | [`a864cae`](#a864cae) | docs(ai-service): 6개 층 구조와 Oracle SQL 전용(MongoDB 미사용) 원칙 반영 — README·기능 문서·기록·보안 가이드·AI 스킬 4종 |
| 390 | 2026-10-18 | [`e0edfc1`](#e0edfc1) | feat(ai-service): 생성 모델을 Ollama gemma4:12b 로 바꾸고 ChromaDB + bge-m3 벡터 검색(BM25 와 RRF 하이브리드)을 가이드 챗봇에 추가 |
| 391 | 2026-10-18 | [`dac0947`](#dac0947) | docs(ai-service): Ollama gemma4:12b·ChromaDB·bge-m3 반영 — README·기능 문서·기록 02·배포/보안/개발 가이드·AI 스킬 4종 |
| 392 | 2026-10-18 | [`dd8dd6c`](#dd8dd6c) | fix(ai-service): .env 같은 줄 뒤 주석(값   # 설명)을 값으로 읽어 임베딩 모델명·keep_alive 가 깨지던 문제 수정 |
| 393 | 2026-10-18 | [`4aa948d`](#4aa948d) | docs(ai-service): .env 주석 버그 발견·수정 내용 기록 |
| 394 | 2026-10-18 | [`fe12516`](#fe12516) | fix(ai): 로컬 LLM 이 느릴 때 Express 45초 제한에 걸려 503 이 나던 문제 — 대기 시간을 설정으로(기본 3분, 0 이면 제한 없음) |
| 395 | 2026-10-18 | [`4f94b0e`](#4f94b0e) | docs(ai): 타임아웃 설정과 로컬 GPU 가 느려 503 이 났던 원인·조치 기록 |
| 396 | 2026-10-18 | [`d18a7bb`](#d18a7bb) | feat(ai-service): AI 서버(Ollama) ON/OFF 감지 — 꺼져 있으면 LLM 을 기다리지 않고 지식 문서 문장 그대로 답하기 |
| 397 | 2026-10-18 | [`a20dcd5`](#a20dcd5) | feat(ai): /ai 화면에 AI 서버 ON/OFF 알림("AI 서버 OFF 상태 (사이트의 정보내용을 끌어다 대답합니다.)") + Express /api/ai/status |
| 398 | 2026-10-18 | [`175eb41`](#175eb41) | feat(ai-service): knowledge 고도화 — FAQ·용어집·단계별 사용법·문제 해결·공지/문의/알림·업데이트 이력 6개 추가, 족보 16종 보강, 지식↔코드 동기화 테스트 |
| 399 | 2026-10-18 | [`bcf668d`](#bcf668d) | docs(ai): AI 서버 OFF 모드·지식 고도화 기록 — 기록 03, README·기능 문서·프록시/화면 기록·가이드·AI 스킬 4종, 족보 16종 정정 |
| 400 | 2026-11-02 | [`f7bb72d`](#f7bb72d) | refactor(agents): 에이전트 폴더 구조 통일 — 대문자 이름, 4종 추가, README + skills/<기능>/SKILL.md 19개, 최고 권한 Grok·Claude·Cursor, 공통 룰을 현재 코드 기준으로 개정 |
| 401 | 2026-11-02 | [`27654f7`](#27654f7) | docs(agents): 새 폴더 구조·권한·경로 규칙을 문서에 반영 — CLAUDE.md 기능 표 React 기준, team·guides·README 갱신, 작업 기록 17 추가 |
| 402 | 2026-11-02 | [`16a8e5b`](#16a8e5b) | feat(tier-class): 2티어 무급 신설 — 6명 이동, 행운 뽑기 풀·AI 지식 문서 반영 |
| 403 | 2026-11-02 | [`1270d9f`](#1270d9f) | docs(agents): 실무 에이전트 폴더 5종 추가 — Gemini·Ollama·Opencode·Kimi·Windsurf, README + 스킬 19개, 문서 12종 정렬 |
| 404 | 2026-11-05 | [`3615231`](#3615231) | feat(deploy): AI 서비스 운영 배포 준비 — deploy.sh ai-setup/ai-env·pm2 hbt-ai, 가벼운 설치(requirements-prod.txt·지연 import), 문서·테스트 |
| 405 | 2026-11-05 | [`e206110`](#e206110) | docs(legal): 독점 라이선스·기여 수칙·보안 정책 추가 — LICENSE, CONTRIBUTING.md, SECURITY.md (무단 clone 금지 안내) |
| 406 | 2026-11-05 | [`579fd8c`](#579fd8c) | docs(readme): 루트 README 전면 개편 — 프레임워크·아키텍처 그림, 기능별 GIF·PNG, Mermaid 로직 구조, 재생성 도구 docs/readme |
| 407 | 2026-11-05 | [`32b8ed0`](#32b8ed0) | docs(readme): 하위 README 33개 고도화 — 로직 구조 Mermaid, 화면·그림 추가, 빠진 API·모델·페이지 보강 |
| 408 | 2026-11-05 | [`e2d0df2`](#e2d0df2) | docs(guides): README 개편 후속 문서 갱신 — 개발·보안 가이드, 신규 기능 체크리스트, rdmd 스킬, 문서 지도, 기록 |
| 409 | 2026-11-05 | [`2d3c5f1`](#2d3c5f1) | chore(gitignore): 추적하지 않는 작업 보고서 JULES_REPORT.md 무시 목록에 추가 |
| 410 | 2026-11-05 | [`a7d92b3`](#a7d92b3) | docs(legal): LICENSE·SECURITY·CONTRIBUTING 고도화 — 14개 조항 라이선스, 제보 채널 비공개로 정정, 적용된 보안 장치·유출 대응, 관리자 지정·오프보딩 절차 |
| 411 | 2026-11-08 | [`6a8b03e`](#6a8b03e) | feat(backend): Oracle Autonomous DB 연결 모듈과 /api/db-health 추가 |
| 412 | 2026-11-08 | [`8197618`](#8197618) | feat(backend): Oracle 샘플 테이블·/api/db-sample 과 원클릭 배포 ship.sh 추가 |
| 413 | 2026-11-11 | [`849804c`](#849804c) | feat(ai-service): Oracle 저장(통계·대화 원문, 기본 꺼짐)·init_oracle·deploy.sh ai-wallet/oracle-pass/ai-oracle, 새 Oracle VM 전환 기록 |
| 414 | 2026-11-11 | [`c38bc2a`](#c38bc2a) | feat(deploy): HBT_APP 최소 권한 계정 전환·oracle-grant, 사이트 버전 1.1.0, 옛 서버 정리 기록 |
| 415 | 2026-11-11 | [`9ee197f`](#9ee197f) | docs(ai): ADMIN 스키마 테스트 테이블 삭제 반영 |
| 416 | 2026-11-12 | [`febe87f`](#febe87f) | feat(ai-service): 휴버대 에이전트 봇 구현 — 티어표 초안·분석·요약·브리핑·검색 도구와 NDJSON 스트리밍 |
| 417 | 2026-11-12 | [`cb4e9a9`](#cb4e9a9) | feat(backend): 에이전트 봇 프록시 /api/ai/agent — 작업 강도별 포인트 차감·환불, 스트림 전달, 전용 조회 API |
| 418 | 2026-11-12 | [`3559ed2`](#3559ed2) | feat(agent-bot): 오른쪽 아래 원형 버튼·대형 모달 추가 — 모달을 닫아도 작업 계속, 요금표 상시 표시, 초안을 커스텀 메이커로 열기 |
| 419 | 2026-11-12 | [`7ec4957`](#7ec4957) | docs(agent-bot): 에이전트 봇 문서화 — 기능 설명·기록 3종 신설, 스킬 정본+12종·README·가이드·작업 이력 갱신, 낡은 AI 배포 상태 표기 정정 |
| 420 | 2026-11-12 | [`4b81199`](#4b81199) | docs(oracle): Autonomous DB ?? ?? ?? ?? |
| 421 | 2026-11-12 | [`af20676`](#af20676) | fix(tier-class): 2티어 을급 코바야시 유키사다 누락 복원 |
| 422 | 2026-11-17 | [`bb5a584`](#bb5a584) | feat(agent-bot): 엔진 선택 도입 — 무료 엔진(Ollama) 하루 횟수 제한, Claude 엔진(모델·effort)과 AI 전용 포인트 휴버토큰·충전 신청 |
| 423 | 2026-11-17 | [`dc9f084`](#dc9f084) | feat(agent-bot): 엔진·모델·effort 선택 UI, 휴버토큰 잔액·요금표·충전 신청 패널, 관리자 휴버토큰 관리 화면 |
| 424 | 2026-11-17 | [`97e2372`](#97e2372) | feat(mobile): React Native(Expo SDK 58) 모바일 앱 뼈대 — 서버 연결 상태 확인 화면, Android·iOS 빌드 설정, /api/site/status |
| 425 | 2026-11-17 | [`9e1bf3c`](#9e1bf3c) | docs(architecture): 아이콘형 간편 아키텍처·폴더별 간편 구조 그림 추가, 휴버토큰·모바일 반영 문서 전체 갱신 |
| 426 | 2026-11-17 | [`2eaa1b8`](#2eaa1b8) | feat(mobile): 앱 기반 구축 — 하단 탭·화면 이동, 테마, 보안 저장 로그인 기반, 홈·공식 티어표·공지·서버 상태 화면 |
| 427 | 2026-11-17 | [`c8b012c`](#c8b012c) | feat(mobile): 게시판(목록·검색·무한 스크롤·상세·추천·댓글)·로그인·내 정보·행운 뽑기 화면, 게시판 가벼운 목록 API |
| 428 | 2026-11-17 | [`143d828`](#143d828) | feat(mobile): 커스텀 메이커 화면 — 탭 배치·옮기기·꾸미기·자동 저장·게시판 업로드, 02 화면 구축 기록 |
| 429 | 2026-11-17 | [`64e3e0e`](#64e3e0e) | feat(mobile): 에이전트 봇 탭·휴버토큰 화면 — 엔진 선택·스트리밍·결과 카드 5종·초안을 메이커로 열기, 모바일 문서 갱신 |
| 430 | 2026-11-17 | [`b845f44`](#b845f44) | fix(mobile): 홈 바로가기 카드가 한 줄로 쌓이던 문제 — 화면 폭 기준 픽셀로 항상 가로 2칸 |
| 431 | 2026-12-02 | [`62b5de6`](#62b5de6) | chore(footer): 사이트 버전 1.1.0 → 1.1.5, AI 지식 문서 업데이트 이력 반영 |
| 432 | 2026-12-23 | [`1d0f7f2`](#1d0f7f2) | feat(tier): 1티어에 콘고 추가, 1티어 이미지 4장 교체(이바 칸토·노무라·사카키 쇼스케·세라 렌지로) |

---

## 커밋 상세 (과거 → 현재)

<a id="c70f64f"></a>

### 1. 2026-03-20 — `c70f64f`

- **hash (short)**: `c70f64f`
- **hash (full)**: `c70f64ff3c07a6ae6681af852898dabf01ee9769`
- **author**: nomura
- **message**: 프런트 대략 모습
- **git**: `git show c70f64f`
- **범위**: misc / admin / auth / inquiry
- **요약**: 문의·관리자·공통 UI/경로 영역을 중심으로 변경을 반영했다. 손댄 포인트: 관리자 화면/API, 환경·의존성.
- **주요 파일**: `.gitignore`, `Contact us/common-v2.css`, `Contact us/common-v2.js`, `Contact us/index.html`, `admin/admin-login.css`, `admin/admin-login.html`, `admin/admin-login.js`, `common.css`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="32a2dce"></a>

### 2. 2026-05-06 — `32a2dce`

- **hash (short)**: `32a2dce`
- **hash (full)**: `32a2dce2cb0f004451b1e2c8e5f58cd7e4124b60`
- **author**: nomura
- **message**: feat : [와나카, 이쥬인, 푸트라, 디아블로, 스포야마 추락] [샤모 떡상]
- **git**: `git show 32a2dce`
- **범위**: frontend / admin / auth / tier-class
- **요약**: 관리자·공식 티어 페이지·티어 이미지 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 관리자 화면/API, 캐릭터 이미지, 공식 티어 HTML.
- **주요 파일**: `admin/admin-login.html`, `tier-class/tier1.html`, `tier-class/tier2.html`, `tier-class/tier3.html`, `tier-image/1 tier/shamo.jpg`, `tier-image/2 tier/izyuin shigeo.jpg`, `tier-image/2 tier/pabian junia.png`, `tier-image/3 tier/wanaka soichiro.png`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="557521e"></a>

### 3. 2026-05-06 — `557521e`

- **hash (short)**: `557521e`
- **hash (full)**: `557521ee29d9067967bdc5680e5075cc2ae9c506`
- **author**: nomura
- **message**: feat : Contact us -> Contact_us로 폴더 변경
- **git**: `git show 557521e`
- **범위**: inquiry / frontend / style
- **요약**: 문의 영역을 중심으로 기능을 추가·개선했다. 문의 폴더명/경로 정리 포함.
- **주요 파일**: `Contact_us/common-v2.css`, `Contact_us/common-v2.js`, `Contact_us/index.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="2e6b683"></a>

### 4. 2026-05-09 — `2e6b683`

- **hash (short)**: `2e6b683`
- **hash (full)**: `2e6b683e7ab0ec74f08aab2039a0c0632556cf1b`
- **author**: nomura
- **message**: feat, fix : 홈페이지 : html헤더 및 푸터 상속 방식으로 변경 css도 따로 Header_Footer.css를 만들어서 헤더 및 푸터 전용 파일을 만들어냄. tier-class : 동일하게 만들고 js파일은 삭제해서 통일시킴 script.js -> common.js
- **git**: `git show 2e6b683`
- **범위**: tier-class / common / style / frontend
- **요약**: 공통 UI/경로·공식 티어 페이지 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 공통 경로/헤더, 공식 티어 HTML.
- **주요 파일**: `Header_Footer.css`, `common.css`, `common.js`, `footer.html`, `header.html`, `home.html`, `script.js`, `tier-class/tier1.css`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="e683ac3"></a>

### 5. 2026-05-10 — `e683ac3`

- **hash (short)**: `e683ac3`
- **hash (full)**: `e683ac30923f39f882703480adf4d298dee7df46`
- **author**: nomura
- **message**: feat, fix : tier-class에서 2티어 부터 다 가운데 정렬 위치를 바꿈 Contact_us에다 통합 헤더, 푸터 기능 달음. 추가적으로 대충 인원 티어변경 했는데 어차피 피드백 받고 또 변경해야함.
- **git**: `git show e683ac3`
- **범위**: inquiry / tier-class / frontend / common
- **요약**: 문의·공통 UI/경로·공식 티어 페이지 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 공통 경로/헤더, 공식 티어 HTML. 문의 폴더명/경로 정리 포함.
- **주요 파일**: `Contact_us/common-v2.css`, `Contact_us/common-v2.js`, `Contact_us/index.html`, `common.js`, `header.html`, `tier-class/tier1.html`, `tier-class/tier2.css`, `tier-class/tier2.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="402b1cd"></a>

### 6. 2026-05-10 — `402b1cd`

- **hash (short)**: `402b1cd`
- **hash (full)**: `402b1cdab5e7247d844209c2f6e06a62d10dcbe7`
- **author**: nomura
- **message**: feat, fix : 어드민 전용 페이지 만듦. 그리고 현재 common.js에서 admin/comments 폴더로 상속을 하려는데 차질이 생김
- **git**: `git show 402b1cd`
- **범위**: admin / common / frontend / style
- **요약**: 관리자·공통 UI/경로 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 관리자 화면/API, 공통 경로/헤더.
- **주요 파일**: `admin/comments/comment-management.css`, `admin/comments/comment-management.html`, `admin/comments/comment-management.js`, `common.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="97dd4b0"></a>

### 7. 2026-05-10 — `97dd4b0`

- **hash (short)**: `97dd4b0`
- **hash (full)**: `97dd4b0800b6ba3b1b3c8cc4aafa64fc1813ab17`
- **author**: nomura
- **message**: feat, fix : 헤더, 푸터 링크 기능 및 로고 이미지 구현 문제 해결
- **git**: `git show 97dd4b0`
- **범위**: frontend / admin / common
- **요약**: 관리자·공통 UI/경로 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 관리자 화면/API, 공통 경로/헤더.
- **주요 파일**: `admin/comments/comment-management.html`, `common.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="4f2e22d"></a>

### 8. 2026-05-10 — `4f2e22d`

- **hash (short)**: `4f2e22d`
- **hash (full)**: `4f2e22d7ed17cf4fba8947bc05741be16e2c7622`
- **author**: nomura
- **message**: feat, fix : 어드민 로그인 구현 netlify function -> node.js로 변경 로그인 관련하여 헤더에 햄버거 바로 왼쪽에 아이콘 구현하여 클릭하면 모달이 뜨고 정보가 간단히 나옴 (아마 모달에서 유저 프로필 정보 상자로 변경 예정)
- **git**: `git show 4f2e22d`
- **범위**: admin / auth / frontend / common
- **요약**: 관리자·공통 UI/경로 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 관리자 화면/API, 공통 경로/헤더.
- **주요 파일**: `admin/admin-login.html`, `admin/admin-login.js`, `common.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="da9eb6a"></a>

### 9. 2026-05-10 — `da9eb6a`

- **hash (short)**: `da9eb6a`
- **hash (full)**: `da9eb6a596e8fa0d91431897198da999e40a9f21`
- **author**: nomura
- **message**: fix : 모달 관련하여 관리자 페이지 링크 클릭 시 404가 뜨는 문제가 생겨서 고침
- **git**: `git show da9eb6a`
- **범위**: admin / frontend / common
- **요약**: 관리자·공통 UI/경로 영역을 중심으로 문제를 수정했다. 손댄 포인트: 관리자 화면/API, 공통 경로/헤더.
- **주요 파일**: `admin/comments/comment-management.html`, `common.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="dda14b0"></a>

### 10. 2026-05-13 — `dda14b0`

- **hash (short)**: `dda14b0`
- **hash (full)**: `dda14b09429b4688517294fba9a9ce46e6b9fe1b`
- **author**: nomura
- **message**:  feat: 관리자 댓글 상세 페이지 + 필터/검색/토글 기능 완성
- **git**: `git show dda14b0`
- **범위**: admin / custom-maker / frontend / docs
- **요약**: 문의·RDMD 문서·관리자 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 관리자 화면/API.
- **주요 파일**: `Contact_us/common-v2.css`, `Contact_us/common-v2.js`, `Contact_us/index.html`, `RDMD/information1.md`, `RDMD/information2.md`, `admin/comments/comment-detail.html`, `admin/comments/comment-detail.js`, `admin/comments/comment-management.css`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="f83a2eb"></a>

### 11. 2026-05-13 — `f83a2eb`

- **hash (short)**: `f83a2eb`
- **hash (full)**: `f83a2eb506d68f1da848d6c344df5294b2555e9c`
- **author**: nomura
- **message**: fix : 이름 변경 home.html -> index.html
- **git**: `git show f83a2eb`
- **범위**: frontend / inquiry / common
- **요약**: 문의·공통 UI/경로·메인 페이지 영역을 중심으로 문제를 수정했다. 손댄 포인트: 공통 경로/헤더. 메인 진입 HTML 이름 정리 포함.
- **주요 파일**: `Contact_us/contact_us.html`, `common.js`, `index.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="ab09e09"></a>

### 12. 2026-05-13 — `ab09e09`

- **hash (short)**: `ab09e09`
- **hash (full)**: `ab09e09e15713aeeaaa4476fffc356441f7907ac`
- **author**: nomura-kanziro
- **message**: Merge pull request #1 from nomura-kanziro/main
- **git**: `git show ab09e09`
- **범위**: meta
- **요약**: 원격/다른 브랜치 변경을 현재 브랜치에 합쳤다. 기능 변경 요약은 개별 커밋을 본다.
- **주요 파일**: _(파일 목록 없음 / merge 등)_
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="2e11628"></a>

### 13. 2026-05-13 — `2e11628`

- **hash (short)**: `2e11628`
- **hash (full)**: `2e116286e010e554bd7c46bbaf5360b0c091b646`
- **author**: nomura
- **message**: feat : 관리자 댓글 관리 페이지에 파란 네비게이션 + 필터 + 검색 + 정렬 + 페이지네이션 추가
- **git**: `git show 2e11628`
- **범위**: admin / custom-maker / frontend
- **요약**: 관리자 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 관리자 화면/API.
- **주요 파일**: `admin/comments/comment-management.html`, `admin/comments/comment-management.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="6c001a2"></a>

### 14. 2026-05-13 — `6c001a2`

- **hash (short)**: `6c001a2`
- **hash (full)**: `6c001a26b5ad16c9ccab81b0f6da32e453ca6bfd`
- **author**: nomura
- **message**: Merge branch 'master' of https://github.com/nomura-kanziro/human-bug-tier
- **git**: `git show 6c001a2`
- **범위**: tier-class / meta
- **요약**: 원격/다른 브랜치 변경을 현재 브랜치에 합쳤다. 기능 변경 요약은 개별 커밋을 본다.
- **주요 파일**: _(파일 목록 없음 / merge 등)_
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="4497f7e"></a>

### 15. 2026-05-13 — `4497f7e`

- **hash (short)**: `4497f7e`
- **hash (full)**: `4497f7e1fcbbfb2d2eab6b1fdd29f17855c0e4ef`
- **author**: nomura
- **message**: config : information3.md 추가
- **git**: `git show 4497f7e`
- **범위**: docs / chore
- **요약**: RDMD 문서 영역을 중심으로 설정·도구를 손봤다.
- **주요 파일**: `RDMD/information3.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="a746539"></a>

### 16. 2026-05-15 — `a746539`

- **hash (short)**: `a746539`
- **hash (full)**: `a746539cc1e37bc08a85b40d5509d750793e9afa`
- **author**: nomura
- **message**: feat(custom-maker): 커스텀 티어 메이커 페이지 완성
- **git**: `git show a746539`
- **범위**: custom-maker / tier-class / frontend / common
- **요약**: 공통 UI/경로·커스텀 메이커/게시판·티어 이미지 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 커스텀 게시판, 공통 경로/헤더, 캐릭터 이미지.
- **주요 파일**: `.gitignore`, `common.js`, `custom-maker/custom-maker.css`, `custom-maker/custom-maker.html`, `custom-maker/custom-maker.js`, `tier-image/1 tier/orion.jpg`, `tier-image/1 tier/seruzio.jpg`, `tier-image/1 tier/shiden.jpg`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="dd60eed"></a>

### 17. 2026-05-15 — `dd60eed`

- **hash (short)**: `dd60eed`
- **hash (full)**: `dd60eeda2f70b6a7847366611a22d36a5a00a305`
- **author**: nomura
- **message**: config : 커스텀 메이커 페이지 보고서 정리한 md 파일 제작
- **git**: `git show dd60eed`
- **범위**: custom-maker / chore / frontend / docs
- **요약**: RDMD 문서 영역을 중심으로 설정·도구를 손봤다.
- **주요 파일**: `RDMD/information3.md`, `RDMD/information4.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="87ca4aa"></a>

### 18. 2026-05-23 — `87ca4aa`

- **hash (short)**: `87ca4aa`
- **hash (full)**: `87ca4aa664a325aad02bc369b884a3f7df74d191`
- **author**: nomura
- **message**: 공통 레이아웃(header/footer) 동적 로드 및 경로 자동 보정 기능 추가 - header.html, footer.html 분리 및 fetch로 각 페이지에 자동 삽입 - getBasePath로 하위 폴더 경로 문제 해결 - 공지사항 모달, 관리자 프로필, 모바일 사이드 메뉴 드롭다운 등 UI/UX 기능 추가 - .logo-text 등 스타일 개선 - 변경 내역 및 사유는 RDMD/information5.md에 상세 기록
- **git**: `git show 87ca4aa`
- **범위**: docs / admin / notice / common
- **요약**: 공통 UI/경로·RDMD 문서·메인 페이지 영역을 중심으로 내용을 추가했다. 손댄 포인트: 공통 경로/헤더. 경로·API Base·배포 환경 대응 포함.
- **주요 파일**: `Header_Footer.css`, `RDMD/information5.md`, `common.css`, `common.js`, `footer.html`, `header.html`, `index.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="7b9f102"></a>

### 19. 2026-05-23 — `7b9f102`

- **hash (short)**: `7b9f102`
- **hash (full)**: `7b9f10210afcd8a0dcd0e928b54b3eff08e81d1a`
- **author**: nomura
- **message**: feat : index..html, common.css, common.js 에서 상세 모달 페이지 기능 구현
- **git**: `git show 7b9f102`
- **범위**: common / style / frontend
- **요약**: 공통 UI/경로·메인 페이지 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 공통 경로/헤더.
- **주요 파일**: `common.css`, `common.js`, `index.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="760cc00"></a>

### 20. 2026-05-23 — `760cc00`

- **hash (short)**: `760cc00`
- **hash (full)**: `760cc00e2e0982327751db5f5bbc02f55f32e867`
- **author**: nomura
- **message**: feat : 공지사항 섹션 (대칭 맞춤 버전)
- **git**: `git show 760cc00`
- **범위**: notice / frontend / style
- **요약**: 공통 UI/경로·메인 페이지 영역을 중심으로 기능을 추가·개선했다. 대표 변경 파일: common.css, index.html.
- **주요 파일**: `common.css`, `index.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="36c49d1"></a>

### 21. 2026-05-24 — `36c49d1`

- **hash (short)**: `36c49d1`
- **hash (full)**: `36c49d1efa3cfe6d25f263931203aebd50d6dee4`
- **author**: nomura
- **message**: feat, fix : 댓글 관리/상세(comment-management.js, comment-detail.js) - 상세 페이지 답변 필터(신고/사유/검색) 및 토글 기능 개선 - 신고사유 팝업(⚠️) UI 통일 및 위치/닫힘 동작 보완 - 전체/신고 답변 필터 버튼, 검색, 셀렉트 등 UI/UX 강화 - 목록/상세 삭제, 차단, 페이지네이션 등 관리 기능 유지 - 코드 정리 및 중복 함수 제거 - 상세 페이지 404 오류 해결
- **git**: `git show 36c49d1`
- **범위**: custom-maker / frontend / admin
- **요약**: 관리자 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 관리자 화면/API.
- **주요 파일**: `admin/comments/comment-detail.js`, `admin/comments/comment-management.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="66c3100"></a>

### 22. 2026-05-30 — `66c3100`

- **hash (short)**: `66c3100`
- **hash (full)**: `66c3100820b9af032c04f356c20f3db1def3d742`
- **author**: nomura
- **message**: config : backend 관련 md 파일 업로드
- **git**: `git show 66c3100`
- **범위**: backend / chore / docs
- **요약**: RDMD 문서 영역을 중심으로 설정·도구를 손봤다.
- **주요 파일**: `RDMD/backend/backend_0.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="c46503a"></a>

### 23. 2026-05-30 — `c46503a`

- **hash (short)**: `c46503a`
- **hash (full)**: `c46503ac0be9023b22a55b204c6a2e89637b2fad`
- **author**: nomura
- **message**: feat : node_modules/ 추가
- **git**: `git show c46503a`
- **범위**: frontend / chore
- **요약**: 환경·의존성 관련으로 기능을 추가·개선했다. 대표 변경 파일: .gitignore.
- **주요 파일**: `.gitignore`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="345a4d6"></a>

### 24. 2026-05-30 — `345a4d6`

- **hash (short)**: `345a4d6`
- **hash (full)**: `345a4d6a5f27fbdc90f65da3882da2babc8d72cc`
- **author**: nomura
- **message**: feat : 기본 서버 제작 후mongoDB 연결 성공
- **git**: `git show 345a4d6`
- **범위**: backend / frontend / chore
- **요약**: 백엔드 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: Express API/모델, 환경·의존성.
- **주요 파일**: `backend/config/db.js`, `backend/package-lock.json`, `backend/package.json`, `backend/server.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="01f3a3d"></a>

### 25. 2026-05-30 — `01f3a3d`

- **hash (short)**: `01f3a3d`
- **hash (full)**: `01f3a3d7ef7e46a56f18210267acf79c70fec727`
- **author**: nomura
- **message**: feat: 경로 보정 및 커스텀 메이커 게시판 페이지 추가
- **git**: `git show 01f3a3d`
- **범위**: custom-maker / common / frontend
- **요약**: 공통 UI/경로·메인 페이지 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 공통 경로/헤더.
- **주요 파일**: `common.js`, `header.html`, `index.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="78d086a"></a>

### 26. 2026-05-30 — `78d086a`

- **hash (short)**: `78d086a`
- **hash (full)**: `78d086ac31d9975a05eb1e29761168723654496f`
- **author**: nomura
- **message**: style: 커스텀 메이커 게시판 UI 스타일링 개선
- **git**: `git show 78d086a`
- **범위**: custom-maker / style / frontend
- **요약**: 커스텀 메이커/게시판 영역을 중심으로 UI/스타일을 조정했다. 손댄 포인트: 커스텀 게시판.
- **주요 파일**: `custom-maker/custom-maker_post/custom-maker_post.css`, `custom-maker/custom-maker_post/custom-maker_post.html`, `custom-maker/custom-maker_post/custom-maker_post.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="68285e4"></a>

### 27. 2026-05-31 — `68285e4`

- **hash (short)**: `68285e4`
- **hash (full)**: `68285e4d6707864c5c8eea9545905b96c46e5bd9`
- **author**: nomura
- **message**: feat: 게시판 헤더에 눈 아이콘 추가 및 스타일 개선
- **git**: `git show 68285e4`
- **범위**: custom-maker / frontend
- **요약**: 커스텀 메이커/게시판 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 커스텀 게시판.
- **주요 파일**: `custom-maker/custom-maker_post/custom-maker_post.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="e637e4d"></a>

### 28. 2026-05-31 — `e637e4d`

- **hash (short)**: `e637e4d`
- **hash (full)**: `e637e4d91ff3dda5d31bd0ab9384d29ff5c68435`
- **author**: nomura
- **message**: feat(frontend): 커스텀 메이커 게시판 프론트엔드 구조 완성
- **git**: `git show e637e4d`
- **범위**: custom-maker / frontend
- **요약**: 커스텀 메이커/게시판 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 커스텀 게시판.
- **주요 파일**: `custom-maker/custom-maker_post/custom-maker_post.html`, `custom-maker/custom-maker_post/custom-maker_post.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="721ea20"></a>

### 29. 2026-06-01 — `721ea20`

- **hash (short)**: `721ea20`
- **hash (full)**: `721ea20cac8c1c391ee86b7c2533f5e35a05c4d1`
- **author**: nomura
- **message**: docs: 주요 프론트엔드/백엔드 작업 내역 문서화 (RDMD 폴더)
- **git**: `git show 721ea20`
- **범위**: docs / frontend / backend
- **요약**: RDMD 문서 영역을 중심으로 문서를 정리·추가했다.
- **주요 파일**: `RDMD/backend/backend_1.md`, `RDMD/information6.md`, `RDMD/information7.md`, `RDMD/information8.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="d24d833"></a>

### 30. 2026-06-01 — `d24d833`

- **hash (short)**: `d24d833`
- **hash (full)**: `d24d833fdb41c76c84a57263391e89f734763fbc`
- **author**: nomura
- **message**: feat: 커스텀 메이커 게시판 상세(포스트) 페이지 프론트엔드 구조 완성
- **git**: `git show d24d833`
- **범위**: custom-maker / frontend / style
- **요약**: 커스텀 메이커/게시판 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 커스텀 게시판.
- **주요 파일**: `custom-maker/custom-maker_post/post_detail.css`, `custom-maker/custom-maker_post/post_detail.html`, `custom-maker/custom-maker_post/post_detail.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="9d003eb"></a>

### 31. 2026-06-01 — `9d003eb`

- **hash (short)**: `9d003eb`
- **hash (full)**: `9d003eb30f7a518345048511f58b6c79efba96b9`
- **author**: nomura
- **message**: docs: 커스텀 메이커 게시판 상세(포스트) 페이지 작업 내역 문서화
- **git**: `git show 9d003eb`
- **범위**: docs / custom-maker / frontend
- **요약**: RDMD 문서 영역을 중심으로 문서를 정리·추가했다.
- **주요 파일**: `RDMD/information9.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="819b2a5"></a>

### 32. 2026-06-02 — `819b2a5`

- **hash (short)**: `819b2a5`
- **hash (full)**: `819b2a5f6a042120f737e3968dab92ed5ad59fa0`
- **author**: nomura
- **message**: feat(post): 커스텀 메이커 게시판 상세 페이지 프론트엔드 구현
- **git**: `git show 819b2a5`
- **범위**: custom-maker / frontend / style
- **요약**: 커스텀 메이커/게시판 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 커스텀 게시판.
- **주요 파일**: `custom-maker/custom-maker_post/post_detail.css`, `custom-maker/custom-maker_post/post_detail.html`, `custom-maker/custom-maker_post/post_detail.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="120e986"></a>

### 33. 2026-06-02 — `120e986`

- **hash (short)**: `120e986`
- **hash (full)**: `120e98601aa22742afde34072d65a93185c9b699`
- **author**: nomura
- **message**: style(contact): Contact_us 입력창 스타일 정리 및 간격 조정
- **git**: `git show 120e986`
- **범위**: inquiry / style
- **요약**: 문의 영역을 중심으로 UI/스타일을 조정했다. 문의 폴더명/경로 정리 포함.
- **주요 파일**: `Contact_us/common-v2.css`, `Contact_us/common-v2.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="c8971d0"></a>

### 34. 2026-06-03 — `c8971d0`

- **hash (short)**: `c8971d0`
- **hash (full)**: `c8971d0e782c86f2f33b861c409c4524c6a452f0`
- **author**: nomura
- **message**: docx : information9.md << 업데이트
- **git**: `git show c8971d0`
- **범위**: docs
- **요약**: RDMD 문서 영역을 중심으로 문서를 정리·추가했다.
- **주요 파일**: `RDMD/information9.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="7a0f861"></a>

### 35. 2026-06-05 — `7a0f861`

- **hash (short)**: `7a0f861`
- **hash (full)**: `7a0f8616c6ed621b4e5eb0bf8aa8f693984100b8`
- **author**: nomura
- **message**: style(post): post-detail 제목과 액션 버튼 중앙 정렬
- **git**: `git show 7a0f861`
- **범위**: style / custom-maker
- **요약**: 커스텀 메이커/게시판 영역을 중심으로 UI/스타일을 조정했다. 손댄 포인트: 커스텀 게시판.
- **주요 파일**: `custom-maker/custom-maker_post/post_detail.css`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="7c79dce"></a>

### 36. 2026-06-05 — `7c79dce`

- **hash (short)**: `7c79dce`
- **hash (full)**: `7c79dcebeed56f7bc41e79569f6d35c93373a8bc`
- **author**: nomura
- **message**: feat : index.html에 메인 페이지 퀵 네비게이션 블록 추가 커스텀 메이커, 티어표, 행운 뽑기 섹션을 카드형 UI로 구성 공지사항 영역과 티어 카드 클릭 네비게이션 구조 정리 헤더/푸터 placeholder 유지 및 공지 모달 UI 연동 준비
- **git**: `git show 7c79dce`
- **범위**: notice / custom-maker / tier-class / frontend
- **요약**: 메인 페이지 영역을 중심으로 기능을 추가·개선했다. 대표 변경 파일: index.html. 메인 진입 HTML 이름 정리 포함.
- **주요 파일**: `index.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="835762b"></a>

### 37. 2026-06-06 — `835762b`

- **hash (short)**: `835762b`
- **hash (full)**: `835762b74dfb6c99551dbdbd8af5ab10d073d325`
- **author**: nomura
- **message**: feat : notice 폴더 구조 완성: notice.html, all_notices.html, news.html 페이지 추가 공지사항 페이지 레이아웃 구현 (2단 그리드: 전체 공지 / 새 소식) notice.css 추가로 공지 항목, 링크, 날짜 스타일링 정의 각 공지 페이지에서 공통 header/footer 동적 로드 지원 "문서 59개 모두 보기" / "문서 21개 모두 보기" 링크로 세부 공지 페이지 네비게이션 구현
- **git**: `git show 835762b`
- **범위**: docs / notice / common / style
- **요약**: 공통 UI/경로·메인 페이지·공지 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 공통 경로/헤더.
- **주요 파일**: `common.js`, `index.html`, `notice/all_notices.html`, `notice/news.html`, `notice/notice.css`, `notice/notice.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="767e829"></a>

### 38. 2026-06-06 — `767e829`

- **hash (short)**: `767e829`
- **hash (full)**: `767e829e304e049d0a35d2f1586ce7de393ed886`
- **author**: nomura
- **message**: docx : information10.md 추가후 공지사항 파일 제작 완료
- **git**: `git show 767e829`
- **범위**: docs / notice
- **요약**: RDMD 문서 영역을 중심으로 문서를 정리·추가했다.
- **주요 파일**: `RDMD/information10.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="de28858"></a>

### 39. 2026-06-07 — `de28858`

- **hash (short)**: `de28858`
- **hash (full)**: `de28858b66622ef149c01e927a19dec57cc52346`
- **author**: nomura
- **message**: feat(contact): Contact_us 로그인 이동 처리 함수 추가
- **git**: `git show de28858`
- **범위**: auth / inquiry / frontend / style
- **요약**: 문의·인증(유저) 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 로그인·JWT. 문의 폴더명/경로 정리 포함.
- **주요 파일**: `Contact_us/common-v2.js`, `user_login/login.css`, `user_login/login.html`, `user_login/login.js`, `user_login/sign_up.css`, `user_login/sign_up.html`, `user_login/sign_up.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="68b3b84"></a>

### 40. 2026-06-07 — `68b3b84`

- **hash (short)**: `68b3b84`
- **hash (full)**: `68b3b84b4769941431975c9456bb03e7695f8543`
- **author**: nomura
- **message**: feat(auth): 아이디/비밀번호 찾기 페이지 추가 및 로그인 네비게이션 개선
- **git**: `git show 68b3b84`
- **범위**: auth / frontend / style
- **요약**: 인증(유저) 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 로그인·JWT.
- **주요 파일**: `user_login/find_account.css`, `user_login/find_account.html`, `user_login/find_account.js`, `user_login/login.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="dadb2d9"></a>

### 41. 2026-06-07 — `dadb2d9`

- **hash (short)**: `dadb2d9`
- **hash (full)**: `dadb2d9e1fb18dad756a19f61de72bf911496f5d`
- **author**: nomura
- **message**: feat(notice): 공지 목록 UI 개선 및 전체/새소식 목록 페이지 추가
- **git**: `git show dadb2d9`
- **범위**: notice / frontend / style
- **요약**: 공지 영역을 중심으로 기능을 추가·개선했다.
- **주요 파일**: `notice/all_notices.html`, `notice/news.html`, `notice/notice.css`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="e2705ac"></a>

### 42. 2026-06-07 — `e2705ac`

- **hash (short)**: `e2705ac`
- **hash (full)**: `e2705acad472032de0e79fe90e584c8d82ffcffe`
- **author**: nomura
- **message**: docx : commit: dadb2d9 << 관련 내용 추가 작성
- **git**: `git show e2705ac`
- **범위**: docs
- **요약**: RDMD 문서 영역을 중심으로 문서를 정리·추가했다.
- **주요 파일**: `RDMD/information10.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="c4eee33"></a>

### 43. 2026-06-07 — `c4eee33`

- **hash (short)**: `c4eee33`
- **hash (full)**: `c4eee336b8fd7520a30a7b21e461866e73c249f8`
- **author**: nomura
- **message**: docx : login 관련 내용의 대해서 내용 작성
- **git**: `git show c4eee33`
- **범위**: docs / auth
- **요약**: RDMD 문서 영역을 중심으로 문서를 정리·추가했다.
- **주요 파일**: `RDMD/information11.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="675a158"></a>

### 44. 2026-06-08 — `675a158`

- **hash (short)**: `675a158`
- **hash (full)**: `675a158a47e5c79efe54b46d868012a8ce3df4cb`
- **author**: nomura
- **message**: feat(api): 티어리스트 CRUD 시작 — 모델, 컨트롤러, 라우트 및 서버 연결 추가
- **git**: `git show 675a158`
- **범위**: backend / tier-class / frontend / custom-maker
- **요약**: 백엔드 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 커스텀 게시판, Express API/모델.
- **주요 파일**: `backend/controllers/tierController.js`, `backend/models/TierList.js`, `backend/routes/tierRoutes.js`, `backend/server.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="3a1f9c9"></a>

### 45. 2026-06-08 — `3a1f9c9`

- **hash (short)**: `3a1f9c9`
- **hash (full)**: `3a1f9c9e2f095bfb3a1090f3f846ad496f53aaf4`
- **author**: nomura
- **message**: feat(models): 티어리스트 모델 추가 (TierList)
- **git**: `git show 3a1f9c9`
- **범위**: custom-maker / backend / tier-class / frontend
- **요약**: RDMD 문서 영역을 중심으로 기능을 추가·개선했다.
- **주요 파일**: `RDMD/backend/backend_2.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="02cf378"></a>

### 46. 2026-06-08 — `02cf378`

- **hash (short)**: `02cf378`
- **hash (full)**: `02cf378c132641d68d7aac39857ef1aa41b75524`
- **author**: nomura
- **message**: feat(auth): 사용자 모델 추가 (User)
- **git**: `git show 02cf378`
- **범위**: auth / frontend / backend
- **요약**: 백엔드 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 로그인·JWT, Express API/모델, 환경·의존성.
- **주요 파일**: `backend/controllers/authController.js`, `backend/models/User.js`, `backend/package-lock.json`, `backend/package.json`, `backend/routes/authRoutes.js`, `backend/server.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="8ca982b"></a>

### 47. 2026-06-09 — `8ca982b`

- **hash (short)**: `8ca982b`
- **hash (full)**: `8ca982b114f1e60dc618cae7ed90b94552337408`
- **author**: nomura
- **message**: feat(auth): 로그인 기능 백엔드 연동 및 일반 사용자 프로필 UI 개선
- **git**: `git show 8ca982b`
- **범위**: auth / frontend / backend / common
- **요약**: 백엔드·공통 UI/경로·인증(유저) 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 로그인·JWT, 공통 경로/헤더, Express API/모델.
- **주요 파일**: `backend/controllers/authController.js`, `backend/routes/authRoutes.js`, `common.js`, `user_login/login.js`, `user_login/sign_up.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="5565dae"></a>

### 48. 2026-06-10 — `5565dae`

- **hash (short)**: `5565dae`
- **hash (full)**: `5565dae7bad746696aaf2c231856db76390ac2cd`
- **author**: nomura
- **message**: feat(Contact_us): 문의 페이지 프론트엔드 백엔드 1차 연동
- **git**: `git show 5565dae`
- **범위**: inquiry / frontend / style
- **요약**: 문의 영역을 중심으로 기능을 추가·개선했다. 문의 폴더명/경로 정리 포함.
- **주요 파일**: `Contact_us/contact_us.css`, `Contact_us/contact_us.html`, `Contact_us/contact_us.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="7a6a8b7"></a>

### 49. 2026-06-10 — `7a6a8b7`

- **hash (short)**: `7a6a8b7`
- **hash (full)**: `7a6a8b7de2178b6faa380d40f3507a2e8fb421b1`
- **author**: nomura
- **message**: feat(api): 문의(Inquiry) CRUD 및 답변 기능 추가 — 모델, 컨트롤러, 라우트 및 서버 연결
- **git**: `git show 7a6a8b7`
- **범위**: inquiry / backend / frontend
- **요약**: 백엔드 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 문의, Express API/모델.
- **주요 파일**: `backend/controllers/inquiryController.js`, `backend/models/Inquiry.js`, `backend/routes/inquiryRoutes.js`, `backend/server.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="1539d6e"></a>

### 50. 2026-06-11 — `1539d6e`

- **hash (short)**: `1539d6e`
- **hash (full)**: `1539d6eb1c448244abcdf264712dacf84ebd28fd`
- **author**: nomura
- **message**: feat(admin): MongoDB 기반 관리자 로그인 API 및 프론트 연동
- **git**: `git show 1539d6e`
- **범위**: admin / auth / backend / frontend
- **요약**: 관리자·백엔드·공통 UI/경로 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 관리자 화면/API, 공통 경로/헤더, Express API/모델.
- **주요 파일**: `admin/admin-login.js`, `backend/controllers/adminController.js`, `backend/models/Admin.js`, `backend/routes/adminRoutes.js`, `backend/server.js`, `common.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="482313c"></a>

### 51. 2026-06-11 — `482313c`

- **hash (short)**: `482313c`
- **hash (full)**: `482313caeb35e72660474bd00c5c072b96b40a30`
- **author**: nomura
- **message**: feat(inquiry): 문의사항 수정/삭제/신고 기능 백엔드 API 연동
- **git**: `git show 482313c`
- **범위**: inquiry / backend / frontend
- **요약**: 문의·백엔드 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: Express API/모델.
- **주요 파일**: `Contact_us/contact_us.js`, `backend/controllers/inquiryController.js`, `backend/routes/inquiryRoutes.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="04167c5"></a>

### 52. 2026-06-11 — `04167c5`

- **hash (short)**: `04167c5`
- **hash (full)**: `04167c520f7018b91f67fc835eae3c85de46a320`
- **author**: nomura
- **message**: chore(gitignore): mcps 디렉토리 제외 추가
- **git**: `git show 04167c5`
- **범위**: chore
- **요약**: 환경·의존성 관련으로 설정·도구를 손봤다. 대표 변경 파일: .gitignore.
- **주요 파일**: `.gitignore`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="f0ca6ad"></a>

### 53. 2026-06-11 — `f0ca6ad`

- **hash (short)**: `f0ca6ad`
- **hash (full)**: `f0ca6adcd4384818718aa6eb347ad093c335d217`
- **author**: nomura
- **message**: chore(deps): backend 의존성 lockfile 업데이트
- **git**: `git show f0ca6ad`
- **범위**: backend / chore
- **요약**: 백엔드 영역을 중심으로 설정·도구를 손봤다. 손댄 포인트: 환경·의존성.
- **주요 파일**: `backend/package-lock.json`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="4d415a8"></a>

### 54. 2026-06-12 — `4d415a8`

- **hash (short)**: `4d415a8`
- **hash (full)**: `4d415a89fd8f24bbb19b23181f3e0bd02cb957ba`
- **author**: nomura
- **message**: feat(Contact_us): 문의/답변 백엔드 API 연동
- **git**: `git show 4d415a8`
- **범위**: inquiry / backend / frontend
- **요약**: 문의 영역을 중심으로 기능을 추가·개선했다. 문의 폴더명/경로 정리 포함.
- **주요 파일**: `Contact_us/contact_us.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="9d9066e"></a>

### 55. 2026-06-12 — `9d9066e`

- **hash (short)**: `9d9066e`
- **hash (full)**: `9d9066e97e0f8a13832d9d86440dd1aa2dd668a7`
- **author**: nomura
- **message**: feat(inquiry): 답변 등록/신고/삭제 API 추가
- **git**: `git show 9d9066e`
- **범위**: inquiry / backend / frontend
- **요약**: 백엔드 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 문의, Express API/모델.
- **주요 파일**: `backend/controllers/inquiryController.js`, `backend/models/Inquiry.js`, `backend/routes/inquiryRoutes.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="297a0e5"></a>

### 56. 2026-06-15 — `297a0e5`

- **hash (short)**: `297a0e5`
- **hash (full)**: `297a0e523acbf0cc3feba596f3b29739a97a0da3`
- **author**: nomura
- **message**: feat: 어드민 댓글·유저 관리 페이지 백엔드 연동 및 차단 기능 구현
- **git**: `git show 297a0e5`
- **범위**: admin / custom-maker / frontend / auth
- **요약**: 관리자·백엔드 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 로그인·JWT, 관리자 화면/API, 문의.
- **주요 파일**: `admin/comments/comment-detail.js`, `admin/comments/comment-management.css`, `admin/comments/comment-management.html`, `admin/comments/comment-management.js`, `backend/controllers/adminController.js`, `backend/controllers/authController.js`, `backend/controllers/blockController.js`, `backend/controllers/inquiryController.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="fbdcd19"></a>

### 57. 2026-06-15 — `fbdcd19`

- **hash (short)**: `fbdcd19`
- **hash (full)**: `fbdcd198fc680c72a4f836cd980513f78f9798aa`
- **author**: nomura
- **message**: feat: 공지사항 시스템 프론트엔드·백엔드 연동 및 상세 페이지 구현
- **git**: `git show fbdcd19`
- **범위**: notice / frontend / admin / backend
- **요약**: 관리자·백엔드·공통 UI/경로 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 관리자 화면/API, 공지, Express API/모델.
- **주요 파일**: `admin/comments/comment-management.css`, `admin/comments/comment-management.html`, `admin/comments/comment-management.js`, `backend/controllers/noticeController.js`, `backend/models/Notice.js`, `backend/routes/noticeRoutes.js`, `backend/server.js`, `common.css`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="649ce6a"></a>

### 58. 2026-06-15 — `649ce6a`

- **hash (short)**: `649ce6a`
- **hash (full)**: `649ce6a5d952e8807e85b6613f577f5ff9583267`
- **author**: nomura
- **message**: docs : frontend, backend 파일 관련 정리 md 작성
- **git**: `git show 649ce6a`
- **범위**: docs / backend / frontend
- **요약**: RDMD 문서 영역을 중심으로 문서를 정리·추가했다.
- **주요 파일**: `RDMD/backend/backend_3.md`, `RDMD/backend/backend_4.md`, `RDMD/backend/backend_5.md`, `RDMD/backend/backend_6.md`, `RDMD/backend/backend_7.md`, `RDMD/backend/backend_8.md`, `RDMD/information12.md`, `RDMD/information13.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="3e82458"></a>

### 59. 2026-06-16 — `3e82458`

- **hash (short)**: `3e82458`
- **hash (full)**: `3e8245803958c802cb80fbfb383e0bc5423a8a39`
- **author**: nomura
- **message**: feat(custom-maker): 게시판 댓글·상세 페이지·본인 글 삭제
- **git**: `git show 3e82458`
- **범위**: custom-maker / frontend / backend / tier-class
- **요약**: 백엔드·커스텀 메이커/게시판 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 커스텀 게시판, Express API/모델.
- **주요 파일**: `backend/controllers/tierCommentController.js`, `backend/controllers/tierController.js`, `backend/models/TierList.js`, `backend/models/TierPostComment.js`, `backend/routes/tierRoutes.js`, `backend/server.js`, `custom-maker/custom-maker.html`, `custom-maker/custom-maker.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="8fbbe60"></a>

### 60. 2026-06-16 — `8fbbe60`

- **hash (short)**: `8fbbe60`
- **hash (full)**: `8fbbe60d8897fe868e06cabe64940465348131c8`
- **author**: nomura
- **message**: feat(auth): JWT 인증, 좋아요 중복 방지, 계정 복구, 관리자 티어 신고
- **git**: `git show 8fbbe60`
- **범위**: admin / auth / tier-class / frontend
- **요약**: 관리자·백엔드 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 로그인·JWT, 관리자 화면/API, Express API/모델.
- **주요 파일**: `admin/admin-login.js`, `admin/comments/comment-management.css`, `admin/comments/comment-management.html`, `admin/comments/comment-management.js`, `backend/controllers/adminController.js`, `backend/controllers/adminTierReportController.js`, `backend/controllers/authController.js`, `backend/controllers/tierCommentController.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="91cb6ab"></a>

### 61. 2026-06-16 — `91cb6ab`

- **hash (short)**: `91cb6ab`
- **hash (full)**: `91cb6ab2449640d6e7c8b96ed767d65c0eb80146`
- **author**: nomura
- **message**: feat : 3티어표에 추가할 인물들
- **git**: `git show 91cb6ab`
- **범위**: tier-class / frontend
- **요약**: 티어 이미지 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 캐릭터 이미지.
- **주요 파일**: `tier-image/3 tier/baruro.jpg`, `tier-image/3 tier/uryon.jpg`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="3c80203"></a>

### 62. 2026-06-16 — `3c80203`

- **hash (short)**: `3c80203`
- **hash (full)**: `3c80203366d8852518d75fd9ecca39934c5596b5`
- **author**: nomura
- **message**: docs : frontend, backend 관련 문서 기록 정리
- **git**: `git show 3c80203`
- **범위**: docs / backend / frontend
- **요약**: RDMD 문서 영역을 중심으로 문서를 정리·추가했다.
- **주요 파일**: `RDMD/backend/backend_10.md`, `RDMD/backend/backend_11.md`, `RDMD/backend/backend_12.md`, `RDMD/backend/backend_13.md`, `RDMD/backend/backend_14.md`, `RDMD/backend/backend_9.md`, `RDMD/information19.md`, `RDMD/information20.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="bfee66d"></a>

### 63. 2026-06-16 — `bfee66d`

- **hash (short)**: `bfee66d`
- **hash (full)**: `bfee66dfc862d45b6315521a3250c825fa0a6a7f`
- **author**: nomura
- **message**: fix(auth): 비밀번호 찾기 실패 수정 — getJwtSecret export 추가
- **git**: `git show bfee66d`
- **범위**: auth / frontend / backend / chore
- **요약**: 백엔드 영역을 중심으로 문제를 수정했다. 손댄 포인트: 권한/미들웨어, 로그인·JWT, 환경·의존성.
- **주요 파일**: `.gitignore`, `backend/utils/jwtAuth.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="d49ca7d"></a>

### 64. 2026-06-16 — `d49ca7d`

- **hash (short)**: `d49ca7d`
- **hash (full)**: `d49ca7d13cffc66f6ddc2351c6cd576064f6cf94`
- **author**: nomura
- **message**: feat(custom-maker): 로그인 유저 내 게시글 보기 연동
- **git**: `git show d49ca7d`
- **범위**: auth / custom-maker / frontend / common
- **요약**: 공통 UI/경로·커스텀 메이커/게시판 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 커스텀 게시판, 공통 경로/헤더.
- **주요 파일**: `common.js`, `custom-maker/custom-maker_post/custom-maker_post.css`, `custom-maker/custom-maker_post/custom-maker_post.html`, `custom-maker/custom-maker_post/custom-maker_post.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="d38f58e"></a>

### 65. 2026-06-16 — `d38f58e`

- **hash (short)**: `d38f58e`
- **hash (full)**: `d38f58e72fab17ab6533c3cb3e68544e000c67d5`
- **author**: nomura
- **message**: fix : quick-card << 공유 티어 -> 이벤트 << 변경
- **git**: `git show d38f58e`
- **범위**: tier-class / frontend
- **요약**: 메인 페이지 영역을 중심으로 문제를 수정했다. 대표 변경 파일: index.html.
- **주요 파일**: `index.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="f102dcd"></a>

### 66. 2026-06-16 — `f102dcd`

- **hash (short)**: `f102dcd`
- **hash (full)**: `f102dcd4c12c6e74df4b1b8a078b269f7c483d48`
- **author**: nomura
- **message**: feat : 우룡, 발로 << 이미지 추가
- **git**: `git show f102dcd`
- **범위**: frontend / tier-class
- **요약**: 공식 티어 페이지 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 공식 티어 HTML.
- **주요 파일**: `tier-class/tier3.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="2a522eb"></a>

### 67. 2026-06-16 — `2a522eb`

- **hash (short)**: `2a522eb`
- **hash (full)**: `2a522eb82947eb2198362d5c287c68a8079ad351`
- **author**: nomura
- **message**: 어드민 커스텀 게시판 관리로 변경
- **git**: `git show 2a522eb`
- **범위**: admin / custom-maker / backend / tier-class
- **요약**: 관리자·백엔드 영역을 중심으로 구조·경로를 바꿨다. 손댄 포인트: 관리자 화면/API, Express API/모델.
- **주요 파일**: `admin/comments/comment-management.css`, `admin/comments/comment-management.html`, `admin/comments/comment-management.js`, `backend/controllers/adminTierReportController.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="77e1002"></a>

### 68. 2026-06-17 — `77e1002`

- **hash (short)**: `77e1002`
- **hash (full)**: `77e1002b79364177edd4f5b362413205a80badab`
- **author**: nomura
- **message**: feat(backend): 알림 API·모델·설정 기반 구축
- **git**: `git show 77e1002`
- **범위**: notifications / backend / frontend / admin
- **요약**: 백엔드 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 관리자 화면/API, 알림, Express API/모델.
- **주요 파일**: `backend/controllers/notificationController.js`, `backend/models/Admin.js`, `backend/models/Notification.js`, `backend/models/User.js`, `backend/routes/notificationRoutes.js`, `backend/server.js`, `backend/utils/notificationService.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="849dc03"></a>

### 69. 2026-06-17 — `849dc03`

- **hash (short)**: `849dc03`
- **hash (full)**: `849dc034d9be6c5355195eeb1be71006b8beed26`
- **author**: nomura
- **message**: feat(backend): 문의·티어·공지 알림 트리거 연동
- **git**: `git show 849dc03`
- **범위**: notice / inquiry / notifications / backend
- **요약**: 백엔드 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 공지, 문의, Express API/모델.
- **주요 파일**: `backend/controllers/inquiryController.js`, `backend/controllers/noticeController.js`, `backend/controllers/tierCommentController.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="cd5d8bc"></a>

### 70. 2026-06-17 — `cd5d8bc`

- **hash (short)**: `cd5d8bc`
- **hash (full)**: `cd5d8bce9e6d65a6fb4db991d5df0357dbe2e59a`
- **author**: nomura
- **message**: feat(frontend): 헤더 로그인 버튼 및 알림 벨 UI
- **git**: `git show cd5d8bc`
- **범위**: auth / notifications / frontend / common
- **요약**: 공통 UI/경로 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 공통 경로/헤더.
- **주요 파일**: `Header_Footer.css`, `common.js`, `header.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="d45acea"></a>

### 71. 2026-06-17 — `d45acea`

- **hash (short)**: `d45acea`
- **hash (full)**: `d45acea92dd39d42152c246726bd8f58b7b7296d`
- **author**: nomura
- **message**: feat(frontend): 어드민 숨김 로그인 진입 추가
- **git**: `git show d45acea`
- **범위**: admin / auth / frontend
- **요약**: 인증(유저) 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 로그인·JWT.
- **주요 파일**: `user_login/find_account.html`, `user_login/find_account.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="c3be96c"></a>

### 72. 2026-06-17 — `c3be96c`

- **hash (short)**: `c3be96c`
- **hash (full)**: `c3be96c58529a3f6e1aa676ce3a41d2e8319f870`
- **author**: nomura
- **message**: feat(frontend): 알림 딥링크 커스텀 메이커 댓글 스크롤
- **git**: `git show c3be96c`
- **범위**: custom-maker / notifications / frontend / style
- **요약**: 커스텀 메이커/게시판 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 커스텀 게시판.
- **주요 파일**: `custom-maker/custom-maker_post/post_detail.css`, `custom-maker/custom-maker_post/post_detail.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="493e2bc"></a>

### 73. 2026-06-17 — `493e2bc`

- **hash (short)**: `493e2bc`
- **hash (full)**: `493e2bc384e247dedbc5a6e9eed64d3a95bd0261`
- **author**: nomura
- **message**: feat(frontend): 알림 딥링크 문의사항 답변 스크롤
- **git**: `git show 493e2bc`
- **범위**: inquiry / notifications / frontend / style
- **요약**: 문의 영역을 중심으로 기능을 추가·개선했다.
- **주요 파일**: `Contact_us/contact_us.css`, `Contact_us/contact_us.html`, `Contact_us/contact_us.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="150e556"></a>

### 74. 2026-06-18 — `150e556`

- **hash (short)**: `150e556`
- **hash (full)**: `150e5567d729d7e0500e41b105693485617685e5`
- **author**: nomura
- **message**: fix : logo 배경제거
- **git**: `git show 150e556`
- **범위**: frontend / tier-class
- **요약**: 티어 이미지 영역을 중심으로 문제를 수정했다. 손댄 포인트: 캐릭터 이미지.
- **주요 파일**: `tier-image/logo.webp`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="8ecfddc"></a>

### 75. 2026-06-18 — `8ecfddc`

- **hash (short)**: `8ecfddc`
- **hash (full)**: `8ecfddc9b3826b5f90d292e0d93fff5dabf3ddc3`
- **author**: nomura
- **message**: fix(auth): 비밀번호 재설정 링크 만료 오류 수정
- **git**: `git show 8ecfddc`
- **범위**: auth / frontend / backend
- **요약**: 백엔드·인증(유저) 영역을 중심으로 문제를 수정했다. 손댄 포인트: 로그인·JWT, Express API/모델. 비밀번호 재설정 토큰/보안 흐름 포함.
- **주요 파일**: `backend/controllers/authController.js`, `backend/routes/authRoutes.js`, `backend/utils/appUrl.js`, `user_login/auth_api.js`, `user_login/find_account.html`, `user_login/find_account.js`, `user_login/reset_password.html`, `user_login/reset_password.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="a3ee179"></a>

### 76. 2026-06-18 — `a3ee179`

- **hash (short)**: `a3ee179`
- **hash (full)**: `a3ee1791e4fef39af8c1adc98e333f9b29562abb`
- **author**: nomura
- **message**: fix(admin): 어드민 커스텀 메이커 게시글/댓글 미표시 문제 수정
- **git**: `git show a3ee179`
- **범위**: admin / custom-maker / frontend / auth
- **요약**: 관리자·백엔드 영역을 중심으로 문제를 수정했다. 손댄 포인트: 관리자 화면/API, Express API/모델.
- **주요 파일**: `admin/admin-login.html`, `admin/admin-login.js`, `admin/admin_api.js`, `admin/comments/comment-detail.html`, `admin/comments/comment-detail.js`, `admin/comments/comment-management.html`, `admin/comments/comment-management.js`, `backend/routes/adminRoutes.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="01bddd4"></a>

### 77. 2026-06-19 — `01bddd4`

- **hash (short)**: `01bddd4`
- **hash (full)**: `01bddd4c13f84a9d8ce4a593d8b12bda9bcd12dd`
- **author**: nomura
- **message**: fix(deploy): GitHub Pages 경로 및 API 설정 지원
- **git**: `git show 01bddd4`
- **범위**: deploy / backend / common / frontend
- **요약**: 문의·관리자 영역을 중심으로 문제를 수정했다. 손댄 포인트: 관리자 화면/API. 경로·API Base·배포 환경 대응 포함.
- **주요 파일**: `.nojekyll`, `Contact_us/contact_us.html`, `Contact_us/contact_us.js`, `admin/admin-login.html`, `admin/admin-login.js`, `admin/admin_api.js`, `admin/comments/comment-detail.html`, `admin/comments/comment-management.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="3ca3e66"></a>

### 78. 2026-06-19 — `3ca3e66`

- **hash (short)**: `3ca3e66`
- **hash (full)**: `3ca3e66013544f6e35a8e8fbf0892234b63f6b28`
- **author**: nomura
- **message**: Revert "fix(deploy): GitHub Pages 경로 및 API 설정 지원"
- **git**: `git show 3ca3e66`
- **범위**: deploy / backend / common / meta
- **요약**: 직전에 넣었던 변경을 되돌려 이전 상태로 복구했다.
- **주요 파일**: `.nojekyll`, `Contact_us/contact_us.html`, `Contact_us/contact_us.js`, `admin/admin-login.html`, `admin/admin-login.js`, `admin/admin_api.js`, `admin/comments/comment-detail.html`, `admin/comments/comment-management.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="6afed99"></a>

### 79. 2026-06-20 — `6afed99`

- **hash (short)**: `6afed99`
- **hash (full)**: `6afed997901dfa05a7f84d6ea3dc2fc69e5aec57`
- **author**: nomura
- **message**: chore(deploy): add render.yaml for Render.com deployment
- **git**: `git show 6afed99`
- **범위**: deploy / chore
- **요약**: 배포 설정 영역을 중심으로 설정·도구를 손봤다. 경로·API Base·배포 환경 대응 포함.
- **주요 파일**: `render.yaml`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="7c328f6"></a>

### 80. 2026-06-20 — `7c328f6`

- **hash (short)**: `7c328f6`
- **hash (full)**: `7c328f68eeb89f9fbe7685c7e29a6459742e1d6c`
- **author**: nomura
- **message**: fix(deploy): unify get*ApiBase() logic for local + Render.com (relative URLs on same origin)
- **git**: `git show 7c328f6`
- **범위**: deploy / backend / frontend / admin
- **요약**: 문의·관리자·백엔드 영역을 중심으로 문제를 수정했다. 손댄 포인트: 로그인·JWT, 관리자 화면/API, 커스텀 게시판. 경로·API Base·배포 환경 대응 포함.
- **주요 파일**: `Contact_us/contact_us.js`, `admin/admin_api.js`, `backend/controllers/authController.js`, `backend/server.js`, `common.js`, `custom-maker/custom-maker.js`, `custom-maker/custom-maker_post/custom-maker_post.js`, `custom-maker/custom-maker_post/post_detail.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="4f78c6e"></a>

### 81. 2026-06-20 — `4f78c6e`

- **hash (short)**: `4f78c6e`
- **hash (full)**: `4f78c6e3c6f8b32623585e806aebc8ae1e4a6364`
- **author**: nomura
- **message**: chore(deploy): prepare for Render.com deployment
- **git**: `git show 4f78c6e`
- **범위**: deploy / chore / custom-maker / backend
- **요약**: 배포 설정·백엔드·공통 UI/경로 영역을 중심으로 설정·도구를 손봤다. 손댄 포인트: 커스텀 게시판, 공통 경로/헤더, Express API/모델. 경로·API Base·배포 환경 대응 포함.
- **주요 파일**: `DEPLOY.md`, `backend/.env.example`, `backend/server.js`, `common.js`, `custom-maker/custom-maker_post/custom-maker_post.html`, `custom-maker/custom-maker_post/custom-maker_post.js`, `header.html`, `render.yaml`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="437dfbf"></a>

### 82. 2026-06-20 — `437dfbf`

- **hash (short)**: `437dfbf`
- **hash (full)**: `437dfbfb21035efb26fd20e3c1fa38632838a2ee`
- **author**: nomura
- **message**: feat(middleware): introduce proper auth middleware and secure admin routes
- **git**: `git show 437dfbf`
- **범위**: admin / auth / backend / frontend
- **요약**: 백엔드 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 권한/미들웨어, 로그인·JWT, 관리자 화면/API. 관리자 API 보호 강화 포함.
- **주요 파일**: `backend/controllers/authController.js`, `backend/middleware/auth.js`, `backend/routes/adminRoutes.js`, `backend/routes/inquiryRoutes.js`, `backend/routes/noticeRoutes.js`, `backend/routes/notificationRoutes.js`, `backend/routes/tierRoutes.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="90b90d8"></a>

### 83. 2026-06-20 — `90b90d8`

- **hash (short)**: `90b90d8`
- **hash (full)**: `90b90d874563bcbf95ecca26eed2f0a4d9b390e3`
- **author**: nomura
- **message**: feat(admin): enhance admin comment and tier board management
- **git**: `git show 90b90d8`
- **범위**: admin / tier-class / frontend / style
- **요약**: 관리자 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 관리자 화면/API.
- **주요 파일**: `admin/comments/comment-management.css`, `admin/comments/comment-management.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="77dadaa"></a>

### 84. 2026-06-20 — `77dadaa`

- **hash (short)**: `77dadaa`
- **hash (full)**: `77dadaa2f27d3823e085f499e1d84affb96d6083`
- **author**: nomura
- **message**: fix(deploy): GitHub Actions / GitHub Pages header/footer 404 + nav links 해결 (getBasePath, fixRootLinks, 절대경로 제거, resolveAssetPath 개선, .nojekyll + workflow 추가)
- **git**: `git show 77dadaa`
- **범위**: deploy / common / frontend / admin
- **요약**: 배포 설정·문의·관리자 영역을 중심으로 문제를 수정했다. 손댄 포인트: 관리자 화면/API, 커스텀 게시판. 경로·API Base·배포 환경 대응 포함.
- **주요 파일**: `.github/workflows/deploy-pages.yml`, `.nojekyll`, `Contact_us/contact_us.html`, `Contact_us/contact_us.js`, `admin/admin-login.js`, `common.js`, `custom-maker/custom-maker.js`, `custom-maker/custom-maker_post/custom-maker_post.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="42a15d5"></a>

### 85. 2026-06-20 — `42a15d5`

- **hash (short)**: `42a15d5`
- **hash (full)**: `42a15d534c2fedd48b6eb0df528ef6284b8256d7`
- **author**: nomura
- **message**: docs(RDMD): 6월 18일 이후 작업 로그 정리 (프론트엔드 information25-29, 백엔드 backend_25-29)
- **git**: `git show 42a15d5`
- **범위**: docs / backend / frontend
- **요약**: RDMD 문서 영역을 중심으로 문서를 정리·추가했다.
- **주요 파일**: `RDMD/backend/backend_25.md`, `RDMD/backend/backend_26.md`, `RDMD/backend/backend_27.md`, `RDMD/backend/backend_28.md`, `RDMD/backend/backend_29.md`, `RDMD/information25.md`, `RDMD/information26.md`, `RDMD/information27.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="2484719"></a>

### 86. 2026-06-20 — `2484719`

- **hash (short)**: `2484719`
- **hash (full)**: `24847191236efe0c2ffd64aba7bc1bc4dcbb9b87`
- **author**: nomura
- **message**: config : node.js 기반으로 ignore 기능 추가
- **git**: `git show 2484719`
- **범위**: chore
- **요약**: 환경·의존성 관련으로 설정·도구를 손봤다. 대표 변경 파일: .gitignore.
- **주요 파일**: `.gitignore`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="56d8bd6"></a>

### 87. 2026-06-20 — `56d8bd6`

- **hash (short)**: `56d8bd6`
- **hash (full)**: `56d8bd6a8110b9315424a0c9be095798e4cc1936`
- **author**: nomura
- **message**: docs: add comprehensive README files
- **git**: `git show 56d8bd6`
- **범위**: docs / admin / notice / inquiry
- **요약**: 문의·RDMD 문서·README 영역을 중심으로 문서를 정리·추가했다. 손댄 포인트: 관리자 화면/API, 커스텀 게시판, 공지.
- **주요 파일**: `Contact_us/README.md`, `RDMD/README.md`, `README.md`, `admin/README.md`, `backend/README.md`, `custom-maker/README.md`, `notice/README.md`, `tier-class/README.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="180f8f5"></a>

### 88. 2026-06-20 — `180f8f5`

- **hash (short)**: `180f8f5`
- **hash (full)**: `180f8f536d864ddd291cda7ba2abcc4b4ee8629e`
- **author**: nomura
- **message**: fix(deploy): GitHub Pages static preview에서 백엔드 API 호출 오류 방지
- **git**: `git show 180f8f5`
- **범위**: deploy / backend / frontend / admin
- **요약**: 문의·관리자·공통 UI/경로 영역을 중심으로 문제를 수정했다. 손댄 포인트: 로그인·JWT, 관리자 화면/API, 커스텀 게시판. 경로·API Base·배포 환경 대응 포함.
- **주요 파일**: `Contact_us/contact_us.js`, `admin/admin_api.js`, `common.js`, `custom-maker/custom-maker_post/custom-maker_post.js`, `custom-maker/custom-maker_post/post_detail.js`, `notice/notice.js`, `user_login/auth_api.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="b7d51ae"></a>

### 89. 2026-06-20 — `b7d51ae`

- **hash (short)**: `b7d51ae`
- **hash (full)**: `b7d51ae0fc6ded810b4f45e953e8bdd27cf59441`
- **author**: nomura
- **message**: fix(deploy): GitHub Pages 배포에서 header/footer 로드 안 되는 문제 해결
- **git**: `git show b7d51ae`
- **범위**: deploy / common / frontend
- **요약**: 배포 설정 영역을 중심으로 문제를 수정했다. 경로·API Base·배포 환경 대응 포함.
- **주요 파일**: `.github/workflows/deploy-pages.yml`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="fbc047c"></a>

### 90. 2026-06-20 — `fbc047c`

- **hash (short)**: `fbc047c`
- **hash (full)**: `fbc047c3059bd3ddb92f0f359d08a11096bfa9f9`
- **author**: nomura
- **message**: fix: admin login redirect and inquiry answer auth for admin users
- **git**: `git show fbc047c`
- **범위**: admin / auth / inquiry / frontend
- **요약**: 문의·관리자 영역을 중심으로 문제를 수정했다. 손댄 포인트: 관리자 화면/API.
- **주요 파일**: `Contact_us/contact_us.js`, `admin/admin-login.html`, `admin/admin-login.js`, `admin/comments/comment-detail.js`, `admin/comments/comment-management.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="341a2d1"></a>

### 91. 2026-06-20 — `341a2d1`

- **hash (short)**: `341a2d1`
- **hash (full)**: `341a2d1a258b913d3e36a68342c93e961dafcb95`
- **author**: nomura
- **message**: feat : 야기라 카즈미츠 추가
- **git**: `git show 341a2d1`
- **범위**: frontend / tier-class
- **요약**: 공식 티어 페이지·티어 이미지 영역을 중심으로 기능을 추가·개선했다. 손댄 포인트: 캐릭터 이미지, 공식 티어 HTML.
- **주요 파일**: `tier-class/tier2.html`, `tier-image/2 tier/yagira kazumotsu.jpg`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="9dc97ed"></a>

### 92. 2026-06-20 — `9dc97ed`

- **hash (short)**: `9dc97ed`
- **hash (full)**: `9dc97eddf1cec782b099cef451b83b229a1f8256`
- **author**: nomura
- **message**: Add tier 4-5 character images
- **git**: `git show 9dc97ed`
- **범위**: tier-class
- **요약**: 티어 이미지 영역을 중심으로 내용을 추가했다. 손댄 포인트: 캐릭터 이미지.
- **주요 파일**: `tier-image/4 tier/hanako.webp`, `tier-image/4 tier/saeki.webp`, `tier-image/5 tier/ebihara.png`, `tier-image/5 tier/sawada.webp`, `tier-image/5 tier/sugamo.png`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="c673e86"></a>

### 93. 2026-06-20 — `c673e86`

- **hash (short)**: `c673e86`
- **hash (full)**: `c673e867773fe0269ea7194ae63bc008348d2e4d`
- **author**: nomura
- **message**: Update tier 4-5 HTML with character images
- **git**: `git show c673e86`
- **범위**: tier-class / frontend
- **요약**: 공식 티어 페이지 영역을 중심으로 변경을 반영했다. 손댄 포인트: 공식 티어 HTML.
- **주요 파일**: `tier-class/tier4.html`, `tier-class/tier5.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="9112e56"></a>

### 94. 2026-06-25 — `9112e56`

- **hash (short)**: `9112e56`
- **hash (full)**: `9112e563525f0db0cf3414ad98acca82f250cfd2`
- **author**: nomura
- **message**: fix : goHome() << 메인 파일 이름이 변경 됨으로써 home.html -> index.html 변경하여 홈 페이지 접근 문제 해결
- **git**: `git show 9112e56`
- **범위**: frontend / admin / auth
- **요약**: 관리자 영역을 중심으로 문제를 수정했다. 손댄 포인트: 관리자 화면/API. 메인 진입 HTML 이름 정리 포함.
- **주요 파일**: `admin/admin-login.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="c80f16e"></a>

### 95. 2026-06-25 — `c80f16e`

- **hash (short)**: `c80f16e`
- **hash (full)**: `c80f16e510410360f68c13287cbc55391b81124f`
- **author**: nomura
- **message**: Merge branch 'master' of https://github.com/nomura-kanziro/human-bug-tier
- **git**: `git show c80f16e`
- **범위**: tier-class / meta
- **요약**: 원격/다른 브랜치 변경을 현재 브랜치에 합쳤다. 기능 변경 요약은 개별 커밋을 본다.
- **주요 파일**: _(파일 목록 없음 / merge 등)_
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="fe9ade9"></a>

### 96. 2026-07-18 — `fe9ade9`

- **hash (short)**: `fe9ade9`
- **hash (full)**: `fe9ade916afa3ee63e56ecb43ac0101f34d1686e`
- **author**: nomura
- **message**: docs(RDMD): restructure frontend work logs into feature folders
- **git**: `git show fe9ade9`
- **범위**: docs / RDMD / frontend
- **요약**: 루트 information1~29 일지를 삭제하고 RDMD/frontend 아래 기능 폴더·순서 번호 *-record.md 구조로 재배치했다. 프론트 작업 이력을 기능 단위로 찾도록 정리함.
- **주요 파일**: `RDMD/frontend/`, `RDMD/information*.md`(삭제)
- **관련 RDMD**: [frontend/README.md](../frontend/README.md)

[▲ 목차로](#목차)

---

<a id="026a38a"></a>

### 97. 2026-07-18 — `026a38a`

- **hash (short)**: `026a38a`
- **hash (full)**: `026a38a96089da36de048dcf536a9c592f1e58dd`
- **author**: nomura
- **message**: docs(RDMD): restructure backend work logs into feature folders
- **git**: `git show 026a38a`
- **범위**: docs / RDMD / backend
- **요약**: backend_0~29 평면 일지를 삭제하고 RDMD/backend 아래 01-setup~07-deploy 기능 폴더와 *-record.md, README 인덱스로 재구성했다.
- **주요 파일**: `RDMD/backend/01-setup/` ~ `07-deploy/`, `RDMD/backend/README.md`, `RDMD/backend/backend_*.md`(삭제)
- **관련 RDMD**: [backend/README.md](../backend/README.md)

[▲ 목차로](#목차)

---

<a id="0f3c4ac"></a>

### 98. 2026-07-18 — `0f3c4ac`

- **hash (short)**: `0f3c4ac`
- **hash (full)**: `0f3c4aca91e60c27124ac83416c9c17bcdd9467a`
- **author**: nomura
- **message**: docs(RDMD): add features, guides, and summary documentation
- **git**: `git show 0f3c4ac`
- **범위**: docs / RDMD
- **요약**: 온보딩용 features(기능 설명), guides(개발 규칙), summary(작업 이력·타임라인) 문서를 추가해 프로젝트 이해와 유지보수 가이드를 분리했다.
- **주요 파일**: `RDMD/features/`, `RDMD/guides/`, `RDMD/summary/`
- **관련 RDMD**: [features/README.md](../features/README.md), [guides/README.md](../guides/README.md)

[▲ 목차로](#목차)

---

<a id="6e05d23"></a>

### 99. 2026-07-18 — `6e05d23`

- **hash (short)**: `6e05d23`
- **hash (full)**: `6e05d2373e6ed0e1feee189565f5282a0634cae1`
- **author**: nomura
- **message**: docs(RDMD): add commit_history author log and mandatory pre-commit rule
- **git**: `git show 6e05d23`
- **범위**: docs / RDMD / commit_history
- **요약**: 작성자별 커밋 타임라인 폴더를 만들고 nomura.md에 전체 git 이력을 수록했다. 커밋·푸시 전 본인 md 작성 필수 규칙과 목차·과거→현재 정렬 명세를 README에 정의함.
- **주요 파일**: `RDMD/commit_history/`
- **관련 RDMD**: [commit_history/README.md](./README.md)

[▲ 목차로](#목차)

---

<a id="c6f862e"></a>

### 100. 2026-07-18 — `c6f862e`

- **hash (short)**: `c6f862e`
- **hash (full)**: `c6f862e65c85e6c2d00d5ee5ecef046fe904569d`
- **author**: nomura
- **message**: docs(agents): add .agents common rules and canonical feature skills
- **git**: `git show c6f862e`
- **범위**: docs / agents
- **요약**: 모든 AI 공통 정본(.agents)에 hierarchy·common-rules·권한 매트릭스와 기능별 skill.md를 추가했다. Grok을 Admin AI로 두고 번외 AI도 동일 스킬을 쓰도록 함.
- **주요 파일**: `.agents/`
- **관련 RDMD**: _(에이전트 규칙)_

[▲ 목차로](#목차)

---

<a id="a1c43f8"></a>

### 101. 2026-07-18 — `a1c43f8`

- **hash (short)**: `a1c43f8`
- **hash (full)**: `a1c43f870c19f7be335fcb79624b515222db7cb8`
- **author**: nomura
- **message**: docs(team): add human worker rules for vibe and hardcoding
- **git**: `git show a1c43f8`
- **범위**: docs / team
- **요약**: 창시자·팀원용 team/ 규칙(공통 룰, 워크플로, 코딩 스타일, 금지, 가이드, 체크리스트)을 추가했다. 커밋 전 commit_history 작성 의무를 포함함.
- **주요 파일**: `team/`
- **관련 RDMD**: [../../team/README.md](../../team/README.md)

[▲ 목차로](#목차)

---

<a id="717afd1"></a>

### 102. 2026-07-18 — `717afd1`

- **hash (short)**: `717afd1`
- **hash (full)**: `717afd10e29d248ce857462dc3bc3066259b5a52`
- **author**: nomura
- **message**: docs(claude): add CLAUDE.md and .claude feature skills
- **git**: `git show 717afd1`
- **범위**: docs / claude
- **요약**: Claude Code 진입용 CLAUDE.md와 .claude/skills 기능별 SKILL.md·handoff 온보딩 스킬을 추가했다. .agents 정본을 우선 따르도록 연결함.
- **주요 파일**: `CLAUDE.md`, `.claude/`
- **관련 RDMD**: _(Claude 스킬 팩)_

[▲ 목차로](#목차)

---

<a id="14b3c29"></a>

### 103. 2026-07-18 — `14b3c29`

- **hash (short)**: `14b3c29`
- **hash (full)**: `14b3c2969f3fa2672e1b5eab8e2868cc9627d8d5`
- **author**: nomura
- **message**: docs(groks): add Grok Admin AI skill pack
- **git**: `git show 14b3c29`
- **범위**: docs / groks
- **요약**: Grok 전용 .groks 스킬 팩과 AGENTS.md를 추가해 Admin AI로서 공통 룰 수호·기능 작업 절차를 정의했다.
- **주요 파일**: `.groks/`
- **관련 RDMD**: _(Grok 스킬 팩)_

[▲ 목차로](#목차)

---

<a id="fc6c611"></a>

### 104. 2026-07-18 — `fc6c611`

- **hash (short)**: `fc6c611`
- **hash (full)**: `fc6c611b29234d51e666d05b65668bab0f4b5d06`
- **author**: nomura
- **message**: docs(codex): add Codex skills, root AGENTS.md, and README map
- **git**: `git show fc6c611`
- **범위**: docs / codex
- **요약**: Codex용 .codex 기능 skill.md와 루트 AGENTS.md를 추가하고, 루트 README에 team/.agents/주 골격 AI/RDMD 진입 지도를 반영했다.
- **주요 파일**: `.codex/`, `AGENTS.md`, `README.md`
- **관련 RDMD**: _(Codex 스킬 팩 + 루트 안내)_

[▲ 목차로](#목차)

---

<a id="0ec285b"></a>

### 105. 2026-07-18 — `0ec285b`

- **hash (short)**: `0ec285b`
- **hash (full)**: `0ec285b4bf1613b2f08a05352f8c13984ccdd677`
- **author**: nomura
- **message**: fix(ui): mobile responsive layout for header auth board inquiry
- **git**: `git show 0ec285b`
- **범위**: frontend / mobile
- **요약**: 헤더·메인·로그인/가입·게시판·문의 화면에 모바일 미디어쿼리와 터치 영역을 적용하고, 사이드 메뉴 토글 첫 탭 열림 버그를 수정했다.
- **주요 파일**: `Header_Footer.css`, `common.css`, `common.js`, `user_login/*.css`, `Contact_us/contact_us.css`, `custom-maker*/*.css`
- **관련 RDMD**: [guides/mobile-pwa.md](../guides/mobile-pwa.md)

[▲ 목차로](#목차)

---

<a id="25c3e8c"></a>

### 106. 2026-07-18 — `25c3e8c`

- **hash (short)**: `25c3e8c`
- **hash (full)**: `25c3e8c859ede26ded416b66c35f6f4f66e0bd93`
- **author**: nomura
- **message**: feat(pwa): add web manifest, service worker, and install icons
- **git**: `git show 0ec285b`
- **범위**: frontend / pwa
- **요약**: manifest·sw.js·PWA 아이콘을 추가하고 common.js/로그인 페이지에서 서비스 워커를 등록해 홈 화면 설치가 가능하게 했다. API는 네트워크 우선이다.
- **주요 파일**: `manifest.webmanifest`, `sw.js`, `pwa-register.js`, `tier-image/pwa/*`, `common.js`, `user_login/*.html`
- **관련 RDMD**: [guides/mobile-pwa.md](../guides/mobile-pwa.md)

[▲ 목차로](#목차)

---

<a id="7a6b1d5"></a>

### 107. 2026-07-18 — `7a6b1d5`

- **hash (short)**: `7a6b1d5`
- **hash (full)**: `7a6b1d5b8f693669e2d5be29e48017f8ae2aef53`
- **author**: nomura
- **message**: docs(RDMD): add mobile and PWA usage guide
- **git**: `git show 0ec285b`
- **범위**: docs / RDMD
- **요약**: 모바일 반응형·PWA 설치 방법과 검증 체크리스트를 RDMD/guides/mobile-pwa.md 로 문서화했다.
- **주요 파일**: `RDMD/guides/mobile-pwa.md`, `RDMD/guides/README.md`
- **관련 RDMD**: [guides/mobile-pwa.md](../guides/mobile-pwa.md)

[▲ 목차로](#목차)

---

<a id="28b4d6d"></a>

### 108. 2026-07-18 — `28b4d6d`

- **hash (short)**: `28b4d6d`
- **hash (full)**: `28b4d6d9b9d5cbcd4906c575f5ec7992e27d5254`
- **author**: nomura
- **message**: docs(env): add root and backend .env.example with dual dotenv load
- **git**: `git show 1d0f7f2-env-root`
- **범위**: docs / backend / env
- **요약**: 루트·backend용 .env.example을 정리하고, server.js가 루트 .env 후 backend/.env를 로드하도록 했다. DEPLOY/README/팀 규칙에 설정 절차를 반영함. 실 .env는 gitignore 유지.
- **주요 파일**: `.env.example`, `backend/.env.example`, `backend/server.js`, `README.md`, `DEPLOY.md`, `CLAUDE.md`, `team/01-rules.md`
- **관련 RDMD**: _(환경변수 문서)_

[▲ 목차로](#목차)

---

<a id="d43cf11"></a>

### 109. 2026-07-18 — `d43cf11`

- **hash (short)**: `d43cf11`
- **hash (full)**: `d43cf11877adb6e8a5204d6499aba57ae94c1042`
- **author**: nomura
- **message**: feat(custom-maker): mobile tap-to-place characters and maker layout
- **git**: `git show 1d0f7f2-mobile2-1`
- **범위**: frontend / custom-maker / mobile
- **요약**: 모바일에서 DnD 대신 캐릭터 탭 선택 후 티어 칸 탭으로 배치·풀 복귀가 되게 했다. 제작 화면 안내 문구·선택 하이라이트·레이아웃을 보강하고 이미지 경로 슬래시를 고쳤다.
- **주요 파일**: `custom-maker/custom-maker.js`, `custom-maker.html`, `custom-maker.css`, `custom-maker_post.html`
- **관련 RDMD**: [guides/mobile-pwa.md](../guides/mobile-pwa.md)

[▲ 목차로](#목차)

---

<a id="7fa3438"></a>

### 110. 2026-07-18 — `7fa3438`

- **hash (short)**: `7fa3438`
- **hash (full)**: `7fa34381662f6081ff7e6b53833f5f347521cee8`
- **author**: nomura
- **message**: fix(ui): goHome always to index, tier mobile CSS, coming-soon nav
- **git**: `git show 1d0f7f2-mobile2-2`
- **범위**: frontend / mobile / common
- **요약**: goHome을 항상 index.html로 통일하고, 공식 티어 페이지 공통 모바일 CSS를 적용했다. 미구현 메뉴(이벤트·행운 뽑기)는 준비 중으로 표시해 빈 # 링크 혼란을 줄였다.
- **주요 파일**: `common.js`, `header.html`, `index.html`, `Header_Footer.css`, `tier-class/tier-responsive.css`, `tier1-9.html`
- **관련 RDMD**: [guides/mobile-pwa.md](../guides/mobile-pwa.md)

[▲ 목차로](#목차)

---

<a id="8aa6410"></a>

### 111. 2026-07-19 — `8aa6410`

- **hash (short)**: `8aa6410`
- **hash (full)**: `8aa641065a25fd56ae9352031cb023655a827a0e`
- **author**: nomura
- **message**: fix(backend): load backend .env with override so MONGO_URI is not blanked by root
- **git**: `git show 1d0f7f2-mongo-env`
- **범위**: backend / env
- **요약**: 루트 .env 의 빈 MONGO_URI= 때문에 backend URI가 무시되던 dotenv 순서를 고쳤다. backend/.env 를 override로 우선 적용하고, DB 미연결 시 공지 API가 503으로 원인을 안내하도록 했다.
- **주요 파일**: `backend/server.js`, `backend/controllers/noticeController.js`, `.env.example`, `backend/.env.example`
- **관련 RDMD**: _(env 로드 · 공지 조회)_

[▲ 목차로](#목차)

---

---

<a id="361f2d6"></a>

### 112. 2026-07-19 — `361f2d6`

- **hash (short)**: `361f2d6`
- **hash (full)**: `361f2d6c582edd5c5ee14cc7788ee1f5417c0b53`
- **author**: nomura
- **message**: fix(auth): stack logo above login box on mobile portrait
- **git**: `git show 361f2d6`
- **범위**: frontend / auth / mobile
- **요약**: 모바일 9:16(세로)에서 body 기본 flex-row 때문에 로고·제목과 로그인 상자가 한 단에 붙던 문제를 flex-direction:column과 gap으로 세로 분리했다. 로그인·회원가입·계정 찾기(재설정 포함) CSS에 동일 적용.
- **주요 파일**: `user_login/login.css`, `user_login/sign_up.css`, `user_login/find_account.css`
- **관련 RDMD**: _(auth 모바일 레이아웃)_

[▲ 목차로](#목차)

---

<a id="fa3de2d"></a>

### 113. 2026-07-19 — `fa3de2d`

- **hash (short)**: `fa3de2d`
- **hash (full)**: `fa3de2d9ceb80b3a1ad13490da63d429b2f50896`
- **author**: nomura
- **message**: fix(auth): require email config for account recovery and surface send failures
- **git**: `git show fa3de2d`
- **범위**: backend / auth / frontend / deploy
- **요약**: Render에서 비밀번호 찾기 메일이 안 오던 문제를 완화했다. EMAIL_* 미설정 시 가짜 성공 대신 503, SMTP 실패 시 502와 토큰 롤백, 미인증 계정도 재설정 허용(성공 시 인증 처리), 닉네임 대소문자 무시, /health·기동 로그·DEPLOY 안내를 보강했다.
- **주요 파일**: `backend/utils/mail.js`, `backend/controllers/authController.js`, `backend/server.js`, `user_login/find_account.js`, `DEPLOY.md`, `render.yaml`
- **관련 RDMD**: _(auth 메일 · 비밀번호 재설정)_

[▲ 목차로](#목차)

---

<a id="f883c33"></a>

### 114. 2026-07-19 — `f883c33`

- **hash (short)**: `f883c33`
- **hash (full)**: `f883c337534e8ebdd24b4b951a30d0f80a6279dd`
- **author**: nomura
- **message**: feat(admin): add notice edit (PUT/PATCH) on management page
- **git**: `git show f883c33`
- **범위**: backend / admin / notice
- **요약**: 관리자 공지 관리에 수정 기능을 추가했다. requireAdmin PUT/PATCH /api/notices/:id 로 제목·본문·요약·분류를 갱신하고, 목록의 수정 버튼으로 폼을 채워 저장·취소할 수 있게 했다.
- **주요 파일**: `backend/controllers/noticeController.js`, `backend/routes/noticeRoutes.js`, `admin/comments/comment-management.js`, `comment-management.html`, `comment-management.css`
- **관련 RDMD**: _(admin 공지 수정)_

[▲ 목차로](#목차)

---

<a id="d9a4666"></a>

### 115. 2026-07-19 — `d9a4666`

- **hash (short)**: `d9a4666`
- **hash (full)**: `d9a46667efb99be3c303e51b7b522bf42b3958a1`
- **author**: nomura
- **message**: 문서(규칙): 커밋 메시지 한국어 필수·영어 전용 작성 금지
- **git**: `git show d9a4666`
- **범위**: docs / team / .agents
- **요약**: 팀·에이전트 규칙에 커밋 메시지와 commit_history message를 한국어로 쓰도록 명시했다. 영어 전용 메시지는 금지하고, team·.agents·commit_history·development 가이드 예시를 맞췄다.
- **주요 파일**: `team/04-prohibitions.md`, `team/01-rules.md`, `team/03-coding-style.md`, `team/05-guidelines.md`, `team/06-checklist.md`, `.agents/common-rules.md`, `RDMD/commit_history/README.md`, `RDMD/guides/development.md`
- **관련 RDMD**: _(팀 커밋 규칙)_

[▲ 목차로](#목차)

---

<a id="ef43300"></a>

### 116. 2026-07-19 — `ef43300`

- **hash (short)**: `ef43300`
- **hash (full)**: `ef43300e9da229e6ee9d76e92f096584ee58b441`
- **author**: nomura
- **message**: feat(custom-maker): 본인 게시글 수정(PUT) 및 상세·메이커 연동
- **git**: `git show ef43300`
- **범위**: backend / frontend / custom-maker
- **요약**: 커스텀 메이커 게시판에서 작성자만 게시글을 수정할 수 있게 했다. 상세의 이벤트·삭제 사이에 수정 버튼을 두고, 메이커 ?edit= 로 배치를 불러 PUT 저장한다.
- **주요 파일**: `backend/controllers/tierController.js`, `backend/routes/tierRoutes.js`, `custom-maker/custom-maker.js`, `custom-maker_post/post_detail.*`
- **관련 RDMD**: _(custom-maker 게시글 수정)_

[▲ 목차로](#목차)

---

<a id="603a962"></a>

### 117. 2026-07-19 — `603a962`

- **hash (short)**: `603a962`
- **hash (full)**: `603a962d752dedcc30404cef03e389596c54e22d`
- **author**: nomura
- **message**: docs(rules): 커밋 메시지 type 영어·콜론 뒤 한국어로 정리
- **git**: `git show 603a962`
- **범위**: docs / team / .agents
- **요약**: 커밋 메시지 규칙을 type(scope)는 영어(feat/fix/docs 등), 콜론 뒤 설명은 한국어로 명확히 했다. team·.agents·commit_history·development 가이드 예시를 맞췄다.
- **주요 파일**: `team/04-prohibitions.md`, `team/01-rules.md`, `team/03-coding-style.md`, `team/05-guidelines.md`, `team/06-checklist.md`, `.agents/common-rules.md`, `RDMD/commit_history/README.md`, `RDMD/guides/development.md`
- **관련 RDMD**: _(팀 커밋 규칙)_

[▲ 목차로](#목차)

---

<a id="420b790"></a>

### 118. 2026-07-19 — `420b790`

- **hash (short)**: `420b790`
- **hash (full)**: `420b7901466ec2e00ad32ce2fef7a36a2ec4b66c`
- **author**: nomura
- **message**: feat(custom-maker): 게시글 전용 수정 페이지와 수정완료 후 게시판 이동
- **git**: `git show 420b790`
- **범위**: frontend / custom-maker
- **요약**: 게시글 수정을 전용 post_edit 페이지로 분리하고, 게시된 티어표를 복원해 수정완료로 저장한다. 캐릭터 안정 id·이름 매칭으로 배치 복원을 고치고, 수정 성공 시 게시판 목록으로 이동한다.
- **주요 파일**: `custom-maker/post_edit.html`, `custom-maker/custom-maker.js`, `custom-maker/custom-maker.css`, `custom-maker_post/post_detail.js`
- **관련 RDMD**: _(custom-maker 게시글 수정 페이지)_

[▲ 목차로](#목차)

---

<a id="73dd9bd"></a>

### 119. 2026-08-18 — `73dd9bd`

- **hash (short)**: `73dd9bd`
- **hash (full)**: `73dd9bd41cdb6173bfded59606090aa455846cce`
- **author**: nomura
- **message**: feat(tier-class): 공식 6~9티어 캐릭터 이미지 추가
- **git**: `git show 73dd9bd`
- **범위**: frontend / tier-class / tier-image
- **요약**: 공식 6~9티어 캐릭터 이미지 138장을 `tier-image/6 tier` ~ `9 tier`에 추가했다. 1~5티어와 같은 폴더 규칙으로 두어 티어 페이지에서 이미지를 쓸 수 있게 했다.
- **주요 파일**: `tier-image/6 tier/`, `tier-image/7 tier/`, `tier-image/8 tier/`, `tier-image/9 tier/`
- **관련 RDMD**: [commit_history/README.md](./README.md)

[▲ 목차로](#목차)

---

<a id="13186fd"></a>

### 120. 2026-08-20 — `13186fd`

- **hash (short)**: `13186fd`
- **hash (full)**: `13186fd56ef72f6557ed085b8e1767249b3b6afe`
- **author**: nomura
- **message**: feat(tier-class): 6~9티어 이미지 연결 및 1·2티어 배치 변동
- **git**: `git show 13186fd`
- **범위**: frontend / tier-class / tier-image
- **요약**: 공식 6~9티어 페이지에 캐릭터 이미지를 연결하고, 우사미 쥰페이를 7티어에서 6티어로 올렸다. 1·2티어 배치(세르지오·누에 토모야·시덴·야마모토·헤이지, 미카도 2갑, 이쥬인 2을, 제이크·사이 1정)와 해당 이미지 폴더를 맞췄다.
- **주요 파일**: `tier-class/tier1.html`, `tier2.html`, `tier6.html`~`tier9.html`, `tier-image/1 tier/`, `2 tier/`, `6 tier/`, `7 tier/`
- **관련 RDMD**: [features/tier-class.md](../features/tier-class.md)

[▲ 목차로](#목차)

---

<a id="b775584"></a>

### 121. 2026-08-20 — `b775584`

- **hash (short)**: `b775584`
- **hash (full)**: `b775584aa39c42e144ef945440293827779921d7`
- **author**: nomura
- **message**: docs(RDMD): 현재 기능에 맞춰 features·README·일지 갱신
- **git**: `git show b775584`
- **범위**: docs / RDMD / README
- **요약**: 공식 6~9티어 이미지, 1·2티어 재배치, 본인 게시글 수정, 모바일 탭·PWA, 공지 PUT을 features·루트 README·모듈 README·work-history와 일지에 반영했다. 코드 동작은 바꾸지 않았다.
- **주요 파일**: `README.md`, `RDMD/features/`, `RDMD/summary/work-history.md`, `custom-maker/README.md`
- **관련 RDMD**: [features/overview.md](../features/overview.md)

[▲ 목차로](#목차)

---

<a id="3be6903"></a>

### 122. 2026-08-20 — `3be6903`

- **hash (short)**: `3be6903`
- **hash (full)**: `3be6903cc9bcd57e053302952166ce09363a1790`
- **author**: nomura
- **message**: docs(agents): 바뀐 기능을 에이전트 스킬에 반영
- **git**: `git show 3be6903`
- **범위**: docs / .agents / .claude
- **요약**: 티어 이동(폴더+HTML), 본인 글 수정, 모바일 탭, 공지 PUT, 재설정 메일 실패 안내를 `.agents` 정본과 `.claude/skills`에 적어 다음 작업이 현재 기능을 기준으로 하게 했다.
- **주요 파일**: `.agents/tier-class/skill.md`, `.agents/custom-maker/skill.md`, `.claude/skills/*/SKILL.md`
- **관련 RDMD**: [features/overview.md](../features/overview.md)

[▲ 목차로](#목차)

---

<a id="f9ec591"></a>

### 123. 2026-08-21 — `f9ec591`

- **hash (short)**: `f9ec591`
- **hash (full)**: `f9ec59150bbe1f62cf686e087c75a9fb0b3843b5`
- **author**: nomura
- **message**: docs(commit_history): 에이전트 스킬 반영 커밋 해시 기입
- **git**: `git show f9ec591`
- **범위**: docs / commit_history
- **요약**: 에이전트 스킬 반영 커밋의 short/full 해시를 `nomura.md` 목차·상세에 채워, 커밋 로그와 git 이력을 맞췄다. 코드 동작은 바꾸지 않았다.
- **주요 파일**: `RDMD/commit_history/nomura.md`
- **관련 RDMD**: [commit_history/README.md](./README.md)

[▲ 목차로](#목차)

---

<a id="42ce137"></a>

### 124. 2026-08-22 — `42ce137`

- **hash (short)**: `42ce137`
- **hash (full)**: `42ce137e61fe9bcbde86563964666b99a12c9c7d`
- **author**: nomura
- **message**: feat(tier-class): 2티어에 키타 킨타로 추가
- **git**: `git show 42ce137`
- **범위**: frontend / tier-class
- **요약**: 공식 2티어 병급에 키타 킨타로 카드를 넣고, 같은 이름의 이미지를 `tier-image/2 tier`에 추가해 티어표와 메이커 풀이 같은 캐릭터를 보게 했다.
- **주요 파일**: `tier-class/tier2.html`, `tier-image/2 tier/kita kintaro.jpg`
- **관련 RDMD**: [frontend/02-tier-class/03-kita-kintaro-2tier-record.md](../frontend/02-tier-class/03-kita-kintaro-2tier-record.md)

[▲ 목차로](#목차)

---

<a id="a70defd"></a>

### 125. 2026-08-22 — `a70defd`

- **hash (short)**: `a70defd`
- **hash (full)**: `a70defddb279f273af796229ea9c4feff7192053`
- **author**: nomura
- **message**: docs(commit_history): 키타 킨타로 추가 커밋 해시 기입
- **git**: `git show a70defd`
- **범위**: docs / commit_history
- **요약**: 2티어 키타 킨타로 추가 커밋의 short/full 해시를 `nomura.md`와 기능 일지에 채워 git 이력과 로그를 맞췄다. 코드 동작은 바꾸지 않았다.
- **주요 파일**: `RDMD/commit_history/nomura.md`, `RDMD/frontend/02-tier-class/03-kita-kintaro-2tier-record.md`
- **관련 RDMD**: [commit_history/README.md](./README.md)

[▲ 목차로](#목차)

---

<a id="07104d3"></a>

### 126. 2026-08-22 — `07104d3`

- **hash (short)**: `07104d3`
- **hash (full)**: `07104d300abb3415152b4953a9e9bf056b2c311b`
- **author**: nomura
- **message**: docs(commit_history): 키타 킨타로 문서 커밋 해시 반영
- **git**: `git show 07104d3`
- **범위**: docs / commit_history
- **요약**: 문서 커밋 `a70defd`의 short/full 해시를 목차와 상세에 넣어 로그와 git을 맞췄다. 코드 동작은 바꾸지 않았다.
- **주요 파일**: `RDMD/commit_history/nomura.md`
- **관련 RDMD**: [commit_history/README.md](./README.md)

[▲ 목차로](#목차)

---
<a id="ad2aef0"></a>

### 127. 2026-08-23 — `ad2aef0`

- **hash (short)**: `ad2aef0`
- **hash (full)**: `ad2aef0fabdf884b404cde682df77b4300d6ab4e`
- **author**: nomura
- **message**: feat(custom-maker): 모바일 탭 배치 시 빈 칸(고스트 슬롯) 추가
- **git**: `git show ad2aef0`
- **범위**: frontend / custom-maker / CSS
- **요약**: 모바일에서 탭으로 캐릭터를 티어 칸에 하나씩만 배치하면 옆에 빈 공간이 생기는 문제를 해결하기 위해, `.characters:not(:empty)::after`로 고스트 슬롯(점선 테두리 빈 칸)을 자동으로 표시해 다음 캐릭터 배치 위치가 명확하게 보이도록 개선했다.
- **주요 파일**: `custom-maker/custom-maker.css`
- **관련 RDMD**: [frontend/03-custom-maker/07-post-edit-and-mobile-tap-record.md](../frontend/03-custom-maker/07-post-edit-and-mobile-tap-record.md)

[▲ 목차로](#목차)

---

<a id="afa7cbf"></a>

### 128. 2026-08-23 — `afa7cbf`

- **hash (short)**: `afa7cbf`
- **hash (full)**: `afa7cbf22fe79b9fda615a5bafcd41e4444291be`
- **author**: nomura
- **message**: feat(tier-class): 2티어 배치 변동 (하카마다·햐쿠타·다비츠 재배치)
- **git**: `git show afa7cbf`
- **범위**: frontend / tier-class / HTML
- **요약**: 2티어 갑·을 구간 내에서 세 캐릭터를 재배치했다. 하카마다 히데코는 갑급 2번 위치(미카도 바로 오른쪽)로, 햐쿠타 고로는 을급 1번 위치(토가리 겐야 바로 왼쪽)로, 다비츠는 갑급 맨 오른쪽 위치로 이동했다. 티어 이동(갑↔을↔병) 없이 같은 등급 내 순서 변동만 반영했다.
- **주요 파일**: `tier-class/tier2.html`
- **관련 RDMD**: [frontend/02-tier-class/03-kita-kintaro-2tier-record.md](../frontend/02-tier-class/03-kita-kintaro-2tier-record.md)

[▲ 목차로](#목차)

---

<a id="43b26d5"></a>

### 129. 2026-08-23 — `43b26d5`

- **hash (short)**: `43b26d5`
- **hash (full)**: `43b26d57575616c9f7f2d1f74ec722a43110a537`
- **author**: nomura
- **message**: feat(notice): 공지 내용에 굵게·목록 서식 렌더링 지원
- **git**: `git show 43b26d5`
- **범위**: frontend / notice / admin
- **요약**: 공지 상세 본문에 노션/코파일럿 채팅처럼 `**굵게**`와 `- ` 목록, 빈 줄 문단 구분을 지원하는 경량 렌더러(`renderNoticeContent`)를 추가했다. escapeHtml로 이스케이프한 뒤 문법 기호만 치환해 XSS 위험 없이 `<p>`/`<ul>`/`<strong>`/`<em>`으로 렌더링한다. 관리자 공지 작성 폼에는 서식 사용법 힌트를 추가했다.
- **주요 파일**: `notice/notice.js`, `notice/notice.css`, `admin/comments/comment-management.html`, `admin/comments/comment-management.css`
- **관련 RDMD**: [notice/README.md](../../notice/README.md)

[▲ 목차로](#목차)

---

<a id="e34524f"></a>

### 130. 2026-08-23 — `e34524f`

- **hash (short)**: `e34524f`
- **hash (full)**: `e34524fcf2ff31fa02d500a0388124d979f8b028`
- **author**: nomura
- **message**: feat(notice): 관리자 공지 서식 툴바와 실시간 미리보기 추가
- **git**: `git show e34524f`
- **범위**: frontend / notice / admin
- **요약**: 관리자가 마크다운 문법을 외우지 않아도 되도록 노션처럼 버튼으로 서식을 넣는 툴바(제목·굵게·기울임·취소선·코드·목록·인용·링크·구분선)와 실시간 미리보기 패널을 공지 편집기에 추가했다. 미리보기는 실제 공지 페이지와 같은 `renderNoticeContent`와 `notice.css`를 그대로 써 화면이 일치한다. 렌더러도 제목(`#`)·번호 목록·인용(`>`)·코드·링크·구분선까지 확장했고, 링크는 http(s)만 허용해 javascript: 주입을 막는다. Ctrl+B/I 단축키도 지원한다.
- **주요 파일**: `admin/comments/comment-management.js`, `comment-management.html`, `comment-management.css`, `notice/notice.js`, `notice/notice.css`
- **관련 RDMD**: [notice/README.md](../../notice/README.md)

[▲ 목차로](#목차)

---

<a id="98ae5ce"></a>

### 131. 2026-08-23 — `98ae5ce`

- **hash (short)**: `98ae5ce`
- **hash (full)**: `98ae5ce6eeffb71517dceb4ac2bbb932efc719f9`
- **author**: nomura
- **message**: fix(deploy): Render 자동 URL로 APP_URL 미설정 보완 및 진단 개선
- **git**: `git show 98ae5ce`
- **범위**: backend / deploy
- **요약**: Render가 자동 주입하는 `RENDER_EXTERNAL_URL`을 `APP_URL` 대체 값으로 쓰도록 `getAppBaseUrl`에 폴백을 추가해 비밀번호 재설정/인증 메일 링크가 `APP_URL` 미설정에도 올바른 Render 주소를 가리키도록 했다. `/health`에 실제 사용될 `resolvedAppUrl`을 노출해 진단을 쉽게 했고, 메일 미설정 시 서버 로그와 render.yaml/DEPLOY.md에 `sync: false`는 Render 대시보드에서 직접 값을 넣어야 함을 명시했다.
- **주요 파일**: `backend/utils/appUrl.js`, `backend/server.js`, `backend/utils/mail.js`, `render.yaml`, `DEPLOY.md`
- **관련 RDMD**: [DEPLOY.md](../../DEPLOY.md)

[▲ 목차로](#목차)

---

<a id="269b2c3"></a>

### 132. 2026-08-23 — `269b2c3`

- **hash (short)**: `269b2c3`
- **hash (full)**: `269b2c36a02cc4e8eb86b58b1b21a2a1fd0cf2ea`
- **author**: nomura
- **message**: fix(auth): Render 콜드스타트 중 버튼 무반응 개선 - 클릭 즉시 로딩 상태 표시
- **git**: `git show 269b2c3`
- **범위**: auth / frontend / user-experience
- **요약**: Render 무료 플랜이 슬립 후 깨어나는 시간(최대 1분)동안 버튼이 응답하지 않는 것처럼 보이는 문제를 해결. 클릭 즉시 버튼을 비활성화하고 로딩 메시지 "요청 중... (최대 1분 소요될 수 있어요)"를 표시해 사용자 경험 개선. find_account.html에 버튼 id 추가, find_account.js에 로딩 피드백 기능 구현.
- **주요 파일**: `user_login/find_account.html`, `user_login/find_account.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="ce4d2c7"></a>

### 133. 2026-08-23 — `ce4d2c7`

- **hash (short)**: `ce4d2c7`
- **hash (full)**: `ce4d2c7c865722b9bd4a47d52cce015646e08851`
- **author**: nomura
- **message**: perf(mail): SMTP 연결 풀링 및 타임아웃 설정으로 발송 지연 개선
- **git**: `git show ce4d2c7`
- **범위**: backend / email / performance
- **요약**: Nodemailer의 SMTP 연결을 매번 새로 생성하는 대신 풀링으로 재사용 + 타임아웃 설정으로 지연 개선. 로컬 테스트 결과 약 2.6초 이내 발송 완료. 변경 사항: Gmail SMTP pool 설정(maxConnections: 3, maxMessages: 100) 및 connectionTimeout, greetingTimeout, socketTimeout 각 10초 추가. Nodemailer v8.0.10.
- **주요 파일**: `backend/utils/mail.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="f38297c"></a>

### 134. 2026-08-23 — `f38297c`

- **hash (short)**: `f38297c`
- **hash (full)**: `f38297cb6bc95f3f16ad1c0f796662554b279a34`
- **author**: nomura
- **message**: fix(mail): Gmail 발송 실패 시 정확한 원인(responseCode) 로그 추가
- **git**: `git show f38297c`
- **범위**: backend / email / diagnostics
- **요약**: sendAppMail() 함수에 try-catch를 추가해 Gmail SMTP 발송 실패 시 responseCode·error.code·error.response를 로그에 남김. Render 로그에서 `✉️ Gmail 발송 실패 [responseCode=...]` 줄을 보면 낯선 IP 차단(421)·인증 실패(534, 535) 등 정확한 원인을 특정할 수 있어 디버깅 시간 단축. 에러 진단을 쉽게 하기 위해 console.error에 responseCode를 먼저 노출.
- **주요 파일**: `backend/utils/mail.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="fda9890"></a>

### 135. 2026-08-23 — `fda9890`

- **hash (short)**: `fda9890`
- **hash (full)**: `fda9890e2b9cdaa996e86c1b5c5e1f6d3c7a4f2e`
- **author**: nomura
- **message**: fix(mail): EMAIL_APP_PASSWORD 중간 공백 제거 (Google 표시 형식 그대로 붙여넣어도 동작)
- **git**: `git show fda9890`
- **범위**: backend / email / usability
- **요약**: Google이 앱 비밀번호를 표시할 때 'abcd efgh ijkl mnop' 형식으로 공백을 포함해 보여주는데, 사용자가 그대로 복사하면 공백까지 들어가 Gmail 인증이 실패하는 문제를 해결. getEmailPass() 함수에서 `.replace(/\s+/g, '')`로 모든 공백(앞뒤·중간)을 제거해 어떤 형식으로 붙여넣어도 동작하게 개선했다.
- **주요 파일**: `backend/utils/mail.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="c0ea977"></a>

### 136. 2026-08-23 — `c0ea977`

- **hash (short)**: `c0ea977`
- **hash (full)**: `c0ea977e8b9d1e2f4a5c6d7e8f9a0b1c2d3e4f5a`
- **author**: nomura
- **message**: fix(mail): Gmail SMTP IPv4 강제 연결로 Render ETIMEDOUT 문제 해결
- **git**: `git show c0ea977`
- **범위**: backend / email / deployment
- **요약**: Nodemailer가 `service: 'gmail'` 축약 설정을 쓸 때 DNS 조회 시 IPv6을 우선 시도하는데, Render 같은 호스팅에서 IPv6 아웃바운드 라우팅이 불안정하면 ETIMEDOUT이 발생하는 문제를 해결. host/port를 직접 지정(`host: 'smtp.gmail.com'`, `port: 465`, `secure: true`)하고 `family: 4`로 IPv4를 강제해 연결 안정성을 개선했다.
- **주요 파일**: `backend/utils/mail.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="f33f4d8"></a>

### 137. 2026-08-23 — `f33f4d8`

- **hash (short)**: `f33f4d8`
- **hash (full)**: `f33f4d88bb35ff053e9b92b713701e34c4318e94`
- **author**: nomura
- **message**: fix(mail): dns.setDefaultResultOrder(ipv4first)로 Render IPv6 ENETUNREACH 근본 해결
- **git**: `git show f33f4d8`
- **범위**: backend / email / deployment
- **요약**: Nodemailer의 `family: 4` 옵션이 실제 소켓 연결 단계에서 완전히 적용되지 않아, Render 환경에서 Gmail의 IPv6 주소(`2404:6800:...`)로 접속을 시도해 ENETUNREACH(네트워크 도달 불가) 에러가 발생하는 문제를 근본 해결. [server.js](../../backend/server.js) 최상단에 `dns.setDefaultResultOrder('ipv4first')`를 추가해 Node.js 프로세스 전체의 DNS 조회를 IPv4 우선으로 강제했다. 이는 Render/Docker 등 IPv6 미지원 환경에서 SMTP 연결 실패의 표준 해결책이다.
- **주요 파일**: `backend/server.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="9114e81"></a>

### 138. 2026-08-23 — `9114e81`

- **hash (short)**: `9114e81`
- **hash (full)**: `9114e8148b7ac1e6d3c6d1ba5c04a5a5d0a2f2b1`
- **author**: nomura
- **message**: docs(commit-history): 137번 커밋까지 문서화 (fda9890·c0ea977·f33f4d8 - 메일 IPv4 강제 연결)
- **git**: `git show 9114e81`
- **범위**: docs / commit_history
- **요약**: 메일 발송 안정화 커밋 3건(135~137)을 목차와 상세 블록에 반영했다. 코드 동작은 바꾸지 않았다.
- **주요 파일**: `RDMD/commit_history/nomura.md`
- **관련 RDMD**: [commit_history/README.md](./README.md)

[▲ 목차로](#목차)

---

<a id="bc332a7"></a>

### 139. 2026-08-23 — `bc332a7`

- **hash (short)**: `bc332a7`
- **hash (full)**: `bc332a7fd5b35822686d20116f17ffc4fd6b5934`
- **author**: nomura
- **message**: fix(mail): smtp.gmail.com IPv4 주소 직접 조회로 Render ENETUNREACH 해결
- **git**: `git show bc332a7`
- **범위**: backend / email / deployment
- **요약**: 앞선 두 시도(`family: 4`, `dns.setDefaultResultOrder`)로도 Render에서 IPv6 주소(`2404:6800:...`)로 접속을 시도해 ENETUNREACH가 계속 발생했다. Nodemailer v8이 자체 DNS 로직에서 `dns.resolve6` 결과를 우선할 수 있어 두 옵션 모두 우회되기 때문. 이를 `resolveSmtpIPv4()`로 `dns.resolve4` → `dns.lookup({family:4})` 순서로 IPv4 주소를 직접 조회한 뒤 그 IP를 `host`로 넘기고 `tls.servername`에 원래 도메인을 지정해 인증서 검증을 유지하는 방식으로 해결했다. 조회 실패 시에는 도메인 연결로 폴백하며, ESOCKET/ETIMEDOUT 발생 시 트랜스포터 캐시를 비워 다음 요청에서 IP를 재조회한다. 로컬 테스트에서 `resolve4` 실패 후 `lookup` 폴백으로 발송 성공을 확인했다.
- **주요 파일**: `backend/utils/mail.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="8c4d171"></a>

### 140. 2026-08-24 — `8c4d171`

- **hash (short)**: `8c4d171`
- **hash (full)**: `8c4d1710287f5d96a339cf85ae6bd421cf723637`
- **author**: nomura
- **message**: fix(mail): 465 포트 차단 대비 587(STARTTLS) 자동 폴백 추가
- **git**: `git show 8c4d171`
- **범위**: backend / email / deployment
- **요약**: IPv4 주소로 직접 접속해도 `ETIMEDOUT`이 발생해, Render가 465(SMTPS) 포트 자체를 방화벽으로 막고 있다고 결론지었다. `SMTP_PORT_CANDIDATES`에 465(secure)와 587(STARTTLS) 두 설정을 두고, 연결 단계 에러(ESOCKET/ETIMEDOUT/ECONNECTION/ECONNREFUSED) 발생 시 다음 포트로 자동 재시도하도록 `sendAppMail`을 루프 구조로 변경했다. 마지막으로 성공한 포트 인덱스를 캐시해 다음 발송부터는 그 포트를 우선 시도한다. 로컬 테스트에서 정상 발송을 확인했다.
- **주요 파일**: `backend/utils/mail.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="62ab216"></a>

### 141. 2026-08-24 — `62ab216`

- **hash (short)**: `62ab216`
- **hash (full)**: `62ab2161a290586a860aab92504a93a33aa6f74c`
- **author**: nomura
- **message**: feat(mail): 이메일 발송 실패 시 SMTP 에러 코드를 화면 alert에 노출
- **git**: `git show 62ab216`
- **범위**: backend / frontend / auth / diagnostics
- **요약**: SMTP 연결 실패 원인(ETIMEDOUT 등)이 Render 서버 로그에만 찍혀 매번 대시보드를 확인해야 하는 불편을 해소하기 위해, `findId`/`forgotPassword` 응답의 502 JSON에 `detail: emailErr.code`를 추가하고 `find_account.js`의 `accountFindErrorMessage()`가 이를 alert 문구에 함꾼하게 했다. 민감 정보 없이 에러 코드(ETIMEDOUT/ECONNREFUSED 등)만 노출되어 브라우저 Network 탭만으로도 원인 파악이 가능해졌다.
- **주요 파일**: `backend/controllers/authController.js`, `user_login/find_account.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="eb02847"></a>

### 142. 2026-08-24 — `eb02847`

- **hash (short)**: `eb02847`
- **hash (full)**: `eb028477d0006dcc984c24bd793777d0f78b00e3`
- **author**: nomura
- **message**: feat(mail): Resend HTTPS API 지원 추가 (Render SMTP 포트 차단 우회)
- **git**: `git show eb02847`
- **범위**: backend / email / deployment
- **요약**: 465와 587 둘 다 `ETIMEDOUT`으로 Render가 SMTP 아웃바운드 자체를 막고 있음이 확인되어, HTTPS(443) 기반 [Resend](https://resend.com) API를 추가해 SMTP 포트 차단과 무관하게 발송할 수 있게 했다. `RESEND_API_KEY` 환경변수가 있으면 1순위로 HTTPS API를 사용하고, 없으면 기존 Gmail SMTP(465→587 폴백)로 그대로 폴백한다. 발신자는 도메인 미인증 시 `RESEND_FROM` 미설정 기본값으로 `onboarding@resend.dev`를 쓴다. render.yaml과 .env.example에 `RESEND_API_KEY`/`RESEND_FROM` 항목을 추가했다. 로컬 테스트에서 RESEND_API_KEY 미설정 시 기존 Gmail 경로로 정상 폴백되는 것을 확인했다.
- **주요 파일**: `backend/utils/mail.js`, `render.yaml`, `backend/.env.example`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="5da6326"></a>

### 143. 2026-08-25 — `5da6326`

- **hash (short)**: `5da6326`
- **hash (full)**: `5da6326e8b6b0c6d1a2f3e4d5c6b7a8f9e0d1c2b`
- **author**: nomura
- **message**: feat(mail): /health에 emailProvider(resend|gmail-smtp|none) 진단 필드 추가
- **git**: `git show 5da6326`
- **범위**: backend / email / diagnostics
- **요약**: `emailConfigured: true`만으로는 Resend와 Gmail SMTP 중 어느 쪽이 활성화됐는지 구분이 안 되던 문제를 해결. `getEmailProvider()`를 추가해 `/health` 응답에 `emailProvider` 필드(`resend`|`gmail-smtp`|`none`)를 노출해 Render 대시보드를 들어가지 않아도 브라우저에서 바로 확인 가능하게 했다.
- **주요 파일**: `backend/server.js`, `backend/utils/mail.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="143a022"></a>

### 144. 2026-08-25 — `143a022`

- **hash (short)**: `143a022`
- **hash (full)**: `143a0229d21eb3884e5fae47d0a9da42912f0b4b`
- **author**: nomura
- **message**: feat(mail): Resend 실패 시 responseCode(HTTP 상태)까지 화면 alert에 노출
- **git**: `git show 143a022`
- **범위**: backend / auth / diagnostics
- **요약**: Resend 전환 후 발생한 `(RESEND_API_ERROR)` alert가 정확한 거부 사유(401 인증 실패, 422 유효성 검사 실패 등)를 알려주지 않는 문제를 해결. `findId`/`forgotPassword` 응답의 `detail`에 `emailErr.code`와 `emailErr.responseCode`(HTTP 상태 코드)를 함께 포함시켰다. 로컬에서 가짜 API 키로 `401 API key is invalid` 응답을 확인해 정상 동작을 검증했다.
- **주요 파일**: `backend/controllers/authController.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-25 · 총 144 항목 · Resend 진단 가시성 개선 · 정렬 = 과거→현재

---

<a id="64a85d6"></a>

### 145. 2026-08-25 — `64a85d6`

- **hash (short)**: `64a85d6`
- **hash (full)**: `64a85d6b946a19e0bf487e206efcc8e6c5b9c400`
- **author**: nomura
- **message**: feat(mail): 회원가입 인증 메일 실패 시에도 에러 코드 화면에 노출 (누락된 부분 통일)
- **git**: `git show 64a85d6`
- **범위**: backend / frontend / auth / diagnostics
- **요약**: 아이디/비번 찾기에만 에러 코드 노출이 적용되고 회원가입 인증 메일 실패 경로는 빠져 있었다. `register` 컨트롤러의 캐치 블록에 `detail: [emailErr.code, emailErr.responseCode]` 를 추가하고, `sign_up.js`가 `response.ok`에서도 고정 문구 대신 서버의 `data.message`/`data.detail`을 그대로 보여주도록 수정해, 회원가입·아이디 찾기·비번 찾기 3개 메일 발송 경로 모두에 진단 코드 노출을 통일했다.
- **주요 파일**: `backend/controllers/authController.js`, `user_login/sign_up.js`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-25 · 총 145 항목 · 메일 에러 진단 노출 3곳 통일 · 정렬 = 과거→현재

---

<a id="b0e1cf7"></a>

### 146. 2026-08-25 — `b0e1cf7`

- **hash (short)**: `b0e1cf7`
- **hash (full)**: `b0e1cf7267b0dc974bbdc63512fad36e6809393d`
- **author**: nomura
- **message**: feat(mail): Brevo API 지원 추가 (도메인 없이 발신자 1개 인증만으로 임의 수신자 발송 가능)
- **git**: `git show b0e1cf7`
- **범위**: backend / email / deployment
- **요약**: Resend가 도메인 미인증 상태에서는 계정 소유자 본인에게만 발송을 허용해(403 validation_error) 실제 유저에게 발송이 불가능한 문제를 해결. 도메인 구매·DNS 설정 없이 발신자 이메일 1개만 클릭 인증하면 임의 수신자에게 발송이 가능한 [Brevo](https://brevo.com) API를 추가해 `BREVO_API_KEY` 설정 시 최우선 사용되도록 했다 (우선순위: Brevo → Resend → Gmail SMTP). 다리는 과정에서 JSDoc 주석이 야당히 닫혀있지 않아 `getEmailProvider`/`sendViaBrevo` 함수 전체가 주석 처리되는 버그가 발생해 즉시 발견하여 수정했다. render.yaml과 .env.example에 `BREVO_API_KEY`/`BREVO_FROM` 항목을 추가하고, 로컬에서 Brevo/Gmail 경로 모두 정상 동작을 확인했다.
- **주요 파일**: `backend/utils/mail.js`, `render.yaml`, `backend/.env.example`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-25 · 총 146 항목 · Brevo 전환으로 임의 수신자 발송 가능 · 정렬 = 과거→현재

---

<a id="689ee4c"></a>

### 147. 2026-08-27 — `689ee4c`

- **hash (short)**: `689ee4c`
- **hash (full)**: `689ee4c45d564475fc7ee2b983e42c33eabedbaf`
- **author**: nomura
- **message**: feat(common): 헤더에 후원 커피 버튼 추가
- **git**: `git show 689ee4c`
- **범위**: frontend / common / docs
- **요약**: 헤더 오른쪽에 커피 아이콘 후원 버튼을 넣었다. 로그아웃이면 로그인 왼쪽, 로그인이면 알림 왼쪽에 두고, 이동 주소는 `common.js`의 `SPONSOR_PROFILE_URL`에만 넣으면 되게 했다.
- **주요 파일**: `header.html`, `common.js`, `Header_Footer.css`
- **관련 RDMD**: [../frontend/01-common/05-header-sponsor-coffee-btn-record.md](../frontend/01-common/05-header-sponsor-coffee-btn-record.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-27 · 총 147 항목 · 헤더 후원 커피 버튼 · 정렬 = 과거→현재

---

<a id="1d78856"></a>

### 148. 2026-08-27 — `1d78856`

- **hash (short)**: `1d78856`
- **hash (full)**: `1d7885644cc23d39e088116e84f77c112a548cb2`
- **author**: nomura
- **message**: docs(RDMD): commit_history 일회성 Python 스크립트 제거
- **git**: `git show 1d78856`
- **범위**: docs / RDMD / commit_history
- **요약**: nomura.md를 채우거나 pending 해시를 바꾸던 일회성 Python 스크립트와 임시 메시지 파일을 삭제했다. 커밋 로그는 수동으로만 추가하고, README의 재생성 안내도 뺐다.
- **주요 파일**: `RDMD/commit_history/README.md`, `RDMD/commit_history/_append_*.py`, `RDMD/commit_history/_gen_nomura.py`, `RDMD/commit_history/_set_hash.py`, `RDMD/commit_history/_fix_git_show.py`, `RDMD/commit_history/_planned_msgs.txt`
- **관련 RDMD**: [commit_history/README.md](./README.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-27 · 총 148 항목 · 일회성 Python 스크립트 제거 · 정렬 = 과거→현재

---

<a id="cf20e66"></a>

### 149. 2026-08-28 — `cf20e66`

- **hash (short)**: `cf20e66`
- **hash (full)**: `cf20e666b486dcc2790459b0fa019da326c2d9f6`
- **author**: nomura
- **message**: fix(mail): Brevo 403 시 인증된 발신자 사용 및 거절 사유 표시
- **git**: `git show cf20e66`
- **범위**: backend / email / deploy
- **요약**: Render에서 Brevo 401 다음으로 난 403을 줄이기 위해, 가입 메일 문자열 대신 Senders API의 인증된 발신자 id로 보내게 했다. 실패 시 Brevo가 준 code/message를 화면에 보여 미인증 발신자와 트랜잭션 미활성를 구분할 수 있게 했다.
- **주요 파일**: `backend/utils/mail.js`, `backend/controllers/authController.js`, `DEPLOY.md`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-28 · 총 149 항목 · Brevo 403 발신자 인증 · 정렬 = 과거→현재

---

<a id="23b8d0f"></a>

### 150. 2026-08-28 — `23b8d0f`

- **hash (short)**: `23b8d0f`
- **hash (full)**: `23b8d0f387bafb09459089a3759dfc79d29e52e8`
- **author**: nomura
- **message**: chore(common): 푸터 사이트 버전을 0.3.1로 변경
- **git**: `git show 23b8d0f`
- **범위**: frontend / common
- **요약**: 푸터에 보이던 `site version : 0.0.1`을 `0.3.1`로 바꿨다. 배포된 베타라 앞자리는 0으로 둔다.
- **주요 파일**: `footer.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-28 · 총 150 항목 · 푸터 버전 0.3.1 · 정렬 = 과거→현재

---

<a id="b28865a"></a>

### 151. 2026-08-28 — `b28865a`

- **hash (short)**: `b28865a`
- **hash (full)**: `b28865a026bfe3a57ebe4eb7ec05eb3cdbc75977`
- **author**: nomura
- **message**: style(admin): 커스텀 메이커 관리 삭제 버튼을 다른 관리 버튼과 통일
- **git**: `git show b28865a`
- **범위**: frontend / admin
- **요약**: 커스텀 메이커 게시글·댓글 관리의 삭제가 빨간 글씨만 있는 버튼이라, 댓글·공지 관리와 같은 채워진 `danger-btn`으로 맞췄다. 신고 해제는 `action-btn`으로 맞춰 관리 칸을 통일했다.
- **주요 파일**: `admin/comments/comment-management.js`, `admin/comments/comment-management.css`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-28 · 총 151 항목 · 커스텀 메이커 삭제 버튼 통일 · 정렬 = 과거→현재

---

<a id="50fa6f1"></a>

### 152. 2026-08-28 — `50fa6f1`

- **hash (short)**: `50fa6f1`
- **hash (full)**: `50fa6f145b2dccda768279a19c94a4ced1cef255`
- **author**: nomura
- **message**: feat(admin): 관리자 페이지에서 회원 삭제 기능 추가
- **git**: `git show 50fa6f1`
- **범위**: backend / frontend / admin
- **요약**: 차단 관리의 등록된 사용자 목록에 삭제 버튼을 넣었다. 관리자만 `DELETE /api/admin/users/:id`로 계정을 지울 수 있고, 해당 닉네임의 커스텀 글·댓글·문의·알림·차단 기록도 함께 정리한다.
- **주요 파일**: `backend/controllers/adminController.js`, `backend/routes/adminRoutes.js`, `admin/comments/comment-management.js`
- **관련 RDMD**: [../backend/06-admin/07-user-delete-api-record.md](../backend/06-admin/07-user-delete-api-record.md), [../frontend/07-admin/09-user-delete-button-record.md](../frontend/07-admin/09-user-delete-button-record.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-28 · 총 152 항목 · 관리자 회원 삭제 · 정렬 = 과거→현재

---

<a id="cecf5a4"></a>

### 153. 2026-08-28 — `cecf5a4`

- **hash (short)**: `cecf5a4`
- **hash (full)**: `cecf5a466d0fdb93ff14b699a27423fa24dd9308`
- **author**: nomura
- **message**: feat(tier-class): 1티어 헤이지 이미지 교체 및 사타케 히로후미 이미지 추가
- **git**: `git show cecf5a4`
- **범위**: frontend / tier-class
- **요약**: 1티어 을급 헤이지 이미지를 png에서 jpg로 바꿨고, 페이지에 없던 hikurumi.png는 지웠다. 사타케 히로후미 이미지는 1티어 폴더에 넣었으나 이번 HTML에는 아직 연결하지 않았다.
- **주요 파일**: `tier-class/tier1.html`, `tier-image/1 tier/`
- **관련 RDMD**: [../frontend/02-tier-class/04-tier1-heiji-satake-images-record.md](../frontend/02-tier-class/04-tier1-heiji-satake-images-record.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-28 · 총 153 항목 · 1티어 헤이지·사타케 이미지 · 정렬 = 과거→현재

---

<a id="a187616"></a>

### 154. 2026-08-28 — `a187616`

- **hash (short)**: `a187616`
- **hash (full)**: `a1876163b9019def2ae743cb24847fad9a11d03c`
- **author**: nomura
- **message**: feat(tier-class): 사타케 히로후미를 9티어 표에 추가
- **git**: `git show a187616`
- **범위**: frontend / tier-class
- **요약**: 사타케 히로후미 이미지를 1티어에서 9티어 폴더로 옮기고, 9티어 언랭크 칸 맨 뒤에 카드를 넣었다. 커스텀 메이커 풀은 이 HTML을 따른다.
- **주요 파일**: `tier-class/tier9.html`, `tier-image/9 tier/satake hirohumi.png`
- **관련 RDMD**: [../frontend/02-tier-class/05-satake-hirohumi-9tier-record.md](../frontend/02-tier-class/05-satake-hirohumi-9tier-record.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-28 · 총 154 항목 · 사타케 히로후미 9티어 · 정렬 = 과거→현재

---

<a id="6fa29f3"></a>

### 155. 2026-08-30 — `6fa29f3`

- **hash (short)**: `6fa29f3`
- **hash (full)**: `6fa29f39f7b12160e6d0d3eb888ac382191604c8`
- **author**: nomura
- **message**: feat(notice): 유튜브 커뮤니티 글을 새 소식에 자동 연동
- **git**: `git show 6fa29f3`
- **범위**: backend / frontend / admin / docs / deploy
- **요약**: 휴먼버그대학교 유튜브 채널 게시판 글을 주기적으로 읽어 본문·이미지·원문 링크와 함께 새 소식으로 저장한다. 같은 글은 중복 등록하지 않고, 관리자 페이지에서 즉시 가져올 수 있다.
- **주요 파일**: `backend/utils/youtubeCommunitySync.js`, `backend/models/Notice.js`, `notice/notice.js`, `admin/comments/comment-management.js`
- **관련 RDMD**: [../backend/04-notice/03-youtube-community-sync-record.md](../backend/04-notice/03-youtube-community-sync-record.md), [../frontend/04-notice/04-youtube-news-images-record.md](../frontend/04-notice/04-youtube-news-images-record.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-30 · 총 155 항목 · 유튜브 커뮤니티 → 새 소식 · 정렬 = 과거→현재

---

<a id="52a9791"></a>

### 156. 2026-08-30 — `52a9791`

- **hash (short)**: `52a9791`
- **hash (full)**: `52a9791e7e4d519e22b9ca848646e3d9a58051ce`
- **author**: nomura
- **message**: feat(notice): 유튜브 커뮤니티 일본어 글을 한국어로 번역
- **git**: `git show 52a9791`
- **범위**: backend / frontend / admin / docs
- **요약**: 유튜브에서 가져온 일본어 제목·본문을 한국어로 번역해 새 소식에 저장하고, 이미 올라온 글도 다시 번역한다. 상세 페이지에서 일본어 원문을 볼 수 있다.
- **주요 파일**: `backend/utils/translateJaKo.js`, `backend/utils/youtubeCommunitySync.js`, `notice/notice.js`
- **관련 RDMD**: [../backend/04-notice/03-youtube-community-sync-record.md](../backend/04-notice/03-youtube-community-sync-record.md), [../frontend/04-notice/04-youtube-news-images-record.md](../frontend/04-notice/04-youtube-news-images-record.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-30 · 총 156 항목 · 유튜브 일본어 번역 · 정렬 = 과거→현재

---

<a id="a5a2e3f"></a>

### 157. 2026-08-30 — `a5a2e3f`

- **hash (short)**: `a5a2e3f`
- **hash (full)**: `a5a2e3fc06b40a170c0a778beab4bdef126a2bbf`
- **author**: nomura
- **message**: feat(custom-maker): 본인 글 수정하기를 공유·신고 사이에 배치
- **git**: `git show a5a2e3f`
- **범위**: frontend / custom-maker / docs
- **요약**: 본인 커스텀 티어 글만 상세에서 공유하기와 신고하기 사이에 수정하기가 보이게 했다. 수정 전용 페이지에서 수정완료 후 상세로 돌아간다.
- **주요 파일**: `custom-maker/custom-maker_post/post_detail.html`, `post_detail.js`, `custom-maker.js`
- **관련 RDMD**: [../frontend/03-custom-maker/08-post-edit-button-between-share-report-record.md](../frontend/03-custom-maker/08-post-edit-button-between-share-report-record.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-30 · 총 157 항목 · 본인 글 수정하기 · 정렬 = 과거→현재

---

<a id="ad6baf7"></a>

### 158. 2026-08-30 — `ad6baf7`

- **hash (short)**: `ad6baf7`
- **hash (full)**: `ad6baf7f0ea26a87a22b76a7ea6f4996d304a67a`
- **author**: nomura
- **message**: feat(custom-maker): 업로드 모달에 제목·내용·썸네일 입력 추가
- **git**: `git show ad6baf7`
- **범위**: frontend / custom-maker / backend / docs
- **요약**: 커스텀 티어 업로드·수정 때 prompt 대신 가운데 모달에서 제목·내용·썸네일 사진을 받도록 했다. 상세 페이지는 제목 바로 아래에 내용을 보여 준다.
- **주요 파일**: `custom-maker/custom-maker.js`, `custom-maker.css`, `post_detail.html`, `backend/server.js`
- **관련 RDMD**: [../frontend/03-custom-maker/09-upload-modal-title-content-thumb-record.md](../frontend/03-custom-maker/09-upload-modal-title-content-thumb-record.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-30 · 총 158 항목 · 업로드 모달 · 정렬 = 과거→현재

---

<a id="9a99612"></a>

### 159. 2026-08-30 — `9a99612`

- **hash (short)**: `9a99612`
- **hash (full)**: `9a99612010d432043771f12510d9378ad5e39808`
- **author**: nomura
- **message**: style(custom-maker): 상세 내용 박스를 티어표 너비·색·간격에 맞춤
- **git**: `git show 9a99612`
- **범위**: frontend / custom-maker
- **요약**: 게시글 상세의 내용 박스 가로 너비와 금색 테두리·어두운 배경을 티어표와 맞추고, 제목과의 간격을 티어 네비와 같은 수치로 벌렸다.
- **주요 파일**: `custom-maker/custom-maker_post/post_detail.css`
- **관련 RDMD**:

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-30 · 총 159 항목 · 상세 내용 박스 스타일 · 정렬 = 과거→현재

---

<a id="5ba7f40"></a>

### 160. 2026-08-30 — `5ba7f40`

- **hash (short)**: `5ba7f40`
- **hash (full)**: `5ba7f40855f4c26acf3d58823452a2fc75090b44`
- **author**: nomura
- **message**: feat(tier-class): 1~5티어 칸 순서를 재배치하고 5정을 추가
- **git**: `git show 5ba7f40`
- **범위**: frontend / tier-class
- **요약**: 1~5티어 갑을병정 순서를 지정 명단대로 맞추고, 언급되지 않은 캐릭터는 같은 칸 맨 뒤로 보냈다. 티어가 바뀐 캐릭터는 이미지 폴더도 옮겼고, 5정 칸을 새로 넣었다.
- **주요 파일**: `tier-class/tier1.html` ~ `tier6.html`, `tier-image/`
- **관련 RDMD**: [../frontend/02-tier-class/06-tier1-2-reorder-record.md](../frontend/02-tier-class/06-tier1-2-reorder-record.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-31 · 총 161 항목 · 공지 알림 폴백 · 정렬 = 과거→현재

---

<a id="58620ef"></a>

### 161. 2026-08-31 — `58620ef`

- **hash (short)**: `58620ef`
- **hash (full)**: `58620efabb21b4d3230f5caf77791aeed2e8b178`
- **author**: nomura
- **message**: fix(notifications): 공지/새소식 알림 클릭 시 sessionStorage 폴백 추가
- **git**: `git show 58620ef`
- **범위**: frontend / notifications / common
- **요약**: 공지/새소식 알림을 클릭했을 때 URL 쿼리 문자열이 유실되어도 `sessionStorage`의 백업 ID로 상세 페이지를 복구할 수 있게 했다. 기존엔 게시판 댓글·문의 답변 알림만 이중 안전장치(`rememberTierPostIdFromLink`)가 있었고, 공지/새소식 알림은 누락되어 있었음. 이제 `rememberNoticeIdFromLink()`를 추가해 게시판과 동일한 수준의 복원력을 갖추었고, 부수적으로 경로 체크를 강화해 무관한 ID 덮어쓰기 오류도 방지.
- **주요 파일**: `common.js`
- **관련 RDMD**: [../features/common-infra.md](../features/common-infra.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-31 · 총 162 항목 · 푸터 버전 0.3.2 · 정렬 = 과거→현재

---

<a id="7ba90c8"></a>

### 162. 2026-08-31 — `7ba90c8`

- **hash (short)**: `7ba90c8`
- **hash (full)**: `7ba90c8d767cfa5694962e242a7a4a43b2f9846b`
- **author**: nomura
- **message**: chore(common): 푸터 사이트 버전을 0.3.2로 변경
- **git**: `git show 7ba90c8`
- **범위**: frontend / common
- **요약**: 푸터에 보이던 `site version : 0.3.1`을 `0.3.2`로 바꿨다. 공지/새소식 알림 폴백 기능 추가에 따른 버전 업 반영.
- **주요 파일**: `footer.html`
- **관련 RDMD**: _(선택 — 기능 일지 있으면 링크)_

[▲ 목차로](#목차)

---

<a id="5479732"></a>

### 163. 2026-08-31 — `5479732`

- **hash (short)**: `5479732`
- **hash (full)**: `5479732cc969e5dd1c45459d9fe82c57b9c0501e`
- **author**: nomura
- **message**: feat(luck-draw): 오늘의 행운 티어 백엔드 모델·API 추가
- **git**: `git show 5479732`
- **범위**: backend / luck-draw
- **요약**: 헤더에 "준비 중"으로만 있던 행운 뽑기 중 "오늘의 행운 티어"를 실제로 구현했다. `User` 스키마는 건드리지 않고 별도 `LuckDraw` 컬렉션과 `optionalAuth`/`requireAuth` 조합으로 API 4개(config/daily/today/history)를 추가했다. 회원은 하루 20회·뽑기당 3분 쿨다운을 서버가 DB 조회로 강제하고, 게스트는 결과를 계산만 해서 보여주되 저장하지 않는다.
- **주요 파일**: `backend/models/LuckDraw.js`, `backend/controllers/luckDrawController.js`, `backend/routes/luckDrawRoutes.js`, `backend/data/luckPool.js`, `backend/utils/kstDate.js`, `backend/server.js`, `backend/README.md`
- **관련 RDMD**: [../backend/08-luck-draw/01-luck-draw-record.md](../backend/08-luck-draw/01-luck-draw-record.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-31 · 총 163 항목 · 행운 뽑기 백엔드 모델·API · 정렬 = 과거→현재

---

<a id="daf1606"></a>

### 164. 2026-08-31 — `daf1606`

- **hash (short)**: `daf1606`
- **hash (full)**: `daf1606eaa12522c73861839a1c41285213f2b71`
- **author**: nomura
- **message**: feat(luck-draw): 오늘의 행운 티어 프론트 페이지와 헤더·인덱스 메뉴 연결
- **git**: `git show daf1606`
- **범위**: frontend / luck-draw / common
- **요약**: `luck-draw/` 폴더에 페이지·스타일·스크립트·API 래퍼를 새로 만들고, 헤더(데스크톱+사이드 드롭다운)와 홈 퀵카드의 "준비 중" 링크를 실제 페이지로 연결했다. 회원은 뽑기 후 버튼이 3분 카운트다운으로 바뀌고, 비회원은 24시간 내 재클릭 시 서버 호출 없이 로그인 유도 alert만 뜨도록 구현했다.
- **주요 파일**: `luck-draw/luck-draw.html`, `luck-draw/luck-draw.js`, `luck-draw/luck-draw.css`, `luck-draw/luck-draw-api.js`, `luck-draw/README.md`, `header.html`, `index.html`
- **관련 RDMD**: [../frontend/10-luck-draw/01-luck-draw-record.md](../frontend/10-luck-draw/01-luck-draw-record.md)

[▲ 목차로](#목차)

---

**마지막 갱신**: 2026-08-31 · 총 164 항목 · 행운 뽑기 프론트 연동 · 정렬 = 과거→현재

---

<a id="8144c78"></a>

### 165. 2026-08-31 — `8144c78`

- **hash (short)**: `8144c78`
- **hash (full)**: `8144c78b5e74b85efd2119c976246a6efcdf5a7a`
- **author**: nomura
- **message**: docs(luck-draw): 행운 뽑기 RDMD 기록과 스킬팩 추가
- **git**: `git show 8144c78`
- **범위**: docs
- **요약**: 행운 뽑기 기능의 프론트·백엔드 작업 일지, `features/luck-draw.md` 설명 문서, `.agents`/`.claude` 스킬팩을 새로 만들고 각 인덱스(`CLAUDE.md`, RDMD README들)에 한 줄씩 반영했다.
- **주요 파일**: `RDMD/frontend/10-luck-draw/01-luck-draw-record.md`, `RDMD/backend/08-luck-draw/01-luck-draw-record.md`, `RDMD/features/luck-draw.md`, `.agents/luck-draw/skill.md`, `.claude/skills/luck-draw/SKILL.md`, `CLAUDE.md`
- **관련 RDMD**: [../features/luck-draw.md](../features/luck-draw.md)

[▲ 목차로](#목차)

---

<a id="e185dbd"></a>

### 166. 2026-08-31 — `e185dbd`

- **hash (short)**: `e185dbd`
- **hash (full)**: `e185dbd`
- **author**: nomura
- **message**: feat(luck-draw): 행운 뽑기 모델·API·프론트엔드 구현
- **git**: `git show e185dbd`
- **범위**: backend / luck-draw / frontend
- **요약**: `LuckProfile` 모델과 `luckDrawController`/`luckDrawRoutes`를 확장해 포인트 이력·쿨다운 로직을 보강하고, `luck-draw.js`/`.css`/`.html`을 함께 개선했다.
- **주요 파일**: `backend/controllers/luckDrawController.js`, `backend/models/LuckProfile.js`, `backend/routes/luckDrawRoutes.js`, `luck-draw/luck-draw.css`, `luck-draw/luck-draw.html`, `luck-draw/luck-draw.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="e724361"></a>

### 167. 2026-08-31 — `e724361`

- **hash (short)**: `e724361`
- **hash (full)**: `e724361`
- **author**: nomura
- **message**: feat(my-page): 마이페이지 및 내 게시글 필터 기능
- **git**: `git show e724361`
- **범위**: frontend / my-page / backend
- **요약**: `my-page/` 폴더(html·css·js·README)를 신규 추가해 마이페이지 UI를 구현하고, `tierController`에 `mine=true` 필터를 추가해 본인 게시글만 조회할 수 있게 했다.
- **주요 파일**: `my-page/my-page.html`, `my-page/my-page.js`, `my-page/my-page.css`, `my-page/README.md`, `backend/controllers/tierController.js`
- **관련 RDMD**: [../features/my-page.md](../features/my-page.md)

[▲ 목차로](#목차)

---

<a id="93894b2"></a>

### 168. 2026-08-31 — `93894b2`

- **hash (short)**: `93894b2`
- **hash (full)**: `93894b2`
- **author**: nomura
- **message**: docs(agents): 행운 뽑기·마이페이지 에이전트 스킬 추가
- **git**: `git show 93894b2`
- **범위**: docs / agents
- **요약**: `.agents/my-page/skill.md`, `.claude/skills/my-page/SKILL.md`를 새로 만들고 luck-draw·common 스킬을 최신 구현에 맞춰 갱신, 각 README/CLAUDE.md 인덱스에 반영했다.
- **주요 파일**: `.agents/my-page/skill.md`, `.claude/skills/my-page/SKILL.md`, `.agents/luck-draw/skill.md`, `.claude/skills/luck-draw/SKILL.md`, `.agents/common/skill.md`, `.claude/skills/common/SKILL.md`, `CLAUDE.md`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="793266e"></a>

### 169. 2026-08-31 — `793266e`

- **hash (short)**: `793266e`
- **hash (full)**: `793266e`
- **author**: nomura
- **message**: docs(RDMD): 행운 뽑기·마이페이지 작업 기록 문서화
- **git**: `git show 793266e`
- **범위**: docs / RDMD
- **요약**: `mine` 필터·행운 뽑기 포인트 보존 관련 backend record, `features/my-page.md`, `frontend/11-my-page/01-my-page-record.md`를 새로 추가하고 관련 README/overview를 갱신했다.
- **주요 파일**: `RDMD/backend/02-tierlists/06-mine-filter-record.md`, `RDMD/backend/08-luck-draw/02-luck-draw-points-retention-record.md`, `RDMD/features/my-page.md`, `RDMD/frontend/11-my-page/01-my-page-record.md`, `RDMD/features/overview.md`
- **관련 RDMD**: [../features/my-page.md](../features/my-page.md)

[▲ 목차로](#목차)

---

<a id="4ac9450"></a>

### 170. 2026-08-31 — `4ac9450`

- **hash (short)**: `4ac9450`
- **hash (full)**: `4ac9450`
- **author**: nomura
- **message**: chore: 알림·스타일·README 업데이트
- **git**: `git show 4ac9450`
- **범위**: common / style / backend
- **요약**: `common.js`의 알림 처리 로직을 정리하고 `Header_Footer.css`에 스타일을 추가했으며 `backend/README.md`를 보완했다.
- **주요 파일**: `common.js`, `Header_Footer.css`, `backend/README.md`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="b137a5c"></a>

### 171. 2026-08-31 — `b137a5c`

- **hash (short)**: `b137a5c`
- **hash (full)**: `b137a5c`
- **author**: nomura
- **message**: docs(admin): 관리자 프로필 드롭다운 스킬·기록 추가
- **git**: `git show b137a5c`
- **범위**: docs / admin
- **요약**: 관리자 프로필 드롭다운 기능에 대한 작업 기록(`06-admin-profile-dropdown-record.md`)을 신규 작성하고 admin 스킬·features 문서에 한 줄씩 반영했다.
- **주요 파일**: `RDMD/frontend/01-common/06-admin-profile-dropdown-record.md`, `.agents/admin/skill.md`, `.claude/skills/admin/SKILL.md`, `RDMD/features/admin.md`
- **관련 RDMD**: [../frontend/01-common/06-admin-profile-dropdown-record.md](../frontend/01-common/06-admin-profile-dropdown-record.md)

[▲ 목차로](#목차)

---

<a id="1f2bfdb"></a>

### 172. 2026-08-31 — `1f2bfdb`

- **hash (short)**: `1f2bfdb`
- **hash (full)**: `1f2bfdb`
- **author**: nomura
- **message**: docs(my-page): 마이페이지 스킬 업데이트 및 기능 문서화
- **git**: `git show 1f2bfdb`
- **범위**: docs / my-page
- **요약**: 마이페이지 스킬 문서와 `features/my-page.md`의 세부 설명을 최신 구현에 맞춰 다듬었다.
- **주요 파일**: `.agents/my-page/skill.md`, `.claude/skills/my-page/SKILL.md`, `RDMD/features/my-page.md`
- **관련 RDMD**: [../features/my-page.md](../features/my-page.md)

[▲ 목차로](#목차)

---

<a id="b8f9c93"></a>

### 173. 2026-08-31 — `b8f9c93`

- **hash (short)**: `b8f9c93`
- **hash (full)**: `b8f9c93`
- **author**: nomura
- **message**: style(luck-draw): 행운뽑기 UI·기능 개선
- **git**: `git show b8f9c93`
- **범위**: frontend / luck-draw
- **요약**: `luck-draw.css`/`.html`/`.js`에 UI 요소와 기능을 추가로 다듬었다.
- **주요 파일**: `luck-draw/luck-draw.css`, `luck-draw/luck-draw.html`, `luck-draw/luck-draw.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="4adaea3"></a>

### 174. 2026-08-31 — `4adaea3`

- **hash (short)**: `4adaea3`
- **hash (full)**: `4adaea3`
- **author**: nomura
- **message**: chore(common): 알림·스타일·공통 스킬 업데이트
- **git**: `git show 4adaea3`
- **범위**: common / style / docs
- **요약**: `common.js`를 대폭 정리하고 `Header_Footer.css`에 스타일을 추가, common 스킬 문서와 `RDMD/frontend/README.md`를 함께 갱신했다.
- **주요 파일**: `common.js`, `Header_Footer.css`, `.agents/common/skill.md`, `.claude/skills/common/SKILL.md`, `RDMD/frontend/README.md`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="c3f6163"></a>

### 175. 2026-08-31 — `c3f6163`

- **hash (short)**: `c3f6163`
- **hash (full)**: `c3f61631807447e5698341c20470f9e6aaee3899`
- **author**: nomura
- **message**: fix(luck-draw): 행운뽑기 컨트롤러 로직 개선
- **git**: `git show c3f6163`
- **범위**: backend / luck-draw
- **요약**: `luckDrawController.js`의 세부 로직을 수정했다.
- **주요 파일**: `backend/controllers/luckDrawController.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="93de8f6"></a>

### 176. 2026-09-01 — `93de8f6`

- **hash (short)**: `93de8f6`
- **hash (full)**: `93de8f659b316114431d90bdebe0730c82586690`
- **author**: nomura
- **message**: feat(notifications): 알림 상세 페이지 추가 및 프로필 드롭다운 어드민 통합 마무리
- **git**: `git show 93de8f6`
- **범위**: frontend / notifications / common / my-page
- **요약**: 헤더 알림 드롭다운에 "전체보기"를 추가하고, 전체/공지/멘션/이벤트 탭 + 정렬·읽음 필터 select를 갖춘 알림 상세 페이지(`notifications/`)를 새로 만들었다(새 API 없이 기존 목록을 클라이언트에서 분류). 이전 커밋에서 관리자 전용으로 갈라졌던 프로필 드롭다운(`buildAdminProfilePanelHTML`)을 `getCurrentIdentity()` 기반으로 다시 통합해, 관리자도 일반 유저와 완전히 같은 메뉴(마이페이지·게시판·사진변경·로그아웃)를 쓰고 "관리하기" 한 줄만 추가되도록 정리했다.
- **주요 파일**: `notifications/notifications.html`, `notifications/notifications.js`, `notifications/notifications.css`, `notifications/README.md`, `common.js`, `Header_Footer.css`, `my-page/my-page.js`
- **관련 RDMD**: [../frontend/08-notifications/02-notifications-detail-page-record.md](../frontend/08-notifications/02-notifications-detail-page-record.md), [../frontend/01-common/06-admin-profile-dropdown-record.md](../frontend/01-common/06-admin-profile-dropdown-record.md)

[▲ 목차로](#목차)

---

<a id="ef36535"></a>

### 177. 2026-09-01 — `ef36535`

- **hash (short)**: `ef36535`
- **hash (full)**: `ef3653513d215b51246506782e9ee3eefbc98019`
- **author**: nomura
- **message**: feat(luck-draw): 오늘의 행운 티어 확률 재조정
- **git**: `git show ef36535`
- **범위**: backend / luck-draw
- **요약**: `DAILY_TIER_WEIGHTS` 를 {4,5,6}=20% > {7,8}=12% > {9,3}=6% > {2}=3% > {1}=1% 순으로 재조정했다(합계 100 유지). 프론트는 `/config` 응답의 `weights` 를 그대로 표로 그리는 구조라 별도 수정 없음.
- **주요 파일**: `backend/controllers/luckDrawController.js`
- **관련 RDMD**: [../features/luck-draw.md](../features/luck-draw.md)

[▲ 목차로](#목차)

---

<a id="fd41c85"></a>

### 178. 2026-09-01 — `fd41c85`

- **hash (short)**: `fd41c85`
- **hash (full)**: `fd41c85f2f90e7f9d69e357c833e906102afffbc`
- **author**: nomura
- **message**: fix(luck-draw): 4티어 확률 2%↓, 7티어 확률 2%↑
- **git**: `git show fd41c85`
- **범위**: backend / luck-draw
- **요약**: `DAILY_TIER_WEIGHTS` 를 미세 조정했다 — 4티어 20%→18%, 7티어 12%→14%. 나머지 티어는 그대로, 합계 100 유지.
- **주요 파일**: `backend/controllers/luckDrawController.js`
- **관련 RDMD**: [../features/luck-draw.md](../features/luck-draw.md)

[▲ 목차로](#목차)

---

<a id="1fd8e84"></a>

### 179. 2026-09-01 — `1fd8e84`

- **hash (short)**: `1fd8e84`
- **hash (full)**: `1fd8e84431835c46baf329f8a3a1150f443b3245`
- **author**: nomura
- **message**: fix(common): 알림 벨 클릭 시 유저 프로필 드롭다운도 같이 닫히도록 수정
- **git**: `git show 1fd8e84`
- **범위**: frontend / common
- **요약**: 유저 프로필 드롭다운이 열린 상태에서 알림 벨을 클릭하면 두 패널이 겹쳐서 안 닫히는 버그를 고쳤다. 원인은 벨 버튼 클릭 핸들러의 `e.stopPropagation()` 때문에 프로필 패널의 document 레벨 바깥클릭 감지 리스너가 아예 실행되지 않는 것 — `toggleNotificationPanel()` 이 열릴 때 `closeUserProfileMenu()` 를 직접 호출하도록 해서, 반대 방향(`toggleUserProfileMenu()` → `closeNotificationPanel()`)과 대칭이 되도록 맞췄다.
- **주요 파일**: `common.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="fa72c7d"></a>

### 180. 2026-09-01 — `fa72c7d`

- **hash (short)**: `fa72c7d`
- **hash (full)**: `fa72c7d9f183685050e3400ee9d2592f2556e821`
- **author**: nomura
- **message**: docs(common): 드롭다운 상호배타 버그 기록 및 관련 스킬 문서 전면 갱신
- **git**: `git show fa72c7d`
- **범위**: docs
- **요약**: 직전 커밋(179번, 알림 벨↔프로필 드롭다운 동시 열림 버그 수정)의 근본 원인(`e.stopPropagation()`이 바깥클릭 감지 리스너를 막는 함정)을 새 RDMD 기록으로 남기고, `.agents`/`.claude` 의 `common`·`notifications` 스킬 문서에 "새 헤더 드롭다운 추가 시 반드시 서로 명시적으로 닫아줄 것" 가이드를 추가했다. 겸사겸사 `common` 스킬에 남아있던 "행운 뽑기 = 미구현" 이라는 오래된(구현 완료 후에도 안 고쳐졌던) 문구도 바로잡았다.
- **주요 파일**: `RDMD/frontend/01-common/07-dropdown-mutual-exclusion-fix-record.md`, `RDMD/frontend/README.md`, `.agents/common/skill.md`, `.claude/skills/common/SKILL.md`, `.agents/notifications/skill.md`, `.claude/skills/notifications/SKILL.md`
- **관련 RDMD**: [../frontend/01-common/07-dropdown-mutual-exclusion-fix-record.md](../frontend/01-common/07-dropdown-mutual-exclusion-fix-record.md)

[▲ 목차로](#목차)

---

<a id="2677aea"></a>

### 181. 2026-09-01 — `2677aea`

- **hash (short)**: `2677aea`
- **hash (full)**: `2677aea2cfed3c2ef251365c442267edcb22f5ab`
- **author**: nomura
- **message**: fix(auth): 이메일 발송 시 설정된 provider 전부 순서대로 시도(Brevo→Resend→Gmail 자동 대체)
- **git**: `git show 2677aea`
- **범위**: backend / auth
- **요약**: "이메일 발송에 실패했습니다" 오류(`BREVO_API_ERROR 403 permission_denied: ... not yet activated`) 원인을 조사했다 — Brevo 계정이 트랜잭션(SMTP) 발송을 아직 승인받지 못한 상태로, 코드 버그가 아니라 Brevo 쪽 수동 활성화가 필요한 외부 요인이었다. 다만 기존 코드가 "먼저 설정된 provider 하나만" 쓰고 실패하면 바로 포기하는 구조라, Brevo가 막히면 Resend/Gmail이 같이 설정돼 있어도 전혀 시도조차 안 하는 취약점이 있어 이를 고쳤다 — `sendAppMail()`이 설정된 provider를 전부 우선순위대로 시도하고, 하나가 실패해도 다음으로 자동 대체하도록 변경. `/health`의 `emailProvider`도 설정된 것 전부를 콤마로 나열하게 함. DEPLOY.md·env 예시·관련 스킬 문서에 Brevo 활성화 필요성과 백업 provider 설정 권장 안내를 추가했다.
- **주요 파일**: `backend/utils/mail.js`, `backend/.env.example`, `DEPLOY.md`, `RDMD/features/auth.md`, `.agents/auth/skill.md`, `.claude/skills/auth/SKILL.md`
- **관련 RDMD**: [../backend/03-auth/05-mail-provider-fallback-record.md](../backend/03-auth/05-mail-provider-fallback-record.md)

[▲ 목차로](#목차)

---

<a id="94b7ce8"></a>

### 182. 2026-09-01 — `94b7ce8`

- **hash (short)**: `94b7ce8`
- **hash (full)**: `94b7ce8da0bebc9cfd38d71873304efbb0ff425b`
- **author**: nomura
- **message**: fix(auth): Gmail SMTP ETIMEDOUT 원인(Render 포트 차단) 확인 및 진단 힌트 추가
- **git**: `git show 94b7ce8`
- **범위**: backend / auth
- **요약**: 직전 커밋(Brevo→Resend→Gmail 자동 대체) 배포 후 Gmail 단계에서 `ETIMEDOUT` 이 뜬 걸 조사했다 — Render 등 클라우드 호스팅이 SMTP 아웃바운드 포트(465/587)를 막아두는 잘 알려진 제약으로, 코드 문제가 아니라 재시도로도 절대 해결 안 되는 상황이었다(HTTPS 기반인 Resend/Brevo로 가야만 함). `sendViaGmail()` 이 두 포트 다 연결 실패로 끝나면 이 진단을 `providerDetail` 로 붙이도록 해서, 다음부터는 화면에 맨 `ETIMEDOUT` 만 뜨는 대신 원인과 해결 방향이 같이 보이게 했다. nodemailer를 모킹해 465→587 재시도 후 힌트가 정확히 붙는 것 확인.
- **주요 파일**: `backend/utils/mail.js`, `DEPLOY.md`
- **관련 RDMD**: [../backend/03-auth/06-gmail-smtp-timeout-hint-record.md](../backend/03-auth/06-gmail-smtp-timeout-hint-record.md)

[▲ 목차로](#목차)

---

<a id="b80a9fc"></a>

### 183. 2026-09-01 — `b80a9fc`

- **hash (short)**: `b80a9fc`
- **hash (full)**: `b80a9fc31d49248408306d537671f297cc06cf24`
- **author**: nomura
- **message**: fix(auth): 이메일 발송 실패 시 시도한 provider 전부의 원인을 합쳐서 표시
- **git**: `git show b80a9fc`
- **범위**: backend / auth
- **요약**: Render에 Resend API를 등록했는데도 여전히 Gmail의 `ETIMEDOUT`만 보인다는 제보를 조사했다. 실제로는 Resend가 시도되고 있었지만 Resend 고유 제약(도메인 미인증 시 계정 가입 이메일에만 발송 가능)으로 실패하고 있었는데, `sendAppMail()`이 "마지막 provider의 에러만" 던지는 구조라 그 진짜 원인이 뒤이은 Gmail의 ETIMEDOUT에 완전히 가려져 있었다. provider가 2개 이상 설정돼 전부 실패하면 각 provider의 실패 이유를 전부 합쳐서(`Brevo: ... / Resend: ... / Gmail: ...`) 응답에 담도록 고쳤고, Resend 에러 파싱도 Brevo 수준으로 개선해 "도메인 인증 필요" 힌트를 추가했다.
- **주요 파일**: `backend/utils/mail.js`, `DEPLOY.md`
- **관련 RDMD**: [../backend/03-auth/07-mail-aggregated-error-record.md](../backend/03-auth/07-mail-aggregated-error-record.md)

[▲ 목차로](#목차)

---

<a id="7532ffe"></a>

### 184. 2026-09-01 — `7532ffe`

- **hash (short)**: `7532ffe`
- **hash (full)**: `7532ffe7927148de636a142606b6e92bc12d0876`
- **author**: nomura
- **message**: docs(deploy): Cloudflare 배포 정본 CLOUDFLARE.md 추가
- **git**: `git show 7532ffe`
- **범위**: docs / deploy
- **요약**: Render를 방치하고 Cloudflare를 배포 정본으로 쓰기 위해 `CLOUDFLARE.md`를 추가했다. Pages는 정적 미리보기만, 풀스택은 로컬/`backend` + Tunnel이라는 전제를 문서화했고, Wrangler 캐시·임시 Pages 폴더를 gitignore에 넣었다.
- **주요 파일**: `CLOUDFLARE.md`, `.gitignore`
- **관련 RDMD**: _(이 커밋은 정본 문서)_

[▲ 목차로](#목차)

---

<a id="fe2369c"></a>

### 185. 2026-09-01 — `fe2369c`

- **hash (short)**: `fe2369c`
- **hash (full)**: `fe2369c1a0f964ac35adddb269d09563dd580b6a`
- **author**: nomura
- **message**: feat(deploy): Render 전용 프론트 root-render 추가
- **git**: `git show fe2369c`
- **범위**: frontend / deploy
- **요약**: Render.com이 쓸 정적 프론트를 `root-render/`에 복제했다. 레포 루트 프론트와 분리해서, 이후 Cloudflare 쪽으로 루트를 비워도 Render는 이 폴더만 보면 된다.
- **주요 파일**: `root-render/`
- **관련 RDMD**: [../backend/07-deploy/02-root-render-static-record.md](../backend/07-deploy/02-root-render-static-record.md)

[▲ 목차로](#목차)

---

<a id="9b82a7a"></a>

### 186. 2026-09-01 — `9b82a7a`

- **hash (short)**: `9b82a7a`
- **hash (full)**: `9b82a7ac1fb448dc50d83df8bf6b95eb52391fb7`
- **author**: nomura
- **message**: feat(deploy): Cloudflare 전용 프론트 root-cloudflare 추가
- **git**: `git show 9b82a7a`
- **범위**: frontend / deploy
- **요약**: 로컬·Tunnel·Cloudflare Pages가 쓸 정적 프론트를 `root-cloudflare/`에 두었다. 이후 루트에서 프론트를 지워도 Pages와 로컬은 이 폴더를 본다.
- **주요 파일**: `root-cloudflare/`
- **관련 RDMD**: [../frontend/09-deploy-path/03-root-cloudflare-split-record.md](../frontend/09-deploy-path/03-root-cloudflare-split-record.md)

[▲ 목차로](#목차)

---

<a id="fdc0237"></a>

### 187. 2026-09-01 — `fdc0237`

- **hash (short)**: `fdc0237`
- **hash (full)**: `fdc023795b55b0547a6aeb23e79bcd58b6a34060`
- **author**: nomura
- **message**: refactor(deploy): 루트 프론트 제거 후 서버가 전용 폴더를 서빙
- **git**: `git show fdc0237`
- **범위**: backend / frontend / deploy
- **요약**: 레포 루트에 있던 HTML/CSS/JS/이미지를 지웠다. `server.js`는 기본으로 `root-cloudflare/`를 열고, Render(`RENDER=true`)만 `root-render/`를 연다. 셸의 `PORT`·`STATIC_ROOT`는 `.env`보다 우선한다.
- **주요 파일**: `backend/server.js`, `render.yaml`, 루트 프론트 삭제분
- **관련 RDMD**: [../backend/07-deploy/02-root-render-static-record.md](../backend/07-deploy/02-root-render-static-record.md)

[▲ 목차로](#목차)

---

<a id="7f6487f"></a>

### 188. 2026-09-01 — `7f6487f`

- **hash (short)**: `7f6487f`
- **hash (full)**: `7f6487fc504de2620d6ea77da103eddaa7d0ce6a`
- **author**: nomura
- **message**: ci(deploy): Cloudflare Pages 워크플로 추가
- **git**: `git show 7f6487f`
- **범위**: ci / deploy
- **요약**: `root-cloudflare/`를 Cloudflare Pages에 올리는 GitHub Actions를 추가하고, 기존 GH Pages 워크플로도 같은 폴더를 쓰도록 바꿨다. CI 시크릿 `CLOUDFLARE_API_TOKEN`·`CLOUDFLARE_ACCOUNT_ID`가 필요하다.
- **주요 파일**: `.github/workflows/deploy-cloudflare-pages.yml`, `.github/workflows/deploy-pages.yml`
- **관련 RDMD**: [../frontend/09-deploy-path/02-cloudflare-pages-static-preview-record.md](../frontend/09-deploy-path/02-cloudflare-pages-static-preview-record.md)

[▲ 목차로](#목차)

---

<a id="23770a2"></a>

### 189. 2026-09-01 — `23770a2`

- **hash (short)**: `23770a2`
- **hash (full)**: `23770a2b9ce6df119d0fee6fb26ccf19ee97f835`
- **author**: nomura
- **message**: docs(deploy): 폴더별 실행 안내와 배포 기록 정리
- **git**: `git show 23770a2`
- **범위**: docs / deploy
- **요약**: README에 Cloudflare/Render 폴더별 실행 방법을 적고, 배포 스킬과 RDMD 기록을 맞췄다. 로컬은 `cd backend && npm start`(root-cloudflare), Render 화면은 `STATIC_ROOT=root-render`.
- **주요 파일**: `README.md`, `DEPLOY.md`, `CLAUDE.md`, `.agents/deploy/skill.md`, RDMD deploy records
- **관련 RDMD**: [../frontend/09-deploy-path/03-root-cloudflare-split-record.md](../frontend/09-deploy-path/03-root-cloudflare-split-record.md)

[▲ 목차로](#목차)

---

<a id="d2e54f5"></a>

### 190. 2026-09-01 — `d2e54f5`

- **hash (short)**: `d2e54f5`
- **hash (full)**: `d2e54f513917543a7b54e2799172e875c73e980f`
- **author**: nomura
- **message**: chore(common): 푸터 사이트 버전을 0.4.1로 변경
- **git**: `git show d2e54f5`
- **범위**: frontend / common
- **요약**: 푸터의 `site version`을 `0.3.2`에서 `0.4.1`로 올렸다. Cloudflare·Render 전용 프론트 둘 다 반영했다.
- **주요 파일**: `root-cloudflare/footer.html`, `root-render/footer.html`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="2f98421"></a>

### 191. 2026-09-01 — `2f98421`

- **hash (short)**: `2f98421`
- **hash (full)**: `2f98421f1712a9fd6e9e714e15872fc96e7c353f`
- **author**: nomura
- **message**: docs(react-rewrite): 정식 버전 React 기획 및 Cloudflare 작업 중지 인수인계
- **git**: `git show 2f98421`
- **범위**: docs
- **요약**: 정식 버전을 나중에 React로 만들기 위한 기획을 `RDMD/features/react-rewrite.md`에 썼다. Cloudflare 추가 작업은 하지 않는다고 문서·전 에이전트 스킬에 인수인계했다. 구현·스캐폴드는 없다.
- **주요 파일**: `RDMD/features/react-rewrite.md`, `.agents/react-rewrite/skill.md`, `CLOUDFLARE.md`, `team/README.md`
- **관련 RDMD**: [../features/react-rewrite.md](../features/react-rewrite.md)

[▲ 목차로](#목차)

---

<a id="f1229e4"></a>

### 192. 2026-09-01 — `f1229e4`

- **hash (short)**: `f1229e4`
- **hash (full)**: `f1229e40ee4ef07e838f37b7a874bfc265a5d317`
- **author**: nomura
- **message**: docs(deploy): 현재 실무는 Render.com만이라고 선언
- **git**: `git show f1229e4`
- **범위**: docs / deploy
- **요약**: Cloudflare·React는 손대지 않고, 지금 코드 작업은 Render.com(`root-render/` + `backend/`)만 한다고 문서와 전 에이전트 스킬에 밝혔다.
- **주요 파일**: `RDMD/features/react-rewrite.md`, `.agents/deploy/skill.md`, `team/README.md`, `README.md`
- **관련 RDMD**: [../features/react-rewrite.md](../features/react-rewrite.md)

[▲ 목차로](#목차)

---

<a id="682c21c"></a>

### 193. 2026-09-02 — `682c21c`

- **hash (short)**: `682c21c`
- **hash (full)**: `682c21cffede14fd3116a222f15461455ec2030c`
- **author**: nomura
- **message**: feat(custom-maker): 캐릭터 풀 화살표로 티어표·풀 이동
- **git**: `git show 682c21c`
- **범위**: frontend / custom-maker
- **요약**: Render 전용 커스텀 메이커에서 전체 캐릭터 풀이 보이면 화면 위·아래에 반투명 화살표를 띄운다. ▲는 티어표 테이블로, ▼는 캐릭터 풀 맨 아래로 이동한다. 헤더에 가려 위 버튼이 안 눌리던 것도 고쳤다. 제작·글 수정 페이지 공통.
- **주요 파일**: `root-render/custom-maker/custom-maker.js`, `custom-maker.css`, `custom-maker.html`, `post_edit.html`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="59fc3e5"></a>

### 194. 2026-09-02 — `59fc3e5`

- **hash (short)**: `59fc3e5`
- **hash (full)**: `59fc3e5aa04ed39b54472d1a661ab8881545657b`
- **author**: nomura
- **message**: feat(index): 퀵 카드 클릭 시 관련 섹션으로 이동
- **git**: `git show 59fc3e5`
- **범위**: frontend / index
- **요약**: 메인 퀵 카드 본체를 누르면 내부 목록 링크는 그대로 두고, 티어표·커스텀 메이커·행운 뽑기 관련 섹션으로 부드럽게 스크롤한다.
- **주요 파일**: `root-render/index.html`, `root-render/index-home.js`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="45b0d94"></a>

### 195. 2026-09-02 — `45b0d94`

- **hash (short)**: `45b0d94`
- **hash (full)**: `45b0d94489a74abfad1e3f4ce3031249064bd188`
- **author**: nomura
- **message**: feat(index): 메인 커스텀 메이커 미리보기
- **git**: `git show 45b0d94`
- **범위**: frontend / index
- **요약**: 메인에 커스텀 메이커 미리보기 패널을 넣었다. 어두운 티어 보드 미니 목업과 제작하기·게시판 버튼으로 바로 갈 수 있다.
- **주요 파일**: `root-render/index.html`, `root-render/index-home.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="a1164fa"></a>

### 196. 2026-09-02 — `a1164fa`

- **hash (short)**: `a1164fa`
- **hash (full)**: `a1164fa19a4b836ff1a4b77b5fdef3903888c441`
- **author**: nomura
- **message**: feat(index): 메인 행운 뽑기 위젯
- **git**: `git show a1164fa`
- **범위**: frontend / index
- **요약**: 메인에 오늘의 행운 티어를 짧게 뽑는 위젯을 넣었다. 기존 luck-draw API를 쓰고, 카드 클릭으로 이 섹션까지 내려온다.
- **주요 파일**: `root-render/index.html`, `root-render/index-home.js`, `root-render/index-home.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="57a9298"></a>

### 197. 2026-09-02 — `57a9298`

- **hash (short)**: `57a9298`
- **hash (full)**: `57a92987e001d8db868bf8614d7c0288614c0b0e`
- **author**: nomura
- **message**: feat(index): 공식 티어표 제목 및 메인 가로 폭 통일
- **git**: `git show 57a9298`
- **범위**: frontend / index
- **요약**: 메인 1~9티어 카드 위에 ‘공식 티어표’ 제목을 넣고, 퀵 카드·공지·미리보기·티어표의 가로 폭을 1200px로 맞췄다.
- **주요 파일**: `root-render/index.html`, `root-render/index-home.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="2ab62c8"></a>

### 198. 2026-09-02 — `2ab62c8`

- **hash (short)**: `2ab62c8`
- **hash (full)**: `2ab62c848e8fab8286c6d4bbe595ed954a7b4f7b`
- **author**: nomura
- **message**: feat(tier-class): 세르지오 1병에서 1정으로 추락
- **git**: `git show 2ab62c8`
- **범위**: frontend / tier-class
- **요약**: 세르지오를 1티어 병급에서 정급으로 내리고, 마치다 토모야스 바로 뒤에 배치했다. 같은 티어라 이미지 폴더는 그대로다.
- **주요 파일**: `root-render/tier-class/tier1.html`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="b3c185c"></a>

### 199. 2026-09-02 — `b3c185c`

- **hash (short)**: `b3c185c`
- **hash (full)**: `b3c185ce8ec20a0ee6c920516f4a02fddb4e43c5`
- **author**: nomura
- **message**: feat(index): 메인 행운 뽑기 위젯 스테이지 정리
- **git**: `git show b3c185c`
- **범위**: frontend / index
- **요약**: 메인 행운 위젯 버튼 아래를 자리 잡는 스테이지로 바꿨다. 기본은 `?` 안내, 뽑는 중은 릴, 결과는 카드. 빈 상태 문구는 숨긴다.
- **주요 파일**: `root-render/index.html`, `root-render/index-home.css`, `root-render/index-home.js`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="a494cb7"></a>

### 200. 2026-09-02 — `a494cb7`

- **hash (short)**: `a494cb7`
- **hash (full)**: `a494cb78fbef9db80e44c6351b6e4222ed4118d9`
- **author**: nomura
- **message**: feat(tier-class): 세르지오를 라이덴 바로 뒤로 재배치
- **git**: `git show a494cb7`
- **범위**: frontend / tier-class
- **요약**: 1정 세르지오를 마치다 뒤에서 라이덴 바로 뒤로 옮겼다. 같은 티어·같은 급이라 이미지는 그대로다.
- **주요 파일**: `root-render/tier-class/tier1.html`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="828d0b7"></a>

### 201. 2026-09-02 — `828d0b7`

- **hash (short)**: `828d0b7`
- **hash (full)**: `828d0b70d996596b530df12ebbe3d08ecf304a13`
- **author**: nomura
- **message**: feat(tier-class): 호자키 킷페이 2을에서 2갑으로 상승
- **git**: `git show 828d0b7`
- **범위**: frontend / tier-class
- **요약**: 호자키 킷페이를 2티어 을급에서 갑급으로 올리고, 다비츠 바로 뒤에 배치했다. 같은 2티어라 이미지는 `2 tier` 폴더에 둔다.
- **주요 파일**: `root-render/tier-class/tier2.html`
- **관련 RDMD**: `RDMD/frontend/02-tier-class/07-sergio-hozaki-reorder-record.md`

[▲ 목차로](#목차)

---

<a id="b91c233"></a>

### 202. 2026-09-02 — `b91c233`

- **hash (short)**: `b91c233`
- **hash (full)**: `b91c233bb6feb67204b4b1c2377db7982e1dd8e8`
- **author**: nomura
- **message**: docs(rdmd): 최근 홈·풀 화살표·티어 재배치 반영
- **git**: `git show b91c233`
- **범위**: docs / rdmd
- **요약**: 메인 미리보기·행운 위젯, 풀 화살표, 세르지오·호자키 재배치를 features·frontend record·work-history·스킬에 반영했다.
- **주요 파일**: `RDMD/features/`, `RDMD/frontend/`, `RDMD/summary/work-history.md`, `.agents/`
- **관련 RDMD**: _(이 커밋)_

[▲ 목차로](#목차)

---

<a id="9bc6cdd"></a>

### 203. 2026-09-02 — `9bc6cdd`

- **hash (short)**: `9bc6cdd`
- **hash (full)**: `9bc6cddb82da34ce37b76ffb720b07353e6fc1da`
- **author**: nomura
- **message**: feat(tier-class): 1티어 표 구조 통일 및 하늘색 보석 연출
- **git**: `git show 9bc6cdd`
- **범위**: frontend / tier-class
- **요약**: 1티어 HTML/CSS를 2티어와 같은 표 구조로 맞추고, 보드 안쪽 검은 배경은 유지한 채 하늘색 보석 반짝임 애니메이션을 넣었다. 모바일은 `tier-responsive`에서 급 행을 세로로 접는다.
- **주요 파일**: `root-render/tier-class/tier1.html`, `root-render/tier-class/tier1.css`, `root-render/tier-class/tier-responsive.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="dae05b2"></a>

### 204. 2026-09-02 — `dae05b2`

- **hash (short)**: `dae05b2`
- **hash (full)**: `dae05b2d5789b9374d1f654abca4f897c2066f6f`
- **author**: nomura
- **message**: feat(tier-class): 5을 토비구치~에비하라를 5정으로 추락
- **git**: `git show dae05b2`
- **범위**: frontend / tier-class
- **요약**: 5티어 을급에서 토비구치부터 에비하라까지(루크 쿠로바네, 코쿠쇼 히데키, 요시오카, 아스카바 포함)를 정급으로 내렸다. 같은 티어라 이미지 폴더는 그대로다. 을급 마지막은 로이.
- **주요 파일**: `root-render/tier-class/tier5.html`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="4ebfef4"></a>

### 205. 2026-09-02 — `4ebfef4`

- **hash (short)**: `4ebfef4`
- **hash (full)**: `4ebfef43585875160621c7488f9e2483a10802b8`
- **author**: nomura
- **message**: feat(tier-class): 이전·다음 티어표 페이지 네비
- **git**: `git show 4ebfef4`
- **범위**: frontend / tier-class
- **요약**: 공식 1~9티어 페이지 상단에 이전·다음 티어표 이동 바를 넣었다. 1티어의 이전과 9티어의 다음은 보이되 반투명으로 비활성이다.
- **주요 파일**: `root-render/tier-class/tier-nav.js`, `root-render/tier-class/tier-nav.css`, `root-render/tier-class/tier1.html` ~ `tier9.html`
- **관련 RDMD**: `RDMD/features/tier-class.md`

[▲ 목차로](#목차)

---

<a id="9fcdcc8"></a>

### 206. 2026-09-02 — `9fcdcc8`

- **hash (short)**: `9fcdcc8`
- **hash (full)**: `9fcdcc882f9bf00b18eaedb70749e9b7f1d5ff7b`
- **author**: nomura
- **message**: chore(common): 사이트 버전을 0.4.2로 변경
- **git**: `git show 9fcdcc8`
- **범위**: frontend / common
- **요약**: 푸터 site version과 현재 제품 표기를 0.4.1에서 0.4.2로 올렸다. Render·Cloudflare 푸터 둘 다 맞췄다.
- **주요 파일**: `root-render/footer.html`, `root-cloudflare/footer.html`, `AGENTS.md`, `CLAUDE.md`, `RDMD/features/overview.md`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="be363bc"></a>

### 207. 2026-09-03 — `be363bc`

- **hash (short)**: `be363bc`
- **hash (full)**: `be363bce9128d902db1a401833a6da37735e5e07`
- **author**: nomura
- **message**: feat(tier-class): 등급 제목에 티어 아이콘 색 윤광
- **git**: `git show be363bc`
- **범위**: frontend / tier-class
- **요약**: 공식 티어 페이지의 등급 제목에 메인 티어 버튼 아이콘과 같은 색으로 천천히 숨 쉬는 윤광을 넣었다.
- **주요 파일**: `root-render/tier-class/tier-nav.js`, `root-render/tier-class/tier-nav.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="7a27872"></a>

### 208. 2026-09-03 — `7a27872`

- **hash (short)**: `7a27872`
- **hash (full)**: `7a27872d03f3f06489233cf395731aebea92b619`
- **author**: nomura
- **message**: chore: 최근 홈·티어 네비·풀 화살표 주석
- **git**: `git show 7a27872`
- **범위**: frontend
- **요약**: 메인 퀵 카드·행운 위젯, 티어 이전/다음 네비·등급 윤광, 커스텀 메이커 풀 화살표에 기능 단위 주석을 달았다. 동작은 그대로다.
- **주요 파일**: `root-render/index-home.js`, `root-render/tier-class/tier-nav.js`, `root-render/custom-maker/custom-maker.js`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="9a8dc9d"></a>

### 209. 2026-09-03 — `9a8dc9d`

- **hash (short)**: `9a8dc9d`
- **hash (full)**: `9a8dc9d849623fa8b55692b6385e58aa05e82abc`
- **author**: nomura
- **message**: chore(render-sync): 행운 뽑기 프론트엔드 root-render 반영
- **git**: `git show 9a8dc9d`
- **범위**: deploy / render-sync / luck-draw
- **요약**: root 파일에서만 진행됐던 행운 뽑기 최신 UI·기능(포인트 배지, 쿨다운 카운트다운 등)을 실제 배포 폴더 `root-render/luck-draw/`에 그대로 반영했다.
- **주요 파일**: `root-render/luck-draw/luck-draw.css`, `root-render/luck-draw/luck-draw.html`, `root-render/luck-draw/luck-draw.js`, `root-render/luck-draw/luck-draw-api.js`
- **관련 RDMD**: [../features/luck-draw.md](../features/luck-draw.md)

[▲ 목차로](#목차)

---

<a id="8bfeaa9"></a>

### 210. 2026-09-03 — `8bfeaa9`

- **hash (short)**: `8bfeaa9`
- **hash (full)**: `8bfeaa9843591d33c3bd2c55c18a1a7268e57b84`
- **author**: nomura
- **message**: chore(render-sync): 마이페이지 root-render 반영
- **git**: `git show 8bfeaa9`
- **범위**: deploy / render-sync / my-page
- **요약**: root에만 있던 마이페이지 기능을 배포 폴더에도 새로 추가해 Render 프로덕션에서도 마이페이지가 동작하도록 했다.
- **주요 파일**: `root-render/my-page/my-page.css`, `root-render/my-page/my-page.html`, `root-render/my-page/my-page.js`
- **관련 RDMD**: [../features/my-page.md](../features/my-page.md)

[▲ 목차로](#목차)

---

<a id="a8025be"></a>

### 211. 2026-09-03 — `a8025be`

- **hash (short)**: `a8025be`
- **hash (full)**: `a8025be5554a1378e97c8c5ee7846779cf550247`
- **author**: nomura
- **message**: chore(render-sync): 공지·새소식·알림 root-render 반영
- **git**: `git show a8025be`
- **범위**: deploy / render-sync / notice / notifications
- **요약**: 공지 서식 렌더링, 유튜브 새소식 연동, 알림 상세 페이지 등 root에서 먼저 만든 변경을 배포 폴더 `notice/`·`notifications/`에 동기화했다.
- **주요 파일**: `root-render/notice/notice.js`, `root-render/notice/notice-detail.html`, `root-render/notice/all_notices.html`, `root-render/notice/news.html`, `root-render/notifications/notifications.js`, `root-render/notifications/notifications.html`, `root-render/notifications/notifications.css`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="f938dfe"></a>

### 212. 2026-09-03 — `f938dfe`

- **hash (short)**: `f938dfe`
- **hash (full)**: `f938dfe7ca5a37289db8d1737b00cfbb74f0b440`
- **author**: nomura
- **message**: chore(render-sync): 커스텀 메이커·게시판 root-render 반영
- **git**: `git show f938dfe`
- **범위**: deploy / render-sync / custom-maker
- **요약**: 본인 글 수정 위치 변경, 업로드 모달 입력 항목 추가, 상세 페이지 스타일 개선 등 커스텀 메이커 관련 변경을 배포 폴더에 반영했다.
- **주요 파일**: `root-render/custom-maker/custom-maker.js`, `root-render/custom-maker/custom-maker.html`, `root-render/custom-maker/custom-maker.css`, `root-render/custom-maker/post_edit.html`, `root-render/custom-maker/custom-maker_post/`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="b62a7f5"></a>

### 213. 2026-09-03 — `b62a7f5`

- **hash (short)**: `b62a7f5`
- **hash (full)**: `b62a7f528bca8e382603422b89f8d0ca432334b5`
- **author**: nomura
- **message**: chore(render-sync): 관리자 페이지·댓글 관리 root-render 반영
- **git**: `git show b62a7f5`
- **범위**: deploy / render-sync / admin
- **요약**: 회원 삭제 기능, 댓글 관리 필터/검색 개선 등 관리자 관련 변경을 배포 폴더 `admin/`에 동기화했다.
- **주요 파일**: `root-render/admin/admin_api.js`, `root-render/admin/admin-login.js`, `root-render/admin/comments/comment-management.js`, `root-render/admin/comments/comment-detail.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="78515a9"></a>

### 214. 2026-09-03 — `78515a9`

- **hash (short)**: `78515a9`
- **hash (full)**: `78515a931c8c12d843a98b11b10d0730e62c1ea0`
- **author**: nomura
- **message**: chore(render-sync): 인증(로그인·가입·비번찾기)·문의 root-render 반영
- **git**: `git show 78515a9`
- **범위**: deploy / render-sync / auth / inquiry
- **요약**: 이메일 발송 안정화(provider 자동 대체 등) 및 문의하기 관련 개선사항을 배포 폴더 `user_login/`, `Contact_us/`에 동기화했다.
- **주요 파일**: `root-render/user_login/auth_api.js`, `root-render/user_login/reset_password.js`, `root-render/user_login/login.js`, `root-render/Contact_us/contact_us.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="a9a2a08"></a>

### 215. 2026-09-03 — `a9a2a08`

- **hash (short)**: `a9a2a08`
- **hash (full)**: `a9a2a0839592933523dfc2dedae635e910c5ef4f`
- **author**: nomura
- **message**: chore(render-sync): 공식 티어표(1~9티어) root-render 반영
- **git**: `git show a9a2a08`
- **범위**: deploy / render-sync / tier-class
- **요약**: 캐릭터 재배치·이미지 교체·페이지 네비·등급 윤광 등 최근 공식 티어표 변경사항을 배포 폴더 `tier-class/`에 동기화했다.
- **주요 파일**: `root-render/tier-class/tier1.html`~`tier9.html`, `root-render/tier-class/tier1.css`~`tier9.css`, `root-render/tier-class/tier-nav.js`, `root-render/tier-class/tier-nav.css`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="f2cfa65"></a>

### 216. 2026-09-03 — `f2cfa65`

- **hash (short)**: `f2cfa65`
- **hash (full)**: `f2cfa658d0b35d4378ae626d4d6bf24e127cb582`
- **author**: nomura
- **message**: chore(render-sync): 공통 스크립트·헤더/푸터·홈·PWA root-render 반영
- **git**: `git show f2cfa65`
- **범위**: deploy / render-sync / common
- **요약**: 알림 폴백, 드롭다운 상호배타 수정, 퀵카드 이동 등 공통 스크립트·헤더/푸터·홈·PWA 변경을 배포 폴더에 동기화해 root와 root-render 간 격차를 해소했다.
- **주요 파일**: `root-render/common.js`, `root-render/common.css`, `root-render/Header_Footer.css`, `root-render/header.html`, `root-render/footer.html`, `root-render/index.html`, `root-render/index-home.js`, `root-render/index-home.css`, `root-render/pwa-register.js`, `root-render/sw.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="87d9803"></a>

### 217. 2026-09-03 — `87d9803`

- **hash (short)**: `87d9803`
- **hash (full)**: `87d9803b8ca5b8840ebb8cc7955cae6f94755592`
- **author**: nomura
- **message**: docs(backend): 서버 진입점·라우트에 기능 설명 주석 추가
- **git**: `git show 87d9803`
- **범위**: backend / docs
- **요약**: server.js·config/db.js와 라우트 7개 파일에 미들웨어 체인·엔드포인트별 동작을 설명하는 주석을 추가했다. 라우트 경로·미들웨어 순서·로직은 변경하지 않았다.
- **주요 파일**: `backend/server.js`, `backend/config/db.js`, `backend/routes/adminRoutes.js`, `backend/routes/authRoutes.js`, `backend/routes/inquiryRoutes.js`, `backend/routes/luckDrawRoutes.js`, `backend/routes/noticeRoutes.js`, `backend/routes/notificationRoutes.js`, `backend/routes/tierRoutes.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="c7dab90"></a>

### 218. 2026-09-03 — `c7dab90`

- **hash (short)**: `c7dab90`
- **hash (full)**: `c7dab90ce60c88243815e14d51f3ec77230c964c`
- **author**: nomura
- **message**: docs(backend): 모델(Mongoose 스키마)에 기능 설명 주석 추가
- **git**: `git show c7dab90`
- **범위**: backend / docs
- **요약**: LuckDraw(이력, 최근 5건만 보관)와 LuckProfile(영구 누적 카운터)의 분리 이유를 포함해 11개 모델 파일에 필드·인덱스·서브도큐먼트 구조를 설명하는 주석을 추가했다. 스키마 정의는 변경하지 않았다.
- **주요 파일**: `backend/models/Admin.js`, `backend/models/Block.js`, `backend/models/Inquiry.js`, `backend/models/LuckDraw.js`, `backend/models/LuckProfile.js`, `backend/models/Notice.js`, `backend/models/Notification.js`, `backend/models/TierLike.js`, `backend/models/TierList.js`, `backend/models/TierPostComment.js`, `backend/models/User.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="99ab058"></a>

### 219. 2026-09-03 — `99ab058`

- **hash (short)**: `99ab058`
- **hash (full)**: `99ab0580e745e6ac2fd77e8fe4d2e048d5b62f3d`
- **author**: nomura
- **message**: docs(backend): 미들웨어·유틸리티에 기능 설명 주석 추가
- **git**: `git show 99ab058`
- **범위**: backend / docs
- **요약**: 이메일 다중 공급자 폴백(Brevo→Resend→Gmail), KST 날짜 계산, JWT 서명/검증, 일본어→한국어 번역, 유튜브 커뮤니티 동기화 등 11개 미들웨어·유틸 파일에 동작 원리 주석을 추가했다. 함수 시그니처와 로직은 변경하지 않았다.
- **주요 파일**: `backend/middleware/auth.js`, `backend/utils/appUrl.js`, `backend/utils/checkBlocked.js`, `backend/utils/getClientIp.js`, `backend/utils/jwtAuth.js`, `backend/utils/kstDate.js`, `backend/utils/mail.js`, `backend/utils/notificationService.js`, `backend/utils/ownership.js`, `backend/utils/translateJaKo.js`, `backend/utils/youtubeCommunitySync.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="82ccf99"></a>

### 220. 2026-09-03 — `82ccf99`

- **hash (short)**: `82ccf99`
- **hash (full)**: `82ccf997569d812c77d22abbdb9e89ec268c932c`
- **author**: nomura
- **message**: docs(backend): 인증·관리자·차단 컨트롤러에 기능 설명 주석 추가
- **git**: `git show 82ccf99`
- **범위**: backend / docs
- **요약**: 회원가입·로그인·비밀번호 재설정(SHA-256 해시 저장 방식 포함), 관리자 계정 관리, 유저/IP 차단 처리 컨트롤러 3개에 요청 처리 흐름을 설명하는 주석을 추가했다. 검증 규칙·응답 형식은 변경하지 않았다.
- **주요 파일**: `backend/controllers/authController.js`, `backend/controllers/adminController.js`, `backend/controllers/blockController.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="4693334"></a>

### 221. 2026-09-03 — `4693334`

- **hash (short)**: `4693334`
- **hash (full)**: `4693334b4eee3ab46b0a28c5a7103265263408b7`
- **author**: nomura
- **message**: docs(backend): 행운 뽑기·공지·알림 컨트롤러에 기능 설명 주석 추가
- **git**: `git show 4693334`
- **범위**: backend / docs
- **요약**: 오늘의 행운 뽑기 확률·포인트 계산(LuckDraw/LuckProfile 분리 구조 활용), 공지 핀 고정·유튜브 동기화, 알림 읽음 처리 컨트롤러 4개에 동작 원리 주석을 추가했다. 확률 가중치·포인트 표·로직은 변경하지 않았다.
- **주요 파일**: `backend/controllers/luckDrawController.js`, `backend/controllers/noticeController.js`, `backend/controllers/notificationController.js`, `backend/data/luckPool.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="fb053dc"></a>

### 222. 2026-09-03 — `fb053dc`

- **hash (short)**: `fb053dc`
- **hash (full)**: `fb053dc6103e64624069eacabc3034ef6531da5e`
- **author**: nomura
- **message**: docs(backend): 티어·문의 컨트롤러에 기능 설명 주석 추가
- **git**: `git show fb053dc`
- **범위**: backend / docs
- **요약**: 커스텀 티어 게시글 CRUD(mine=true 본인 글 예외 로직 포함), 티어 신고 관리, 게시글 댓글/답글, 문의하기(Contact Us) 컨트롤러 4개에 동작 원리 주석을 추가했다. 검증·응답 형식은 변경하지 않았다.
- **주요 파일**: `backend/controllers/tierController.js`, `backend/controllers/adminTierReportController.js`, `backend/controllers/tierCommentController.js`, `backend/controllers/inquiryController.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="4ac9dce"></a>

### 223. 2026-09-04 — `4ac9dce`

- **hash (short)**: `4ac9dce`
- **hash (full)**: `4ac9dcecf0f7ad813ca69a6b928398217ca3a3c1`
- **author**: nomura
- **message**: style(home): 홈 화면 퀵 네비게이션 카드 디자인 개선
- **git**: `git show 4ac9dce`
- **범위**: frontend / render-only / common
- **요약**: 홈 화면(index.html)의 퀵 네비게이션 카드 3개(티어표/커스텀 메이커/행운 뽑기)가 전부 흰 배경으로 단조로웠던 것을, 카드마다 다른 포인트 컬러(인디고·골드·오렌지, 아래 커스텀 메이커·행운 뽑기 미리보기 섹션 톤과 통일)와 원형 아이콘 배지(🏆/🎨/🍀), 은은한 그라디언트 배경·호버 글로우 그림자로 꾸몄다. HTML·JS는 건드리지 않고 common.css만 수정했다.
- **주요 파일**: `root-render/common.css`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="50c81fc"></a>

### 224. 2026-09-04 — `50c81fc`

- **hash (short)**: `50c81fc`
- **hash (full)**: `50c81fc20a467760f9b9c1024c61e41b14046947`
- **author**: nomura
- **message**: chore(assets): root-render tier-image 폴더를 tier-media로 이름 변경
- **git**: `git show 50c81fc`
- **범위**: frontend / render-only / assets
- **요약**: `root-render/tier-image/`(358개 파일)를 `root-render/tier-media/`로 이름만 바꿨다(내용 변경 없음, git rename으로 추적됨). 이미지뿐 아니라 영상 등 다른 미디어도 앞으로 함께 담을 수 있도록 폴더 목적을 넓히기 위한 순수 리네임 커밋 — 경로를 참조하는 코드 쪽 수정은 다음 커밋(225번)에서 진행.
- **주요 파일**: `root-render/tier-media/**` (구 `root-render/tier-image/**`)
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="2f17ad8"></a>

### 225. 2026-09-04 — `2f17ad8`

- **hash (short)**: `2f17ad8`
- **hash (full)**: `2f17ad885b6fd691fe566024b1116bd8a79e9268`
- **author**: nomura
- **message**: refactor(frontend): 이미지 경로를 tier-media 기준으로 갱신
- **git**: `git show 2f17ad8`
- **범위**: frontend / render-only
- **요약**: 224번 커밋으로 이름이 바뀐 폴더에 맞춰 root-render의 모든 html·js·manifest 내 "tier-image" 리터럴 경로를 "tier-media"로 일괄 갱신했다. 그와 별개로, 이미 DB에 저장된 커스텀 메이커 게시글은 폴더 개명 이전 값("/tier-image/...")을 그대로 갖고 있을 수 있어서, 저장된 경로를 화면에 표시하기 직전 변환하는 4개 함수(custom-maker.js의 resolveMakerPreviewPath, custom-maker_post.js·post_detail.js의 resolveAssetPath, my-page.js의 myPageResolveAsset)에 옛 접두사를 새 접두사로 보정하는 로직을 추가해, DB 마이그레이션 없이도 기존 게시글 이미지가 깨지지 않게 했다.
- **주요 파일**: `root-render/index.html`, `root-render/header.html`, `root-render/common.js`, `root-render/sw.js`, `root-render/pwa-register.js`, `root-render/manifest.webmanifest`, `root-render/tier-class/tier1.html`~`tier9.html`, `root-render/custom-maker/*`, `root-render/custom-maker/custom-maker_post/*`, `root-render/my-page/my-page.js`, `root-render/user_login/*.html`, `root-render/admin/admin-login.html`, `root-render/Contact_us/contact_us.html`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="b0ff2ef"></a>

### 226. 2026-09-04 — `b0ff2ef`

- **hash (short)**: `b0ff2ef`
- **hash (full)**: `b0ff2efdf8cea79c805f4b8e1a67466eeb255b65`
- **author**: nomura
- **message**: fix(backend): tier-image·tier-media 폴더명 배포 root별 자동 분기
- **git**: `git show b0ff2ef`
- **범위**: backend
- **요약**: 백엔드 서버 하나가 root-cloudflare(폴더명 tier-image 그대로)와 root-render(폴더명 tier-media) 두 프론트를 STATIC_ROOT/RENDER 환경변수로 전환하며 공용으로 서빙하는 구조라서, 이미지 폴더명을 한쪽만 바꾸면 다른 쪽이 깨지는 문제가 있었다. 새 유틸 `utils/tierMediaDir.js`(getTierMediaDir/resolveTierMediaPath)로 "지금 서빙 중인 root"에 따라 폴더명을 자동으로 골라 쓰도록 해서, server.js의 파비콘 라우트와 luckDrawController.js의 뽑기 결과 imagePath(신규 뽑기·DB 이력 조회 둘 다) 양쪽에 적용했다. luckPool.js의 하드코딩된 경로 문자열도 tier-media로 갱신(정규화 로직이 있어 실질적으로는 불필요하지만 기본값을 새 이름으로 맞춤). STATIC_ROOT=root-render로 로컬 실행해 파비콘·이미지 200, 구 tier-image 경로 404를 직접 확인함.
- **주요 파일**: `backend/utils/tierMediaDir.js`(신규), `backend/server.js`, `backend/controllers/luckDrawController.js`, `backend/data/luckPool.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="a8242db"></a>

### 227. 2026-09-04 — `a8242db`

- **hash (short)**: `a8242db`
- **hash (full)**: `a8242dbc962b20110da484191275336d69b96ca1`
- **author**: nomura
- **message**: feat(theme): 라이트/다크 테마 엔진 구축
- **git**: `git show a8242db`
- **범위**: frontend / render-only
- **요약**: 신규 파일 `theme.css`(디자인 토큰 CSS 변수 + 토글 스위치 모양)와 `theme.js`(테마 판정·저장·전환 로직)로 사이트 전체 라이트/다크 테마 엔진을 만들었다. 수동 설정(localStorage.hbtTheme)이 있으면 그 값을 우선 쓰고, 없으면 현재 시각 기준 자동값(오전 7시~밤 10시 전=라이트, 그 외=다크)을 쓰며, 30분 주기·탭 재방문 시 자동값을 재확인한다.
- **주요 파일**: `root-render/theme.css`(신규), `root-render/theme.js`(신규)
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="4a16519"></a>

### 228. 2026-09-04 — `4a16519`

- **hash (short)**: `4a16519`
- **hash (full)**: `4a16519001dc3ab4a30fb0216ec2537dd7b378e3`
- **author**: nomura
- **message**: feat(theme): 헤더 테마 토글 버튼과 동기화 로직 연동
- **git**: `git show 4a16519`
- **범위**: frontend / render-only / common
- **요약**: header.html에 알약 모양 테마 토글 스위치(☀️/🌙)를 추가했다. header.html은 common.js가 나중에 fetch로 삽입하므로, 삽입 직후 시점에 토글 버튼의 현재 상태(is-dark 클래스 등)를 실제 테마와 맞추도록 common.js의 loadCommon()/fallbackLoadHeaderFooter() 양쪽에 theme.js가 제공하는 동기화 함수 호출을 추가했다.
- **주요 파일**: `root-render/header.html`, `root-render/common.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="ce82f68"></a>

### 229. 2026-09-04 — `ce82f68`

- **hash (short)**: `ce82f68`
- **hash (full)**: `ce82f68cbbd8c9a53584202648516a6745a2593c`
- **author**: nomura
- **message**: style(theme): 공통 헤더/푸터·홈 화면 다크 모드 색상 보정
- **git**: `git show ce82f68`
- **범위**: frontend / render-only / common
- **요약**: theme.css의 전역 안전망이 못 잡는, 이 3개 파일이 직접 하드코딩한 색(알림 패널, 프로필 드롭다운, 후원 버튼, 홈 화면 퀵카드 제목, 공지 모달, 행운 뽑기/커스텀 메이커 미리보기 카드 등)에 [data-theme="dark"] 보정 규칙을 추가했다. 기존 라이트 모드 규칙은 전혀 건드리지 않았다.
- **주요 파일**: `root-render/common.css`, `root-render/Header_Footer.css`, `root-render/index-home.css`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="c1e2dcb"></a>

### 230. 2026-09-04 — `c1e2dcb`

- **hash (short)**: `c1e2dcb`
- **hash (full)**: `c1e2dcbfaef3ff680779293cbb9f001adeaa55d4`
- **author**: nomura
- **message**: feat(theme): 전 페이지에 테마 스크립트·스타일·토글 삽입
- **git**: `git show c1e2dcb`
- **범위**: frontend / render-only
- **요약**: root-render의 실제 페이지 29개 전부의 <head> 맨 앞에 첫 렌더링 깜빡임(FOUC) 방지용 인라인 스크립트와 theme.css 링크를, <head> 또는 스크립트 목록에 theme.js를 삽입했다. 공용 헤더가 없는 로그인류 5개 페이지(admin-login, login, sign_up, find_account, reset_password)에는 우상단 고정 토글 버튼을 별도로 추가했다.
- **주요 파일**: `root-render/index.html`, `root-render/tier-class/tier1.html`~`tier9.html`, `root-render/custom-maker/*`, `root-render/admin/*`, `root-render/user_login/*`, `root-render/notice/*`, `root-render/luck-draw/luck-draw.html`, `root-render/my-page/my-page.html`, `root-render/notifications/notifications.html`, `root-render/Contact_us/contact_us.html`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="79c25e7"></a>

### 231. 2026-09-04 — `79c25e7`

- **hash (short)**: `79c25e7`
- **hash (full)**: `79c25e70b8f00cfb33137312a9c7f55c2820ca0b`
- **author**: nomura
- **message**: style(theme): 공식 티어표 다크 모드 색상 보정
- **git**: `git show 79c25e7`
- **범위**: frontend / render-only / tier-class
- **요약**: tier1~9.css 각각의 고유 테마 색(금색/은색/청동색 등)을 유지하면서 다크 배경에서도 카드 경계·글자가 보이도록 [data-theme="dark"] 규칙을 추가했다. tier-nav.css의 이전/다음 버튼·등급 라벨도 함께 보정. tier-responsive.css는 색상이 없는 레이아웃 전용이라 변경하지 않았다.
- **주요 파일**: `root-render/tier-class/tier1.css`~`tier9.css`, `root-render/tier-class/tier-nav.css`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="d93cc0c"></a>

### 232. 2026-09-04 — `d93cc0c`

- **hash (short)**: `d93cc0c`
- **hash (full)**: `d93cc0c01dc2d5c40af8d07437d931b9b5a4d049`
- **author**: nomura
- **message**: style(theme): 커스텀 메이커·게시판 다크 모드 색상 보정
- **git**: `git show d93cc0c`
- **범위**: frontend / render-only / custom-maker
- **요약**: 티어 제작 캔버스·캐릭터 풀·업로드 모달(custom-maker.css), 게시판 카드·신고 모달(custom-maker_post.css), 게시글 상세·댓글 스레드(post_detail.css)에 다크 모드 보정을 추가했다. 페이지 배경에 직접 놓여 검게 묻힐 뻔한 제목·댓글 텍스트도 함께 수정.
- **주요 파일**: `root-render/custom-maker/custom-maker.css`, `root-render/custom-maker/custom-maker_post/custom-maker_post.css`, `root-render/custom-maker/custom-maker_post/post_detail.css`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="35aeb29"></a>

### 233. 2026-09-04 — `35aeb29`

- **hash (short)**: `35aeb29`
- **hash (full)**: `35aeb29d561380441c3b3df08a5a6a821588719b`
- **author**: nomura
- **message**: style(theme): 관리자 페이지 다크 모드 색상 보정
- **git**: `git show 35aeb29`
- **범위**: frontend / render-only / admin
- **요약**: 관리자 로그인 카드(admin-login.css)와 댓글·신고·공지·차단 관리 대시보드(comment-management.css)에 다크 모드를 적용했다. comment-detail.html은 별도 CSS 파일 없이 인라인 <style>을 쓰는 페이지라 그 안의 .detail-card/.quote(브루탈리즘 검정 테두리 카드) 다크 보정도 이번 작업에서 나왔지만, 파일 자체는 230번 커밋(테마 스크립트 삽입)에 함께 묶여 커밋됐다.
- **주요 파일**: `root-render/admin/admin-login.css`, `root-render/admin/comments/comment-management.css`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="09ce365"></a>

### 234. 2026-09-04 — `09ce365`

- **hash (short)**: `09ce365`
- **hash (full)**: `09ce365d28e7ea972bab64d6a7f5a1cac9a53e1b`
- **author**: nomura
- **message**: style(theme): 로그인·회원가입 다크 모드 색상 보정
- **git**: `git show 09ce365`
- **범위**: frontend / render-only / user_login
- **요약**: 로그인·회원가입·아이디/비번찾기·비번재설정 카드형 레이아웃(login.css/sign_up.css/find_account.css)에 다크 모드를 적용했다. HTML에 인라인으로 박힌 style="color:#000" 제목처럼 외부 스타일시트가 못 이기는 부분은 !important로 처리했다.
- **주요 파일**: `root-render/user_login/login.css`, `root-render/user_login/sign_up.css`, `root-render/user_login/find_account.css`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="a5a2a90"></a>

### 235. 2026-09-04 — `a5a2a90`

- **hash (short)**: `a5a2a90`
- **hash (full)**: `a5a2a90cec30a85fe054459cf06b9c1df8b41af8`
- **author**: nomura
- **message**: style(theme): 공지·행운뽑기·마이페이지·알림·문의 다크 모드 색상 보정
- **git**: `git show a5a2a90`
- **범위**: frontend / render-only
- **요약**: 공지사항(notice.css), 오늘의 행운 뽑기(luck-draw.css, 앰버/골드 톤 유지), 마이페이지(my-page.css), 알림 상세(notifications.css), 문의하기(contact_us.css, 브루탈리즘 검정 테두리 톤 유지) 5개 CSS에 각 페이지 고유 색감을 살린 다크 모드 보정을 추가했다.
- **주요 파일**: `root-render/notice/notice.css`, `root-render/luck-draw/luck-draw.css`, `root-render/my-page/my-page.css`, `root-render/notifications/notifications.css`, `root-render/Contact_us/contact_us.css`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

---

<a id="97d8649"></a>

### 236. 2026-09-04 — `97d8649`

- **hash (short)**: `97d8649`
- **hash (full)**: `97d8649e21b4034e83142d62cc7977dff72ee5e7`
- **author**: nomura
- **message**: feat(auth): 가입 메일 Gmail 우선 및 관리자 직접 인증
- **git**: `git show 97d8649`
- **범위**: backend / auth / admin
- **요약**: 회원가입 인증 메일은 Gmail이 있으면 Brevo/Resend를 건너뛴다. 메일이 안 오면 관리자가 회원 목록에서 인증하기로 직접 처리할 수 있다.
- **주요 파일**: `backend/utils/mail.js`, `backend/controllers/authController.js`, `backend/controllers/adminController.js`, `root-render/admin/comments/comment-management.js`
- **관련 RDMD**: `RDMD/backend/03-auth/08-signup-gmail-and-admin-verify-record.md`

[▲ 목차로](#목차)

---

<a id="a43060c"></a>

### 237. 2026-09-04 — `a43060c`

- **hash (short)**: `a43060c`
- **hash (full)**: `a43060c010311f726b6e80b45cac3f3598fb32bf`
- **author**: nomura
- **message**: feat(admin): 회원 목록에 가입일 표시
- **git**: `git show a43060c`
- **범위**: frontend / admin
- **요약**: 관리자 등록 사용자 표에 가입일(createdAt) 열을 넣었다. API는 원래 내려주고 있었고, 화면에만 없었다.
- **주요 파일**: `root-render/admin/comments/comment-management.html`, `root-render/admin/comments/comment-management.js`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="5a20c8d"></a>

### 238. 2026-09-04 — `5a20c8d`

- **hash (short)**: `5a20c8d`
- **hash (full)**: `5a20c8df09dbf1c7f7c1f97e886a4937cd94d92c`
- **author**: nomura
- **message**: fix(admin): 회원 인증하기 요청과 저장 수정
- **git**: `git show 5a20c8d`
- **범위**: backend / admin
- **요약**: 인증하기를 POST+JSON 본문으로 보내고, isVerified는 $set, 토큰은 $unset으로 저장한다. POST/PUT/PATCH 모두 받는다.
- **주요 파일**: `backend/controllers/adminController.js`, `backend/routes/adminRoutes.js`, `root-render/admin/comments/comment-management.js`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="e5e84f7"></a>

### 239. 2026-09-04 — `e5e84f7`

- **hash (short)**: `e5e84f7`
- **hash (full)**: `e5e84f725a63c3c7b5d3880dcd855f8a111bd208`
- **author**: nomura
- **message**: fix(server): API 우선 등록 및 파비콘·확장 콘솔 정리
- **git**: `git show e5e84f7`
- **범위**: backend
- **요약**: /api 라우트를 정적 파일보다 앞에 붙였다. 파비콘은 로고를 여러 경로에서 찾고 없으면 500을 내지 않는다. /api/ext는 확장이 치는 주소라 204로 무시한다.
- **주요 파일**: `backend/server.js`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="3369978"></a>

### 240. 2026-09-04 — `3369978`

- **hash (short)**: `3369978`
- **hash (full)**: `3369978488524fa6b56d907316cc37211f1fe42c`
- **author**: nomura
- **message**: chore(backend): server.js 설명 주석 복원
- **git**: `git show 3369978`
- **범위**: backend
- **요약**: API 우선 등록으로 고치면서 빠졌던 server.js 설명 주석을 되돌렸다. 바뀐 동작(파비콘 후보, /api/ext, JSON 404)만 주석 문구에 반영했다.
- **주요 파일**: `backend/server.js`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="09dfe6c"></a>

### 241. 2026-09-04 — `09dfe6c`

- **hash (short)**: `09dfe6c`
- **hash (full)**: `09dfe6cb9d83ae7ca8b046d6be64e1d4e09cb9b0`
- **author**: nomura
- **message**: docs: 기존 주석 삭제 금지 인수인계
- **git**: `git show 09dfe6c`
- **범위**: docs / agents
- **요약**: 기존 주석은 삭제하지 않고 문구만 고치도록 `.agents` 정본과 Grok·Claude·Codex 팩, team, RDMD 가이드에 인수인계했다. 사람이 “지워”라고 하기 전까지 AI는 주석을 지우지 않는다.
- **주요 파일**: `.agents/common-rules.md`, `AGENTS.md`, `CLAUDE.md`, `.groks/`, `.claude/`, `.codex/`, `team/`
- **관련 RDMD**: `RDMD/guides/coding-conventions.md`

[▲ 목차로](#목차)

---

<a id="fd1bf0d"></a>

### 242. 2026-09-04 — `fd1bf0d`

- **hash (short)**: `fd1bf0d`
- **hash (full)**: `fd1bf0dbcb6c504544a8ae5260c7755563c667b6`
- **author**: nomura
- **message**: chore(common): 사이트 버전을 0.4.3으로 변경
- **git**: `git show fd1bf0d`
- **범위**: frontend / render-only / docs
- **요약**: root-render 푸터의 site version 표기를 0.4.2 → 0.4.3으로 올리고, CLAUDE.md·AGENTS.md·RDMD/features/overview.md·react-rewrite.md·team/README.md의 현재 버전 표기도 함께 맞췄다. root-cloudflare/footer.html은 이번 세션 작업 범위(render.com만)에서 제외되어 0.4.2로 그대로 남아있다 — 필요 시 별도로 맞춰야 함.
- **주요 파일**: `root-render/footer.html`, `CLAUDE.md`, `AGENTS.md`, `RDMD/features/overview.md`, `RDMD/features/react-rewrite.md`, `team/README.md`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="e2a3af0"></a>

### 243. 2026-09-04 — `e2a3af0`

- **hash (short)**: `e2a3af0`
- **hash (full)**: `e2a3af0f085389ba6e536e419feac82eac1651a6`
- **author**: nomura
- **message**: chore(assets): tier-media 안에 tier-image 서브폴더로 이미지 재정리
- **git**: `git show e2a3af0`
- **범위**: frontend / render-only / assets
- **요약**: `root-render/tier-media/` 바로 아래 있던 이미지·gif 358개를 `root-render/tier-media/tier-image/`로 한 단계 더 넣었다(내용 변경 없음, git rename으로 추적됨). tier-media를 이미지 전용이 아니라 영상 등 다른 미디어 종류도 함께 담을 상위 폴더로 쓰기 위한 순수 리네임 커밋 — 경로를 참조하는 코드 쪽 수정은 다음 커밋(244번)에서 진행.
- **주요 파일**: `root-render/tier-media/tier-image/**` (구 `root-render/tier-media/**`)
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="4e083b0"></a>

### 244. 2026-09-04 — `4e083b0`

- **hash (short)**: `4e083b0`
- **hash (full)**: `4e083b09094c88195d6a8d40fc6ca9073ab935c1`
- **author**: nomura
- **message**: refactor(frontend): 이미지 경로를 tier-media/tier-image 기준으로 갱신
- **git**: `git show 4e083b0`
- **범위**: frontend / render-only
- **요약**: 243번 커밋으로 한 단계 더 들어간 폴더에 맞춰 root-render의 모든 html·js·manifest·README 내 "tier-media/" 리터럴 경로를 "tier-media/tier-image/"로 일괄 갱신했다. 폴더 구조가 두 번 바뀌었으므로(tier-image → tier-media → tier-media/tier-image), DB에 저장된 커스텀 메이커 게시글 이미지 경로를 화면에 표시하기 직전 변환하는 4개 함수(custom-maker.js의 resolveMakerPreviewPath, custom-maker_post.js·post_detail.js의 resolveAssetPath, my-page.js의 myPageResolveAsset)가 세 시점의 옛 접두사를 전부 인식해 최신 경로로 보정하도록 정규식을 확장했다. DB 마이그레이션은 여전히 불필요.
- **주요 파일**: `root-render/index.html`, `root-render/header.html`, `root-render/common.js`, `root-render/sw.js`, `root-render/pwa-register.js`, `root-render/manifest.webmanifest`, `root-render/tier-class/tier1.html`~`tier9.html`, `root-render/custom-maker/*`, `root-render/custom-maker/custom-maker_post/*`, `root-render/my-page/my-page.js`, `root-render/user_login/*.html`, `root-render/admin/admin-login.html`, `root-render/Contact_us/contact_us.html`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="7e2e1ea"></a>

### 245. 2026-09-04 — `7e2e1ea`

- **hash (short)**: `7e2e1ea`
- **hash (full)**: `7e2e1ea7e3930d782818bb74d895e7f526b2a5c9`
- **author**: nomura
- **message**: fix(backend): tier-media/tier-image 3단계 폴더 이력 자동 분기
- **git**: `git show 7e2e1ea`
- **범위**: backend
- **요약**: `utils/tierMediaDir.js`의 getTierMediaDir()가 root-render일 때 반환하는 접두사를 'tier-media'에서 'tier-media/tier-image'로 바꾸고(root-cloudflare는 여전히 'tier-image' 그대로), resolveTierMediaPath()가 세 가지 옛 접두사(tier-image/, tier-media/, tier-media/tier-image/) 중 가장 긴 것부터 먼저 매치해서 제거한 뒤 현재 접두사를 다시 붙이도록 정규식을 확장했다. 이 함수를 쓰는 luckDrawController.js(뽑기 결과 imagePath)와 server.js(파비콘 라우트)는 코드 변경 없이 그대로 정상 동작. luckPool.js의 하드코딩된 경로 문자열도 tier-media/tier-image로 갱신. STATIC_ROOT=root-render로 로컬 실행해 파비콘·새 경로 이미지 200, 옛 평평한 tier-media/logo.webp 경로는 404임을 직접 확인함.
- **주요 파일**: `backend/utils/tierMediaDir.js`, `backend/data/luckPool.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="ac8e778"></a>

### 246. 2026-09-05 — `ac8e778`

- **hash (short)**: `ac8e778`
- **hash (full)**: `ac8e7787487e5f37a2d240f1039092a1b4ea70ba`
- **author**: nomura
- **message**: feat(theme): 사이트 전체 초기 로딩 화면(네온 링) 신규 파일
- **git**: `git show ac8e778`
- **범위**: frontend / render-only
- **요약**: Uiverse.io(SelfMadeSystem)의 로더 기법(SVG stroke-dasharray/dashoffset로 "계속 스스로 그려지는" 네온 대시 선, 원본: https://uiverse.io/SelfMadeSystem/orange-crab-82, GitHub 미러 uiverse-io/galaxy에서 원본 코드를 직접 확인)을 그대로 가져와 사이트 로고 원형 테두리에 적용한 로딩 오버레이를 신규 파일 2개(loading-screen.css/js)로 만들었다. 로고는 3.6초 주기로 은은하게 브리딩(breathe)하고, 링은 색을 로고의 붉은 눈동자 톤(#e11d48)으로 맞췄다. 처음엔 숨김 기준을 window의 'load'(모든 이미지 로드 완료)로 뒀다가 캐릭터 이미지가 수십 장인 tier-class 페이지에서 페이지 전환이 심하게 느려지는 문제가 있어, "헤더/푸터가 자리 잡은 시점" 기준으로 바꾸고(다음 커밋) 페이드 트랜지션도 0.5s→0.15s, 최소 노출 200ms→0으로 줄였다 — 최종적으로 이미 이 상태로 커밋.
- **주요 파일**: `root-render/loading-screen.css`(신규), `root-render/loading-screen.js`(신규)
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="1a6ec54"></a>

### 247. 2026-09-05 — `1a6ec54`

- **hash (short)**: `1a6ec54`
- **hash (full)**: `1a6ec543acec82fb379e63d9047b65b5ea7543cf`
- **author**: nomura
- **message**: feat(common): 헤더/푸터 삽입 완료 시 로딩 화면 숨김 신호 연동
- **git**: `git show 1a6ec54`
- **범위**: frontend / render-only / common
- **요약**: common.js의 loadCommon()/fallbackLoadHeaderFooter()가 header.html/footer.html 삽입과 관련 초기화(프로필·알림·후원 버튼 등)를 다 끝낸 직후 `window.hideSiteLoadingScreen()`을 호출하도록 연결했다. 이렇게 하면 로딩 화면이 "페이지를 실제로 쓸 수 있는 시점"에 맞춰 사라지고, 그 아래 캐릭터 이미지 수십 장이 다 받아지는 것은 기다리지 않는다.
- **주요 파일**: `root-render/common.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="d4051c0"></a>

### 248. 2026-09-05 — `d4051c0`

- **hash (short)**: `d4051c0`
- **hash (full)**: `d4051c08d367128241e3c9895d6a8b47f4dd1765`
- **author**: nomura
- **message**: feat(frontend): 전 페이지에 로딩 화면 마크업·스크립트 삽입
- **git**: `git show d4051c0`
- **범위**: frontend / render-only
- **요약**: root-render의 실제 페이지 29개 전부의 <head>에 loading-screen.css 링크·loading-screen.js 스크립트를, <body> 맨 앞에 오버레이 마크업(네온 링 SVG + 로고 이미지)을 삽입했다. common.js가 없는 로그인류 5개 페이지는 DOMContentLoaded 시점에 바로 숨겨지도록 loading-screen.js가 자체적으로 처리.
- **주요 파일**: `root-render/index.html`, `root-render/tier-class/tier1.html`~`tier9.html`, `root-render/custom-maker/*`, `root-render/admin/*`, `root-render/user_login/*`, `root-render/notice/*`, `root-render/luck-draw/luck-draw.html`, `root-render/my-page/my-page.html`, `root-render/notifications/notifications.html`, `root-render/Contact_us/contact_us.html`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="a60185a"></a>

### 249. 2026-09-05 — `a60185a`

- **hash (short)**: `a60185a`
- **hash (full)**: `a60185adb21f7a6380d43b9e725172f26a06c6d7`
- **author**: nomura
- **message**: chore(assets): tier-media 안에 tier-video 폴더 추가
- **git**: `git show a60185a`
- **범위**: frontend / render-only / assets
- **요약**: `root-render/tier-media/`가 이미지 전용(tier-image/)뿐 아니라 영상도 담을 수 있는 상위 폴더라는 애초 의도에 맞춰, 앞으로 영상 파일을 넣을 `tier-media/tier-video/` 폴더를 미리 만들어 뒀다. Git은 빈 폴더를 추적하지 않으므로 커밋에 잡히도록 `.gitkeep` 빈 파일을 넣었다 — 실제 영상 파일이 들어가면 이 파일은 지워도 된다.
- **주요 파일**: `root-render/tier-media/tier-video/.gitkeep`(신규)
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="4616abe"></a>

### 250. 2026-09-05 — `4616abe`

- **hash (short)**: `4616abe`
- **hash (full)**: `4616abeb69fde945ba73e57527c43de450aafdd5`
- **author**: nomura
- **message**: refactor(react): root-cloudflare 바닐라 프론트 제거 및 Vite+React 스캐폴드
- **git**: `git show 4616abe`
- **범위**: frontend / react / root-cloudflare
- **요약**: 창시자 지시(2026-09-05)로 `root-cloudflare/` 의 바닐라 프론트(common.js·header/footer·tier-class·notice·custom-maker·user_login·admin·luck-draw·my-page·notifications·Contact_us·tier-image·sw/pwa)를 전부 제거하고 Vite+React 18+React Router 6 앵을 스캐폴드했다. `package.json`/`vite.config.js`(/api → :5000 프록시)/`index.html`(테마 FOUC 방지 인라인)/`.gitignore` 추가. 바닐라 CSS 는 `src/styles/` 로, 캐릭터·로고·PWA 이미지는 `public/tier-media/tier-image/` 로 그대로 복사. `scripts/extract-tiers.mjs` 가 `root-render/tier-class/tier1~9.html` 을 파싱해 `src/data/tiers.json`(30행·343카드, 원본과 일치 검증)을 생성. 바닐라 정본은 `root-render/` 에 그대로 있다.
- **주요 파일**: `root-cloudflare/package.json`, `vite.config.js`, `index.html`, `.gitignore`, `scripts/extract-tiers.mjs`, `src/data/tiers.json`, `src/styles/**`, `public/manifest.webmanifest`, `public/tier-media/**`
- **관련 RDMD**: [../frontend/12-react/01-react-phase1-3-record.md](../frontend/12-react/01-react-phase1-3-record.md)

[▲ 목차로](#목차)

---

<a id="ab3e5c6"></a>

### 251. 2026-09-05 — `ab3e5c6`

- **hash (short)**: `ab3e5c6`
- **hash (full)**: `ab3e5c60d79506df9186b692536ebc98de41a445`
- **author**: nomura
- **message**: feat(react): API 클라이언트·인증 컨텍스트·테마·경로 유틸
- **git**: `git show ab3e5c6`
- **범위**: frontend / react / lib
- **요약**: 바닐라 common.js 의 핵심 규칙을 모듈로 이식. `api.js`(getApiBase: 개발포트→localhost:5000 / 동일오리진→'' / GH Pages→GITHUB_STATIC, getAuthHeaders·getAdminAuthHeaders, apiRequest 래퍼), `paths.js`(tierImageUrl 이미지 접두사 정그화, legacyToRoute 바닐라 URL→라우트), `theme.js`(useTheme 훅, hbtTheme 수동/자동 07~22시), `notifications.js`(딥링크·sessionStorage 페이로드 동일), `noticeFormat.js`(공지 마크다운 렌더러·날짜 포맷), `noticeApi.js`(캠시 포함 fetch). `AuthContext` 는 바닐라와 같은 localStorage 키를 읽어 로그인 상태를 공유하고 로그아웃·프로필 사진 변경을 제공.
- **주요 파일**: `root-cloudflare/src/lib/api.js`, `paths.js`, `theme.js`, `notifications.js`, `noticeFormat.js`, `noticeApi.js`, `src/context/AuthContext.jsx`
- **관련 RDMD**: [../frontend/12-react/01-react-phase1-3-record.md](../frontend/12-react/01-react-phase1-3-record.md)

[▲ 목차로](#목차)

---

<a id="eb35006"></a>

### 252. 2026-09-05 — `eb35006`

- **hash (short)**: `eb35006`
- **hash (full)**: `eb3500689d1d7ec82e5bf908f8dcdf118872c24a`
- **author**: nomura
- **message**: feat(react): 레이아웃 — 헤더/푸터/알림벨/프로필 드롭다운/로딩 화면
- **git**: `git show eb35006`
- **범위**: frontend / react / layout
- **요약**: header.html·footer.html·common.js 의 헤더 로직을 컴포넌트로 이식. `Header`(데스크탑 드롭다운 3개 + 모바일 사이드 아코디언, 알림·프로필 패널 상호배타를 단일 panel state 로), `ThemeToggle`, `SponsorButton`, `NotificationBell`(60초 배지 폴링·50건 목록·읽음 PATCH·설정 모달·기록 삭제), `UserProfileMenu`(관리자만 🛠 관리하기 추가), `Footer`(site version 0.5.0), `LoadingScreen`, `Layout`(라우트 이동 시 스크롤 상단). 마크업 클래스명을 바닐라와 동일하게 유지해 기존 CSS 그대로 동작.
- **주요 파일**: `root-cloudflare/src/components/Header.jsx`, `Footer.jsx`, `ThemeToggle.jsx`, `SponsorButton.jsx`, `NotificationBell.jsx`, `UserProfileMenu.jsx`, `LoadingScreen.jsx`, `Layout.jsx`
- **관련 RDMD**: [../frontend/12-react/01-react-phase1-3-record.md](../frontend/12-react/01-react-phase1-3-record.md)

[▲ 목차로](#목차)

---

<a id="62fdf77"></a>

### 253. 2026-09-05 — `62fdf77`

- **hash (short)**: `62fdf77`
- **hash (full)**: `62fdf77f13d8858c4192157c1e1961d5c14034b4`
- **author**: nomura
- **message**: feat(react): 공개 페이지 — 홈·공식 티어 1~9·공지 + 옴 URL 리다이렉트
- **git**: `git show 62fdf77`
- **범위**: frontend / react / pages
- **요약**: `Home`(소개·퀵카드 스크롤·공지/새소식 2건·메이커 미리보기·`HomeLuckWidget` 행운 뽑기 위젯·티어 카드 9개), `TierPage`(tiers.json 렌더, tierN.css 는 ?inline 로 마운트 중에만 <style> 주입, 이전/다음 네비·윤광 data-tier), `NoticeHome`/`NoticeList`/`NoticeDetail`(카테고리 뒤 버전·개수 문구·마크다운·유튜브 원문 토글·selectedNoticeId 폴백), `NoticeListItem`(home/full/default 3 레이아웃), `PendingPage`(4단계~ 자리표시), `LegacyRedirect`(*.html → 새 라우트). `App.jsx` 라우트·`main.jsx` 전역 CSS 순서. `:5000` 에서 홈/티어/공지/리다이렉트/404/로그인 헤더 수동 검증.
- **주요 파일**: `root-cloudflare/src/App.jsx`, `main.jsx`, `src/pages/Home.jsx`, `TierPage.jsx`, `NoticeHome.jsx`, `NoticeList.jsx`, `NoticeDetail.jsx`, `PendingPage.jsx`, `LegacyRedirect.jsx`, `src/components/NoticeListItem.jsx`, `HomeLuckWidget.jsx`
- **관련 RDMD**: [../frontend/12-react/01-react-phase1-3-record.md](../frontend/12-react/01-react-phase1-3-record.md)

[▲ 목차로](#목차)

---

<a id="8f32cc2"></a>

### 254. 2026-09-05 — `8f32cc2`

- **hash (short)**: `8f32cc2`
- **hash (full)**: `8f32cc2066c7e25f73e4b6c1c8024e155375a33b`
- **author**: nomura
- **message**: feat(backend): React dist 기본 서빙 및 SPA 폴백
- **git**: `git show 8f32cc2`
- **범위**: backend / static
- **요약**: `resolveStaticRoot()` 기본값을 `root-cloudflare/dist`(index.html 있을 때)로 바꾸고, dist 가 없으면 예전처럼 폴더 자체로 폴백. `RENDER=true`/`STATIC_ROOT` 분기는 그대로라 Render 배포 동작은 변함 없다. SPA 루트(`isSpaRoot`: dist/index.html 있고 header.html 없음)에서는 확장자 없는 경로와 `.html` 요청을 index.html 로 폴백해 클라이언트 라우터가 처리. favicon 후보에 `tier-media/tier-image/logo.webp`·`root-cloudflare/public/...` 추가. 기존 주석은 문구만 갱신.
- **주요 파일**: `backend/server.js`
- **관련 RDMD**: [../frontend/12-react/01-react-phase1-3-record.md](../frontend/12-react/01-react-phase1-3-record.md)

[▲ 목차로](#목차)

---

<a id="ead20ee"></a>

### 255. 2026-09-05 — `ead20ee`

- **hash (short)**: `ead20ee`
- **hash (full)**: `ead20eebc2aa6023505da0113f9d54dbd465d37f`
- **author**: nomura
- **message**: docs(react): README·react-rewrite 현황·스킬·RDMD 기록 갱신
- **git**: `git show ead20ee`
- **범위**: docs / agents
- **요약**: `root-cloudflare/README.md` 를 React 앵 실행·구조·이식 현황·규칙로 전면 개편. `RDMD/features/react-rewrite.md` 를 "기획만" → "1~3단계 완료, 4단계~ 지시 대기" 로 갱신. `.agents`/`.claude` react-rewrite 스킬, `CLAUDE.md`, `AGENTS.md` 상태 문구 동기화. 상세 작업 기록 `RDMD/frontend/12-react/01-react-phase1-3-record.md` 신규 + frontend README 인덱스.
- **주요 파일**: `root-cloudflare/README.md`, `RDMD/features/react-rewrite.md`, `RDMD/frontend/12-react/01-react-phase1-3-record.md`, `RDMD/frontend/README.md`, `.agents/react-rewrite/skill.md`, `.claude/skills/react-rewrite/SKILL.md`, `CLAUDE.md`, `AGENTS.md`
- **관련 RDMD**: [../features/react-rewrite.md](../features/react-rewrite.md)

[▲ 목차로](#목차)

---

<a id="085f457"></a>

### 256. 2026-09-05 — `085f457`

- **hash (short)**: `085f457`
- **hash (full)**: `085f457a2755bd76232d2ec1c2faba6821928caf`
- **author**: nomura
- **message**: refactor(react): 티어별 CSS 9개를 변수 기반 tier-board.css 하나로 통합
- **git**: `git show 085f457`
- **범위**: frontend / react / tier-class
- **요약**: 바닐라는 등급마다 `tierN.css` 를 따로 두고 페이지를 통째로 갈아끼웠다. 한 페이지에서 등급만 바꾸려면 그 방식이 쓰이지 않아, 등급별로 다른 값(배경·테두리·라벨·카드·구분선 색)을 전부 CSS 변수로 뽑아 `.tier-scope[data-tier="N"]` 블록 **한 곳**에 모았다. 변수를 래퍼에 얹어 보드와 navbar 활성 탭이 같은 색을 공유하게 했고(색 정의 이원화 방지), 1등급 보석 연출은 선택자에 등급을 고정해 전환 시 잔상이 남지 않는다. 변수가 없는 등급이 들어와도 기본값(흑백)으로 그려져 깨지지 않는다. 또 `tiers.json` 에서 등급·세부등급·캐릭터 풀을 파생시키는 `data/tiers.js` 를 두어, 이벤트로 구성이 바뀜도 티어표와 커스텀 메이커가 한 번에 따라오게 했다.
- **주요 파일**: `root-cloudflare/src/styles/tier-board.css`(신규), `root-cloudflare/src/data/tiers.js`(신규), `root-cloudflare/src/styles/tier/tier1~9.css`·`tier-responsive.css`(삭제)
- **관련 RDMD**: [../frontend/12-react/02-react-tier-maker-luck-record.md](../frontend/12-react/02-react-tier-maker-luck-record.md)

[▲ 목차로](#목차)

---

<a id="9178968"></a>

### 257. 2026-09-05 — `9178968`

- **hash (short)**: `9178968`
- **hash (full)**: `9178968f5182445ad063053467cfe4e24045f24d`
- **author**: nomura
- **message**: feat(react): 공식 티어표를 한 페이지 + 내부 navbar 로 전환
- **git**: `git show 9178968`
- **범위**: frontend / react / tier-class
- **요약**: `TierPage` 하나가 1~9등급을 전부 담당한다. 상단 navbar(1~9 + ← →, ←→ 키)를 누르면 `navigate(replace)` 로 URL 만 바뀌고 컴포넌트는 유지되어 리마운트 없이 표만 교체된다(뒤로가기 기록도 안 쌓임). `/tier` 로 들어오면 첫 등급으로 보내고, 범위 밖 번호도 안전하게 처리한다.
- **주요 파일**: `root-cloudflare/src/pages/TierPage.jsx`, `root-cloudflare/src/App.jsx`
- **관련 RDMD**: [../frontend/12-react/02-react-tier-maker-luck-record.md](../frontend/12-react/02-react-tier-maker-luck-record.md)

[▲ 목차로](#목차)

---

<a id="53dd8cf"></a>

### 258. 2026-09-05 — `53dd8cf`

- **hash (short)**: `53dd8cf`
- **hash (full)**: `53dd8cf33b6b21f6ddf9163150ea10f65035ce43`
- **author**: nomura
- **message**: feat(react): 커스텀 메이커 React 내부 구현
- **git**: `git show 53dd8cf`
- **범위**: frontend / react / custom-maker
- **요약**: 바닐라를 불러오는 게 아니라 React 로 직접 구현했다. 캐릭터 풀은 tier-class HTML 을 fetch·파싱하던 방식 대신 `tiers.js` 에서 즉시 파생(요청 0회, 340명)하고 세부등급도 하드코딩 없이 데이터에서 얻는다(바닐라 메이커에 빠져 있던 5등급 정급이 자동으로 나타남). PC 드래그(카드 앞 삽입·풀로 회수)와 모바일 탭 배치, 초기화, PNG·PDF·JSON 저장, 게시판 업로드(제목·내용·썸네일 압축) 모두 포함. PNG/PDF 는 화면 등급을 9번 바꾸지 않고 화면 밖 export 컨테이너에 전 등급을 한 번에 렌더해 순서대로 캡처하므로 편집 화면이 흔들리지 않는다. 저장 형식(`"<0-based 등급>_<세부등급>"`)과 localStorage 키는 게시판 DB 호환을 위해 그대로 유지. html2canvas/jsPDF 는 다운로드를 누를 때만 CDN 에서 1회 로드한다.
- **주요 파일**: `root-cloudflare/src/pages/CustomMaker.jsx`, `root-cloudflare/src/lib/makerState.js`, `root-cloudflare/src/lib/loadScript.js`, `root-cloudflare/src/styles/custom-maker.css`
- **관련 RDMD**: [../frontend/12-react/02-react-tier-maker-luck-record.md](../frontend/12-react/02-react-tier-maker-luck-record.md)

[▲ 목차로](#목차)

---

<a id="b7316b9"></a>

### 259. 2026-09-05 — `b7316b9`

- **hash (short)**: `b7316b9`
- **hash (full)**: `b7316b94bb68db169ce06deef363e5db3d35f42c`
- **author**: nomura
- **message**: feat(react): 행운 뽑기 React 내부 구현
- **git**: `git show b7316b9`
- **범위**: frontend / react / luck-draw
- **요약**: 확률·포인트표(서버 값), 10초 서스펜스 연출(릴 90ms 순환 + 진행 바), 결과 카드(포인트 배지·티어표 링크), 회원 남은 횟수·쿨다운 카운트다운, 게스트 24시간 안내·결과 복원, 최근 이력을 구현했다. 판정은 전부 서버가 하고 프론트는 표시만 한다. 진행 바는 `drawing` 이 true 가 된 뒤에야 DOM 이 생기므로 effect 에서 폭을 주도록 해 애니메이션이 생략되던 문제를 잡았다. 게스트 상태는 홈 미니 위젯과 같은 키를 공유한다.
- **주요 파일**: `root-cloudflare/src/pages/LuckDraw.jsx`, `root-cloudflare/src/styles/luck-draw.css`, `root-cloudflare/src/App.jsx`
- **관련 RDMD**: [../frontend/12-react/02-react-tier-maker-luck-record.md](../frontend/12-react/02-react-tier-maker-luck-record.md)

[▲ 목차로](#목차)

---

<a id="6cf73ae"></a>

### 260. 2026-09-05 — `6cf73ae`

- **hash (short)**: `6cf73ae`
- **hash (full)**: `6cf73ae28f67450cc8fe6817077bc59e4cf49bb8`
- **author**: nomura
- **message**: docs(react): 티어표·메이커·뽑기 이식 문서·스킬 갱신
- **git**: `git show 6cf73ae`
- **범위**: docs / agents
- **요약**: `root-cloudflare/README.md` 에 이식 현황·단일 페이지 티어표 구조·규칙을 반영하고, `react-rewrite.md` 현황표에 커스텀 메이커·행운 뽑기 완료를 추가했다. `.agents`/`.claude` 스킬에는 "등급별 색·세부등급을 흔리지 말 것(변수 블록·tiers.js 한 곳 유지)" 규칙을 명시. 상세 기록은 `12-react/02-react-tier-maker-luck-record.md` 신규.
- **주요 파일**: `root-cloudflare/README.md`, `RDMD/features/react-rewrite.md`, `RDMD/frontend/12-react/02-react-tier-maker-luck-record.md`, `RDMD/frontend/README.md`, `.agents/react-rewrite/skill.md`, `.claude/skills/react-rewrite/SKILL.md`
- **관련 RDMD**: [../features/react-rewrite.md](../features/react-rewrite.md)

[▲ 목차로](#목차)

---

<a id="35b0fe6"></a>

### 261. 2026-09-05 — `35b0fe6`

- **hash (short)**: `35b0fe6`
- **hash (full)**: `35b0fe68c8730c2aa2c56f17c75c0e6e12e1d999`
- **author**: nomura
- **message**: chore(common): 사이트 버전을 0.4.4로 변경
- **git**: `git show 35b0fe6`
- **범위**: frontend / render-only / docs
- **요약**: root-render 푸터의 site version 표기를 0.4.3 → 0.4.4로 올리고, CLAUDE.md·AGENTS.md·RDMD/features/overview.md·react-rewrite.md·team/README.md의 현재 버전 표기도 함께 맞췄다. root-cloudflare/footer.html(React 정식 버전)은 이번 세션 작업 범위(render.com만) 밖이라 별도 확인 필요.
- **주요 파일**: `root-render/footer.html`, `CLAUDE.md`, `AGENTS.md`, `RDMD/features/overview.md`, `RDMD/features/react-rewrite.md`, `team/README.md`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="924dd53"></a>

### 262. 2026-09-07 — `924dd53`

- **hash (short)**: `924dd53`
- **hash (full)**: `924dd53f599754b33bbd9267d869068db41d7805`
- **author**: nomura
- **message**: chore(common): 사이트 버전을 0.4.5로 변경
- **git**: `git show 924dd53`
- **범위**: frontend / render-only / docs
- **요약**: root-render 푸터의 site version 표기를 0.4.4 → 0.4.5로 올리고, CLAUDE.md·AGENTS.md·RDMD/features/overview.md·react-rewrite.md·team/README.md의 현재 버전 표기도 함께 맞췄다. 이번 버전은 라이트/다크 모드, 초기 로딩 화면, 홈 화면 퀵 카드 아이콘·호버 애니메이션 반영분을 포함한다. root-cloudflare/footer.html(React 정식 버전)은 이번 세션 작업 범위(render.com만) 밖이라 별도 확인 필요.
- **주요 파일**: `root-render/footer.html`, `CLAUDE.md`, `AGENTS.md`, `RDMD/features/overview.md`, `RDMD/features/react-rewrite.md`, `team/README.md`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="28c7cfb"></a>

### 263. 2026-09-07 — `28c7cfb`

- **hash (short)**: `28c7cfb`
- **hash (full)**: `28c7cfbef73d509b36e30fd97fd19b2f7466efaa`
- **author**: nomura
- **message**: feat(home): 퀵카드 하위 메뉴 hover 시 전용 아이콘 교체 애니메이션
- **git**: `git show 28c7cfb`
- **범위**: frontend / render-only / common
- **요약**: 홈 화면 퀵 카드(티어표/커스텀 메이커/행운 뽑기) 아이콘 배지에 하위 메뉴 hover 반응을 추가했다. 티어표 카드는 1~9티어 링크마다 logo2-1~9.png로 아이콘이 바뀌고, 커스텀 메이커·행운 뽑기 카드도 새로 받은 전용 아이콘(logo-create.png=제작하기, logo-board.png=게시판, logo-Daily-Tier.png=오늘의 행운 티어)으로 바뀐다. 배경 이미지는 트랜지션이 안 걸려서 별도 ::after 오버레이 레이어를 opacity/scale/rotate로 튕기듯(cubic-bezier) 나타나게 했고, 전용 아이콘이 없는 "준비 중" 링크(이벤트/랜덤 뽑기)는 배지가 통통 튀는 공용 바운스 반응만 탄다. 자바스크립트 없이 CSS :has()만으로 처리.
- **주요 파일**: `root-render/common.css`, `root-render/index.html`, `root-render/tier-media/tier-image/logo-create.png`(신규), `root-render/tier-media/tier-image/logo-board.png`(신규), `root-render/tier-media/tier-image/logo-Daily-Tier.png`(신규)
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="25c4f34"></a>

### 264. 2026-09-07 — `25c4f34`

- **hash (short)**: `25c4f34`
- **hash (full)**: `25c4f34fc9ccad37888e3a57835db653d89ad579`
- **author**: nomura
- **message**: fix(auth): 미인증 계정 재가입 시 이메일 영구 차단 문제 수정
- **git**: `git show 25c4f34`
- **범위**: backend / auth
- **요약**: 회원가입 시 이메일 중복 체크가 인증 완료 여부와 무관하게 무조건 막아서, 인증 메일 발송 실패(Brevo/Resend/Gmail 문제)로 인증을 못 끝낸 계정의 이메일이 영구히 재가입 불가능해지는 문제가 있었다. 실제 DB에서 이 상태로 막힌 계정(limjinheng0210@gmail.com)을 확인 후 수정: 기존 계정이 미인증 상태면 지우고 새로 가입시키고, 인증 완료된 계정은 그대로 막는다. 별도 테스트 서버로 두 시나리오(미인증 재가입 성공/인증완료 재가입 차단) 모두 검증함.
- **주요 파일**: `backend/controllers/authController.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="1c7f473"></a>

### 265. 2026-09-10 — `1c7f473`

- **hash (short)**: `1c7f473`
- **hash (full)**: `1c7f473cb78d23839b6aa1ad3aecf44628900213`
- **author**: nomura
- **message**: fix(auth): 가입 인증 메일도 Brevo→Resend→Gmail 표준 순서를 기본으로 사용
- **git**: `git show 1c7f473`
- **범위**: backend / auth / mail
- **요약**: `shouldSkipApiForSignupMail()` 의 기본값을 "Gmail 설정되어 있으면 무조건 Gmail 먼저"에서 "기본은 건너똔지 않음"으로 바꿔, 가입 인증 메일도 다른 메일(비번찾기 등)과 같은 `sendAppMail` 표준 순서(Brevo→Resend→Gmail)를 탄다. Render는 SMTP 아웃바운드 포트 자체를 막아 Gmail이 항상 실패하므로, 예전처럼 가입 메일만 Gmail을 먼저 시도하고 실패한 뒤에야 Brevo/Resend로 폴백하던 낭비 구조를 없았다. `SIGNUP_MAIL_SKIP_API=true` 로 명시했을 때만 예전처럼 Gmail을 먼저 시도하고 실패 시 표준 체인으로 폴백한다. `sendAppMail()` 자체는 이미 설정된 모든 방식을 우선순위대로 다 시도하고(하나 실패해도 다음 방식으로 계속), 전부 실패 시 각 provider의 실패 사유를 모두 이어붙여 에러 메시지로 내려준다(단일 장애점 방지).
- **주요 파일**: `backend/utils/mail.js`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="04f2599"></a>

### 266. 2026-09-10 — `04f2599`

- **hash (short)**: `04f2599`
- **hash (full)**: `04f2599ccfd37159f31e8f5e6125bb6254331bfd`
- **author**: nomura
- **message**: fix(custom-maker): PNG 다운로드 이미지에 등급 제목 표시
- **git**: `git show 04f2599`
- **범위**: frontend / render-only / custom-maker
- **요약**: 커스텀 메이커에서 PNG로 저장하면 파일 안에 몇 등급인지 표시가 없어서, 파일명(tier-1.png 등)이 바뀌거나 낱장으로 흩어지면 이미지만으로 등급을 알 수 없었다. PDF 다운로드는 이미 캡처 직전에 등급 제목(h2)을 임시로 끼워넣는 트릭이 있었는데 PNG에는 없어서 생긴 차이였다. PNG도 PDF와 동일하게 캡처 대상을 #tier-capture-area로 맞추고, 캡처 직전에 등급 제목을 임시 삽입했다가 캡처 후 제거(실패해도 finally로 항상 정리)하도록 수정했다.
- **주요 파일**: `root-render/custom-maker/custom-maker.js`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="d760691"></a>

### 267. 2026-09-10 — `d760691`

- **hash (short)**: `d760691`
- **hash (full)**: `d760691025a45813e0b1c8cabc8972278e565296`
- **author**: nomura
- **message**: fix(tier-class): 3티어에서 마피 캐릭터 제거
- **git**: `git show d760691`
- **범위**: frontend / render-only / tier-class
- **요약**: 3티어 페이지에서 "마피"(3 tier/mapi.jpg) 캐릭터 카드를 제거했다. 창시자가 IDE에서 직접 지운 변경을 확인 후 커밋.
- **주요 파일**: `root-render/tier-class/tier3.html`
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="201556c"></a>

### 268. 2026-09-10 — `201556c`

- **hash (short)**: `201556c`
- **hash (full)**: `201556c1cdd5188685aefce193d2a8e3347e8aaa`
- **author**: nomura
- **message**: chore(common): 사이트 버전을 0.4.6으로 변경
- **git**: `git show 201556c`
- **범위**: frontend / render-only / common
- **요약**: 푸터의 사이트 버전 표기를 0.4.5 → 0.4.6 으로 수동 갱신했다.
- **주요 파일**: `root-render/footer.html`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="8ef92cf"></a>

### 269. 2026-09-11 — `8ef92cf`

- **hash (short)**: `8ef92cf`
- **hash (full)**: `8ef92cf09908b6887084b394ab53fc4a6a99f443`
- **author**: nomura
- **message**: feat(tier-class): 5티어에 하야미 타이키 추가
- **git**: `git show 8ef92cf`
- **범위**: frontend / render-only / tier-class
- **요약**: 5티어 페이지의 해당 세부등급 칸에 "하야미 타이키" 캐릭터 카드를 사메즈 세이지 뒤에 추가하고, 해당 이미지 파일을 `5 tier/` 폴더에 함께 추가했다.
- **주요 파일**: `root-render/tier-class/tier5.html`, `root-render/tier-media/tier-image/5 tier/hayami taiki.jpg`(신규)
- **관련 RDMD**: _(선택)_

[▲ 목차로](#목차)

---

<a id="39218a6"></a>

### 270. 2026-09-11 — `39218a6`

- **hash (short)**: `39218a6`
- **hash (full)**: `39218a646fb721e361b3aa6559123c93296c25d9`
- **author**: nomura
- **message**: chore(common): 사이트 버전을 0.4.7로 변경
- **git**: `git show 39218a6`
- **범위**: frontend / render-only / common
- **요약**: 푸터의 사이트 버전 표기를 0.4.6 → 0.4.7 로 수동 갱신했다.
- **주요 파일**: `root-render/footer.html`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="8e777db"></a>

### 271. 2026-09-17 — `8e777db`

- **hash (short)**: `8e777db`
- **hash (full)**: `8e777dba341c65115105983eb2dc1391c8e23f17`
- **author**: nomura
- **message**: feat(custom-maker): 티어표 꾸미기와 원래 상태 복원 추가
- **git**: `git show 8e777db`
- **범위**: frontend / render-only / custom-maker / docs
- **요약**: 커스텀 티어 제작 화면에 티어표 꾸미기를 추가했다. 테두리 색·배경 이펙트를 등급별로 고를 수 있고, 원래 상태로 돌려놓기로 처음 골드 디자인을 복원한다. PNG/PDF와 게시글 상세·수정에도 같은 꾸밈이 남는다.
- **주요 파일**: `root-render/custom-maker/custom-maker.html`, `custom-maker.js`, `custom-maker.css`, `post_edit.html`, `custom-maker_post/post_detail.html`, `post_detail.js`
- **관련 RDMD**: [11-tier-decorate-record.md](../frontend/03-custom-maker/11-tier-decorate-record.md)

[▲ 목차로](#목차)

---

<a id="bdb2e6f"></a>

### 272. 2026-09-17 — `bdb2e6f`

- **hash (short)**: `bdb2e6f`
- **hash (full)**: `bdb2e6f2dfc22ba8eba8fca1f642d5207b331c62`
- **author**: nomura
- **message**: chore(common): 사이트 버전을 0.5.0으로 변경
- **git**: `git show bdb2e6f`
- **범위**: frontend / render-only / common / docs
- **요약**: 푸터 사이트 버전을 0.4.7 → 0.5.0으로 올리고, 현재 제품 표기 문서(AGENTS.md, CLAUDE.md, overview, team README, react-rewrite)도 0.5.0에 맞췄다. 이번 버전은 커스텀 티어표 꾸미기 반영분이다.
- **주요 파일**: `root-render/footer.html`, `AGENTS.md`, `CLAUDE.md`, `team/README.md`, `RDMD/features/overview.md`, `RDMD/features/react-rewrite.md`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="07fbb36"></a>

### 273. 2026-09-18 — `07fbb36`

- **hash (short)**: `07fbb36`
- **hash (full)**: `07fbb36dad2999019a5294cb6f24315268a50ad0`
- **author**: nomura
- **message**: chore(react): 동기화 스크립트 신설 및 CSS·티어데이터·이미지 최신화
- **git**: `git show 07fbb36`
- **범위**: frontend (root-cloudflare)
- **요약**: `root-render/` 바닐라를 손으로 복사하지 않고 한 명령(`npm run sync:render`)으로 다시 맞출 수 있게 스크립트를 만들었다. CSS 19개(신규 9개 포함) 재동기화, `tiers.json` 재추출(3티어 62→61명, 5티어 43→44명 등 드리프트 보정), `tier-media` 신규 이미지(하야미 타이키, 퀵카드 아이콘 3종) 반영, manifest 아이콘 경로 절대화. React 전용 스타일을 담을 `react-extra.css` 기반도 함께 추가.
- **주요 파일**: `root-cloudflare/scripts/sync-from-render.mjs`, `root-cloudflare/package.json`, `root-cloudflare/src/data/tiers.json`, `root-cloudflare/src/styles/common.css`, `root-cloudflare/src/styles/custom-maker.css`, `root-cloudflare/src/styles/react-extra.css`, `root-cloudflare/src/main.jsx`, `root-cloudflare/public/manifest.webmanifest`
- **관련 RDMD**: [12-react/03-react-parity-complete-record.md](../frontend/12-react/03-react-parity-complete-record.md)

[▲ 목차로](#목차)

---

<a id="4ae72d5"></a>

### 274. 2026-09-18 — `4ae72d5`

- **hash (short)**: `4ae72d5`
- **hash (full)**: `4ae72d585afc60e57a407e763df9ac879d92afc8`
- **author**: nomura
- **message**: fix(react): 티어 이미지 경로 이중 인코딩(%2520) 404 수정
- **git**: `git show 4ae72d5`
- **범위**: frontend (root-cloudflare)
- **요약**: `tierImageUrl()`이 이미 인코딩된 DB 경로(`1%20tier/…`)를 다시 `encodeURI()`해 `%2520`이 되며 이미지가 404 나던 문제를 수정. 디코딩 후 다시 인코딩하도록 고쳤다.
- **주요 파일**: `root-cloudflare/src/lib/paths.js`
- **관련 RDMD**: [12-react/03-react-parity-complete-record.md](../frontend/12-react/03-react-parity-complete-record.md)

[▲ 목차로](#목차)

---

<a id="f539d3f"></a>

### 275. 2026-09-18 — `f539d3f`

- **hash (short)**: `f539d3f`
- **hash (full)**: `f539d3fc328be70de1f6d5fa50ebf60387188f27`
- **author**: nomura
- **message**: feat(react): 홈 퀵카드 하위 메뉴 아이콘 반영
- **git**: `git show f539d3f`
- **범위**: frontend (root-cloudflare)
- **요약**: 바닐라 홈 화면의 퀵카드 hover 아이콘(`.quick-card-icon`)을 React `Home.jsx`에도 반영했다.
- **주요 파일**: `root-cloudflare/src/pages/Home.jsx`
- **관련 RDMD**: [12-react/03-react-parity-complete-record.md](../frontend/12-react/03-react-parity-complete-record.md)

[▲ 목차로](#목차)

---

<a id="441b4ac"></a>

### 276. 2026-09-18 — `441b4ac`

- **hash (short)**: `441b4ac`
- **hash (full)**: `441b4acdfe3fd83bdc0567be533f20dc1958ae76`
- **author**: nomura
- **message**: feat(react): 로그인·회원가입·아이디 및 비밀번호 찾기 페이지 이식
- **git**: `git show 441b4ac`
- **범위**: frontend (root-cloudflare)
- **요약**: 바닐라 `user_login/` 4개 페이지(로그인/회원가입/아이디·비밀번호 찾기/비밀번호 재설정)를 React 로 이식했다. 공용 헤더 없는 단독 화면을 위한 `AuthShell` 래퍼와 `authApi.js`를 새로 만들고, `ThemeToggle` 에 우상단 고정용 `floating` 옵션을 추가했다.
- **주요 파일**: `root-cloudflare/src/components/AuthShell.jsx`, `root-cloudflare/src/lib/authApi.js`, `root-cloudflare/src/pages/Login.jsx`, `root-cloudflare/src/pages/SignUp.jsx`, `root-cloudflare/src/pages/FindAccount.jsx`, `root-cloudflare/src/pages/ResetPassword.jsx`, `root-cloudflare/src/components/ThemeToggle.jsx`
- **관련 RDMD**: [12-react/03-react-parity-complete-record.md](../frontend/12-react/03-react-parity-complete-record.md)

[▲ 목차로](#목차)

---

<a id="30277f5"></a>

### 277. 2026-09-18 — `30277f5`

- **hash (short)**: `30277f5`
- **hash (full)**: `30277f56b5b10aae0ec31ff6a552342d9f6186bb`
- **author**: nomura
- **message**: feat(react): 커스텀 메이커 꾸미기 및 게시판(목록·상세·본인 글 수정) 이식
- **git**: `git show 30277f5`
- **범위**: frontend (root-cloudflare)
- **요약**: 커스텀 메이커에 꾸미기(테두리 색·배경 이펙트·등급별 테마)를 추가하고, 게시판 목록(`Board`)·상세(`PostDetail`, 댓글/답변/좋아요/신고)·본인 글 수정(`PostEdit`)을 이식했다. `PostEdit`은 바닐라처럼 `CustomMaker`를 `editId` 로 재사용하며, 수정 모드에서는 localStorage 에 저장하지 않는다.
- **주요 파일**: `root-cloudflare/src/lib/tierStyle.js`, `root-cloudflare/src/components/DecoratePanel.jsx`, `root-cloudflare/src/lib/makerState.js`, `root-cloudflare/src/lib/boardApi.js`, `root-cloudflare/src/components/ReportModal.jsx`, `root-cloudflare/src/pages/CustomMaker.jsx`, `root-cloudflare/src/pages/PostEdit.jsx`, `root-cloudflare/src/pages/Board.jsx`, `root-cloudflare/src/pages/PostDetail.jsx`
- **관련 RDMD**: [12-react/03-react-parity-complete-record.md](../frontend/12-react/03-react-parity-complete-record.md)

[▲ 목차로](#목차)

---

<a id="dda6bb7"></a>

### 278. 2026-09-18 — `dda6bb7`

- **hash (short)**: `dda6bb7`
- **hash (full)**: `dda6bb7aacff8a6d94294ef2d14b7e8660cbbb96`
- **author**: nomura
- **message**: feat(react): 마이페이지·알림·문의 페이지 이식
- **git**: `git show dda6bb7`
- **범위**: frontend (root-cloudflare)
- **요약**: 마이페이지(통계 5종·내 게시글·최근 뽑기), 알림 전체보기(탭 4개·정렬/읽음 필터), 문의사항(작성·답변·인용 답변·수정·삭제·신고)을 React 로 이식했다.
- **주요 파일**: `root-cloudflare/src/pages/MyPage.jsx`, `root-cloudflare/src/pages/Notifications.jsx`, `root-cloudflare/src/pages/Inquiry.jsx`
- **관련 RDMD**: [12-react/03-react-parity-complete-record.md](../frontend/12-react/03-react-parity-complete-record.md)

[▲ 목차로](#목차)

---

<a id="e0e7267"></a>

### 279. 2026-09-18 — `e0e7267`

- **hash (short)**: `e0e7267`
- **hash (full)**: `e0e726746a069a5d94a12a41028812bc74b128cf`
- **author**: nomura
- **message**: feat(react): 관리자 로그인·대시보드·문의 상세 이식
- **git**: `git show e0e7267`
- **범위**: frontend (root-cloudflare)
- **요약**: 관리자 로그인, 대시보드 4섹션(문의 관리·커스텀 메이커 신고 관리·공지 작성/수정/고정/유튜브 동기화·회원·차단 관리), 문의 상세 페이지를 이식했다. 관리자 API 호출은 `adminRequest()`(= `apiRequest(..., { admin: true })`) 하나로 통일했다.
- **주요 파일**: `root-cloudflare/src/lib/api.js`, `root-cloudflare/src/lib/adminApi.js`, `root-cloudflare/src/lib/paths.js`, `root-cloudflare/src/components/AdminPagination.jsx`, `root-cloudflare/src/components/NoticeEditor.jsx`, `root-cloudflare/src/pages/AdminLogin.jsx`, `root-cloudflare/src/pages/AdminDashboard.jsx`, `root-cloudflare/src/pages/AdminCommentDetail.jsx`
- **관련 RDMD**: [12-react/03-react-parity-complete-record.md](../frontend/12-react/03-react-parity-complete-record.md)

[▲ 목차로](#목차)

---

<a id="d65beef"></a>

### 280. 2026-09-18 — `d65beef`

- **hash (short)**: `d65beef`
- **hash (full)**: `d65beefdfffb87f009b42d2e43c0f189eafa49ae`
- **author**: nomura
- **message**: feat(react): 신규 페이지 라우트 연결
- **git**: `git show d65beef`
- **범위**: frontend (root-cloudflare)
- **요약**: 인증·게시판·마이페이지·알림·문의·관리자 등 새로 만든 페이지들을 `App.jsx` 라우트에 연결해 `PendingPage` 자리표시자를 전부 걷어냈다.
- **주요 파일**: `root-cloudflare/src/App.jsx`
- **관련 RDMD**: [12-react/03-react-parity-complete-record.md](../frontend/12-react/03-react-parity-complete-record.md)

[▲ 목차로](#목차)

---

<a id="6baf912"></a>

### 281. 2026-09-18 — `6baf912`

- **hash (short)**: `6baf912`
- **hash (full)**: `6baf912963567b533e457e19cad5a3061a4e5bac`
- **author**: nomura
- **message**: docs(react): 바닐라 기능 100% 반영 완료 문서·스킬팩 갱신
- **git**: `git show 6baf912`
- **범위**: docs
- **요약**: `root-render/` 기능이 React(`root-cloudflare/`)에 100% 반영 완료됐음을 `react-rewrite.md`·`root-cloudflare/README.md`·4개 에이전트 스킬팩(.agents/.claude/.codex/.groks)·RDMD frontend 인덱스에 반영하고, 이식 기록 문서를 새로 추가했다.
- **관련 RDMD**: [12-react/03-react-parity-complete-record.md](../frontend/12-react/03-react-parity-complete-record.md)

[▲ 목차로](#목차)

---

<a id="5a9b388"></a>

### 282. 2026-09-18 — `5a9b388`

- **hash (short)**: `5a9b388`
- **hash (full)**: `5a9b388562a1fa92ea4f5dbfe92440b6e179ed8a`
- **author**: nomura
- **message**: fix(react): 홈 퀵카드 hover 아이콘 교체가 React 라우트에서 안 되던 문제 수정
- **git**: `git show 5a9b388`
- **범위**: frontend (root-cloudflare)
- **요약**: 바닐라 `common.css`의 홈 퀵카드 hover 아이콘 교체 효과(`.quick-card:has(.sub-grid a[href$="tier1.html"]:hover)` 등)가 `a[href$="...html"]` 선택자를 쓰는데, react-router `<Link>`가 만드는 실제 href(`/tier/1`, `/custom-maker`, `/board`, `/luck-draw#daily`)는 `.html`로 끝나지 않아 하나도 매칭되지 않았다(hover해도 기본 로고만 보이고 전용 아이콘은 안 나타남). `react-extra.css`에 React 경로 기준 동일 규칙을 다시 걸어 해결했다.
- **주요 파일**: `root-cloudflare/src/styles/react-extra.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="515117f"></a>

### 283. 2026-09-19 — `515117f`

- **hash (short)**: `515117f`
- **hash (full)**: `515117f90b5dc4cf8b9054397bc6a5ab81a102a0`
- **author**: nomura
- **message**: feat(luck-draw): 행운 티어 포커 배팅 게임 추가
- **git**: `git show 515117f`
- **범위**: backend / frontend (root-cloudflare) / luck-draw
- **요약**: "오늘의 행운 티어" 뽑기로 모은 `LuckProfile.points`를 걸고 하는 포커식 배팅 게임을 추가했다. 서버(`luckPokerController.js`)가 카드(티어 1~9 × 무늬 5종) 추첨·족보 판정(탑~파이브 플러시 16종)·배수 정산을 전담하고, 프론트(`LuckPokerPanel.jsx`)는 배팅 입력과 결과 카드 표시만 담당한다. `LuckDraw.jsx`에 `#poker` 탭을 추가하고 헤더 드롭다운에 링크를 연결했다.
- **주요 파일**: `backend/controllers/luckPokerController.js`, `backend/routes/luckDrawRoutes.js`, `root-cloudflare/src/components/LuckPokerPanel.jsx`, `root-cloudflare/src/pages/LuckDraw.jsx`, `root-cloudflare/src/styles/luck-poker.css`, `root-cloudflare/src/components/Header.jsx`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="3221d2a"></a>

### 284. 2026-09-19 — `3221d2a`

- **hash (short)**: `3221d2a`
- **hash (full)**: `3221d2a047b5003afbc0fcacd7d275ec9156f87b`
- **author**: nomura
- **message**: fix(luck-draw): 오늘의 행운 티어 포인트 0 미만 방지
- **git**: `git show 3221d2a`
- **범위**: backend / luck-draw
- **요약**: `drawDailyTier`에서 낮은 티어(6~9티어)를 뽑아 포인트가 까일 때 `LuckProfile.points`가 마이너스로 내려갈 수 있던 것을 `Math.max(0, ...)`로 0 하한을 두도록 고쳤다. 응답의 `pointsDelta`도 실제로 반영된 증감값(클램프 이후 차이)으로 내려주도록 맞쳤다.
- **주요 파일**: `backend/controllers/luckDrawController.js`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="e9573bb"></a>

### 285. 2026-09-19 — `e9573bb`

- **hash (short)**: `e9573bb`
- **hash (full)**: `e9573bb1fb3b690a12b9b60f9f1fc001fbc52018`
- **author**: nomura
- **message**: fix(luck-draw): 기존 마이너스 포인트 프로필 0으로 보정하는 마이그레이션 스크립트 추가
- **git**: `git show e9573bb`
- **범위**: backend / luck-draw / scripts
- **요약**: 포인트 0 하한 로직을 넣기 전에 이미 마이너스로 쌊여 있던 기존 유저 `LuckProfile.points`를 0으로 올려주는 일회성 스크립트(`scripts/fix-negative-luck-points.js`)를 추가하고 운영 DB에 1회 실행했다(대상 1건 보정 확인).
- **주요 파일**: `backend/scripts/fix-negative-luck-points.js`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="6d61815"></a>

### 286. 2026-09-19 — `6d61815`

- **hash (short)**: `6d61815`
- **hash (full)**: `6d6181549bc222b940aaa91dec98aeee780e70ba`
- **author**: nomura
- **message**: feat(custom-maker): 등급 이동 UI를 화살표+숫자 페이지네이션으로 개선
- **git**: `git show 6d61815`
- **범위**: frontend (root-render) / frontend (root-cloudflare) / custom-maker
- **요약**: 커스텀 메이커(제작/수정)와 게시글 상세의 "이전/다음 티어" 화살표뿐이던 등급 이동 UI를, 숫자를 눌러 원하는 등급으로 바로 이동할 수 있는 페이지네이션(`.tier-switch-nav`/`.tier-switch-btn`)으로 바꿨다. 바닐라(`custom-maker.js`/`post_detail.js`)에 `renderTierPagination()`을 추가했고, React(`CustomMaker.jsx`)는 기존에 중복으로 있던 화살표 줄과 번호 탭 줄을 한 줄로 합쳤다. 버튼은 호버 시 떠오르는 골드 그라데이션 필 스타일로 다듬었다.
- **주요 파일**: `root-render/custom-maker/custom-maker.css`, `root-render/custom-maker/custom-maker.html`, `root-render/custom-maker/custom-maker.js`, `root-render/custom-maker/post_edit.html`, `root-render/custom-maker/custom-maker_post/post_detail.html`, `root-render/custom-maker/custom-maker_post/post_detail.js`, `root-cloudflare/src/pages/CustomMaker.jsx`, `root-cloudflare/src/pages/PostDetail.jsx`, `root-cloudflare/src/styles/custom-maker.css`, `root-cloudflare/src/styles/react-extra.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="a6dcde4"></a>

### 287. 2026-09-19 — `a6dcde4`

- **hash (short)**: `a6dcde4`
- **hash (full)**: `a6dcde4ab25251f7418f3d4db50cdbff667a19b1`
- **author**: nomura
- **message**: fix(board): React 게시판 검색창/레이아웃 CSS 누락 보정
- **git**: `git show a6dcde4`
- **범위**: frontend (root-cloudflare) / custom-maker
- **요약**: React `Board.jsx`가 쓰는 `.board-container`/`.board-toolbar`/`.search-box`/`.write-btn` 클래스에 대응하는 CSS가 어디에도 없어(바닐라는 페이지 인라인 `<style>`에만 있었음) 검색창/헤더가 거의 스타일 없이 보이던 문제를 고쳤다. `react-extra.css`에 바닐라와 동일한 다크/골드 디자인 + 모바일 반응형을 추가하고, 제목 옆 눈알 아이콘도 넣어 바닐라와 맞췄다.
- **주요 파일**: `root-cloudflare/src/pages/Board.jsx`, `root-cloudflare/src/styles/react-extra.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="31bf0b2"></a>

### 288. 2026-09-19 — `31bf0b2`

- **hash (short)**: `31bf0b2`
- **hash (full)**: `31bf0b2b33f8e871a372dc6f44020e9b46655052`
- **author**: nomura
- **message**: feat(auth): 로그인 1시간 경과 시 클라이언트 자동 로그아웃
- **git**: `git show 31bf0b2`
- **범위**: frontend (root-render) / frontend (root-cloudflare) / auth
- **요약**: 서버가 오래 켜져 있다가 다운되거나 재시작될 가능성을 고려해, 서버 측 JWT 만료(유저 7일/관리자 24시간)와 별개로 클라이언트가 로그인 후 1시간이 지나면 먼저 세션을 정리하도록 했다. 로그인 성공 시 `localStorage.loginAt`에 타임스탬프를 남기고(바닐라 `login.js`/`admin-login.js`, React `Login.jsx`/`AdminLogin.jsx`), `common.js`(1분 간격 `setInterval` + 페이지 로드 시 확인)와 `AuthContext.jsx`(마운트 시 1회 + 1분 간격)가 1시간 경과 여부를 확인해 초과 시 알림 후 세션을 지운다. `logout()`은 기존 확인창 로직에서 실제 정리 로직만 `clearSession()`으로 분리해 자동 로그아웃과 공유한다.
- **주요 파일**: `root-render/common.js`, `root-render/user_login/login.js`, `root-render/admin/admin-login.js`, `root-cloudflare/src/context/AuthContext.jsx`, `root-cloudflare/src/pages/Login.jsx`, `root-cloudflare/src/pages/AdminLogin.jsx`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="887c5e0"></a>

### 289. 2026-09-19 — `887c5e0`

- **hash (short)**: `887c5e0`
- **hash (full)**: `887c5e00c3e3f7aea5ed8c6f0ad52f7f57699c3d`
- **author**: nomura
- **message**: fix(theme): 다크 테마에서 로고/게시판 제목이 안 보이던 문제 보정
- **git**: `git show 887c5e0`
- **범위**: frontend (root-render) / frontend (root-cloudflare) / common
- **요약**: 다크 테마에서 헤더의 `.logo-img`(휴버대 로고, 투명/어두운 선 위주 이미지)가 다크 헤더 배경과 거의 같은 톤이 되어 안 보이던 문제를, 로고 뒤에 은은한 원형 조명(halo)을 깔고 `brightness`/`drop-shadow`로 살짝 밝혀서 고쳤다. 또한 게시판 제목(`.board-header h1`)이 다크 테마에서도 고정 검정(#000)이라 어두운 배경 위에서 안 보이던 문제를 `var(--text-primary)`로 보정했다(바닐라 `custom-maker_post.css` + React `react-extra.css` 양쪽).
- **주요 파일**: `root-render/Header_Footer.css`, `root-render/custom-maker/custom-maker_post/custom-maker_post.css`, `root-cloudflare/src/styles/Header_Footer.css`, `root-cloudflare/src/styles/react-extra.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="5d735ba"></a>

### 290. 2026-09-19 — `5d735ba`

- **hash (short)**: `5d735ba`
- **hash (full)**: `5d735ba6b66cf82517497267dcc0d370282add27`
- **author**: nomura
- **message**: docs(policy): root-render 베타 종료 선언 및 작업 금지·변경 원복
- **git**: `git show 5d735ba`
- **범위**: docs / policy / frontend (root-render 원복)
- **요약**: 창시자 지시에 따라 **모든 프론트 작업을 `root-cloudflare/`(React)에만 하도록** 정책을 확정했다. `root-render/`(Render.com 바닐라)는 **베타 버전에서 업데이트 종료 → 수정 금지**로 선언하고, 286·288·289번 커밋에서 `root-render/`에 들어갔던 변경 11개 파일(등급 페이지네이션·1시간 자동 로그아웃·다크 테마 보정)을 세션 이전 상태로 **전부 되돌렸다**. 같은 기능의 `root-cloudflare/`·`backend/` 변경은 그대로 유지한다. 정책은 정본(`.agents/common-rules.md` ０항 신설)을 시작으로 진입점(`AGENTS.md`/`CLAUDE.md`), 배포 문서(`CLOUDFLARE.md`/`DEPLOY.md`/`README.md`), 두 폴더 README, RDMD 기능 문서, 4개 에이전트 스킬팩(`.agents`/`.claude`/`.codex`/`.groks`), 사람 규칙(`team/`)까지 일괄 반영했다. `npm run sync:render` 실행도 함께 금지했다 — 돌리면 React 수정이 바닐라 구본으로 덮어쓰이기 때문이다.
- **주요 파일**: `.agents/common-rules.md`, `AGENTS.md`, `CLAUDE.md`, `README.md`, `CLOUDFLARE.md`, `DEPLOY.md`, `root-render/README.md`, `root-cloudflare/README.md`, `RDMD/features/react-rewrite.md`, `RDMD/features/overview.md`, `.agents/{deploy,project-wide,react-rewrite,handoff}/skill.md`, `.claude/skills/{deploy,project-wide,react-rewrite,handoff}/SKILL.md`, `.codex/{deploy,handoff,react-rewrite}/skill.md`, `.groks/{AGENTS.md,deploy,react-rewrite}`, `team/README.md`, `team/05-guidelines.md`
- **관련 RDMD**: [features/react-rewrite.md](../features/react-rewrite.md)

[▲ 목차로](#목차)

---

<a id="e953970"></a>

### 291. 2026-09-20 — `e953970`

- **hash (short)**: `e953970`
- **hash (full)**: `e95397021d8df59c6f962df9d0a75d08b3c5419b`
- **author**: nomura
- **message**: feat(luck-draw): 랜덤 뽑기(사다리 게임 스타일) 추가
- **git**: `git show e953970`
- **범위**: backend / frontend (root-cloudflare) / luck-draw
- **요약**: 행운 뽑기의 "랜덤 뽑기" 탭(그동안 준비 중이던 자리)을 사다리 게임 스타일 배팅 게임으로 구현했다. "오늘의 행운 티어"와 달리 서버가 관리하는 고정 풀이 아니라 유저가 커스텀 메이커에 직접 배치한 캐릭터(`customMakerTierState`)를 그대로 추첨 대상으로 쓰며, 티어별 배치 개수가 곧 추첨 가중치가 된다. 배팅 종류는 묶음 티어(123/456/789, 1.95배) · 홀짝(1.95배) · 좌우(티어와 무관하게 항상 50:50 별도 추첨, 1.95배) · 같은 티어(1티어 20배 ~ 7~9티어 3.25배, 희귀할수록 고배당) 4가지이며, **승리 시 배팅액×배수를 얻고 패배 시에도 배팅액×배수만큼 그대로 잃는다**(단순 배팅액 상실이 아닌 고위험 규칙, 사용자 명시 요청). 포인트는 기존 규칙대로 0 밑으로 내려가지 않도록 클램프했다. 서버(`luckLadderController.js`)가 가중 랜덤 추첨·좌우 판정·정산을 전담하고, 프론트는 로컬 배치 현황을 모아 보내고 결과만 표시한다.
- **주요 파일**: `backend/controllers/luckLadderController.js`, `backend/routes/luckDrawRoutes.js`, `root-cloudflare/src/components/LuckLadderPanel.jsx`, `root-cloudflare/src/styles/luck-ladder.css`, `root-cloudflare/src/pages/LuckDraw.jsx`, `root-cloudflare/src/components/Header.jsx`, `root-cloudflare/src/pages/Home.jsx`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="356652c"></a>

### 292. 2026-09-20 — `356652c`

- **hash (short)**: `356652c`
- **hash (full)**: `356652c8a4bfacbeef2e23a090f3fdc731c54731`
- **author**: nomura
- **message**: refactor(luck-draw): 랜덤 뽑기를 5분 자동 공용 라운드 방식으로 재설계
- **git**: `git show 356652c`
- **범위**: backend / frontend (root-cloudflare) / luck-draw
- **요약**: 직전 커밋(291)의 "커스텀 메이커 배치 기반 즉시 뽑기" 방식을 폐기하고, 캐릭터 추첨 대상을 이 사이트가 이미 갖고 있는 전용 캐릭터 목록표(`backend/data/luckPool.js`, 오늘의 행운 티어와 동일 소스)로 바꿨다. 게임 방식도 유저가 버튼을 누를 때마다 즉시 뽑는 방식에서, 서버가 5분마다 자동으로 진행하는 **전체 공용 라운드**로 바꿨다 — 라운드가 열려 있는 5분 동안 누구든 배팅(라운드당 1건)을 걸 수 있고, 마감 시각이 되면 서버 스케줄러가 캐릭터 하나를 무작위로 뽑아 그 라운드의 결과(캐릭터 이름·티어·홀짝 여부)로 확정한 뒤 걸린 배팅을 전부 자동 정산하고 곧바로 다음 라운드를 연다. 배팅 종류에서 "좌우"는 결과 항목(이름/티어/홀짝)과 무관해져 제거했고, 묶음 티어·홀짝·같은 티어 3종만 남겼다(배수 체계는 그대로). 라운드/배팅 상태는 새 컬렉션(`LuckLadderRound`, `LuckLadderBet`)에 영속화해 서버가 재시작돼도 마감 시각이 지난 라운드를 자동으로 정산하고 이어서 진행한다.
- **주요 파일**: `backend/models/LuckLadderRound.js`, `backend/models/LuckLadderBet.js`, `backend/controllers/luckLadderController.js`, `backend/routes/luckDrawRoutes.js`, `backend/server.js`, `root-cloudflare/src/components/LuckLadderPanel.jsx`, `root-cloudflare/src/styles/luck-ladder.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="9e610fe"></a>

### 293. 2026-09-20 — `9e610fe`

- **hash (short)**: `9e610fe`
- **hash (full)**: `9e610fe51b83af45d1de5851ac951adecb1e4682`
- **author**: nomura
- **message**: fix(luck-draw): 오늘의 행운 티어 티어별 당첨 확률 가중치 조정
- **git**: `git show 9e610fe`
- **범위**: backend / luck-draw
- **요약**: `DAILY_TIER_WEIGHTS`(오늘의 행운 티어 확률표)를 `{1:1,2:3,3:6,4:18,5:20,6:20,7:14,8:12,9:6}` 에서 `{1:1,2:3,3:6,4:19,5:21,6:17,7:14,8:12,9:7}` 로 조정했다(합계 100 유지). 4·5티어 비중을 소폭 올리고 6티어를 낮추는 대신 9티어를 소폭 올려 등급별 분포를 재조정했다.
- **주요 파일**: `backend/controllers/luckDrawController.js`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="26b31a5"></a>

### 294. 2026-09-20 — `26b31a5`

- **hash (short)**: `26b31a5`
- **hash (full)**: `26b31a5ba3a0c223b9477c907a5240ded3dd1d2e`
- **author**: nomura
- **message**: tweak(luck-draw): 랜덤 뽑기 배팅 옵션 순서·묶음 티어 배수 조정
- **git**: `git show 26b31a5`
- **범위**: backend / frontend (root-cloudflare) / luck-draw
- **요약**: 랜덤 뽑기(사다리 게임) 배팅 UI에서 "홀수/짝수" 옵션을 "묶음 티어" 위로 순서를 바꿨다. 또한 묶음 티어 배수를 1.95배에서 **2.5배**로 올렸다(홀짝 배수 1.95배는 그대로). 서버(`GROUP_MULT`)가 정본이며 프론트 표시값은 `/ladder/round` 응답을 그대로 쓴다.
- **주요 파일**: `backend/controllers/luckLadderController.js`, `root-cloudflare/src/components/LuckLadderPanel.jsx`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="8f1aaf7"></a>

### 295. 2026-09-20 — `8f1aaf7`

- **hash (short)**: `8f1aaf7`
- **hash (full)**: `8f1aaf7e047bb1ba50890fe8c0495ea4557ef66b`
- **author**: nomura
- **message**: feat(luck-draw): 랜덤 뽑기 라운드 마감 결과 공개 애니메이션 추가
- **git**: `git show 8f1aaf7`
- **범위**: frontend (root-cloudflare) / luck-draw
- **요약**: 랜덤 뽑기 라운드 카운트다운(`LuckLadderPanel.jsx`)이 0이 되면 "결과 공개 중..." 스피너 배너를 먼저 보여주고, 다음 폴링(최대 5초 뒤)에서 서버가 정산을 마친 이전 라운드의 결과를 히스토리 응답에서 찾아 캐릭터 이미지·이름·티어·홀짝을 팝/포즈 CSS 애니메이션과 함께 카드 형태로 4초간 보여준다(이후 자동 사라짐). 서버 API 변경 없이 기존 `/ladder/round` 응답의 `history` 배열만 이용한다.
- **주요 파일**: `root-cloudflare/src/components/LuckLadderPanel.jsx`, `root-cloudflare/src/styles/luck-ladder.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="62868c2"></a>

### 296. 2026-09-20 — `62868c2`

- **hash (short)**: `62868c2`
- **hash (full)**: `62868c2e2a9a22350d3d9b9a05de8d6a1b66d427`
- **author**: nomura
- **message**: fix(custom-maker,auth): 드롭존 우측 오버플우·관리자 로그인 입력창 정렬 버그 수정
- **git**: `git show 62868c2`
- **범위**: frontend (root-cloudflare)
- **요약**: 두 가지 UI 버그를 고쳤다. (1) 커스텀 메이커의 캡쳐 프레임(`#tier-capture-area`) 안에서 `.tier-list`가 `width:100%`(box-sizing:content-box)에 자체 `padding:20px`가 더해져 오른쪽이 프레임 테두리를 넘어 겹치는 문제가 있었다(왼쪽은 margin:0으로 고정되어 보이지 않았을 뿐). `.tier-list`에 `box-sizing: border-box`를 추가해 padding이 width 안에 포함되도록 바로잡았다. (2) 관리자 로그인(`AdminLogin.jsx`)만 입력칸을 `<form>`으로 감싸는데, `.login-box`(flex column + align-items:center)의 직속 자식이 블록 요소인 `<form>` 하나뿐이라 form이 박스 전체 폭(400px)으로 늘어나 그 안 input이 왼쪽으로 붙는 문제가 있었다(일반 유저 로그인은 form 래퍼 없이 input이 직접 flex item이라 정상이었다). `.login-box form { display: contents; }` 로 form이 박스를 만들지 않게 해 안의 input/button이 직접 flex item처럼 취급되어 중앙 정렬되도록 고쳤다.
- **주요 파일**: `root-cloudflare/src/styles/custom-maker.css`, `root-cloudflare/src/styles/admin-login.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="4366901"></a>

### 297. 2026-09-20 — `4366901`

- **hash (short)**: `4366901`
- **hash (full)**: `43669010943ede441ecd400b3148dad991669397`
- **author**: nomura
- **message**: feat(home): 메인 화면 행운 뽑기 소개를 오늘의 행운 티어·행운 티어 포커·랜덤 뽑기 3모드 안내로 개편
- **git**: `git show 4366901`
- **범위**: frontend (root-cloudflare) / home, luck-draw
- **요약**: 메인 화면 행운 뽑기 섹션(`home-luck-inner`)의 왼쪽 소개가 "오늘의 행운 티어"만 다루고 있어, 랜덤 뽑기·행운 티어 포커가 추가된 현재 행운 뽑기 전체를 반영하도록 `HomeLuckWidget.jsx`를 수정했다. 제목을 "행운 뽑기"로 바꾸고 설명을 "오늘의 행운 티어로 포인트를 모으고 포커·랜덤 뽑기에서 승부"하는 흐름으로 고쳤으며, 세 모드(`#daily`/`#poker`/`#random`)로 바로 이동하는 링크 목록(`.home-luck-modes`)을 추가했다. 게스트는 오늘의 행운 티어만 체크 가능하다는 안내로 문구를 맞췄다. 오른쪽 위젯 버튼은 기존대로 오늘의 행운 티어 체험 전용이다. `index-home.css`에 목록 스타일과 다크 모드 규칙을 추가했다. `root-render/`(바닐라)는 2026-09-19 지시에 따라 수정하지 않았다.
- **주요 파일**: `root-cloudflare/src/components/HomeLuckWidget.jsx`, `root-cloudflare/src/styles/index-home.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="2555c8f"></a>

### 298. 2026-09-20 — `2555c8f`

- **hash (short)**: `2555c8f`
- **hash (full)**: `2555c8f10ce16758ec04cee5cf07b6cb406ecc94`
- **author**: nomura
- **message**: style(common): 헤더 햄버거 버튼 → X 모양 애니메이션 추가
- **git**: `git show 2555c8f`
- **범위**: frontend (root-cloudflare) / common
- **요약**: 헤더 우측 모바일 사이드메뉴 토글 버튼(`#menuBtn`)이 지금까지는 고정 텍스트 "☰" 한 글자였는데, 이를 3개의 `<span class="hamburger-line">`로 바꿔 메뉴가 열릴 때(`sideOpen`) `is-open` 클래스가 붙으면 위/아래 줄이 각각 45도/-45도 회전하면서 가운데 줄은 투명해져 X 모양으로 부드럽게 전환되고(transition), 닫으면 다시 ☰로 되돌아오도록 만들었다. 색상은 하드코딩 대신 `var(--text-primary)`를 써서 다크 모드에서도 자동으로 대비되도록 했다. 접근성을 위해 `role="button"`/`aria-expanded`/`aria-label`(열기·닫기 문구 전환)도 함께 추가했다.
- **주요 파일**: `root-cloudflare/src/components/Header.jsx`, `root-cloudflare/src/styles/Header_Footer.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="4627055"></a>

### 299. 2026-09-20 — `4627055`

- **hash (short)**: `4627055`
- **hash (full)**: `46270557f471c6edaaa8ffbff7975ccadb15d706`
- **author**: nomura
- **message**: fix(common): 사이드 메뉴가 헤더를 가리지 않고 그 아래에서 열리도록 수정
- **git**: `git show 4627055`
- **범위**: frontend (root-cloudflare) / common
- **요약**: 모바일 오프캔버스 사이드 메뉴(`#sideMenu`)가 `position:fixed; top:0; height:100%`로 헤더보다 z-index가 높아(1000 vs 100) 열릴 때마다 헤더를 통참로 덮어버리던 문제를 고쳤다. `Header.jsx`가 `<header>`의 실측 높이를 `ResizeObserver`로 재어 `--header-h` CSS 변수로 서문에 노출하고, `.side-menu`의 `top`/`height`를 이 변수 기준으로(`top: var(--header-h)`, `height: calc(100% - var(--header-h))`) 바꿔 헤더 바로 아래에서만 열리고 헤더는 항상 그대로 보이도록 고쳤다(놓이는 반응형 헤더 padding에 따라 높이가 달라지므로 하드코딩 대신 실측). 모바일 미디어쿼리의 `padding-top:48px`(예전에 헤더와 격리려던 여백)도 더 이상 필요 없어 24px로 줄였다. 부가로 헤더 메뉴가 더 이상 메뉴 버튼 자체를 가리지 않게 되면서 열린 상태에서 햄버거(X) 버튼을 다시 클릭해 닫는 것도 가능해졌다.
- **주요 파일**: `root-cloudflare/src/components/Header.jsx`, `root-cloudflare/src/styles/Header_Footer.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="6550b47"></a>

### 300. 2026-09-20 — `6550b47`

- **hash (short)**: `6550b47`
- **hash (full)**: `6550b473c4d210769796d1871e9b4be42e9a5db2`
- **author**: nomura
- **message**: style(common): 사이드 메뉴 내 X 닫기 버튼 제거
- **git**: `git show 6550b47`
- **범위**: frontend (root-cloudflare) / common
- **요약**: 직전 커밋(299)에서 사이드 메뉴가 헤더를 더 이상 가리지 않게 되면서, 헤더의 햄버거 버튼(298번에서 X로 애니메이션되도록 만든 바로 그 버튼) 가 열린 상태에서도 그대로 보이고 달수 있게 되어, 사이드 메뉴 패널 안에 따로 있던 "×" 닫기 버튼(`#closeBtn`)이 중복이 되었다. `Header.jsx`에서 이 버튼 div를 제거하고(메뉴 항목 클릭 시 닫는 `closeSide` 호출은 그대로 유지), CSS에서도 이제 쓰이지 않는 `.close-btn` 규칙(기본+모바일 미디어쿼리 둘 다)을 지우고, 그 버튼이 차지하던 상단 여백도 `.side-menu ul`의 `margin-top`을 50px에서 10px로 줄였다.
- **주요 파일**: `root-cloudflare/src/components/Header.jsx`, `root-cloudflare/src/styles/Header_Footer.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="7ae5de6"></a>

### 301. 2026-09-20 — `7ae5de6`

- **hash (short)**: `7ae5de6`
- **hash (full)**: `7ae5de6603b54038d6f747900067d1121877557f`
- **author**: nomura
- **message**: feat(auth): 로그인 후 1시간 경과 로그아웃을 방치(무활동) 1시간 자동 로그아웃으로 변경
- **git**: `git show 7ae5de6`
- **범위**: frontend (root-cloudflare) / auth
- **요약**: 기존 `AuthContext.jsx`는 로그인 시각(`loginAt`) 기준 1시간이 지나면 활동 여부와 무관하게 로그아웃시켰다. 로그인 상태는 유지하되 방치된 경우에만 로그아웃하도록 기준을 마지막 활동 시각(`lastActiveAt`)으로 바꿨다. 마우스·키보드·스크롤·터치 이벤트로 로그인 중일 때만 `lastActiveAt`을 10초 스로틀로 localStorage에 기록하고(탭 간 공유), 마운트 직후와 1분마다 `max(lastActiveAt, loginAt)` 기준 1시간 경과를 확인해 로그인 정보를 지우고 안내한다. 브라우저를 닫아 둔 시간도 방치로 계산되며, 이미 방치 시간이 지난 뒤의 첫 활동(절전 복귀 등)은 세션을 되살리지 않는다. 유저·관리자 공통 적용이며 `SESSION_KEYS`에 `lastActiveAt`을 추가했다. 서버 토큰 만료(유저 7일/관리자 24시간)와 `root-render/`(동결)는 변경 없음.
- **주요 파일**: `root-cloudflare/src/context/AuthContext.jsx`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="a58b7fe"></a>

### 302. 2026-09-20 — `a58b7fe`

- **hash (short)**: `a58b7fe`
- **hash (full)**: `a58b7fedd5f2a0d83568ee40ef6f903aa650953b`
- **author**: nomura
- **message**: style(custom-maker): 티어 이름표(tier-name)를 강조색 명패 디자인으로 개선
- **git**: `git show a58b7fe`
- **범위**: frontend (root-cloudflare) / custom-maker
- **요약**: 커스텀 메이커 티어표의 세부 등급 이름표(`.tier-name`)가 내용 크기만큼만 위쪽에 작은 회색 박스로 붙어 드롭존과 어울리지 않던 것을 개선했다. `align-self: stretch`로 드롭존 높이만큼 세로로 채우고, 왼쪽 4px 강조선 + 강조색(`--tier-accent`/`--tier-accent-soft`/`--tier-glow`, 없으면 골드) 그라데이션 배경 + 강조색 굵은 글자·글로우·둥근 모서리로 명패 형태로 바꿨다. 꾸미기 패널의 색 변경을 따라가고, html2canvas 캡처 호환을 위해 gradient/box-shadow/text-shadow만 사용했다. 모바일(세로 배치)에서는 위쪽 강조선의 가로 띠가 되며, 새 배경을 가리던 다크 모드 전용 배경 덮어쓰기 규칙은 제거했다.
- **주요 파일**: `root-cloudflare/src/styles/custom-maker.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="00e18fd"></a>

### 303. 2026-09-20 — `00e18fd`

- **hash (short)**: `00e18fd`
- **hash (full)**: `00e18fdd831e739ae617e2145ff89d83ebac51b7`
- **author**: nomura
- **message**: style(custom-maker): 티어표 테이블(줄 카드·드롭존·캐릭터 카드·캡처 프레임) 디자인 개선
- **git**: `git show 00e18fd`
- **범위**: frontend (root-cloudflare) / custom-maker
- **요약**: 커스텀 메이커 티어표 테이블 전체를 세련되게 다듬었다. (1) 각 세부 등급 줄(`.tier`)을 옅은 그라데이션 배경·가는 테두리·둥근 모서리·약한 그림자의 카드로 만들어 줄 구분을 또렷하게 했다. (2) 드롭존(`.characters`)은 굵은 점선 박스에서 안쪽이 패인 어두운 트레이(가는 점선 + inset 그림자)로 바꾸고 빈 상태 안내 문구에 `＋`를 붙였다. (3) 캐릭터 카드(`.char`)에 그라데이션·그림자를 주고 hover 시 떠오르는 효과로 바꿨다. (4) 캡처 프레임(`#tier-capture-area`)에 둥근 모서리·그림자를 주고 `::before/::after` 이펙트 레이어에 `border-radius: inherit`을 걸어 모서리 밖 삐져나옴을 막았다. (5) 줄 카드·캐릭터 카드 테두리가 꾸미기 강조색(`--tier-accent-soft/strong`)을 따르게 했고, 트레이 배경을 가리던 다크 모드 드롭존 배경 덮어쓰기를 제거했다. 모바일은 줄 카드 여백만 축소. 게시글 상세도 같은 스타일을 공유하므로 함께 반영된다.
- **주요 파일**: `root-cloudflare/src/styles/custom-maker.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)


[▲ 목차로](#목차)

[▲ 목차로](#목차)

---

<a id="7de57bf"></a>

### 304. 2026-09-20 — `7de57bf`

- **hash (short)**: `7de57bf`
- **hash (full)**: `7de57bfe47eb93a7ffc8acc1ae9f47aa08f3b375`
- **author**: nomura
- **message**: feat(luck-draw): 포커·랜덤 뽑기 배팅 상한을 보유 포인트로, 패배 시 배팅액만 손실, 포커 카드 한 장씩 딜링 연출
- **git**: `git show 7de57bf`
- **범위**: backend (luck-draw) + frontend (root-cloudflare) / luck-draw(포커·랜덤 뽑기)
- **요약**: 창시자 지시로 두 배팅 게임의 규칙을 바꿨다. (1) **배팅 상한**: 고정 100P 상한(`MAX_BET`)을 두 컨트롤러에서 없애고, 최대 배팅을 **자신이 가진 포인트 전부**로 바꿨다 — 서버는 `MIN_BET` 하한 검사 + "보유 포인트보다 많이 못 건다" 잔액 검사만 하고, 그 잔액 검사가 곧 상한 역할을 한다. 응답의 `maxBet` 은 이제 그 유저의 `points`(비로그인이면 `null`)를 내려주며, 프론트 입력 상자·빠른 칩(`10`/`50`/`최대 N`)도 그 값을 상한으로 쓰고 포인트가 줄면 입력값을 자동으로 내린다. (2) **손실 규칙**: 랜덤 뽑기가 패배 시 `배팅액 × 배수`를 잃던 고위험 규칙을 폐지하고, 포커와 동일하게 **승리 = 배팅액 × 배수 획득, 패배 = 건 배팅액만 상실**로 통일했다(`settleRound` 의 `rawDelta`). 안내 문구도 함께 고쳤다. (3) **포커 딜링 연출**: `승부하기` 클릭 시 곧바로 결과를 보여주던 것을 3단계(`player` → `dealer` → `result`) 연출로 바꿨다. 서버 응답을 받은 뒤 **내 패를 왼쪽부터 한 장씩** 놓고(빈 슬롯이 자리를 잡아 줄 폭이 흔들리지 않음), **5장 정렬이 완성되면** 딜러 패를 한 장씩 뒤집은 다음, 승패·포인트 증감을 팝/흔들림 애니메이션으로 공개한다(보유 포인트 숫자도 이때 갱신). 카드 값은 연출 시작 전 서버 응답으로 이미 확정돼 있어 연출은 공개 순서만 늦춘다. `prefers-reduced-motion` 환경에서는 애니메이션을 끈다.
- **주요 파일**: `backend/controllers/luckPokerController.js`, `backend/controllers/luckLadderController.js`, `root-cloudflare/src/components/LuckPokerPanel.jsx`, `root-cloudflare/src/components/LuckLadderPanel.jsx`, `root-cloudflare/src/styles/luck-poker.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="1929a5c"></a>

### 305. 2026-09-20 — `1929a5c`

- **hash (short)**: `1929a5c`
- **hash (full)**: `1929a5c44ccf8a90aecc5b188dbd70e5bb23ad07`
- **author**: nomura
- **message**: feat(luck-draw): 행운 티어 포커를 공개 후보 3장 직접 선택식으로 변경(4·5번째는 2초 턴 자동)
- **git**: `git show 1929a5c`
- **범위**: backend (luck-draw) + frontend (root-cloudflare) / luck-draw(포커)
- **요약**: 창시자 지시로 포커에서 내 패를 자동으로 돌려주던 방식을 없애고, **공개된 후보 5장 중 3장을 유저가 직접 고르는** 방식으로 바꿨다. 유저의 선택이 결과에 영향을 주므로 서버를 2단계로 나눴다. (1) `POST /poker/deal` — 배팅액을 **미리 차감(에스크로)** 하고 후보 5장·자동 2장·딜러 5장을 전부 뽑아 새 모델 `LuckPokerRound` 에 저장한 뒤, 공개 후보만 내려준다. 유저당 `status:'open'` 문서는 partial unique 인덱스로 1건까지만 허용하고, 딜 요청이 또 오면 새로 뽑지 않고 그 판을 그대로 돌려준다 — 후보가 마음에 들 때까지 딜만 다시 돌려보는 악용을 막고, 새로고침해도 이어서 진행할 수 있다(`/poker/config` 가 `openRound` 를 같이 내려줌). (2) `POST /poker/play` — 프론트는 카드가 아니라 **고른 후보 번호(picks)만** 보내고, 서버가 개수·범위·중복을 검사한 뒤 저장해 둔 카드로 패(고른 3장 + 자동 2장)를 만들어 정산한다. `findOneAndUpdate` 로 status 를 원자적으로 선점해 같은 판이 두 번 정산되지 않게 했다. 정산은 딜 때 이미 뺀 원금 기준으로 **승리 = 원금 + 배팅액 × 배수, 무승부 = 원금, 패배 = 0(배팅액 손실)** 이며, 순증감(`pointsDelta`)은 기존과 동일하다. 프론트는 내 패 밑에 공개 후보 5장을 깔아 클릭으로 고르게 하고(고른 순서대로 내 패 왼쪽부터 채워짐, 고른 카드는 강조·버려진 카드는 흐리게), 3장을 다 고르면 4·5번째 카드를 **2초 간격**으로 한 장씩 자동 공개한 뒤 딜러 패를 뒤집고 결과를 애니메이션으로 발표한다.
- **주요 파일**: `backend/models/LuckPokerRound.js`(신규), `backend/controllers/luckPokerController.js`, `backend/routes/luckDrawRoutes.js`, `root-cloudflare/src/components/LuckPokerPanel.jsx`, `root-cloudflare/src/styles/luck-poker.css`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="e6478dd"></a>

### 306. 2026-09-20 — `e6478dd`

- **hash (short)**: `e6478dd`
- **hash (full)**: `e6478dd1a08660f0de7332a5a5a922895840aa4b`
- **author**: nomura
- **message**: fix(tier-class): 9티어 카제타니·카모카와 이미지를 jpg로 교체하고 카제티니 오타를 카제타니로 수정
- **git**: `git show e6478dd`
- **범위**: frontend (root-cloudflare) / tier-class(9티어)
- **요약**: 9티어의 카제타니·카모카와 캐릭터 이미지를 새 그림으로 교체했다(`kazetani.webp`→`kazetani.jpg`, `kamokawa.webp`→`kamokawa.jpg`, 기존 webp 두 개는 삭제). `tiers.json` 의 `img` 경로를 새 jpg 로 바꾸고, 카제타니 이름이 `카제티니` 로 잘못 적혀 있던 오타도 `카제타니` 로 고쳤다. 확인: `tiers.json` 의 343개 캐릭터 이미지 파일이 전부 디스크에 존재하고(누락 0), 새 이미지는 정사각(747·669px)이라 기존 카드 비율과 맞으며, 빌드 후 `/tier/9` 에서 두 이미지가 모두 로드되고(깨진 이미지 0개) 이름 라벨도 정상 표시된다. 두 캐릭터는 행운 뽑기 풀(`luckPool.js`)에는 없어 백엔드 영향이 없다. `root-render/`(바닐라, 수정 금지)는 자체 webp 를 그대로 쓰므로 건드리지 않았다.
- **주요 파일**: `root-cloudflare/src/data/tiers.json`, `root-cloudflare/public/tier-media/tier-image/9 tier/kamokawa.jpg`, `root-cloudflare/public/tier-media/tier-image/9 tier/kazetani.jpg`(신규), 같은 폴더의 `kamokawa.webp`·`kazetani.webp`(삭제)
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="0ba93ea"></a>

### 307. 2026-09-20 — `0ba93ea`

- **hash (short)**: `0ba93ea`
- **hash (full)**: `0ba93ea844860397aa3630cab55b8f18eeb89263`
- **author**: nomura
- **message**: fix(tier-class): 5티어 스가모 캐릭터 제거
- **git**: `git show 0ba93ea`
- **범위**: frontend (root-cloudflare) / tier-class(5티어)
- **요약**: 창시자 지시로 5티어의 `*스가모`(소속 애매) 캐릭터를 티어표에서 제거했다. `tiers.json` 에서 항목만 삭제했고, 이미지 파일(`5 tier/sugamo.png`)은 **일부러 남겼다** — 커스텀 게시글이 `tierData.tierState` 에 이미지 경로를 직접 저장하므로 파일까지 지우면 이미 올라온 글의 썸네일·상세가 깨진다(카탈로그에서 빠진 캐릭터는 `rematchToCatalog` 가 저장 당시 데이터로 계속 보여주도록 설계돼 있음). 캐릭터 id 가 이름 기반(`stableCharId`)이라 다른 캐릭터 id 는 밀리지 않는다. 확인: 빌드 후 `/tier/5` 와 커스텀 메이커 풀에서 스가모가 사라졌고 깨진 이미지는 0개. `root-render/`(수정 금지)는 건드리지 않았다.
- **주요 파일**: `root-cloudflare/src/data/tiers.json`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

---

<a id="7acfd1c"></a>

### 308. 2026-09-20 — `7acfd1c`

- **hash (short)**: `7acfd1c`
- **hash (full)**: `7acfd1c87d8a7b37650353a3f073f5267001c4f4`
- **author**: nomura
- **message**: feat(my-page): 마이페이지에서 최근 행운 뽑기 기록 목록 제거
- **git**: `git show 7acfd1c`
- **범위**: frontend (root-cloudflare) / my-page
- **요약**: 창시자 지시로 마이페이지의 "최근 행운 뽑기 기록" 섹션을 제거했다. 화면 섹션과 그 데이터 요청(`GET /api/luck-draw/history?page=1`), `draws` 상태, 더 이상 쓰이지 않는 `.my-page-draw-list/.my-page-draw-item` CSS(다크 모드 규칙 포함)를 지웠고 `RDMD/features/my-page.md` 표시 항목 표를 맞췄다. 통계 카드 5개(작성 글·받은 좋아요·뽑기 횟수·최고 등급·포인트)는 `/stats` 기반이라 그대로다. `/api/luck-draw/history` 엔드포인트는 행운 뽑기 페이지가 계속 쓰므로 백엔드는 건드리지 않았다. 확인: 빌드 후 임시 회원으로 `/my-page/` 를 열어 "내가 쓴 게시글" 섹션과 통계 카드 5개만 렌더링되고 뽑기 기록 목록이 없음을 확인(임시 데이터는 삭제).
- **주요 파일**: `root-cloudflare/src/pages/MyPage.jsx`, `root-cloudflare/src/styles/my-page.css`, `RDMD/features/my-page.md`
- **관련 RDMD**: `RDMD/features/my-page.md`

[▲ 목차로](#목차)

---

<a id="7f3d58d"></a>

### 309. 2026-09-20 — `7f3d58d`

- **hash (short)**: `7f3d58d`
- **hash (full)**: `7f3d58dd02f6332ca1c75ed7fa2798d56c955b1c`
- **author**: nomura
- **message**: feat(my-page): 마이페이지에서 프로필 사진·닉네임 변경 (닉네임 변경 API·복사본 전파·옛 토큰 거부)
- **git**: `git show 7f3d58d`
- **범위**: backend (auth/profile) + frontend (root-cloudflare) / my-page
- **요약**: 마이페이지 프로필 영역에서 프로필 사진과 닉네임을 직접 바꿀 수 있게 했다. **닉네임 변경**은 새 API `POST /api/profile/nickname`(`profileController`·`profileRoutes`, 로그인 필수라 공개 전용인 `authRoutes` 와 분리)로 처리한다. 이 사이트에서 닉네임은 로그인 아이디이자 글·댓글·알림·문의·뽑기 이력에 복사된 표시 이름이고 관리자 차단 대상이라, 서버가 (1) 검증 — 2~20자·한글/영문/숫자/`_-.`(공백·`@` 불가)·예약어·대소문자 무시 중복(회원 + `Admin.name`)·제재 중인 계정/차단된 값 거부·**7일 쿨다운**(`User.nicknameChangedAt`), (2) 전파 — 이메일 일치 기준(이메일 없는 옛 기록만 닉네임 일치)으로 `TierList`/`TierPostComment`/`LuckDraw`/`Notification`/`Inquiry` 의 닉네임 복사본 갱신(동명이인 기록·관리자 답변은 보존), (3) 새 JWT 발급을 한 번에 한다. 다른 기기에 남은 옛 토큰은 `requireAuth` 가 DB 닉네임과 대조해 401(`NICKNAME_CHANGED`)로 거부하고, 프론트 `apiRequest` 가 자동 로그아웃 + 안내한다(`requireAuth` 요청마다 `User` 조회 1회 추가). **프로필 사진**은 기존대로 이 브라우저 localStorage 에만 저장하되, 원본을 통째로 넣어 큰 사진이 용량 초과로 조용히 실패하던 문제를 고쳐 가운데 정사각 크롭 후 256px JPEG 로 줄여 저장(18MB 사진 → 수 KB)하고 오류를 안내하며 "기본 이미지로" 복원을 추가했다. 관리자는 이름이 `Admin` 체계라 닉네임 변경 버튼만 숨긴다. 확인: 임시 계정으로 API 40건(검증·전파·쿨다운·옛 토큰·관리자 이름 중복)과 실제 Chrome 클릭 플레이 29건(사진·닉네임·7일 제한·옛 토큰 로그아웃·관리자) 통과, 포커 API 회귀 30건 통과, 임시 데이터는 전부 삭제. 알려진 한계: `User.nickname` unique 인덱스 없음(기존 중복 가능성) — 동시 요청 경합은 못 막고 회원가입에는 닉네임 중복·형식 검사가 없음(범위 밖), 프로필 사진은 기기 간 동기화 안 됨.
- **주요 파일**: `backend/controllers/profileController.js`(신규), `backend/routes/profileRoutes.js`(신규), `backend/server.js`, `backend/models/User.js`, `backend/utils/jwtAuth.js`, `root-cloudflare/src/pages/MyPage.jsx`, `root-cloudflare/src/styles/my-page.css`, `root-cloudflare/src/context/AuthContext.jsx`, `root-cloudflare/src/components/UserProfileMenu.jsx`, `root-cloudflare/src/lib/api.js`, `.agents/my-page/skill.md`, `.claude/skills/my-page/SKILL.md`
- **관련 RDMD**: `RDMD/features/my-page.md`, `RDMD/frontend/11-my-page/02-profile-management-record.md`, `RDMD/backend/03-auth/09-nickname-change-record.md`

[▲ 목차로](#목차)

---

<a id="22ec329"></a>

### 310. 2026-09-20 — `22ec329`

- **hash (short)**: `22ec329`
- **hash (full)**: `22ec329656fabbb4f9dc133bedb6e58a3df38093`
- **author**: nomura
- **message**: style(design): 디자인 고도화 1차 — Pretendard 서체·디자인 토큰·공용 마감 레이어 + 인증/게시판/행운 뽑기 정리
- **git**: `git show 22ec329`
- **범위**: frontend (root-cloudflare) / 전역 디자인
- **요약**: "더 세련되게" 요청에 따른 전역 디자인 1차 정리. (1) **서체**: CSS 가 `"Noto Sans KR"` 을 지정만 하고 실제로 불러오지 않아 그 폰트가 없는 PC 에서는 브라우저 기본 고딕으로 보였고, 인증·관리자 로그인은 `sans-serif` 라 서체가 갈렸다 → `index.html` 에서 Pretendard(dynamic-subset)를 불러와 `--font-sans` 로 통일하고 제목 자간·`word-break: keep-all` 을 적용했다(CDN 차단 시 시스템 폰트로 폴백). (2) **토큰**: `theme.css` 에 모서리 5단계·그림자 3단계·강조색(제각각이던 #ffc400/#f59e0b/골드를 앰버 하나로)·초점 링·전환 곡선을 추가하고 다크 전용 값도 따로 뒀다. (3) **공용 마감**: 새 `design-system.css` 를 `main.jsx` 맨 마지막에 import 해 서체·`:focus-visible` 링·선택 영역·라이트 스크롤바·버튼 눌림 반응·`prefers-reduced-motion` 을 전 페이지에 한 번에 입혔다. (4) **인증 화면**: 4개 화면이 `AuthShell` 하나를 공유하는데 CSS 는 껍데기를 4벌 복사해 갖고 있어(한쪽만 고치면 다른 쪽이 이김 — 실제로 늦게 로드되는 `admin-login.css` 때문에 로그인 제목이 흰 배경에 흰 글자로 사라졌다) `auth-shell.css` 하나로 합치고 `auth-login/auth-signup/admin-login.css` 3벌을 삭제, `auth-find.css` 는 탭만 남겼다. 오른쪽의 **빈 파란 사각형**을 로고·소개가 든 브랜드 패널로 바꾸고 카드·입력창·주/보조 버튼을 다듬었다. (5) **게시판**: 라이트 모드에서 검정 막대로 보이던 검색창과 검정 카드(`#1a1a1a`/`#1f1f1f` 하드코딩)를 테마 표면으로 바꾸고, 흰 글자 제목·들쭉날쭉한 카드 높이·주 동작 구분을 고쳤다. (6) **행운 뽑기**: 탭을 알약 스위치로, 버튼·확률표·결과 카드 마감. 추가로 **전역 CSS 충돌 3건**을 찾아 범위를 좁혔다 — `contact_us.css` 의 전역 `.desc{text-align:center}` 가 홈 공지 본문까지 가운데로 몰았고, `admin-manage.css` 의 ID 선택자 `#search-input` 이 게시판 검색창에 흰 2px 테두리를 씌우고 있었다(게시판 id 는 `board-search-input` 으로 변경). 확인: 6개 페이지를 라이트/다크·모바일(390px)로 캡처해 대조, 커스텀 메이커·문의·마이페이지 회귀 없음.
- **주요 파일**: `root-cloudflare/index.html`, `src/main.jsx`, `src/styles/theme.css`, `src/styles/design-system.css`(신규), `src/styles/auth-shell.css`(신규), `src/styles/auth-find.css`, `src/styles/react-extra.css`, `src/styles/custom-maker_post.css`, `src/styles/luck-draw.css`, `src/styles/admin-manage.css`, `src/styles/contact_us.css`, `src/components/AuthShell.jsx`, `src/pages/Login.jsx`·`SignUp.jsx`·`AdminLogin.jsx`·`Board.jsx`, 삭제: `auth-login.css`·`auth-signup.css`·`admin-login.css`
- **관련 RDMD**: `RDMD/frontend/01-common/09-design-system-refresh-record.md`

[▲ 목차로](#목차)

---

<a id="3cdbc2d"></a>

### 311. 2026-09-20 — `3cdbc2d`

- **hash (short)**: `3cdbc2d`
- **hash (full)**: `3cdbc2daf58ee86a4b641da7e4e350ff3e4c37aa`
- **author**: nomura
- **message**: fix(theme): 자동 다크/라이트 전환을 서울 시각 기준으로, 수동 선택은 다음 전환 시각까지만 유지
- **git**: `git show 3cdbc2d`
- **범위**: frontend (root-cloudflare) / 테마
- **요약**: "22시 다크·7시 라이트 자동 전환이 적응이 안 된다 / 서울 기준으로 하자" 요청. 원인 세 가지를 고쳤다. (1) 시각을 `new Date().getHours()` 로 읽어 **브라우저 시간대**를 따랐다 → 서울 시각(UTC+9, 서머타임 없음)으로 계산. (2) 토글을 한 번이라도 누르면 `hbtTheme` 에 `light|dark` 가 **영구 고정**되고 자동 복귀용 `resetThemeToAuto` 는 어디서도 호출되지 않아, 한 번 눌러 본 브라우저는 영영 안 바뀌었다 → 수동 선택은 **다음 자동 전환 시각(서울 07:00/22:00)까지만** 유지되는 만료형 JSON(`{"t","u"}`)으로 바꾸고, 지금 자동값과 같아지면 저장을 지운다. 예전 영구 고정값은 읽는 순간 만료형으로 이어받아 다음 전환 시각에 풀린다. (3) 30분 폴링 → 다음 07/22시에 맞춘 `setTimeout` 예약 + 탭 복귀·포커스·`storage` 이벤트 재계산. `index.html` 의 첫 렌더 전 스크립트도 같은 규칙으로 맞췄다(모듈 import 가 불가능해 복제하므로 두 곳을 같이 고쳐야 한다는 주석을 남김). 확인: Node 단위 25건을 시간대 5종(LA·서울·도쿄·런던·오클랜드)에서 통과, Chrome 에서 브라우저 시간대를 LA 로 바꾸고 가짜 시계로 서울 시각을 지정해 21건 통과 — 서울 23:00(LA 07시)→다크, 예전 고정 사용자 다음 날 08:00 복귀, 21:59:57 에서 시작해 아무것도 안 눌러도 22:00:01 에 다크 전환. 다른 탭 동기화는 구현했으나 자동 테스트는 하지 않음.
- **주요 파일**: `root-cloudflare/src/lib/theme.js`, `root-cloudflare/index.html`
- **관련 RDMD**: `RDMD/frontend/01-common/10-theme-auto-switch-seoul-record.md`

[▲ 목차로](#목차)

---

<a id="eee7550"></a>

### 312. 2026-09-21 — `eee7550`

- **hash (short)**: `eee7550`
- **hash (full)**: `eee75502b328e0dc9a143a51f3e9eb60ab12dbbd`
- **author**: nomura
- **message**: fix(loading): React 로딩 오버레이를 정적 마크업으로 옮겨 실제 대기 구간에 보이게(지연 없이 즉시 제거)
- **git**: `git show eee7550`
- **범위**: frontend (root-cloudflare) / 로딩 화면 · 성능
- **요약**: "Render.com 로딩 애니메이션이 Cloudflare(React)에도 적용돼 있나?" 확인 요청. **컴포넌트·CSS 는 옮겨져 있었지만 실제 로딩 구간에는 안 보였다.** 바닐라는 오버레이가 `index.html` 정적 마크업이라 첫 화면부터 뜨는데, React 는 오버레이를 React 가 직접 그려서 JS 번들(351KB)이 내려와 실행된 뒤에야 생기고 마운트 직후(0ms) 사라졌다. 느린 4G 실측에서 첫 페인트 1.9초, 오버레이는 3.2초에야 생겨 0.3초만 떠 있었고 1초 시점 캡처는 빈 화면이었다. → 오버레이를 `index.html` 정적 마크업으로 옮기고 `LoadingScreen.jsx` 는 "앱이 그려진 직후 치우는" 컨트롤러로 바꿨다. **작업 조건("일부러 2초 이상 지연하지 않는다")**: 최소 표시 시간 없이 앱이 뜨는 즉시 제거(느린 4G 실측 약 150ms — 페이드 포함), 오버레이는 처음 80ms 투명하게 시작해 빠른 재방문에서는 깜빡임 없이 아예 안 보이며(제한 없는 환경 실측: 앱 42ms에 오버레이 한 번도 안 보임), 6초 넘게 걸릴 때만 "오래 걸리고 있어요" 안내가 나타나고 앱이 끝내 안 뜨면 15초 뒤 "새로고침" 안내로 바뀐다. 처음엔 프레임 두 번을 기다리게 짰다가 빠른 환경에서 160ms 깜빡이는 걸 실측으로 잡아 프레임 대기를 뺐다. 오버레이를 첫 화면부터 띄우자 앱이 뜨는 시각이 3.2→5.5초로 늦어져 원인을 추적했다: (1) 오버레이 글자가 웹폰트를 받아 JS 와 대역폭 경쟁 → 시스템 폰트로 고정, (2) `logo.webp` 가 **519KB**(JS 번들보다 큼)인데 오버레이가 첫 화면부터 받음 → 240px 사본 `logo-loading.webp`(31KB) 사용(3.2초로 복귀), (3) 직전 디자인 커밋(`22ec329`)에서 넣은 외부 CDN 폰트 CSS 가 렌더 차단 → 비차단 로드로 변경. 그 밖에 페이지 바탕색을 테마 색으로 먼저 깔아 다크 모드 첫 화면 흰 번쩍임 방지, 다크 모드에서 묻히던 로고에 밝은 원형 바탕 추가, `AuthShell` 의 중복 `<LoadingScreen />` 제거. 확인: 8개 라우트 × 라이트/다크 16건 오버레이 제거, 느린 4G·아주 느린 회선·JS 차단(안내 문구 6초/15초) 시나리오 통과, 직전 테마 자동 전환 테스트 21건 회귀 없음. 알려진 한계: 첫 페인트는 앱 CSS(145KB) 렌더 차단을 기다림, 사이트 전체의 `logo.webp` 519KB 는 손대지 않음(별도 개선 후보), SPA 라우트 이동 시에는 오버레이 없음(이전과 동일).
- **주요 파일**: `root-cloudflare/index.html`, `src/components/LoadingScreen.jsx`, `src/styles/loading-screen.css`, `src/main.jsx`, `src/components/AuthShell.jsx`, `public/tier-media/tier-image/logo-loading.webp`(신규)
- **관련 RDMD**: `RDMD/frontend/01-common/11-loading-screen-record.md`

[▲ 목차로](#목차)

---

<a id="890f6b1"></a>

### 313. 2026-09-21 — `890f6b1`

- **hash (short)**: `890f6b1`
- **hash (full)**: `890f6b1cdf75906497ed6dc8cfdf304fac372783`
- **author**: nomura
- **message**: style(design): 디자인 현대화 2차 — 전 페이지 순회(공통 헤더·푸터·404, 티어표, 공지, 문의, 게시글 상세, 알림, 마이페이지, 메이커, 관리자)
- **git**: `git show 890f6b1`
- **범위**: frontend (root-cloudflare) / 전역 디자인
- **요약**: "사이트가 디자인 고도화된 게 맞나? 부족하면 모든 부분을 돌아가며 더 현대화" 요청. 1차(`22ec329`)는 일부 화면만 다뤄 현대적인 화면과 옛 화면이 섞여 있었으므로 전 페이지를 라이트·다크·모바일로 캡처해 화면별로 고쳤다. **공통 셸**(새 `app-shell.css`): 헤더를 반투명 유리 바로(블러는 `::before` 에만 — `.side-menu` 가 header 안의 `position:fixed` 라 header 에 직접 걸면 모바일 사이드 메뉴가 깨지므로), 메뉴 알약 hover·드롭다운 카드·로그인 버튼 강조색, 푸터를 소개+바로가기+버전으로 확장하고 본문이 짧아도 화면 바닥에 붙게(`Layout` 에 `.app-body/.app-main`), 404 를 큰 숫자+버튼 3개로(기존 `<a href="/">` 전체 새로고침 → `<Link>`), 빈 상태를 점선 카드로. **화면별**: 티어표(굵은 각진 테두리→둥근 1px+그림자, 9px 글자→11px, 등급별 색 테마 유지), 공지(컬럼을 카드로·굵은 색 띠 제거), 문의(굵은 검정 테두리+오프셋 그림자 neo-brutalist → 토큰 기반, 다크에서 입력창 글자 검정 고정/등록 버튼이 회색이던 것 수정), 게시글 상세(**데스크톱 컨테이너 규칙이 아예 없어** 작성자 줄이 가장자리에 붙고 "댓글 0"이 잘리던 것 → 컨테이너 신설, 신고 모달 포함 토큰화), 알림(강조색 탭·안 읽음 왼쪽 막대), 마이페이지 파랑 강조→사이트 강조색, 메이커 페이지 크롬(라이트에서 가장 무거웠던 검정+노랑 2px 버튼→알약 버튼, 흰 배경에서 안 읽히던 노란 제목 대비 개선 — 캡처/내보내기 영역은 손대지 않음), 관리자(원색으로 꽉 찬 필터 바→옅은 틴트 바+`--accent` 로 섹션 색 정체성 유지, `.admin-container` 를 CSS 가 `.admin-main` 만 정의해 폭 제한이 없던 것 수정). 기존 주석은 유지하고 값만 토큰(`--bg-elevated` 등)으로 바꿨다. 확인: 전 페이지 라이트/다크 캡처 대조, 모바일 390px(홈·티어표·게시판·공지·문의·404·사이드 메뉴 열기), 회귀 — 마이페이지 프로필/닉네임 브라우저 테스트·포커 전체 플레이·테마 자동 전환 21건 모두 통과. 한계: 홈 퀵카드의 동일 로고 아이콘은 예전 결정이라 유지, 관리자 하단 폼/차단 목록은 표면 색만 토큰화, 공지 DB 의 깨진 글자("9? 11? ????")는 데이터 문제.
- **주요 파일**: `root-cloudflare/src/styles/app-shell.css`(신규), `components/Footer.jsx`, `components/Layout.jsx`, `pages/LegacyRedirect.jsx`, `main.jsx`, `styles/{admin-manage,common,contact_us,custom-maker,custom-maker_post,my-page,notice,notifications,post_detail,tier-board}.css`
- **관련 RDMD**: `RDMD/frontend/01-common/12-design-modernization-2-record.md`

[▲ 목차로](#목차)

---

<a id="dd17575"></a>

### 314. 2026-09-21 — `dd17575`

- **hash (short)**: `dd17575`
- **hash (full)**: `dd1757587aef8a5280e2c321dc48a99724d5b78e`
- **author**: nomura
- **message**: feat(event): 이벤트 페이지 신설 — 매일 간단 퀴즈 · 제작 티어표 공개(뼈대·관리자 전용) · 메모리 게임 + 다크 모드 전용 로고 조명
- **git**: `git show dd17575`
- **범위**: frontend (root-cloudflare) + backend / 이벤트 · 공통 로고
- **요약**: "어두움 상태일 때만 로고 라이트가 켜지게" + "이벤트 페이지를 만들고 3종(매일 퀴즈 · 제작한 티어표 공개 · 메모리 게임)" 요청. **로고 조명**: 직전 로딩 작업(`eee7550`)에서 넣은 조명 규칙이 `Header_Footer.css` 의 `.logo-img` 한 자리에만 걸려 있어 푸터·홈 인트로·로그인 화면의 같은 로고에는 안 들어왔다. 규칙을 `app-shell.css` 한 곳(`[data-theme="dark"]` 전용)으로 모아 헤더·푸터를 함께 걸고, 밝음 상태에는 규칙 자체를 두지 않았다(로고가 투명 배경+어두운 잉크라 밝은 배경에서는 원본이 가장 또렷하다). CDP 실측 확인 — 밝음: 네 자리 모두 `background: rgba(0,0,0,0)` / `filter: none`, 어두움: 모두 radial-gradient + `drop-shadow(...) brightness(1.08)`. **이벤트 페이지(`/event`)**: 헤더의 "이벤트 (준비 중)"를 실제 링크로 바꾸고 행운 뽑기와 같은 해시 탭(`#quiz`/`#showcase`/`#memory`)으로 3종을 담았다. 포인트·순위가 걸린 기능이라 **판정에 필요한 값은 전부 서버가 정한다** — 프론트는 보기 번호와 "이 단계 다 맞췄다"는 신호만 보낸다. ① **매일 간단 퀴즈**: "{캐릭터}는 어느 티어인가요?" 3지선다(티어 + 갑·을·병·정 급까지). 안 푼 문제의 정답은 응답에서 뺐고, `{userId, quizDate}` 유니크 + 한국 시간 0시 기준(`getKstDateString()`)으로 하루 1회. 맞히면 가중치 추첨으로 1~1000P — **1~5P 60% / 6~20P 22% / 21~50P 10% / 51~120P 5% / 121~300P 2.2% / 301~600P 0.6% / 601~1000P 0.2%**(요청대로 작은 금액이 가장 흔하고 커질수록 희박). 지갑은 기존 `LuckProfile.points` 공용. 출제 데이터는 백엔드에 342명을 복사하지 않고 `backend/data/tierCatalog.js` 가 프론트 `src/data/tiers.json` 을 직접 읽게 했다(티어표를 고칠 때 두 곳이 어긋나지 않게, 읽기 실패 시 `[]` 로 서버 보호). ② **제작한 티어표 공개**: 요청대로 **뼈대만 · 정식 발매 X** — 라우트 4개 전부 `requireAdmin` 이라 일반 회원 토큰은 403(화면만 숨긴 게 아니다). 흐름은 draft → 접수 열기 → 마감 시각에 등록 차단 → 기본 **마감+30분**(관리자 조정 가능)에 스케줄러가 발표하거나 관리자가 "지금 결과 발표" → **참가자 전원에게 알림**(`Notification` 타입 `event_result` 추가). 정식 오픈 시 조회·출품 두 줄만 `requireAuth` 로 바꾸면 되도록 라우터에 주석을 남겼다. ③ **메모리 게임**: 4×4 → 6×6 → 8×8 3단계. 배치도 시간도 서버가 쥔다(다음 단계 카드는 통과해야 내려주고, 기록은 서버 시계로 계산, 한 쌍당 150ms 미만이면 무효). 완주 시 총 기록 + 단계별 기록 저장, 순위표는 비회원도 보되 로그인하면 내 최고 기록이 함께 오고, 관리자가 기간을 정산하면 1위에게 1000P + 알림. 작업 중 **캐릭터 이미지가 전부 깨지는 버그**를 잡았다: 서버가 내려주는 `tier-image/6 tier/....webp`(접두사·공백 포함)를 `<img src>` 에 그대로 넣었기 때문으로, 행운 뽑기·사다리와 같이 `lib/paths.js` 의 `tierImageUrl()` 로 감싸 해결(`/tier-media/tier-image/6%20tier/...`). 확인: API 테스트 51건(3지선다 생성·정답 은닉·하루 1회 409·오답 0P/정답 지급 반영·확률표 합계 100%·카드 16/36/64·너무 빠른 신고 거부·서버 계산 totalMs·관리자 정산 1000P·공개 403/401·revealAt 자동 계산·중복 출품 409·참가자 알림) 통과, 브라우저 테스트 27건(헤더 링크, 퀴즈 전 과정 + **이미지 실제 로드(naturalWidth>0)**, 메모리 3단계 완주 21.95초 + 카드 이미지 로드, 순위표, 일반 회원 "준비 중" vs 관리자 폼) 통과. 테스트용 임시 계정·기록은 모두 삭제했다. 한계: 티어표 공개는 뼈대라 참가 작품 선택 UI·당첨자 선정 기준이 아직 없고, 메모리 기간 마감은 관리자가 정산 API 를 호출하는 수동 방식이며, 퀴즈는 캐릭터 단위 랜덤이라 같은 캐릭터가 다시 나올 수 있다.
- **주요 파일**: `root-cloudflare/src/pages/EventPage.jsx`(신규), `src/components/Event{Quiz,Memory,Showcase}Panel.jsx`(신규), `src/styles/event.css`(신규), `src/App.jsx`, `src/components/Header.jsx`, `src/styles/{app-shell,Header_Footer}.css`, `backend/routes/eventRoutes.js`·`controllers/eventController.js`·`data/tierCatalog.js`·`models/Event{QuizAttempt,MemorySession,Showcase,ShowcaseEntry}.js`(신규), `backend/models/Notification.js`, `backend/server.js`
- **관련 RDMD**: `RDMD/frontend/13-event/01-event-page-record.md`, `RDMD/backend/09-event/01-event-api-record.md`

[▲ 목차로](#목차)

---

<a id="68baa9d"></a>

### 315. 2026-09-21 — `68baa9d`

- **hash (short)**: `68baa9d`
- **hash (full)**: `68baa9d94a5e32c88be7b474e776c7b539d2590b`
- **author**: nomura
- **message**: feat(header): 상단 메뉴 3개 → 5개 — 이벤트를 자체 드롭다운으로 독립, 공지·소식(공지사항/새 소식/문의하기) 신설
- **git**: `git show 68baa9d`
- **범위**: frontend (root-cloudflare) / 공통 헤더 · 네비게이션
- **요약**: "헤더에 메뉴바 목록을 좀 더 추가해달라" 요청. 작업 전 상단 메뉴는 **티어표·커스텀 메이커·행운 뽑기 3개뿐**이라 (1) 공지사항·새 소식·문의하기는 푸터와 홈에만 링크가 있어 **헤더에서는 갈 수가 없었고**, (2) 직전 커밋(`dd17575`)에서 임시로 "커스텀 메이커" 드롭다운에 넣어 둔 **이벤트가 성격이 달라 찾기 어려웠다**. → `[로고] 티어표▼ 커스텀 메이커▼ 이벤트▼ 공지·소식▼ 행운 뽑기▼` 5개 구성으로 바꿨다. **이벤트**(신설): 매일 간단 퀴즈 / 티어표 공개 / 메모리 게임 — 이벤트 페이지 해시 탭(`/event#quiz`·`#showcase`·`#memory`)과 1:1. **공지·소식**(신설): 공지사항(`/notice/all`) / 새 소식(`/notice/news`) / 문의하기(`/inquiry`). 커스텀 메이커는 제작하기·게시판만 남겼고 티어표·행운 뽑기는 그대로. 메뉴 정의(`MENUS`)를 데스크톱 드롭다운과 모바일 사이드 메뉴가 공유하므로 배열 한 곳만 고쳐 **모바일 아코디언에도 같은 5개가 반영**된다. 늘리고 나니 **769~790px 구간에서 헤더 오른쪽(테마·후원·로그인·햄버거)이 화면 밖으로 17px 밀려 가로 스크롤**이 생기는 것을 폭별 실측으로 잡았다 (800px 은 정상, 780px 에서 `.header-right` 오른쪽 끝 771 > 뷰포트 765). 768px 이하는 어차피 햄버거+사이드 메뉴로 넘어가므로 **769~1024px 구간에서만** 메뉴 간격·여백·글자를 줄이는 규칙을 `app-shell.css` 에 추가해(gap 8→2px, padding 8/12→8/8px, font 15→14px, margin-left 15→8px) 메뉴를 숨기지 않고 해결했다. 덤으로 홈 퀵카드에 남아 있던 `• 이벤트 (준비 중)` 비활성 항목을 실제 링크로 바꾸고, 그러면서 쓰이지 않게 된 `Soon` 헬퍼를 제거했다(헤더 쪽 `item.soon` 처리는 `Header.jsx` 에 그대로 유지). 확인: 폭 13종(1920~769px)에서 겹침·가로 스크롤 0, 드롭다운 5개가 1280px 화면 안에 모두 들어옴, 실제 클릭 이동 4건(메모리 게임/문의하기/새 소식/공지사항), 모바일 390px 사이드 메뉴 5개·아코디언·이동 후 닫힘, 라이트/다크 드롭다운 캡처 대조, 이벤트 페이지 브라우저 테스트 27건 회귀 통과. 알려진 것: 모바일 홈 `.quick-card` 의 1px 반올림 넘침은 메뉴를 열기 전에도 동일해 이번 변경과 무관하다.
- **주요 파일**: `root-cloudflare/src/components/Header.jsx`, `src/styles/app-shell.css`, `src/pages/Home.jsx`
- **관련 RDMD**: `RDMD/frontend/01-common/13-header-menu-expand-record.md`

[▲ 목차로](#목차)

---

<a id="1457385"></a>

### 316. 2026-09-21 — `1457385`

- **hash (short)**: `1457385`
- **hash (full)**: `1457385d69007329e89a51485b3d9e3acc936082`
- **author**: nomura
- **message**: fix(header): 공지·소식 메뉴에서 문의하기 제거 — 문의는 푸터로 충분
- **git**: `git show 1457385`
- **범위**: frontend (root-cloudflare) / 공통 헤더 · 네비게이션
- **요약**: 직전 커밋(`68baa9d`)에서 새로 만든 "공지·소식" 드롭다운에 문의하기를 함께 넣었는데, "문의하기는 굳이 넣을 필요가 없잖아"라는 창시자 지시로 뺐다. 문의는 푸터에 링크가 있어 헤더에까지 둘 이유가 없다. 공지·소식은 **공지사항(`/notice/all`) · 새 소식(`/notice/news`) 2항목**만 남는다. `/inquiry` 페이지와 푸터 링크는 그대로다. 확인: 헤더 메뉴 5개·구성 검사, 헤더 어느 드롭다운에도 `/inquiry` 가 없음, 푸터 문의하기 링크 유지, 폭 13종(1920~769px) 겹침·가로 스크롤 0, 클릭 이동(새 소식·공지사항·메모리 게임), 모바일 사이드 메뉴 — 전부 재통과.
- **주요 파일**: `root-cloudflare/src/components/Header.jsx`
- **관련 RDMD**: `RDMD/frontend/01-common/13-header-menu-expand-record.md`

[▲ 목차로](#목차)

---

<a id="0c27b37"></a>

### 317. 2026-09-21 — `0c27b37`

- **hash (short)**: `0c27b37`
- **hash (full)**: `0c27b3773f33a6a866d8e74b07a54ee1c661c7e4`
- **author**: nomura
- **message**: feat(header): 데스크톱 드롭다운을 hover → 클릭식으로 + 사이드 메뉴 하위 항목 간격 축소(83→46px)
- **git**: `git show 0c27b37`
- **범위**: frontend (root-cloudflare) / 공통 헤더 · 네비게이션
- **요약**: "메뉴바 각 드랍다운 토글은 이제 클릭하면 나오는 거고, 안에 active 는 간격이 너무 떨어졌으니 조금 줄여달라" 요청. **클릭식**: 예전에는 `.nav-item:hover .dropdown` 순수 CSS 라 마우스만 올려도 열렸다. `Header.jsx` 가 열린 항목 인덱스(`deskOpen`)를 들고 해당 `.nav-item` 에 `.open` 을 붙이도록 바꾸고 CSS 는 `.desktop-nav .nav-item.open` 기준(펼침·화살표 회전·트리거 강조)으로 옮겼다. 애니메이션은 그대로. 클릭 열림 / 다른 메뉴 클릭 시 교체 / 재클릭 닫힘 / 바깥 클릭·다른 헤더 컨트롤 클릭·`Esc` 닫힘 / 항목 선택 시 이동+닫힘 / 마우스가 벗어나도 유지, `aria-haspopup`·`aria-expanded` 부여. 바깥 클릭·Esc 리스너는 열려 있을 때만 건다. 기존 알림·프로필 패널과는 각자 document click 로 닫혀 상호배타가 유지된다. **간격**: 요청의 "active"는 사이드 메뉴에서 펼쳐진 하위 항목(`.side-dropdown.active`)으로 해석했다(데스크톱 드롭다운은 간격이 적정). 한 줄이 **실측 83px** 이던 원인은 모바일 규칙의 `min-height:44px` 가 `content-box` 라 패딩 24px 이 더해져 링크만 68px 이 된 데다 `li` margin 15px 이 겹친 것. 하위 항목만 min-height 를 풀고 패딩 `11px 8px 11px 12px`, li 간격 6px 로 **한 줄 46px(터치 영역 40px)** 로 줄였고 최상위 토글(83px)은 그대로 둔다. 햄버거가 데스크톱 폭에도 있어 규칙은 미디어쿼리 밖 `app-shell.css` 에 두고 기존 `.side-menu ul li a` 보다 명시도를 높였다. 확인(실제 마우스·키보드 입력): hover 만으로 열리지 않음, 클릭·교체·재클릭·바깥 클릭·Esc·항목 선택, 다크 모드, 사이드 메뉴 간격 83→46px(1280px 폭에서 연 경우 포함), 회귀 — 헤더 구성/폭별 레이아웃 테스트, 이벤트 페이지 테스트 27건 통과. 한계: 메뉴 항목 간 ↑↓ 키보드 이동은 아직 없다.
- **주요 파일**: `root-cloudflare/src/components/Header.jsx`, `src/styles/Header_Footer.css`, `src/styles/app-shell.css`
- **관련 RDMD**: `RDMD/frontend/01-common/14-header-dropdown-click-record.md`

[▲ 목차로](#목차)

---

<a id="5cc05ee"></a>

### 318. 2026-09-21 — `5cc05ee`

- **hash (short)**: `5cc05ee`
- **hash (full)**: `5cc05eebfbfcc206c045d09e2c80ff45cfb50294`
- **author**: nomura
- **message**: refactor(header): 공지·소식 메뉴를 맨 앞으로 이동
- **git**: `git show 5cc05ee`
- **범위**: frontend (root-cloudflare) / 공통 헤더 · 네비게이션
- **요약**: "헤더에 추가된 공지·소식을 맨 앞으로" 요청. `Header.jsx` 의 `MENUS` 맨 앞으로 옮겨 상단 순서가 **공지·소식 → 티어표 → 커스텀 메이커 → 이벤트 → 행운 뽑기** 가 됐다. `MENUS` 를 데스크톱 드롭다운과 모바일 사이드 메뉴가 공유하고 열린 항목도 배열 인덱스로 관리하므로 사이드 메뉴 아코디언에도 같은 순서가 반영되며 다른 코드 수정은 필요 없었다. 확인: 메뉴 구성·순서, 폭 13종(1920~769px) 겹침·가로 스크롤 0, 클릭식 드롭다운 동작(인덱스 재매핑 후 재검증), 사이드 메뉴 순서, 이벤트 페이지 테스트 27건 통과.
- **주요 파일**: `root-cloudflare/src/components/Header.jsx`
- **관련 RDMD**: `RDMD/frontend/01-common/13-header-menu-expand-record.md`

[▲ 목차로](#목차)

---

<a id="8ef5db4"></a>

### 319. 2026-09-21 — `8ef5db4`

- **hash (short)**: `8ef5db4`
- **hash (full)**: `8ef5db48e0635e04a7c5c1404a3e79f400193229`
- **author**: nomura
- **message**: fix(tier-class): 5티어 하야미 타이키 중복 항목(이미지 없는 상자) 제거
- **git**: `git show 8ef5db4`
- **범위**: frontend (root-cloudflare) / 공식 티어표 데이터
- **요약**: "5티어에 하야미 타이키 이름이 겹치는데 이미지 없는 상자만 없애달라" 요청. `tiers.json` 5티어 병급에 같은 이름이 두 번 있었고, `5 tier/hayami taiki.jpg` 는 실제 파일이 있는 정상 항목, `5 tier/hayami taiki.webp` 는 **파일이 없는 항목**이라 이미지 없는 상자로 보였다. 후자만 삭제했다. 확인: 5티어에서 하야미 타이키 1회, 1~9티어 전 페이지 이미지 로딩 실패 0건, 데이터 전체를 파일 존재 여부로 대조해 이미지 없는 항목 0건. `tiers.json` 은 이벤트 퀴즈 출제에도 쓰여 퀴즈에서 이미지가 없는 캐릭터가 나올 가능성도 함께 사라졌다. 참고(미수정): 7티어에 카타쿠라가 이름·이미지까지 동일하게 두 번 있으나 이미지가 있어 이번 범위에서 제외했다.
- **주요 파일**: `root-cloudflare/src/data/tiers.json`
- **관련 RDMD**: `RDMD/frontend/02-tier-class/08-hayami-taiki-duplicate-record.md`

[▲ 목차로](#목차)

---

<a id="8f75701"></a>

### 320. 2026-09-21 — `8f75701`

- **hash (short)**: `8f75701`
- **hash (full)**: `8f75701488a16d1fe2aae260ee0d3660adfe30bb`
- **author**: nomura
- **message**: fix(tier-class): 7티어 카타쿠라 중복 항목 제거
- **git**: `git show 8f75701`
- **범위**: frontend (root-cloudflare) / 공식 티어표 데이터
- **요약**: "중복 없애" 요청 — 직전 커밋(`8ef5db4`)에서 알려 둔 7티어 카타쿠라 중복. 을급에 이름·이미지(`7 tier/katakura.webp`)가 같은 항목이 2번째·5번째 자리에 두 번 있어 뒤쪽(5번째)만 삭제했다. 확인: 7티어에서 카타쿠라 1회(이미지 37→36개), 1~9티어 깨진 이미지 0건, 데이터 전체 이름 중복 0건·이미지 파일 누락 0건. 참고(미수정): 이름이 다른데 이미지가 같은 3건(7 코모리 켄지/코모리, 9 카케무사 미도 코사쿠/*미도 코사쿠, 9 *야시키 마시나리/*야사키 마사나리)은 표기 차이·별칭일 수 있어 그대로 뒀다.
- **주요 파일**: `root-cloudflare/src/data/tiers.json`
- **관련 RDMD**: `RDMD/frontend/02-tier-class/08-hayami-taiki-duplicate-record.md`

[▲ 목차로](#목차)

---

<a id="6e2f83d"></a>

### 321. 2026-09-21 — `6e2f83d`

- **hash (short)**: `6e2f83d`
- **hash (full)**: `6e2f83de0c9d139c3b3cd5499582523338536905`
- **author**: nomura
- **message**: feat(event): 관리자 페이지 "이벤트 관리" 신설 — 메모리 게임 기록 이벤트를 관리자가 열고 닫고 정산 + 티어표 공개 관리를 관리자 페이지로 이전
- **git**: `git show 6e2f83d`
- **범위**: frontend (root-cloudflare) + backend / 이벤트 · 관리자
- **요약**: "티어표 공개 같은 건 관리자 전용 페이지에서 관리하고, 메모리 게임 기록 이벤트도 관리자 페이지에서 관리자가 직접 열 수 있게" 요청. **백엔드**: 메모리 게임이 언제나 열려 있고 "정산 안 된 기록 전부"가 암묵적 한 기간이던 구조를 **관리자가 여닫는 회차(`EventMemoryPeriod`)** 로 바꿨다. 상태 draft→open→closed→settled, 동시에 열 수 있는 회차는 하나뿐, 열린 회차가 있을 때만 게임 시작(`409 NO_OPEN_PERIOD`), 1위 상금은 **1000P 이상**(상한 1,000,000P), 마감 시각(`endsAt`)이 지나면 자동으로 **닫히기만** 하고 상금은 관리자가 정산을 눌러야 지급된다(포인트가 나가는 일이라 자동 지급하지 않음). 순위는 회차 단위(`EventMemorySession.periodId`)이며 **한 사람당 최고 기록 1개**만 올린다(전에는 같은 사람 기록이 순위를 채울 수 있었다). 판 도중 회차가 닫히면 그 판은 기록되지 않고(`PERIOD_CLOSED`), 정산은 1위 지갑 지급 + 알림, 이미 정산한 회차는 409 라 중복 지급이 없고, 기록이 없으면 상금 없이 종료한다. 관리 API 3개(`GET /memory/admin`, `POST /memory/period`, `POST /memory/period/status`)는 전부 `requireAdmin`, 기존 `POST /memory/settle` 은 제거. 스케줄러는 `startEventScheduler` 로 바꿔 티어표 공개와 회차 자동 마감을 함께 돌린다. **프론트**: 관리자 대시보드에 **"이벤트 관리"** 섹션(`AdminEventManager.jsx`, `#admin-events`)을 신설해 (1) 기록 이벤트 만들기·열기·닫기·정산·삭제(확인창, 정산 결과 안내, 상태별로 맞는 버튼만 노출)와 (2) 이벤트 페이지에 있던 **티어표 공개 관리 폼을 이전**(저장/접수 열기/접수 닫기/지금 발표, 참가 목록)했다. 이벤트 페이지의 티어표 공개 탭은 관리자 포함 모두 "준비 중"(관리자에게는 관리자 페이지 링크만), 메모리 탭은 기록 이벤트 상태 카드를 보여주고 열려 있지 않으면 시작 버튼이 비활성("진행 중인 이벤트 없음")이며 마감/정산된 회차는 최종 순위·우승자를 보여준다. 시각·기록 표시 유틸은 `lib/eventFormat.js` 로 모았다. 작업 중 모바일에서 관리 표가 찌그러지는 것을 스크린샷으로 잡아 표를 가로 스크롤 컨테이너로 감싸 고쳤다. 확인: API 62건(열린 회차 없음·접근 제어·입력 검증·실제 3단계 플레이·최고 기록 1개·진행 중 수정·닫기/자동 마감·정산 상금·알림·중복 정산 불가 등) 통과, 브라우저 테스트(회원/관리자 세션) 통과 — 열기→회원 화면 반영→게임 시작→닫기→정산(지갑 +1500P·알림)·티어표 공개 저장/열기/닫기/발표·다크·모바일, 기존 이벤트 페이지/API 테스트 회귀 통과. 한계: 관리자 목록은 최근 10건, 회차 도입 이전 기록(`periodId` 없음)은 순위에 안 들어가며, 티어표 공개의 당첨자 선정 UI 는 정식 공개 때 붙인다.
- **주요 파일**: `backend/models/EventMemoryPeriod.js`(신규), `backend/models/EventMemorySession.js`, `backend/controllers/eventController.js`, `backend/routes/eventRoutes.js`, `backend/server.js`, `root-cloudflare/src/components/AdminEventManager.jsx`(신규), `src/styles/admin-event.css`(신규), `src/lib/eventFormat.js`(신규), `src/pages/AdminDashboard.jsx`, `src/components/EventShowcasePanel.jsx`, `src/components/EventMemoryPanel.jsx`, `src/styles/event.css`
- **관련 RDMD**: `RDMD/frontend/13-event/02-admin-event-management-record.md`, `RDMD/backend/09-event/02-memory-period-record.md`

[▲ 목차로](#목차)

---

<a id="057c870"></a>

### 322. 2026-09-22 — `057c870`

- **hash (short)**: `057c870`
- **hash (full)**: `057c87033dd3fc243852cc6ccb7e8d9fc3e7c99f`
- **author**: nomura
- **message**: style(admin): 관리자 페이지 버튼 간격 확대 — 표 안 조작 버튼 8px 공통 규칙, 공지 에디터 툴바 8px
- **git**: `git show 057c870`
- **범위**: frontend (root-cloudflare) / 관리자 페이지 스타일
- **요약**: "관리자 페이지에서 간격이 너무 붙어있는 버튼을 확인하고 충분한 거리를 내라" 요청. 화면의 보이는 버튼 121개를 CDP 로 실측해 같은 줄 가로 8px 미만 / 같은 열 세로 6px 미만인 쌍을 찾았다 — **50건**(1200px 기준): 공지 표(수정·고정/고정 해제·삭제, **"고정 해제↔삭제"는 0px**), 문의 표(상세·삭제), 차단/회원 표(차단·삭제), 이벤트 관리 표(수정·열기/닫기·정산·삭제)는 4px, 공지 에디터 툴바도 4px. 버튼마다 따로 준 개별 margin 이라 간격이 들쭉날쭉했던 것이 원인이다. **표 안 조작 버튼 공통 규칙**(`.admin-table td > button` 등, `margin: 3px 4px`)을 `admin-manage.css` 끝에 추가해 버튼 사이 8px, 칸이 좁아 줄이 바뀔 때 줄 사이 6px 이 되게 했고 양 끝 버튼은 바깥 여백 0 으로 정렬을 지켰다. 이벤트 관리 표의 개별 4px 규칙(`admin-event.css`)은 제거했고, 공지 에디터 툴바 gap 은 4→8px. 버튼 크기·색·글자는 그대로다. 확인: 같은 실측을 폭 1200/900/390px 에서 재실행해 좁은 쌍 **0건**, 공지·이벤트 관리·차단 표 캡처 확인, 측정용 임시 회차 전부 삭제.
- **주요 파일**: `root-cloudflare/src/styles/admin-manage.css`, `src/styles/admin-event.css`
- **관련 RDMD**: `RDMD/frontend/07-admin/10-admin-button-spacing-record.md`

[▲ 목차로](#목차)

---

<a id="59ca426"></a>

### 323. 2026-09-22 — `59ca426`

- **hash (short)**: `59ca426`
- **hash (full)**: `59ca426072c648b6d87be7e4b4cfe21d3c98d1d1`
- **author**: nomura
- **message**: feat(admin): 관리자 전용 "빠른 이동" 태그 바 — 기능 태그를 누르면 해당 섹션으로 스크롤(sticky·스크롤 스파이·해시 연동)
- **git**: `git show 59ca426`
- **범위**: frontend (root-cloudflare) / 관리자 페이지
- **요약**: "관리자 전용 퀵버튼 페이지네이션을 만들고, 관련 태그 버튼을 누르면 그 기능으로 스크롤해 내려가게" 요청. 관리자 대시보드는 댓글·커스텀 메이커 신고·공지·이벤트·차단이 한 화면에 길게 이어져 아래 기능까지 한참 내려가야 했다. 맨 위에 **"빠른 이동" 태그 바**(`AdminQuickNav.jsx`)를 추가했다 — 💬댓글 · 🎨커스텀 메이커 신고 · 📢공지 · 🃏메모리 기록 이벤트 · 🖼️티어표 공개 · 🚫차단(페이지 순서와 동일), 개수 배지(신고는 처리할 것이라 빨간색, 0이면 숨김)와 `↑ 맨 위` 버튼. **헤더 바로 아래에 고정(sticky)**, 누르면 부드럽게 스크롤하되 헤더+바 높이를 실측해 섹션이 그 아래 16px 자리에 멈춰 제목이 가려지지 않는다. 스크롤 위치에 따라 현재 섹션의 태그가 강조되는 **스크롤 스파이**(맨 아래면 마지막 태그, 태그를 눌러 이동하는 동안에는 잠가 지나치는 태그가 깜빡이지 않게), **주소 해시 연동**(`replaceState` 라 히스토리가 쌓이지 않음, `/admin#admin-notices` 로 열면 데이터 로딩 후 해당 섹션으로 이동 — 표가 그려지기 전에 스크롤하면 위치가 어긋나 기존 `AdminEventManager` 의 마운트 즉시 스크롤은 제거하고 대시보드가 한 번만 처리, 이벤트 페이지의 `/admin#admin-events` 링크도 정확히 도착), 접근성(실제 링크라 Tab/Enter, `aria-current`, 도착 섹션 포커스, OS 모션 줄이기면 즉시 이동), 모바일은 줄바꿈 대신 태그 줄 가로 스크롤 + 활성 태그 자동 노출. 작업 중 다크 모드에서 전역 `[data-theme="dark"] a { color: 링크 파랑 }` 이 명시도가 높아 태그 글자가 파랗게 나오는 것을 잡아 `.admin-quicknav` 아래 선택자로 고쳤다. 확인: 브라우저 테스트(관리자 세션) 통과 — 6개 태그 각각 클릭 시 섹션이 바 아래 16px 자리에 정확히 정지·태그 활성·해시 갱신, 히스토리 미증가, 스파이 6구간, 맨 위 버튼, 해시로 열기, 키보드, 헤더 드롭다운이 바에 안 가려짐, 모션 줄이기, 다크/모바일, 이벤트 관리 회귀 통과. 참고(기존 문제, 미수정): 모바일 390px 에서 관리자 표가 화면보다 넓어 페이지가 가로로 넘친다(변경 전에도 714px).
- **주요 파일**: `root-cloudflare/src/components/AdminQuickNav.jsx`(신규), `src/styles/admin-quicknav.css`(신규), `src/pages/AdminDashboard.jsx`, `src/components/AdminEventManager.jsx`
- **관련 RDMD**: `RDMD/frontend/07-admin/11-admin-quicknav-record.md`

[▲ 목차로](#목차)

---

<a id="76be645"></a>

### 324. 2026-09-22 — `76be645`

- **hash (short)**: `76be645`
- **hash (full)**: `76be645e41b89ca0a60359222ad01dbca8c12958`
- **author**: nomura
- **message**: feat(event): 제작한 티어표 공개 정식 오픈 — 회원 출품(새로 제작/올린 글)·투표, 관리자 접수 시작 예약·우승작 직접 선정 또는 투표 자동 집계 발표
- **git**: `git show 76be645`
- **범위**: frontend (root-cloudflare) + backend / 이벤트 · 관리자
- **요약**: "접수 상태가 되면 티어표 공개 페이지에서 직접 이벤트용 티어표를 제작해 올리거나 이미 올린 게시글로 참가하고, 우승자는 관리자가 직접 뽑거나 투표 자동 집계로 포인트를 주며, 관리자 페이지에서는 접수 시작을 날짜로 예약하고 참여자 중 직접 우승자를 선정하거나 결과 공개일에 자동으로 투표 수를 계산해 발표" 요청. 이전엔 "뼈대 · 관리자 전용"이었던 것을 **회원에게 정식 공개**했다. **백엔드**: 회차 상태를 draft→**scheduled(예약)**→open→closed→revealed 로 확장(진행 중 회차는 하나뿐). 스케줄러가 예약 시각에 자동 오픈·마감 시각에 자동 마감·공개일에 자동 발표한다. 회원 API — 현황(비회원 구경 가능, draft 숨김), 내 공개 게시글 목록, **출품**(내 글만·공개 글만·1인 1작품), 출품 취소(모인 표도 삭제), **투표**(1인 1표·다른 작품이면 이동·같은 작품이면 취소·**내 작품 불가**, 마감 후에도 공개일까지). 참가·투표는 이메일 인증 일반 회원만(관리자·미인증 계정 403), **투표 수는 발표 전 회원에게 내려주지 않는다**(눈치 투표 방지, 표는 별도 카운터 없이 집계). 우승 방식 2가지 — 투표 1위 자동 선정(동률은 먼저 낸 작품, 무투표면 우승자 없음) / 관리자 직접 선정(선정 전엔 공개일이 지나도 "선정 대기"로 기다림), 관리자가 선정해 두면 표 수보다 우선. 발표는 상태를 원자적으로 선점해 스케줄러·버튼이 동시에 와도 **상금이 한 번만** 지급되고, 우승자에게는 우승 알림, 출품자·투표자 전원에게 결과 알림. 관리자 API(`/showcase/admin`·`/save`·`/status`)로 옛 `POST /showcase`·`/reveal` 대체. 닉네임 변경 시 출품·투표·메모리 기록의 표시 닉네임도 갱신(모델 주석에는 적혀 있었지만 실제로는 빠져 있던 것을 바로잡음). **프론트**: 이벤트 페이지 탭을 예정(카운트다운)/접수 중/투표 중/발표(우승 카드·득표순 순위) 화면으로 재작성 — 참가하기 두 갈래(① 커스텀 메이커 `?event=` 로 새로 만들어 업로드하면 **게시판 업로드와 동시에 자동 출품**, ② 내 공개 게시글 골라 참가), 투표 갤러리(내 표 표시·표 이동/취소). 커스텀 메이커에 이벤트 배너와 업로드 창의 "이벤트에 참가하기" 체크박스 추가. 관리자 페이지 티어표 공개 관리를 재작성 — **접수 시작 예약**(날짜 입력→"예약하기"), 지금 열기, 마감, 우승 방식 선택, 회차 표(선정 대기 배지), 참가작·득표 표에서 **[우승작으로 선정]**, 확인창을 거치는 발표. 예약·열기가 거절되면 입력 내용을 잃지 않도록 폼을 복원. 확인: API 94건(예약→시간 경과로 자동 open/closed/자동 발표, 소유권·공개 여부·중복·자격, 투표 규칙, 상금 1회·알림, 직접 선정 우선·선정 대기, 무투표/무출품, 동시 발표) 통과, 브라우저 49건(관리자 예약→회원 예정 화면→자동 오픈→내 글로 참가→메이커에서 새로 만들어 자동 참가→투표→직접 선정 발표→결과 화면, 다크/모바일) 통과, 이벤트 페이지·관리자 이벤트·메모리 기록·빠른 이동 회귀 통과. 한계: 우승자·상금은 1명분, "신뢰도"는 가중치 없이 인증 회원 1인 1표로 갖춤, 진행 중 원본 게시글 삭제 시 "티어표 보기" 링크만 끊김. 참고: DB 에 제가 만들지 않은 "테스트" 회차(발표 완료)가 1건 있어 건드리지 않고 그대로 두었고, 테스트는 진행 중 회차가 있으면 실행하지 않도록 가드를 뒀다.
- **주요 파일**: `backend/models/EventShowcase.js`, `backend/models/EventShowcaseVote.js`(신규), `backend/controllers/eventController.js`, `backend/routes/eventRoutes.js`, `backend/controllers/profileController.js`, `root-cloudflare/src/components/EventShowcasePanel.jsx`, `src/components/AdminEventManager.jsx`, `src/pages/CustomMaker.jsx`, `src/pages/EventPage.jsx`, `src/styles/{event,admin-event,custom-maker}.css`
- **관련 RDMD**: `RDMD/frontend/13-event/03-showcase-launch-record.md`, `RDMD/backend/09-event/03-showcase-launch-record.md`

[▲ 목차로](#목차)

---

<a id="9ced54e"></a>

### 325. 2026-09-23 — `9ced54e`

- **hash (short)**: `9ced54e`
- **hash (full)**: `9ced54e2ba220e1125a520aa846c2551f88c6228`
- **author**: nomura
- **message**: feat(custom-maker): 바닐라 기능 이식(드래그 자동 스크롤·풀 ▲▼) + Ctrl/Shift 다중 선택 · 풀 검색 · 메이커에서 이벤트 참여
- **git**: `git show 9ced54e`
- **범위**: frontend (root-cloudflare) / 커스텀 메이커
- **요약**: "render.com 커스텀 메이커에 있는데 Cloudflare 에 없는 기능을 넣고, 몇 가지는 새로 만들어 달라" 요청. `root-render/` 는 수정 금지라 **읽기만 해서 동작을 확인한 뒤 React 로 옮겨 적었다.** **이식 2가지** — ① 드래그 자동 스크롤: 포인터가 화면 위/아래 80px 안에 들어오면 16ms 마다 ±15px 로 페이지를 굴려 화면 밖 티어 칸까지 한 번에 옮길 수 있다(방향이 바뀔 때만 타이머를 새로 걸고 dragend/drop 에서 정지). ② 캐릭터 풀 ▲▼ 버튼: IntersectionObserver 로 풀이 보이는 동안만 표시하고 ▲는 티어표로, ▼는 풀 끝+풀 안쪽 스크롤 맨 아래로 이동. CSS 는 예전 동기화로 이미 있어 표시 규칙만 더했고, 바닐라의 `top:12px` 를 그대로 쓰면 React 헤더(메뉴 바가 생겨 더 높다)를 가려서 Header 가 실측해 넣는 `--header-h` 기준으로 내렸다(같은 이유로 선택 안내 막대의 고정값 56px 도 교체). **이벤트 참여** — 예전엔 이벤트 페이지 링크(`?event=`)로 들어와야만 참가할 수 있었는데, 이제 진행 중인 회차가 있으면 메이커 액션 바에 [🏆 이벤트 참여] 버튼이 생긴다. 업로드 창의 "이벤트에 참가하기" 체크는 **링크로 왔거나 그 버튼으로 열었을 때만 기본 켜짐**이고 그냥 [업로드]면 꺼져 있다(열려 있는 이벤트가 있다고 올리는 글이 자동 출품되면 안 되므로). 안내 배너는 예전처럼 링크로 왔을 때만. **다중 선택(신규)** — `selectedId`(1명) → `selectedIds`(여러 명). Ctrl(⌘)+클릭으로 하나씩 더하기/빼기, Shift+클릭으로 기준점부터 누른 카드까지(풀 순서 = 왼쪽 위 → 오른쪽 아래) 한 번에 선택, 티어 칸을 누르면 고른 순서대로 전부 배치되고, 고른 카드 중 하나를 드래그하면 전부 따라간다. 2명 이상이면 안내가 "N명 선택됨"으로 바뀐다. 선택 중 드롭존 강조 CSS(`body.char-selected-mode`)가 React 에선 클래스가 안 붙어 죽어 있던 것도 살렸다. **풀 여백·검색(신규)** — 카드가 풀 상자 천장에 붙어 잘린 것처럼 보이던 문제를 위쪽 여백 20→28px(모바일 18px)로 해결. 풀 상자 맨 위와 가운데 사이·가로 중앙에 검색창을 넣어, 입력 중에는 이름이 검색어로 시작하는 캐릭터를 먼저 해서 **최대 5명** 추천(썸네일·이름·티어, 누르면 바로 이동)하고, [검색하기]는 이름이 **정확히 같은** 카드로 부드럽게 스크롤해 2.6초 강조한다(이미 배치된 캐릭터면 티어표 쪽 카드로). 일치하는 이름이 없으면 추천에서 고르라고 안내. 확인: 브라우저 테스트 38건 통과(여백·검색창 위치·추천 5명·정확 일치 스크롤/강조·없는 이름 안내·✕ 지우기, 그냥/Ctrl/Shift 선택과 6명 일괄 배치·선택 해제·드롭존 강조, ▲▼ 표시/고정 위치/헤더 비가림/이동, 드래그 자동 스크롤 위·아래·정지, 이벤트 버튼 노출 조건과 체크 기본값·출품 저장·링크 배너, 모바일). 티어표 공개(49건)·이벤트 페이지 회귀 통과. 작업 중 "링크 없이 들어와도 배너가 뜨던" 버그를 테스트로 잡아 고쳤다. 참고(기존 문제, 미수정): 모바일 390px 에서 메이커가 가로로 14px 넘치는데 `#tier-capture-area` 폭(395px) 탓이며 이번 변경 전에도 동일함을 스태시 후 재측정으로 확인했다.
- **주요 파일**: `root-cloudflare/src/pages/CustomMaker.jsx`, `root-cloudflare/src/styles/custom-maker.css`
- **관련 RDMD**: `RDMD/frontend/03-custom-maker/12-maker-select-search-record.md`

[▲ 목차로](#목차)

---

<a id="55b2dff"></a>

### 326. 2026-09-23 — `55b2dff`

- **hash (short)**: `55b2dff`
- **hash (full)**: `55b2dffc5e7091e8a40db50c93ca146577d94765`
- **author**: nomura
- **message**: feat(custom-maker): PNG 저장 시 캐릭터가 없는 등급은 건너뛰기(PDF는 영향 없음)
- **git**: `git show 55b2dff`
- **범위**: frontend (root-cloudflare) / 커스텀 메이커
- **요약**: "render.com 에 있던 기능 — PNG 저장할 때 비어있는 티어 등급은 제외하고 캐릭터가 채워진 곳만 다운로드" 요청. 확인해 보니 root-render 쪽에도 실제로는 없던 동작(9개 등급을 매번 전부 받았다)이라 요청 취지대로 **새로 만들었다**. 캡처용 마크업에서 등급마다 갑/을/병/정 칸을 모두 훑어 캐릭터가 하나도 없으면 `data-export-empty="true"` 를 붙이고, PNG 저장은 그 표시가 붙은 등급을 건너뛰어 **배치된 등급 수만큼만** `tier-N.png` 파일이 나온다. 전부 비어 있으면 캡처를 시작하지 않고 안내만 띄운다. PDF 는 9개 등급이 한 파일에 이어지는 문서라 몇 등급까지 있는지 알아보기 쉽게 **빈 등급도 그대로 포함**하고, JSON 저장도 영향 없다. 확인: 브라우저 테스트 12건 — 실제 클릭으로 1·3등급에만 캐릭터를 배치해 캡처 마크업의 채워짐/비어있음 표시가 정확한지, PNG 가 정확히 tier-1.png·tier-3.png 2개만 다운로드를 시도하고 빈 등급 파일은 없는지, 전부 비었을 때 안내만 뜨고 다운로드 시도 자체가 없는지, PDF는 등급을 건너뛰지 않고 9쪽 전부 처리하는지 확인. 실제 파일 다운로드는 React 이펙트의 여러 await(이미지 로딩·html2canvas 등)를 거치며 헤드리스 크롬의 사용자 제스처가 만료돼 조용히 막히는 경우가 있어, `HTMLAnchorElement.prototype.click` 을 가로채 "무엇을 다운로드하려 했는지" 파일명으로 검증했다(실제 배포 환경은 사람이 직접 클릭하므로 이 문제가 없다). 기존 메이커 기능 테스트(38건) 회귀 통과.
- **주요 파일**: `root-cloudflare/src/pages/CustomMaker.jsx`
- **관련 RDMD**: `RDMD/frontend/03-custom-maker/13-png-skip-empty-tier-record.md`

[▲ 목차로](#목차)

---

<a id="d9a0655"></a>

### 327. 2026-09-23 — `d9a0655`

- **hash (short)**: `d9a0655`
- **hash (full)**: `d9a06554c912b03ca113b872377f96b2f16939e1`
- **author**: nomura
- **message**: fix(custom-maker): "이벤트 참여" 버튼을 업로드 버튼 오른쪽으로 옮기고, 로그인 여부와 무관하게 접수 기간이면 노출
- **git**: `git show d9a0655`
- **범위**: frontend (root-cloudflare) / 커스텀 메이커 · 이벤트
- **요약**: "왜 이벤트 참여 버튼이 없냐 — 업로드 버튼 오른쪽에 만들고, 로그인 회원만 접수 기간에 눌러 티어표 공개 이벤트로 업로드되게" 요청. 원인은 두 가지였다. ① 배치가 **업로드 버튼 왼쪽**이었다(요청은 오른쪽). ② 노출 조건이 서버의 `viewer.canEnter`(로그인 사용자만 참일 수 있음)에 걸려 있어 **비로그인 방문자에게는 접수 기간이어도 버튼 자체가 보이지 않았다** — 정작 지금 DB 의 회차가 전부 발표 완료 상태라 버튼이 안 보인 것과 별개로, 로그인 안 한 상태에서는 열려 있어도 안 보이는 실제 버그였다. JSX 순서를 업로드 버튼 뒤로 옮기고, 노출 조건을 서버 판정 대신 **회차 상태(`status==='open'`) + 관리자 아님 + 아직 미참가** 로 바꿨다 — 로그인 여부는 더 이상 노출을 막지 않고, 업로드 버튼과 똑같이 **클릭했을 때** `onUploadClick` 이 로그인을 확인해 미로그인이면 "로그인이 필요합니다" 안내 후 `/login` 으로 보낸다. 관리자 계정(참가 불가 역할)에는 그대로 숨긴다. 업로드 창에 전달하는 `eventInfo` 도 같은 기준으로 바꿔, 로그인 직후에도 서버 재조회를 기다리지 않고 바로 "이벤트 참가하기" 체크가 동작한다. 확인: 브라우저 테스트 15건 — 이벤트가 없을 때 손님·회원 모두 버튼 없음, 접수 중이면 **로그인 안 한 손님에게도** 버튼 노출 + 업로드 바로 오른쪽 순서 확인, 손님이 누르면 로그인 안내(업로드와 동일 문구) 후 업로드 창 안 열림, 로그인 회원은 눌러서 업로드 창(참가 체크 기본 켜짐)이 열리고 실제 업로드·출품까지 성공, 이미 참가한 회원·관리자 계정·마감(투표 중) 회차에는 버튼이 뜨지 않음. 기존 메이커 기능 테스트(38건)·티어표 공개 테스트(49건) 회귀 통과.
- **주요 파일**: `root-cloudflare/src/pages/CustomMaker.jsx`
- **관련 RDMD**: `RDMD/frontend/03-custom-maker/12-maker-select-search-record.md`

[▲ 목차로](#목차)

---

<a id="f314d5e"></a>

### 328. 2026-09-23 — `f314d5e`

- **hash (short)**: `f314d5e`
- **hash (full)**: `f314d5e0b1419b5fba8e8e6d4576c2a31bddf61c`
- **author**: nomura
- **message**: fix(common): 메인 화면 퀵카드(커스텀 메이커·행운 뽑기) 하위 링크 간격 0→8px
- **git**: `git show f314d5e`
- **범위**: frontend (root-cloudflare) / 공통 홈 화면
- **요약**: "메인 화면 퀵 버튼 중 커스텀 메이커·행운 뽑기 안의 나열된 버튼들이 너무 다닥다닥 붙어 있다" 요청. 퀵카드 3개 중 티어표만 하위 링크를 그리드(`.sub-grid`, gap 8px)로 그리고 커스텀 메이커·행운 뽑기는 `<Link>` 를 그냥 세로로 쌓는 `.sub-menu` 컨테이너를 쓰는데, 여기엔 여백이 전혀 없어 실측해보니 링크 하나의 아랫변과 다음 링크의 윗변이 **정확히 같은 좌표(간격 0px)** 였다. `.sub-menu > a + a { margin-top: 8px; }` 를 추가해 형제 링크 사이에만(첫 줄 위치는 그대로) 티어표 카드와 같은 8px 간격을 줬다. `.sub-grid`(티어표)는 이미 gap 이 있어 손대지 않았다. 확인: 커스텀 메이커·행운 뽑기 카드를 라이트/다크/모바일(hover 없이 항상 펼쳐진 상태)에서 실제 좌표를 측정해 0→8px 로 바뀐 것을 확인, 헤더 메뉴 회귀 테스트 통과.
- **주요 파일**: `root-cloudflare/src/styles/common.css`
- **관련 RDMD**: `RDMD/frontend/01-common/15-quick-card-submenu-gap-record.md`

[▲ 목차로](#목차)

---

<a id="c62af0f"></a>

### 329. 2026-09-23 — `c62af0f`

- **hash (short)**: `c62af0f`
- **hash (full)**: `c62af0f83defb05b285b130f0df79997c3ec7366`
- **author**: nomura
- **message**: feat(event): 티어표 공개 — 접수 시작 시 전체 회원 알림 + 결과 발표 36시간 뒤 자동 삭제(원 상태로 초기화)
- **git**: `git show c62af0f`
- **범위**: backend / 이벤트(티어표 공개)
- **요약**: "어제 하다만 작업" — 티어표 공개에서 (1) 대회 결과가 나온 36시간 뒤 자동으로 결과 발표 내용이 사라지고 원 상태로 초기화, (2) 이벤트 접수 시작 시 무조건 모든 유저에게 알림. **36시간 자동 초기화**: 스케줄러(1분 주기)에 마지막 단계로 추가 — `status:'revealed'` 이고 `revealedAt` 이 36시간을 넘긴 회차를 투표→출품→회차 문서 순서로 완전히 삭제한다. "원 상태로 초기화"를 문자 그대로 반영해 별도 보관 없이 회차가 아예 없었던 상태로 되돌리며 관리자 목록에서도 사라진다. **접수 시작 전체 알림**: `notifyShowcaseOpened()` 를 신설해 회차가 open 이 되는 두 지점(스케줄러의 예약 자동 오픈 / 관리자의 "지금 접수 열기") 모두에서 호출, `User.find()` 로 조건 없이 회원 전체를 돌며 `Notification` 신규 타입 `event_open`(카테고리 noticeNews) 을 만든다. 다만 사이트 공통 규칙대로 개인이 공지·소식 알림을 꺼뒀으면 여전히 안 간다 — "무조건"은 "참가자만이 아니라 회원 전체"로 해석했다. 스케줄러와 관리자 클릭이 같은 순간 겹쳐도 알림이 중복 발송되지 않도록 두 지점 모두 `findOneAndUpdate` 로 상태 전환을 원자적으로 선점한 뒤에만 알림을 보낸다(발표 시 상금 중복 지급 방지와 같은 패턴). 확인: 36시간 초기화는 API 테스트 8건(35시간59분 유지·36시간1분 삭제·진행 중 회차 불영향·삭제 후 조회 정상)으로 통과. 전체 회원 알림은 **실제 등록 회원 13명에게 진짜 알림이 가는 기능**이라 회귀 테스트로 반복 발송하지 않고, 같은 `createNotification` 호출을 임시 계정 2명(알림 켜짐/공지·소식 꺼짐)에게만 실행해 enum·카테고리·메시지·개인 설정 존중을 검증했고, 소스 코드 읽기로 User.find()(필터 없음)·호출 2지점·원자적 선점 패턴을 확인했다. 작업 중 서버 재시작으로 스케줄러가 처음 돈 순간, 이미 36시간이 지나 있던 실제 회차 1건("테스트", 2026-09-21 생성)이 요청한 대로 자동 삭제됐다 — 의도한 동작이지만 실제 데이터에 영향을 준 것이라 사용자에게 별도 보고.
- **주요 파일**: `backend/models/Notification.js`, `backend/controllers/eventController.js`
- **관련 RDMD**: `RDMD/backend/09-event/04-showcase-open-notify-expire-record.md`

[▲ 목차로](#목차)

---

<a id="e298623"></a>

### 330. 2026-09-23 — `e298623`

- **hash (short)**: `e298623`
- **hash (full)**: `e2986237537dc3a481931ef44135ae1bde6654c1`
- **author**: nomura
- **message**: fix(theme): 전 페이지 라이트/다크 색 겹침 전수 점검 — 다크 티어표 6~9등급 이름·노란 버튼 파란 글자·찾기 탭 등 대비 수정
- **git**: `git show e298623`
- **범위**: frontend / 공통(테마)
- **요약**: "테마 설정에 색 겹치는 거 — 모든 페이지 둘러봐서 어둡거나 밝을 때 안 보이는 문자나 도형 수정". 헤드리스 Chrome 으로 38개 화면 × 라이트/다크 + 열리는 화면 8종(드롭다운·사이드 메뉴·프로필·알림·메이커 메뉴·꾸미기·검색 추천·업로드 모달)을 비회원/회원/관리자로 열어 모든 글자(투명도·반투명 레이어·그라디언트 합성한 실제 배경 대비)·도형(바탕/테두리 구분)·placeholder·아이콘의 WCAG 대비를 전수 측정 — 712건(2:1 미만 279건) → 의도된 것(이모지·비활성·장식)만 남김. 원인은 대부분 다크 안전망 규칙의 구체성 과다: `[data-theme="dark"] .char` 가 공식 티어표 카드까지 어둡게 칠해 6~9등급 이름이 검정 위 검정(→ tier-board 에서 등급 변수 재적용), `[data-theme="dark"] a` 가 노란 링크 버튼(로그인·티어표 만들기·제작하기) 글자를 파랑으로 덮음(→ `:where()` 로 구체성 0, 드러난 2곳 직접 지정), `.login-box button` 이 찾기 탭을 노란 버튼으로 칠해 선택 탭 글자가 묻힘, 다크 규칙이 행운 탭·꾸미기·배팅 옵션의 선택 표시를 지움, 포커 ♣ 칩 검정. 라이트: 메이커 검색창·✕·다중 선택 안내가 흰 바탕 흰 글씨(→ 테마 토큰), 관리자 페이지 번호 버튼 기본 스타일, 비활성 버튼 윤곽 소실(→ 테두리). 전반 가독성: 라이트 `--text-muted` #8a8b91→#6e6f76(3.4→4.9:1), 고정 회색 토큰화, 앰버 바탕 흰 글자→짙은 대비색, 연한 앰버 위 앰버 글자·공지 뱃지는 color-mix 로 보정. 수정 후 재점검에서 새로 생긴 문제 없음 확인(임시 zzcc_ 계정·이벤트 회차는 DB 직접 삽입 후 정리, 알림 발송 없음).
- **주요 파일**: `root-cloudflare/src/styles/` (theme·tier-board·auth-find·luck-draw·luck-poker·luck-ladder·custom-maker·event·react-extra·admin-manage·index-home·Header_Footer·my-page·post_detail), `components/NoticeListItem.jsx`, `pages/SignUp.jsx`, `pages/AdminDashboard.jsx`
- **관련 RDMD**: `RDMD/frontend/01-common/16-theme-contrast-audit-record.md`

[▲ 목차로](#목차)

---

<a id="15ec50b"></a>

### 331. 2026-09-23 — `15ec50b`

- **hash (short)**: `15ec50b`
- **hash (full)**: `15ec50bd77adcac6baa9c14bbab210b695397d6d`
- **author**: nomura
- **message**: feat(event): 메모리 게임 기록 이벤트도 열리면 회원 전체 알림 — 공용 notifyAllMembers + 열기 원자화 + 관리자 확인 문구
- **git**: `git show 15ec50b`
- **범위**: backend + frontend / 이벤트(메모리 게임·티어표 공개 알림)
- **요약**: "안내 문구 관련해서 메모리 이벤트에도 전체 알림을 붙여줘" — 실전 테스트에서 메모리 페이지는 "열리면 공지로 알려드릴게요"라는데 실제로는 알림이 없던 불일치를 해소. `notifyAllMembers()` 로 회원 전체 event_open(noticeNews) 발송 루프를 공용화(티어표 공개 발송 내용은 동일), `notifyMemoryPeriodOpened()` 신설(회차 제목·상금·마감, 링크 /event#memory). 메모리 open 은 findOneAndUpdate({status:draft}) 로 원자 선점 후에만 알림 — 중복 클릭·동시 클릭에도 1회. 개인 알림 설정은 존중. 관리자 열기 확인창·"저장하고 바로 열기"(원래 확인 없이 열림)에 "회원 전체에게 알림 발송" 안내 + 사전 확인, 회원 안내 문구는 "알림(🔔)으로"로 정정. 확인: 실제 컨트롤러를 별도 프로세스에서 호출하되 User.find 만 임시 계정으로 좁혀 10건 통과(동시 열기 200/409·알림 1건·설정 존중·재열기 거절·티어표 공개 회귀), 실제 회원 알림 0건.
- **주요 파일**: `backend/controllers/eventController.js`, `backend/models/Notification.js`, `root-cloudflare/src/components/AdminEventManager.jsx`, `EventMemoryPanel.jsx`, `EventShowcasePanel.jsx`
- **관련 RDMD**: `RDMD/backend/09-event/05-memory-open-notify-record.md`

[▲ 목차로](#목차)

---

<a id="c404b92"></a>

### 332. 2026-09-24 — `c404b92`

- **hash (short)**: `c404b92`
- **hash (full)**: `c404b9210301296a1b6c6f1e97161b4616cb1c5e`
- **author**: nomura
- **message**: chore(footer): 사이트 버전 표시 0.5.0 → 1.0.0
- **git**: `git show c404b92`
- **범위**: frontend / 공통(푸터)
- **요약**: "cloudflare 작업 부분에 사이트 버전을 1.0.0이라고 수정해줘" — 푸터에 수동 관리 중인 `SITE_VERSION` 상수를 변경. `root-cloudflare/src/components/Footer.jsx` 상단 주석대로 "사이트 버전 문자열은 수동 관리 — 배포 시 직접 갱신" 하는 값이라 `package.json`(npm 패키지 버전, 별개)은 그대로 두고 화면에 보이는 이 값만 바꿨다. 빌드 후 dist 재생성 확인.
- **주요 파일**: `root-cloudflare/src/components/Footer.jsx`
- **관련 RDMD**: (간단 변경 — 별도 RDMD 없음)

[▲ 목차로](#목차)

---

<a id="6d5b7d5"></a>

### 333. 2026-09-24 — `6d5b7d5`

- **hash (short)**: `6d5b7d5`
- **hash (full)**: `6d5b7d57093d8c6a1d48d59bf74eb39fa524e24a`
- **author**: nomura
- **message**: chore(deploy): Oracle Cloud 배포 준비 — 로컬 코드 묶어 scp 배포 스크립트·VM 준비·pm2·nginx·가이드
- **git**: `git show 6d5b7d5`
- **범위**: backend / 배포(Oracle Cloud)
- **요약**: "oracle cloud MCP 연결됐으니 백엔드 배포 준비를 전부 마치고 배포해봐". 준비는 완료(`backend/deploy/oracle/`), 실제 배포는 못 함 — 이 세션에 Oracle Cloud MCP 도구가 로드되지 않았고 OCI CLI·인증·VM SSH 키도 없어 계정에 접근 불가. 구성: Node 하나가 API+React dist 를 같이 서빙(로컬 :5000 과 동일, 코드 수정 없음), nginx:80 → pm2:5000, 앞단 Cloudflare 무료 DNS/HTTPS 선택. `deploy.sh`(setup/env/deploy/status/logs/rollback/package) — 원격이 94커밋 뒤처지고 푸시 금지라 GitHub clone 대신 로컬 코드를 tar.gz(backend+dist+tiers.json, .env·node_modules 제외·검사)로 묶어 scp, releases/<시각> + current 링크 교체 + 최근 3개 유지 + 롤백, 시크릿은 서버 shared/.env 에만. `setup-vm.sh`(Node22·pm2·nginx·Oracle Ubuntu iptables 80/443), `ecosystem.config.js`(프로세스 1개 — 스케줄러 중복 방지), nginx 설정, README(콘솔 작업·Atlas 허용 IP·APP_URL·도메인/HTTPS·같은 DB 로 로컬 서버 동시 실행 금지). 확인: package 49MB 내용 검사 → 임시 폴더에 풀어 npm ci → 로컬 서버 멈춘 상태로 5055 실행해 health(db connected)·SPA 경로·번들·이미지·API 200, 임시본(.env 사본) 삭제 후 로컬 서버 복구. VM 쪽 스크립트는 bash -n 까지만.
- **주요 파일**: `backend/deploy/oracle/` (deploy.sh, setup-vm.sh, ecosystem.config.js, nginx-human-bug-tier.conf, README.md), `.gitignore`
- **관련 RDMD**: `RDMD/backend/07-deploy/03-oracle-cloud-deploy-record.md`

[▲ 목차로](#목차)

---

<a id="3ba0db3"></a>

### 334. 2026-09-24 — `3ba0db3`

- **hash (short)**: `3ba0db3`
- **hash (full)**: `3ba0db3bf25578d277383119bf84026bc191375d`
- **author**: nomura
- **message**: chore(deploy): 배포 셸 스크립트·nginx 설정 LF 고정(.gitattributes)
- **git**: `git show 3ba0db3`
- **범위**: backend / 배포(Oracle Cloud)
- **요약**: 333번 직후 보완 — 저장소가 core.autocrlf=true 라 윈도우 체크아웃 때 `.sh` 가 CRLF 로 바뀌면 Oracle VM(리눅스) bash 에서 "$'
': command not found" 로 setup/deploy 가 실패한다. `.gitattributes` 신설: `*.sh text eol=lf`, `backend/deploy/oracle/*.conf text eol=lf`. 현재 작업본은 이미 LF 임을 확인.
- **주요 파일**: `.gitattributes`
- **관련 RDMD**: `RDMD/backend/07-deploy/03-oracle-cloud-deploy-record.md`

[▲ 목차로](#목차)

---

<a id="56b6eba"></a>

### 335. 2026-09-28 — `56b6eba`

- **hash (short)**: `56b6eba`
- **hash (full)**: `56b6ebabff17083e0a0f9371f5e412f1ff218730`
- **author**: nomura
- **message**: fix(deploy): Oracle VM 준비 스크립트 — iptables 허용 규칙을 REJECT 앞에 넣고 스왑 2GB 추가
- **git**: `git show 56b6eba`
- **범위**: backend / 배포(Oracle Cloud)
- **요약**: 실제 VM(161.33.190.199, Ubuntu 24.04, VM.Standard.E2.1.Micro 1GB)에 처음 배포하면서 드러난 문제 수정. 이 이미지는 INPUT 체인의 REJECT 가 5번 줄이라 `iptables -I INPUT 6` 으로 넣은 80/443 허용 규칙이 REJECT 뒤에 붙어 효과가 없었다 → REJECT 줄 번호를 찾아 그 앞에 넣도록 변경. 메모리 1GB 에서 `npm ci` 가 메모리 부족으로 죽지 않게 `/swapfile` 2GB 생성(fstab 등록, 이미 있으면 건너뜀) 단계 추가. VM 에는 같은 조치를 수동으로 적용 완료.
- **주요 파일**: `backend/deploy/oracle/setup-vm.sh`
- **관련 RDMD**: `RDMD/backend/07-deploy/03-oracle-cloud-deploy-record.md`

[▲ 목차로](#목차)

---

<a id="e901894"></a>

### 336. 2026-09-28 — `e901894`

- **hash (short)**: `e901894`
- **hash (full)**: `e901894a1f33f2de2f585b3c8f7c1878d9a4250e`
- **author**: nomura
- **message**: feat(deploy): Cloudflare Pages 에서 /api 를 Oracle 백엔드로 프록시하고 React 빌드본(dist)을 배포
- **git**: `git show e901894`
- **범위**: frontend(root-cloudflare) / 배포(Cloudflare Pages)
- **요약**: Cloudflare Pages 에 올린 프론트가 Oracle 백엔드(`https://hbt-tier.duckdns.org`)를 쓰도록 연결. 기존 워크플로는 빌드 없이 `root-cloudflare` 소스 폴더를 그대로 올려 `index.html` 이 `/src/main.jsx` 를 불러 React 가 뜨지 않았고, `/api/*` 도 백엔드가 없어 HTML 이 돌아왔다. Pages Function `functions/api/[[path]].js` 를 추가해 `/api/*` 를 백엔드로 그대로 전달(방문자 IP 는 `cf-connecting-ip` 로 X-Forwarded-For 덮어씀, 백엔드 주소는 Pages 환경변수 `API_ORIGIN` 으로 변경 가능). 워크플로는 Node 22 로 `npm ci && npm run build` 후 `root-cloudflare` 에서 `pages deploy dist` 를 실행해 dist 와 functions 를 함께 올림. 프론트 `getApiBase()`(동일 오리진 → `''`)는 그대로. 확인: 함수 로직을 Node 에서 흉내 내 GET /api/notices 200 JSON, POST /api/auth/login 400 JSON(본문 전달 확인), 빌드 성공.
- **주요 파일**: `root-cloudflare/functions/api/[[path]].js`, `.github/workflows/deploy-cloudflare-pages.yml`
- **관련 RDMD**: `RDMD/backend/07-deploy/03-oracle-cloud-deploy-record.md`

[▲ 목차로](#목차)

---

<a id="9702e06"></a>

### 337. 2026-09-28 — `9702e06`

- **hash (short)**: `9702e06`
- **hash (full)**: `9702e064fab484cccc18bb299894326d40fe2585`
- **author**: nomura
- **message**: docs(deploy): Oracle 운영 서버·HTTPS·Cloudflare Pages /api 프록시 반영 — 배포 정본·스킬·가이드·RDMD 기록 갱신
- **git**: `git show 9702e06`
- **범위**: docs / 배포(Oracle Cloud · Cloudflare Pages)
- **요약**: 335·336 과 실제 배포 결과를 문서에 반영. Oracle 가이드에 운영 서버 정보(도메인·SSH 키·버전)·콘솔 발급 키·스왑·iptables REJECT 순서·Let's Encrypt 절차·`setup` 재실행 시 HTTPS 설정 덮어씀·IP 접속 404 를 추가하고, `CLOUDFLARE.md` 는 Pages = dist + `/api` 프록시(C절 Oracle 추가, A-3 을 `src/lib/api.js` 기준으로)로 고침. 배포 스킬 4종(.agents/.claude/.codex/.groks)의 "Pages 정적만·APP_URL=터널·common.js" 문구를 현재 구조로, README·root-cloudflare/backend README·overview·체크리스트·work-history(Phase 9)·RDMD 인덱스 갱신. Oracle 기록에 실제 배포 절을 덧붙이고 Pages 연결 기록(05) 신설 — CI 가 GitHub 시크릿 미등록으로 23회 전부 실패해 왔다는 사실 포함. 336 해시 기입.
- **주요 파일**: `CLOUDFLARE.md`, `backend/deploy/oracle/README.md`, `.agents/deploy/skill.md`, `.claude/skills/deploy/SKILL.md`, `.codex/deploy/skill.md`, `.groks/deploy/grok_skill.md`, `RDMD/frontend/09-deploy-path/05-cloudflare-pages-api-proxy-record.md`, `RDMD/backend/07-deploy/03-oracle-cloud-deploy-record.md`, `RDMD/guides/deploy-checklist.md`, `RDMD/summary/work-history.md`
- **관련 RDMD**: `RDMD/frontend/09-deploy-path/05-cloudflare-pages-api-proxy-record.md`, `RDMD/backend/07-deploy/03-oracle-cloud-deploy-record.md`

[▲ 목차로](#목차)

---

<a id="9d1426b"></a>

### 338. 2026-09-28 — `9d1426b`

- **hash (short)**: `9d1426b`
- **hash (full)**: `9d1426b5d2805e1d02b34275e7efce1842f1b388`
- **author**: nomura
- **message**: docs(deploy): Cloudflare Pages 연동 빌드 Root directory(root-cloudflare) 수정 내용 인수인계 — 에이전트 배포 스킬·체크리스트·기록 갱신
- **git**: `git show 9d1426b`
- **범위**: docs / 배포(Cloudflare Pages)
- **요약**: `pages.dev` 의 `/api/*` 가 여전히 HTML 을 돌려주던 원인을 찾아 고친 내용을 모든 에이전트 문서에 인수인계. 실제 운영 배포는 GitHub Actions 가 아니라 Pages 프로젝트의 GitHub 연동 빌드인데, 빌드 설정 Root directory 가 비어 레포 루트에서 `npm run build` → `package.json` ENOENT 로 `5cb8d58`·`e901894` 빌드가 실패해 프록시 없는 옛 배포본이 서비스되고 있었다. Cloudflare API 로 Root directory `root-cloudflare` / Build `npm run build` / Output `dist` 로 바꾸고 재빌드 → `/api/notices` 200 JSON, POST `/api/auth/login` 백엔드 응답 확인. 배포 스킬 4종(.agents/.claude/.codex/.groks)에 연동 빌드 설정·장애 진단 절, `CLOUDFLARE.md` 운영 구조, 배포 체크리스트, Pages 프록시 기록(05)에 해결 절 추가. (코드 변경 없음, Pages 프로젝트 설정만 변경)
- **주요 파일**: `CLOUDFLARE.md`, `.agents/deploy/skill.md`, `.claude/skills/deploy/SKILL.md`, `.codex/deploy/skill.md`, `.groks/deploy/grok_skill.md`, `RDMD/guides/deploy-checklist.md`, `RDMD/frontend/09-deploy-path/05-cloudflare-pages-api-proxy-record.md`
- **관련 RDMD**: `RDMD/frontend/09-deploy-path/05-cloudflare-pages-api-proxy-record.md`

[▲ 목차로](#목차)

---

<a id="d549b2c"></a>

### 339. 2026-09-29 — `d549b2c`

- **hash (short)**: `d549b2c`
- **hash (full)**: `d549b2c6918850b4db53a0ec19185438e499dbaa`
- **author**: nomura
- **message**: feat(auth): 회원가입·아이디 찾기·비밀번호 재설정 메일을 예시문 템플릿으로 통일 — 로고·안내·문의 링크·발신전용 문구
- **git**: `git show d549b2c`
- **범위**: backend / 인증 메일
- **요약**: 창시자가 준 예시 이미지대로 회원가입 인증·아이디 찾기·비밀번호 재설정 메일을 한 틀로 바꿈. 공용 템플릿 `utils/mailTemplate.js` 신설 — 로고(PNG `logo2.png`, 절대 주소) → 제목 → 감사 인사 → 안내 → 파란 버튼(계정 인증하기 / 로그인하러 가기 / 비밀번호 재설정하기) → 유효시간 안내 → 문의 링크(`<APP_URL>/inquiry`, 카카오톡 오픈채팅) → 감사합니다 → 구분선 → 한 줄 띄우고 발신전용 안내. 메일 앱 호환을 위해 표 레이아웃·인라인 스타일만 사용. 아이디 찾기 메일의 닉네임을 HTML 이스케이프(이전엔 그대로 삽입). 확인: 헤드리스 Chrome 으로 렌더링 캡처, Oracle 서버에 배포 후 서버에서 생성한 HTML 에 새 요소 포함 확인, 메일 속 링크·로고 200.
- **주요 파일**: `backend/utils/mailTemplate.js`, `backend/controllers/authController.js`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="917e9de"></a>

### 340. 2026-09-29 — `917e9de`

- **hash (short)**: `917e9de`
- **hash (full)**: `917e9dec4199bebaa4917a763d35a6b89dcddbf6`
- **author**: nomura
- **message**: style(auth): 인증 메일 로고를 움직이는 GIF(human_bug_eyes_icon)로 바꾸고 회색 배경·테두리 제거
- **비고**: 실제 git 커밋(`917e9de`)의 메시지는 제목이 비어 `Co-Authored-By: …` 줄만 남았다(커밋 스크립트가 메시지 변수를 잘못 넘긴 실수). 이미 푸시돼 강제 푸시 없이 그대로 두고, 올바른 메시지는 위 **message** 이다. (2026-10-02 확인·기록)
- **git**: `git show 917e9de`
- **범위**: backend / 인증 메일
- **요약**: 339 템플릿 후속 — 창시자 요청으로 메일 로고를 `logo2.png` 에서 움직이는 `human_bug_eyes_icon.gif`(400×400, 약 1.2 MB)로 바꾸고, 본문을 감싸던 회색 배경(#f2f2f2)·남색 테두리와 아이디 찾기 메일의 아이디 상자 테두리를 없앰(흰 배경). 구분선·발신전용 안내는 유지. 확인: 헤드리스 Chrome 렌더링, 운영 서버에서 GIF 200.
- **주요 파일**: `backend/utils/mailTemplate.js`, `backend/controllers/authController.js`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="3ab8238"></a>

### 341. 2026-09-29 — `3ab8238`

- **hash (short)**: `3ab8238`
- **hash (full)**: `3ab8238b2e58def9801453a24edf76cbf7c409e9`
- **author**: nomura
- **message**: fix(auth): 인증 메일 발신전용 안내 문구의 카카오디벨로퍼스를 휴먼버그대학교로 정정
- **git**: `git show 3ab8238`
- **범위**: backend / 인증 메일
- **요약**: 인증 메일(회원가입·아이디 찾기·비밀번호 재설정) 맨 아래 발신전용 안내를 창시자 요청대로 정정 — "이메일 수신 설정은 카카오디벨로퍼스 알림설정을" → "휴먼버그대학교 알림설정을". 문구 한 곳(`SEND_ONLY_NOTICE`)만 변경.
- **주요 파일**: `backend/utils/mailTemplate.js`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="ca7736c"></a>

### 342. 2026-10-01 — `ca7736c`

- **hash (short)**: `ca7736c`
- **hash (full)**: `ca7736c0b052668d021fc3b673c41a17c474481e`
- **author**: nomura
- **message**: fix(tier-class): 1·2티어 수정 — 토마·코사카·호자키 이미지 교체, 우류 1장만 표시, 츠루기 갑급·세르지오 정급 맨 앞, 9티어 야시키 마시나리 중복 제거
- **git**: `git show ca7736c`
- **범위**: frontend / 공식 티어표 + 행운 뽑기 풀
- **요약**: 1티어 우류 타츠오미를 uryu3paze.webp 한 장만 남기고(1·2페이즈 이미지는 표에서 제외, 파일은 행운 뽑기 풀이 써서 유지), 츠루기 시노부를 을급에서 갑급(우류 바로 뒤)으로, 세르지오를 정급 맨 앞(라이덴 앞)으로 이동. 토마 타츠노신(1티어)·호자키 킷페이(2티어) 이미지는 같은 파일명으로 교체되어 그대로 반영되고, 코사카 신타로(2티어)는 jpg → png 로 바뀌어 tiers.json 과 행운 뽑기 풀(luckPool.js)의 경로를 고침(안 고치면 행운 뽑기에서 깨진 이미지). 9티어에 같은 이미지가 두 이름으로 들어 있던 "야사키 마사나리"(오타) 항목 제거.
- **주요 파일**: `root-cloudflare/src/data/tiers.json`, `backend/data/luckPool.js`, `1 tier/toma tatsunosin.jpg`, `2 tier/hozaki kikpei.jpg`, `2 tier/kosaka shintaro.png`(신규, jpg 삭제)
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="4dd0282"></a>

### 343. 2026-10-01 — `4dd0282`

- **hash (short)**: `4dd0282`
- **hash (full)**: `4dd0282580baed4f688e611389e45058da72680a`
- **author**: nomura
- **message**: style(notice): 전체 공지·새 소식 목록 제목 앞 점과 글자 사이 간격 확대
- **git**: `git show 4dd0282`
- **범위**: frontend / 공지
- **요약**: /notice/all, /notice/news 큰 제목(h1.notice-title) 앞 색 점(.notice-dot)이 글자에 붙어 보이던 것을 점 오른쪽 14px 간격 + 글자 높이 가운데 정렬로 수정. 제목 안의 점에만 적용되는 선택자(.notice-title .notice-dot)라 점이 없는 공지 메인 "공지사항" 제목에는 영향 없음.
- **주요 파일**: `root-cloudflare/src/styles/notice.css`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="ab1728b"></a>

### 344. 2026-10-01 — `ab1728b`

- **hash (short)**: `ab1728b`
- **hash (full)**: `ab1728b30f5170271f4c8a1e62117353ab89978e`
- **author**: nomura
- **message**: feat(event): 매일 퀴즈 기록을 회원당 최근 15개만 남기고 오래된 것부터 자동 삭제
- **git**: `git show ab1728b`
- **범위**: backend / 이벤트
- **요약**: 이벤트 매일 퀴즈 기록(EventQuizAttempt)이 회원마다 하루 1건씩 계속 쌓이던 것을 최근 15건(QUIZ_HISTORY_RETENTION)만 남기도록 정리. 그날 퀴즈 문제가 새로 만들어질 때 pruneQuizHistory()가 quizDate(KST 문자열) 내림차순 16번째부터 삭제 — 행운 뽑기 이력 정리(pruneLuckHistory)와 같은 방식. 회원별 기준이라 다른 회원 기록은 그대로이고, 오늘 문제는 항상 가장 최신이라 하루 1회 제한은 유지되며, 지난 기록은 어디서도 집계하지 않아 포인트·통계에 영향 없음. 정리 실패는 로그만 남기고 오늘 문제 조회는 계속. 확인: 가짜 모델로 20일치 → 오래된 5개 삭제·최근 15개(09-06~09-20) 유지·다른 회원 유지.
- **주요 파일**: `backend/controllers/eventController.js`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="a9df3ba"></a>

### 345. 2026-10-01 — `a9df3ba`

- **hash (short)**: `a9df3ba`
- **hash (full)**: `a9df3ba349c67a5416d33655e19347cb6b9a4749`
- **author**: nomura
- **message**: feat(admin): 행운 뽑기 관리 신설 — 회원별 뽑기 기록과 포인트 증감 원장 조회
- **git**: `git show a9df3ba`
- **범위**: backend + frontend / 관리자
- **요약**: 관리자 페이지에 "행운 뽑기 관리" 섹션 신설(조회 전용). 회원 목록(닉네임 검색·페이지, 보유 포인트·3종 이용 횟수)에서 "기록 보기"를 누르면 오늘의 행운 티어 / 행운 티어 포커 / 랜덤 뽑기 / 포인트 내역 탭으로 그 회원의 기록을 보여줌. API 3개(/api/admin/luck/users, /users/:userId, /users/:userId/points — adminLuckController, requireAdmin). 포인트가 바뀔 때마다 1건씩 남기는 원장 LuckPointLog + utils/luckPointLog.recordPointChange 신설(오늘의 행운 티어·포커 배팅/정산·랜덤 뽑기 정산·이벤트 퀴즈/메모리/티어표 공개 상금 7곳 연결, 기록 실패해도 뽑기·정산은 계속, 이 기능 배포 뒤의 증감부터 쌓임). 포커 판에 승패·지급액·족보(outcome/payout/pointsDelta/playerHand/dealerHand) 저장 추가(이전 판은 "기록 없음"). 지갑 주인 판별 — 관리자 토큰으로 뽑은 기록은 Admin 문서를 가리키므로 회원에 없으면 관리자에서도 찾고, 둘 다 없을 때만 탈퇴로 표시([관리자]·[탈퇴] 배지). 확인: 운영 DB 읽기 전용 호출(회원 4·포커 133판·랜덤 뽑기 7건 조회), 가짜 데이터 화면 캡처(목록·탭 4개), 원장 함수 단위 시험.
- **주요 파일**: `backend/controllers/adminLuckController.js`(신규), `backend/models/LuckPointLog.js`(신규), `backend/utils/luckPointLog.js`(신규), `backend/routes/adminRoutes.js`, `backend/controllers/luck{Draw,Poker,Ladder}Controller.js`, `backend/controllers/eventController.js`, `backend/models/LuckPokerRound.js`, `root-cloudflare/src/components/AdminLuckManager.jsx`(신규), `root-cloudflare/src/styles/admin-luck.css`(신규), `root-cloudflare/src/pages/AdminDashboard.jsx`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="c3bcd9a"></a>

### 346. 2026-10-01 — `c3bcd9a`

- **hash (short)**: `c3bcd9a`
- **hash (full)**: `c3bcd9a3823c17ba02d003c664399baf3b3f1879`
- **author**: nomura
- **message**: chore(footer): 사이트 버전 표시 1.0.0 → 1.0.1
- **git**: `git show c3bcd9a`
- **범위**: frontend / 푸터
- **요약**: 9월 29일~10월 1일 업데이트(인증 메일 개편·티어표 수정·퀴즈 기록 정리·행운 뽑기 관리)를 반영해 푸터에 표시되는 사이트 버전을 1.0.0 에서 1.0.1 로 올림. 버전 문자열은 `Footer.jsx` 의 `SITE_VERSION` 한 곳에서 수동 관리(이전 0.5.0 → 1.0.0 변경과 같은 방식). `backend/package.json` 의 version 은 사이트 표시 버전과 별개라 그대로 둠.
- **주요 파일**: `root-cloudflare/src/components/Footer.jsx`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="463aa47"></a>

### 347. 2026-10-02 — `463aa47`

- **hash (short)**: `463aa47`
- **hash (full)**: `463aa47cee3cb065cb01b523efd05ad93cb26f21`
- **author**: nomura
- **message**: docs(deploy): 정식 주소 human-bug-tier.com·APP_URL 변경 반영 — duckdns 는 서버 직접 주소(프록시 대상·헬스 확인)로 정리
- **git**: `git show 463aa47`
- **범위**: docs / 배포
- **요약**: 2026-09-29 서버 `APP_URL` 을 `https://human-bug-tier.com` 으로 바꾼 것을 배포 문서 전체에 반영. 회원용 정식 주소 = `human-bug-tier.com`(Cloudflare Pages 도메인), `hbt-tier.duckdns.org` = Oracle 서버 직접 주소(Pages 프록시 대상·`/health` 확인용, 회원에게 안내하지 않음 — `*.duckdns.org` 차단 사례)로 정리. Pages 는 `/api/*` 만 넘겨 `human-bug-tier.com/health` 는 화면 HTML 이므로 헬스 확인은 duckdns 로 하도록 명시. 실제 확인: 두 Pages 주소는 `server: cloudflare`·`/health` HTML, duckdns 는 nginx·`/health` JSON, 서버 `APP_URL=https://human-bug-tier.com`. Oracle 배포 기록에 "이후 변경" 절 추가(본문은 당시 사실이라 유지).
- **주요 파일**: `CLOUDFLARE.md`, `backend/deploy/oracle/README.md`, `backend/README.md`, `README.md`, `root-cloudflare/README.md`, `RDMD/features/overview.md`, `RDMD/guides/deploy-checklist.md`, 배포 스킬 4종(`.agents`·`.claude`·`.codex`·`.groks`), `RDMD/backend/07-deploy/03-oracle-cloud-deploy-record.md`
- **관련 RDMD**: `RDMD/backend/07-deploy/03-oracle-cloud-deploy-record.md`

[▲ 목차로](#목차)

---

<a id="d823a2d"></a>

### 348. 2026-10-02 — `d823a2d`

- **hash (short)**: `d823a2d`
- **hash (full)**: `d823a2d83ae1375a5641d3497034fb9c8a800cc8`
- **author**: nomura
- **message**: docs(luck-draw): 행운 뽑기 문서 현행화 — 포인트표·0 하한·포커·랜덤 뽑기 반영, 포커·랜덤 뽑기와 포인트 원장 기록 추가
- **git**: `git show d823a2d`
- **범위**: docs / 행운 뽑기
- **요약**: 행운 뽑기 기능 문서·스킬이 바닐라 1차 기준("랜덤 뽑기 준비 중", 포인트 (9 - tier) - 5 = +3~-5, 포인트 음수 가능)으로 남아 있던 것을 현재 코드와 대조해 다시 씀. 실제로는 포인트표가 2026-08-31 c3f6163 부터 {1:+10 … 9:-4}, 09-19 부터 0 하한, 09-19~20 에 포커·랜덤 뽑기가 추가됐다. features/luck-draw.md 에 3모드 규칙(가중치·포인트표·한도·포커 2단계와 족보 15종·랜덤 뽑기 5분 라운드와 배수, 포커는 배팅 시 차감·랜덤 뽑기는 정산 시 반영 차이)·API 10개·알려진 점(포인트 급증, 탈퇴·관리자 지갑) 정리. 기록이 없던 포커·랜덤 뽑기를 커밋 이력과 코드로 사후 정리(03)하고, 10-01 포인트 원장·관리자 조회 API 기록(04) 추가. 행운 뽑기 스킬 2종(.agents·.claude, codex·groks 에는 원래 없음) 동기화. 저장소에 없는 luck-draw-기획서.md 링크(원래 깨져 있었음)는 "저장소에 없음"으로 정정.
- **주요 파일**: `RDMD/features/luck-draw.md`, `.agents/luck-draw/skill.md`, `.claude/skills/luck-draw/SKILL.md`, `RDMD/backend/08-luck-draw/03-poker-ladder-record.md`(신규), `RDMD/backend/08-luck-draw/04-point-ledger-admin-api-record.md`(신규), `RDMD/backend/README.md`
- **관련 RDMD**: `RDMD/backend/08-luck-draw/03-poker-ladder-record.md`, `RDMD/backend/08-luck-draw/04-point-ledger-admin-api-record.md`

[▲ 목차로](#목차)

---

<a id="13c9e8e"></a>

### 349. 2026-10-02 — `13c9e8e`

- **hash (short)**: `13c9e8e`
- **hash (full)**: `13c9e8ede82bbb1caa84bb10d48de445bf4663ac`
- **author**: nomura
- **message**: docs(admin): 관리자 문서 React 기준 현행화 — 화면 구성·이벤트 관리·행운 뽑기 관리 반영, 관리자 스킬 4종 동기화
- **git**: `git show 13c9e8e`
- **범위**: docs / 관리자
- **요약**: 관리자 기능 문서·스킬이 바닐라 경로(admin/comments/comment-management.*, admin/README.md — 현재 레포 루트에 없음)와 5개 기능 기준으로 남아 있던 것을 React 기준으로 고침. features/admin.md: 접속 경로(/admin/login·/admin·/admin/comment, 옛 /admin/admin-login.html 은 paths.js 가 /admin/login 으로 보냄), React 파일 구조, 빠른 이동 순서와 같은 화면 구성 표, 6. 이벤트 관리, 7. 행운 뽑기 관리(조회 전용·탭 4개·[관리자]/[탈퇴] 배지·한계), getAdminAuthHeaders 실제 코드, 새 관리 기능 추가 절차(Admin*Manager 컴포넌트 + quickItems). 관리자 스킬 4종(.agents·.claude·.codex·.groks)에 React 코드 맵·이벤트/행운 뽑기 관리·"관리자 로그인은 토큰을 authToken 에도 저장해 관리자가 일반 기능을 쓰면 sub 가 Admin id"(AdminLogin.jsx 41행 확인) 반영. 행운 뽑기 관리 화면 기록(12) 신규 — 확인 범위를 사실대로(관리자 토큰 응답 확인은 로컬 서버, 운영은 비로그인 401까지) 적음.
- **주요 파일**: `RDMD/features/admin.md`, `.agents/admin/skill.md`, `.claude/skills/admin/SKILL.md`, `.codex/admin/skill.md`, `.groks/admin/grok_skill.md`, `RDMD/frontend/07-admin/12-admin-luck-manager-record.md`(신규), `RDMD/frontend/README.md`
- **관련 RDMD**: `RDMD/frontend/07-admin/12-admin-luck-manager-record.md`

[▲ 목차로](#목차)

---

<a id="050cf56"></a>

### 350. 2026-10-02 — `050cf56`

- **hash (short)**: `050cf56`
- **hash (full)**: `050cf56fcd0be7d5e278f5c3628b2d804266e714`
- **author**: nomura
- **message**: docs(backend): 백엔드 API·모델 맵 현행화 — 행운 뽑기·이벤트·프로필 API와 모델·유틸 추가, 백엔드 스킬 4종 공통 규칙 반영
- **git**: `git show 050cf56`
- **범위**: docs / 백엔드
- **요약**: RDMD/features/backend-api.md 가 초기 6개 API 그룹·모델 9개 기준이라 server.js 실제 등록(9개 그룹 + /api/ext 204 + 못 찾는 /api 는 JSON 404)·models 21개·utils 13개·data 2개와 대조해 채움 — /api/luck-draw(포커·랜덤 뽑기 포함), /api/profile, /api/events, /api/admin/luck/*, Luck*·Event* 모델, mail·mailTemplate·luckPointLog·kstDate 등 유틸, data/luckPool·tierCatalog(tiers.json 을 읽음). 백엔드 스킬 4종(.agents·.claude·.codex·.groks)에 공통 규칙 추가: API 그룹 목록, 포인트를 바꾸면 recordPointChange, 서버 안 스케줄러(startLadderScheduler·startEventScheduler·유튜브 동기화) 때문에 같은 DB 로 서버를 두 군데서 오래 띄우지 않기(pm2 instances 1 확인), 백엔드 코드를 바꾸면 서버 재시작이 필요(10-01 로컬 404 사례).
- **주요 파일**: `RDMD/features/backend-api.md`, `.agents/backend/skill.md`, `.claude/skills/backend/SKILL.md`, `.codex/backend/skill.md`, `.groks/backend/grok_skill.md`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="5ed4e09"></a>

### 351. 2026-10-02 — `5ed4e09`

- **hash (short)**: `5ed4e09`
- **hash (full)**: `5ed4e096677a6208cdeb9a66dd7e3389ee152877`
- **author**: nomura
- **message**: docs(auth): 인증 메일 공용 템플릿 기록 추가, 가입 메일 발송 순서 정정 — 인증 기능 문서 React 기준·인증 스킬 4종·.env.example 주석
- **git**: `git show 5ed4e09`
- **범위**: docs / 인증
- **요약**: 09-29 인증 메일 3종 공용 템플릿(d549b2c·917e9de·3ab8238, 서버 APP_URL 정식 주소 변경)을 기록(03-auth/10)으로 남기고 features/auth.md 에 "메일 모양" 절 추가. 대조 중 발견한 사실 불일치 정정 — 가입 메일 발송 순서가 문서·인증 스킬·backend/.env.example 주석에 "Gmail 먼저(기본 on)"로 남아 있었으나 2026-09-10 1c7f473 부터 기본은 Brevo→Resend→Gmail, SIGNUP_MAIL_SKIP_API=true 일 때만 Gmail 우선(mail.js shouldSkipApiForSignupMail 확인). auth.md 는 위치를 React(Login·SignUp·FindAccount·ResetPassword·AuthShell·authApi)로, 아이디 찾기·재설정 메일 설명·APP_URL(Render 서술 → 운영 human-bug-tier.com)도 고침. 08 기록(가입 메일 Gmail 우선)에 "이후 변경" 추가. 917e9de 의 git 메시지 누락 사실과 올바른 메시지를 10 기록에 명시.
- **주요 파일**: `RDMD/features/auth.md`, `RDMD/backend/03-auth/10-mail-template-record.md`(신규), `RDMD/backend/03-auth/08-signup-gmail-and-admin-verify-record.md`, `RDMD/backend/README.md`, 인증 스킬 4종(`.agents`·`.claude`·`.codex`·`.groks`), `backend/.env.example`(주석만)
- **관련 RDMD**: `RDMD/backend/03-auth/10-mail-template-record.md`

[▲ 목차로](#목차)

---

<a id="64c22c0"></a>

### 352. 2026-10-02 — `64c22c0`

- **hash (short)**: `64c22c0`
- **hash (full)**: `64c22c0b820d1698fe3a89aa75d7f614a248da22`
- **author**: nomura
- **message**: docs(tier-class): 티어 데이터 정본을 tiers.json 으로 정정(extract·sync 실행 금지) — 티어표 문서·스킬 React 기준 재작성, 1·2·9티어 수정 기록
- **git**: `git show 64c22c0`
- **범위**: docs / 공식 티어표 (+ 코드 주석 2곳 경고 추가)
- **요약**: 티어표 기능 문서·스킬 4종·react-rewrite 스킬 3종·root-cloudflare/README 가 "root-render/tier-class/tierN.html 이 정본 → npm run extract:tiers" 로 안내하고 있었는데, 2026-09-19 이후 root-render 는 수정 금지라 09-20 이후 수정(e6478dd·0ba93ea·8ef5db4·8f75701·ca7736c)은 tiers.json 에만 있다. root-render 쪽에 우류 3장·야사키 중복·코사카 jpg(삭제된 파일)·스가모가 남아 있는 것을 확인 — extract·sync:render 를 돌리면 최근 수정이 되돌아가고 코사카 이미지가 깨진다. 정본 = tiers.json, 두 명령 실행 금지로 고치고, features/tier-class.md·티어표 스킬 4종을 React 구조(tiers.json → tiers.js, TierPage /tier/:n, public/tier-media/tier-image, 같은 데이터를 쓰는 곳·luckPool 은 별도, 이미지 교체 규칙)로 다시 씀. 코드 주석은 지우지 않고 tiers.js·extract-tiers.mjs 에 경고 줄만 덧붙임(동작 변경 없음, tiers.json 미변경, 빌드 확인). 10-01 1·2·9티어 수정 기록(02-tier-class/09) 추가 — 7·9티어의 이름이 다른 같은 이미지 2건은 확인 대기로 명시.
- **주요 파일**: `RDMD/features/tier-class.md`, 티어표 스킬 4종(`.agents`·`.claude`·`.codex`·`.groks`), react-rewrite 스킬 3종(`.agents`·`.codex`·`.groks`), `root-cloudflare/README.md`, `root-cloudflare/src/data/tiers.js`(주석), `root-cloudflare/scripts/extract-tiers.mjs`(주석), `RDMD/frontend/02-tier-class/09-tier1-2-update-record.md`(신규), `RDMD/frontend/README.md`
- **관련 RDMD**: `RDMD/frontend/02-tier-class/09-tier1-2-update-record.md`

[▲ 목차로](#목차)

---

<a id="2e41a4f"></a>

### 353. 2026-10-02 — `2e41a4f`

- **hash (short)**: `2e41a4f`
- **hash (full)**: `2e41a4f62d57c229aad79d97aa6190c3762566eb`
- **author**: nomura
- **message**: docs(event): 매일 퀴즈 기록 15건 보관 기록 추가
- **git**: `git show 2e41a4f`
- **범위**: docs / 이벤트
- **요약**: 10-01 ab1728b(퀴즈 기록 회원당 최근 15건 보관)를 backend/09-event/06 기록으로 남김 — 배경(지난 기록을 읽는 곳 없음), pruneQuizHistory 동작·호출 시점, "15개 이상"을 최대 15건 보관으로 해석한 점, 안전성(회원별·오늘 문서 보존·포인트 영향 없음), 가짜 모델 확인 결과. 이벤트 기능 설명 문서(features/event.md)는 아직 없어 새로 만들지 않고 기록만 추가.
- **주요 파일**: `RDMD/backend/09-event/06-quiz-history-retention-record.md`(신규), `RDMD/backend/README.md`
- **관련 RDMD**: `RDMD/backend/09-event/06-quiz-history-retention-record.md`

[▲ 목차로](#목차)

---

<a id="8ab08e9"></a>

### 354. 2026-10-02 — `8ab08e9`

- **hash (short)**: `8ab08e9`
- **hash (full)**: `8ab08e9fba6814bce3043eff6cf04d9f3eb434c0`
- **author**: nomura
- **message**: docs(notice): 공지 목록 제목 점 간격 기록 추가
- **git**: `git show 8ab08e9`
- **범위**: docs / 공지
- **요약**: 10-01 4dd0282(전체 공지·새 소식 목록 제목 앞 점 간격)를 frontend/04-notice/05 기록으로 남김 — 원인(.notice-title 은 flex·간격 없음, 메인 소제목 .notice-col-title 은 gap 10px), 수정 선택자(.notice-title .notice-dot, 14px·가운데 정렬), 점 없는 공지 메인 제목에 영향 없는 이유.
- **주요 파일**: `RDMD/frontend/04-notice/05-notice-title-dot-gap-record.md`(신규), `RDMD/frontend/README.md`
- **관련 RDMD**: `RDMD/frontend/04-notice/05-notice-title-dot-gap-record.md`

[▲ 목차로](#목차)

---

<a id="50cce47"></a>

### 355. 2026-10-02 — `50cce47`

- **hash (short)**: `50cce47`
- **hash (full)**: `50cce470513bf8efa48c22fa187d37caf5277a4b`
- **author**: nomura
- **message**: docs(summary): 작업 이력 요약 갱신 — 9/3~9/24 사후 요약(Phase 8b)·Phase 10 추가, 운영 주소·배포 상태·체크리스트·제약 현행화
- **git**: `git show 50cce47`
- **범위**: docs / 작업 이력 요약
- **요약**: RDMD/summary/work-history.md 가 기준일 09-02 에 머물러 09-03~09-27 작업이 "아직 없음"으로 비어 있고 Phase 9 체크리스트에 "Cloudflare Pages 미배포"·duckdns 주소가 남아 있던 것을 고침. Phase 8b(09-03~09-24: 테마·React 전환·root-render 베타 종료·행운 뽑기 포커/랜덤 뽑기·인증/마이페이지·커스텀 메이커·디자인·헤더·이벤트·빠른 이동·티어 정리·버전 1.0.0)를 커밋 이력으로 사후 요약, Phase 10(09-29~10-01: 인증 메일·APP_URL 정식 주소·티어표·공지 간격·퀴즈 보관·포인트 원장·행운 뽑기 관리·공지 등록·1.0.1·10-02 문서 갱신) 추가. Phase 9 아래에 이후 변경(Pages 연동 빌드, 정식 주소) 메모. 체크리스트에 React 1.0.1·행운 뽑기 3모드·이벤트·행운 뽑기 관리·메일 템플릿 추가, 제약 표에 Actions 워크플로 실패(서비스 영향 없음)·tiers.json 정본(extract 금지)·포인트 급증·탈퇴 데이터 잔존·로컬 서버 같은 DB 추가.
- **주요 파일**: `RDMD/summary/work-history.md`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="04c5007"></a>

### 356. 2026-10-02 — `04c5007`

- **hash (short)**: `04c5007`
- **hash (full)**: `04c500789058edfccd32d678ee4805cc8750055a`
- **author**: nomura
- **message**: docs: 깨진 링크 정정 — README 의 .groks·.codex 폴더 링크, 행운 뽑기 관리 기록의 배지 표기
- **git**: `git show 04c5007`
- **범위**: docs
- **요약**: 10-02 문서 갱신 마무리로 바뀐 문서 49개의 상대 링크 202개를 검사해 깨진 4개를 고침. README.md 의 에이전트 스킬 링크 2개는 원래부터 `./groks/README.md`·`./codex/README.md` 를 가리켰으나 실제 폴더는 `.groks/`·`.codex/`(점으로 시작) → 경로 정정. 행운 뽑기 관리 화면 기록(07-admin/12)에 쓴 "[관리자](파랑) / [탈퇴](회색)" 가 마크다운 링크로 해석돼 「관리자」(파랑) 표기로 바꿈. 재검사 결과 깨진 링크 0.
- **주요 파일**: `README.md`, `RDMD/frontend/07-admin/12-admin-luck-manager-record.md`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="f84b446"></a>

### 357. 2026-10-02 — `f84b446`

- **hash (short)**: `f84b446`
- **hash (full)**: `f84b446da6a019bf86bd85badf27da751395e11d`
- **author**: nomura
- **message**: feat(header): 사이드 메뉴 하단 계정 영역(비로그인 로그인 버튼 / 로그인 프로필·로그아웃) + 모바일 헤더 버튼 크기 축소
- **git**: `git show f84b446`
- **범위**: frontend / 공통 헤더
- **요약**: 사이드 메뉴 맨 아래에 계정 영역(SideMenuAccount)을 추가 — 비로그인이면 안내 한 줄 + 로그인 버튼, 로그인이면 프로필 사진·닉네임·이메일과 프로필 보기(마이페이지)·내 게시글·(관리자면 관리하기)·로그아웃 버튼. 동작은 헤더 프로필 드롭다운과 같고 사진 변경만 제외. 사이드 메뉴를 세로 flex 로 바꿔 메뉴 목록은 위에서 스크롤, 계정 영역은 바닥 고정, content-box 높이가 padding 만큼 화면 아래로 넘치던 것을 보정. 모바일(768px 이하)에서만 헤더 우측을 줄임 — 후원·알림 44→32px, 프로필 40→32px(+테두리), 테마 스위치 40×22→32×18, 메뉴 버튼 44→34px(X 애니메이션 이동 거리 6px 로 맞춤), 로그인 버튼 6px 10px·12px. 기존 모바일 로그인 버튼 규칙은 나중에 불러오는 app-shell.css 의 기본 padding 에 덮여 적용되지 않고 있었으므로 app-shell.css 모바일 구간에 넣음. 확인: 가짜 서버 + CDP 로 390px 비로그인·회원·관리자, 1300px 회원 캡처 — 헤더 높이 61→53px, 잘리던 로고 글자 온전히 보임, 계정 영역 화면 안, 데스크톱 크기 변화 없음.
- **주요 파일**: `root-cloudflare/src/components/Header.jsx`, `root-cloudflare/src/styles/Header_Footer.css`, `root-cloudflare/src/styles/app-shell.css`, `root-cloudflare/src/styles/theme.css`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="269db5b"></a>

### 358. 2026-10-02 — `269db5b`

- **hash (short)**: `269db5b`
- **hash (full)**: `269db5bcbc4f84579b13d775b0ea33334d1d61a9`
- **author**: nomura
- **message**: chore(footer): 사이트 버전 표시 1.0.1 → 1.0.2
- **git**: `git show 269db5b`
- **범위**: frontend / 푸터
- **요약**: 사이드 메뉴 계정 영역·모바일 헤더 축소(357)를 반영해 푸터 사이트 버전을 1.0.1 에서 1.0.2 로 올림. Footer.jsx 의 SITE_VERSION 한 곳만 수정(이전 버전 변경과 같은 방식).
- **주요 파일**: `root-cloudflare/src/components/Footer.jsx`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="0d35b80"></a>

### 359. 2026-10-03 — `0d35b80`

- **hash (short)**: `0d35b80`
- **hash (full)**: `0d35b808b038e0d522557de4102326b4f609cce5`
- **author**: nomura
- **message**: feat(mail): 사이트 전용 SMTP(Oracle Email Delivery) 발송 추가 — 사이트 도메인 주소로 발송, 개인 Gmail 주소 숨김
- **git**: `git show 0d35b80`
- **범위**: backend / 메일 발송
- **요약**: 인증·아이디 찾기·비밀번호 재설정 메일의 보낸 사람이 개인 Gmail 주소로 나가던 것을 사이트 도메인(admins@human-bug-tier.com)으로 바꾸기 위해 utils/mail.js 에 사이트 전용 SMTP 발송 경로(sendViaSiteSmtp)를 추가하고 메일 발송 우선순위 맨 앞에 둠(사이트 SMTP → Brevo → Resend → Gmail). SMTP_HOST·SMTP_PORT(기본 587 STARTTLS)·SMTP_USER·SMTP_PASS·MAIL_FROM_ADDRESS 가 전부 있어야 켜지고, 하나라도 없거나 MAIL_FROM_ADDRESS 형식이 잘못이면 꺼져 기존 방식 그대로 동작. 실패한 연결 풀은 버리고 다음 발송 때 새로 만듦. /health 의 emailProvider 에 site-smtp 표시. backend/.env.example 에 설정 예시 추가. 실제 구성은 Oracle Cloud Email Delivery(도쿄) — 이메일 도메인 human-bug-tier.com, 승인된 발신자 admins@human-bug-tier.com, DKIM hbt-tokyo-20261003 활성, Cloudflare DNS 에 SPF(include:ap.rp.oracleemaildelivery.com)·DKIM CNAME 추가, SMTP 자격 증명은 서버 shared/.env 와 로컬 .env 에만(커밋 안 함). Brevo·Resend·새 Gmail 계정은 쓰지 않음(사용자 지시). 확인: 로컬에서 실제 시험 메일 발송이 Oracle 에 접수됨, 사용자가 수신함에서 정상 도착 확인. 코드의 Brevo·Resend·Gmail 경로는 그대로 두었다(Gmail 은 사이트 SMTP 실패 시 예비로만 쓰임).
- **주요 파일**: `backend/utils/mail.js`, `backend/.env.example`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="acda3d3"></a>

### 360. 2026-10-08 — `acda3d3`

- **hash (short)**: `acda3d3`
- **hash (full)**: `acda3d34b96cfcf9b92804efa9f4ad2ffa539ec1`
- **author**: nomura
- **message**: fix(tier-class): 7~9티어 이름·이미지 정정 — 가짜 미도·야시키 마사나리·마네다, 요네쿠라 추가, 니시키도·미츠이케·코모리·미도·야마미소 사진 교체
- **git**: `git show acda3d3`
- **범위**: frontend / 공식 티어표
- **요약**: 2025-09-06 갤 전투력 티어표(7~9등급)와 `tiers.json` 을 칸 단위로 맞춰, 이름이나 사진이 다른 곳만 고쳤다. 9티어 "카케무사 미도 코사쿠"를 "가짜 미도 코사쿠"로, "*야시키 마시나리"를 "*야시키 마사나리"로 고치고, *미도 코사쿠는 가짜와 같은 파일 대신 보라색 도복 사진(`mido kosaku real.webp`)을 쓴다. 7티어 "미네다"(초록 후드)는 "마네다"와 권총 사진으로, "코모리"는 코모리 켄지와 겹치던 사진을 카메라 든 얼굴로 분리했다. 8티어 야마미소·이소미림 사진이 서로 바뀌어 있어 파일 내용을 맞바꿨다. 니시키도는 정장 권총 얼굴을 흑백 머리·송곳니 사진으로, 미츠이케는 주황 재킷 얼굴을 파란 머리 후드 사진으로 같은 파일명에 덮어썼다(니시키도는 행운 뽑기 경로가 그대로라 `luckPool.js` 는 수정하지 않음). 7을에 요네쿠라 토시후미를 칸다 나오미치 바로 뒤에 추가했다. 새 사진은 갤 첨부에서 칸을 자른 것이라 옆 카드보다 해상도가 낮다. 사코·우사미의 등급 이동, 하야세구미 조장과 토키와 테츠의 이름, 시바하라의 다른 장면은 그대로 두었다. 바닐라 `tier-class` HTML 은 수정하지 않았다.
- **주요 파일**: `root-cloudflare/src/data/tiers.json`, `root-cloudflare/public/tier-media/tier-image/7 tier/nikishido.webp`, `root-cloudflare/public/tier-media/tier-image/7 tier/mitsuike.webp`, `root-cloudflare/public/tier-media/tier-image/7 tier/yonekura toshifumi.webp`, `root-cloudflare/public/tier-media/tier-image/7 tier/komori.webp`, `root-cloudflare/public/tier-media/tier-image/7 tier/maneda.webp`, `root-cloudflare/public/tier-media/tier-image/8 tier/yamamiso.jpg`, `root-cloudflare/public/tier-media/tier-image/8 tier/isomirim.jpg`, `root-cloudflare/public/tier-media/tier-image/9 tier/mido kosaku real.webp`
- **관련 RDMD**: `RDMD/features/tier-class.md`

[▲ 목차로](#목차)

---

<a id="93170c6"></a>

### 361. 2026-10-17 — `93170c6`

- **hash (short)**: `93170c6`
- **hash (full)**: `93170c61ffb83ae23361f8090ddac58ff7a44e5a`
- **author**: nomura
- **message**: feat(event-design): 관리자 "이벤트 디자인 적용" — 할로윈·크리스마스 사이트 배경 on/off(한 번에 하나만)
- **git**: `git show 93170c6`
- **범위**: backend + frontend / 관리자 · 공통 배경
- **요약**: 사이트 전체 배경을 휴먼버그대학교 다운 이벤트 컨셉으로 바꾸는 기능. 바로 켜지지 않고 관리자 페이지 "🎨 이벤트 디자인 적용" 섹션의 ON/OFF 스위치로 켠다. 서버는 값 하나(SiteSetting.seasonalTheme = none|halloween|christmas)만 저장해 한 번에 하나만 켜진다 — 할로윈이 켜진 상태에서 크리스마스를 켜면 할로윈이 자동으로 꺼지고, 켜진 것을 다시 누르면 기본 배경. API: GET /api/site/settings(공개, 메모리 캐시), POST /api/admin/site/seasonal-theme(requireAdmin). 프론트: lib/season.js 가 <html data-season> 을 붙이고(마지막 값을 localStorage 에 기억해 index.html 이 먼저 적용, 30분마다·탭 복귀 때 재확인), SeasonalBackdrop 이 모든 페이지 뒤(position:fixed, z-index:-1, pointer-events:none)에 SVG 장식을 깐다. 휴버대 모티프 — 할로윈: 붉은 눈이 박힌 보름달, 박쥐, 눈 모양으로 파낸 호박, H 묘비·세 자루 창, 어둠 속 붉은 눈, 거미줄 / 크리스마스: 눈, 전구 가랜드, 눈알 오너먼트 트리, 선물, 눈 덮인 H 문장, 별. 라이트·다크 테마별로 다른 계절 색을 써 본문 글자가 읽히게 했고, 좁은 화면에서는 장식을 줄이며(달·거미줄 모서리로, 가랜드는 제목과 안 겹치게) 움직임 줄이기 설정이면 애니메이션을 끈다. 확인: 컨트롤러 가짜 저장소 시험(켜기·교체·끄기·잘못된 값 400), 가짜 서버 + CDP 로 PC·모바일 × 라이트·다크 × 두 계절 캡처, 관리자 스위치(할로윈 ON → 크리스마스 ON 시 할로윈 OFF → 크리스마스 OFF 시 기본) 확인창·상태·화면 적용 확인.
- **주요 파일**: `backend/models/SiteSetting.js`(신규), `backend/controllers/siteSettingController.js`(신규), `backend/routes/siteRoutes.js`(신규), `backend/routes/adminRoutes.js`, `backend/server.js`, `root-cloudflare/src/lib/season.js`(신규), `root-cloudflare/src/components/SeasonalBackdrop.jsx`(신규), `root-cloudflare/src/components/AdminSeasonManager.jsx`(신규), `root-cloudflare/src/styles/season.css`(신규), `root-cloudflare/src/styles/admin-season.css`(신규), `root-cloudflare/src/pages/AdminDashboard.jsx`, `root-cloudflare/src/main.jsx`, `root-cloudflare/index.html`
- **관련 RDMD**: `RDMD/frontend/07-admin/13-event-design-record.md`

[▲ 목차로](#목차)

---

<a id="4597abb"></a>

### 362. 2026-10-17 — `4597abb`

- **hash (short)**: `4597abb`
- **hash (full)**: `4597abbc2114f55480fcf67449ce0dbe20ecd285`
- **author**: nomura
- **message**: docs(event-design): 이벤트 디자인 적용 기록 추가 — 관리자 기능 문서·API 맵 반영
- **git**: `git show 4597abb`
- **범위**: docs / 관리자
- **요약**: 361 이벤트 디자인 적용(할로윈·크리스마스 사이트 배경 ON/OFF)을 frontend/07-admin/13 기록으로 남김 — 동작(값 하나라 한 번에 하나만, 확인창, 방문자 적용 시점·localStorage 선적용), 파일, 휴버대 모티프 디자인(붉은 눈·H 문장·세 자루 창), 라이트/다크·모바일·움직임 줄이기 처리, 확인 범위(가짜 저장소·가짜 서버+CDP 캡처, 첫 캡처에서 찾아 고친 겹침 문제), 운영 미배포. features/admin.md 화면 구성 표·8절 추가, features/backend-api.md 에 /api/site·SiteSetting 추가, frontend/README 목차 행.
- **주요 파일**: `RDMD/frontend/07-admin/13-event-design-record.md`(신규), `RDMD/features/admin.md`, `RDMD/features/backend-api.md`, `RDMD/frontend/README.md`
- **관련 RDMD**: `RDMD/frontend/07-admin/13-event-design-record.md`

[▲ 목차로](#목차)

---

<a id="6d8c4ac"></a>

### 363. 2026-10-18 — `6d8c4ac`

- **hash (short)**: `6d8c4ac`
- **hash (full)**: `6d8c4acf474053c9227f66d78452a60d5b5a12cf`
- **author**: nomura
- **message**: style(event-design): 계절 배경 고도화 — 달 속 눈을 한 묶음으로 움직이게 하고, 고딕 학교 건물·울타리·나무 등 층층의 휴버대 풍경으로 재작성
- **git**: `git show 6d8c4ac`
- **범위**: frontend / 이벤트 디자인(계절 배경)
- **요약**: (1) 버그: 할로윈 보름달 속 눈에서 붉은 홍채에만 이동 애니메이션이 걸려 있어 검은 동공·하이라이트는 멈춰 있었다 → HbuEye 를 흰자 위에 홍채·홍채 고리·동공·하이라이트를 한 묶음(.sb-eye-look)으로 넣고 그 묶음 하나를 움직이게 해 전부 같이 움직이며, 흰자 모양으로 clipPath 해 눈 밖으로 삐져나오지 않고 가끔 깜빡임(.sb-eye-blink). 안쪽 transform 충돌을 피하려고 위치 이동용 g 와 애니메이션용 g 를 분리. (2) 고도화: 배경을 대기 원근 층(먼 언덕 < 건물 < 가까운 언덕 < 나무·울타리, CSS 변수 --sb-far/campus/mid/near)으로 다시 그림. 휴버대 모티프를 학교 건물로 확장 — 고딕 건물(탑·뾰족지붕·불 켜진 창문이 박자를 달리해 깜빡임, 가운데 탑 장미창이 휴버대 눈), 울타리 사이 세 자루 창 기둥, H 묘비, 눈 모양으로 파낸 호박(그라데이션·불빛). 할로윈: 후광·고리·분화구·명암의 달, 천천히 지나가는 구름, 박쥐, 시드 기반 재귀 생성 잎 없는 나무, 어둠 속 붉은 눈(둘러보기), 흐르는 안개, 떠오르는 불씨(타일 정수배 이동으로 이음매 없음), 별, 지평선 노을, 비네트. 크리스마스: 오로라, 초승달, 눈 덮인 건물(지붕 눈·처마 전구), 시드 생성 소나무 두 겹, 눈알 오너먼트 트리·선물·가로등, 눈 세 겹(비스듬히 이음매 없이), 별. 라이트·다크 팔레트 분리, 모바일은 건물이 화면 가운데에 오게 하고 달·구름·눈 일부 생략, 움직임 줄이기 설정이면 애니메이션 끔. 확인: 눈 묶음 구조(자식 4개 한 묶음, 개별 transform 없음)와 시간에 따른 transform 변화를 브라우저에서 측정, PC·모바일 × 라이트·다크 × 두 계절을 본문을 숨기고 배경만 캡처해 검토하며 묘비 색·허공에 뜬 붉은 눈·눈에 묻힌 선물·다크 박쥐 색을 고침.
- **주요 파일**: `root-cloudflare/src/components/SeasonalBackdrop.jsx`, `root-cloudflare/src/styles/season.css`
- **관련 RDMD**: `RDMD/frontend/07-admin/13-event-design-record.md`

[▲ 목차로](#목차)

---

<a id="4685f36"></a>

### 364. 2026-10-18 — `4685f36`

- **hash (short)**: `4685f36`
- **hash (full)**: `4685f3690f8742fde0f26ab5b3317f787a5c0994`
- **author**: nomura
- **message**: docs(event-design): 계절 배경 고도화 내용 기록 — 눈 한 묶음 움직임·층 구조·학교 건물·확인 방법
- **git**: `git show 4685f36`
- **범위**: docs / 이벤트 디자인
- **요약**: 13-event-design-record.md 의 디자인 절을 10-18 고도화(363) 기준으로 다시 씀 — 공통 층 순서·대기 원근 변수, 휴버대 눈(홍채·동공·하이라이트 한 묶음 + clipPath + 깜빡임, 처음 버전은 홍채만 움직였다는 점), 고딕 학교 건물과 장미창 눈, 세 자루 창 울타리, 시드 생성 나무, 계절별 요소 표, 이음매 없는 반복, 모바일·움직임 줄이기 처리. 확인 절에 눈 묶음 구조·transform 측정과 배경만 캡처로 찾아 고친 문제 4가지를 추가.
- **주요 파일**: `RDMD/frontend/07-admin/13-event-design-record.md`
- **관련 RDMD**: `RDMD/frontend/07-admin/13-event-design-record.md`

[▲ 목차로](#목차)

---

<a id="b12b7ce"></a>

### 365. 2026-10-18 — `b12b7ce`

- **hash (short)**: `b12b7ce`
- **hash (full)**: `b12b7ce94de48fd81301ce2a6e5c1951b1262a78`
- **author**: nomura
- **message**: feat(event-design): 밝은 테마에서는 달 대신 태양 — 할로윈 보름달은 눈이 든 태양, 크리스마스 초승달은 작은 태양
- **git**: `git show b12b7ce`
- **범위**: frontend / 이벤트 디자인(계절 배경)
- **요약**: 이벤트 디자인 배경에서 밝은 테마일 때 달 모양을 태양 모양으로 바꿈. 할로윈: 보름달(가운데 휴버대 눈) 자리에 16방향 광선(긴·짧은 광선 교대, 120초에 한 바퀴 천천히 회전)과 노란 그라데이션 원반, 따뜻한 후광, 가운데 휴버대 눈(홍채·동공·하이라이트가 한 묶음으로 둘러보고 깜빡임 — 달과 같은 부품). 크리스마스: 초승달 자리에 작은 태양(12방향 광선+원반). 달과 태양을 같은 자리에 둘 다 그려 두고 CSS 로만 전환(html:not([data-theme="dark"]) 이면 태양, 다크면 달)해서 헤더 테마 스위치를 누르면 바로 바뀌고 React 상태가 필요 없음. 광선 생성은 makeRays() 한 함수로 두 크기를 만듦. 확인: 브라우저에서 테마를 밝음→어두움→밝음으로 바꿔 달/태양의 display 가 두 계절 모두 반대로 바뀌는지 읽음, 태양 눈 묶음의 자식 4개·묶음 transform 이 (0,0)→(-8,-1)→(7,1.4)→(2,-2) 로 움직이고 자식 개별 transform 없음, 광선 회전 transform 변화, PC·모바일 캡처(모바일 할로윈 태양, PC·모바일 크리스마스 작은 태양).
- **주요 파일**: `root-cloudflare/src/components/SeasonalBackdrop.jsx`, `root-cloudflare/src/styles/season.css`
- **관련 RDMD**: `RDMD/frontend/07-admin/13-event-design-record.md`

[▲ 목차로](#목차)

---

<a id="fe99e6f"></a>

### 366. 2026-10-18 — `fe99e6f`

- **hash (short)**: `fe99e6f`
- **hash (full)**: `fe99e6f54bac661dc8dea19df9d3cf1563767369`
- **author**: nomura
- **message**: docs(event-design): 밝은 테마 태양 전환 내용 기록
- **git**: `git show fe99e6f`
- **범위**: docs / 이벤트 디자인
- **요약**: 13-event-design-record.md 에 365(밝은 테마에서 달 대신 태양)를 추가 — 할로윈 태양(16방향 회전 광선·원반·후광·가운데 휴버대 눈), 크리스마스 작은 태양, 달·태양을 같은 자리에 두고 CSS 로만 전환해 테마 스위치에 바로 따라오는 방식, 확인 방법.
- **주요 파일**: `RDMD/frontend/07-admin/13-event-design-record.md`
- **관련 RDMD**: `RDMD/frontend/07-admin/13-event-design-record.md`

[▲ 목차로](#목차)

---

<a id="c4e97b0"></a>

### 367. 2026-10-18 — `c4e97b0`

- **hash (short)**: `c4e97b0`
- **hash (full)**: `c4e97b0e381dc1914458a7802967d2c79ce7ae0f`
- **author**: nomura
- **message**: feat(custom-maker): 꾸미기 배경 이펙트에 할로윈 추가 + 이펙트 색 고르기
- **git**: `git show c4e97b0`
- **범위**: frontend / 커스텀 메이커 꾸미기
- **요약**: 배경 이펙트에 할로윈(보랏빛 밤·주황 달 후광·호박빛·도깨비불·점선 테두리) 추가, 이펙트 색(기본색/스와치/직접 선택) 저장·적용. 이펙트별 기본색을 --fx-* 변수로 바꿔 고른 색이 있을 때만 인라인으로 덮어쓰며 짝색은 색상 회전으로 생성. 옛 글은 모양 그대로.
- **주요 파일**: `root-cloudflare/src/lib/tierStyle.js`, `root-cloudflare/src/styles/custom-maker.css`, `root-cloudflare/src/components/DecoratePanel.jsx`
- **관련 RDMD**: `RDMD/frontend/03-custom-maker/14-decorate-halloween-fx-color-record.md`

[▲ 목차로](#목차)

---

<a id="175403b"></a>

### 368. 2026-10-18 — `175403b`

- **hash (short)**: `175403b`
- **hash (full)**: `175403ba1ecdc713062eca7f598a6739f9231d37`
- **author**: nomura
- **message**: docs(custom-maker): 할로윈 배경 이펙트·이펙트 색 기록
- **git**: `git show 175403b`
- **범위**: docs / 커스텀 메이커 꾸미기
- **요약**: 14-decorate-halloween-fx-color-record.md 신규(동작·저장 형식·구현·확인·수동 테스트), 11번·react parity 기록의 이펙트/프리셋 개수 보정.
- **주요 파일**: `RDMD/frontend/03-custom-maker/14-decorate-halloween-fx-color-record.md`
- **관련 RDMD**: `RDMD/frontend/03-custom-maker/14-decorate-halloween-fx-color-record.md`

[▲ 목차로](#목차)

---

<a id="f0837f1"></a>

### 369. 2026-10-18 — `f0837f1`

- **hash (short)**: `f0837f1`
- **hash (full)**: `f0837f1178b8904847016dacc8953db097967cfe`
- **author**: nomura
- **message**: chore(footer): 사이트 버전 표시 1.0.2 → 1.0.5
- **git**: `git show f0837f1`
- **범위**: frontend / 푸터 버전
- **요약**: Footer.jsx SITE_VERSION 을 1.0.2 에서 1.0.5 로 변경.
- **주요 파일**: `root-cloudflare/src/components/Footer.jsx`
- **관련 RDMD**: —

[▲ 목차로](#목차)

---

<a id="f69d96c"></a>

### 370. 2026-10-18 — `f69d96c`

- **hash (short)**: `f69d96c`
- **hash (full)**: `f69d96c699d95126873a9b5bfee47d4f4dec848d`
- **author**: nomura
- **message**: feat(guide): 가이드 전용 페이지(/guide) + 게임식 가이드 모드 — 어둡게·강조·말풍선, 왼쪽 아래 ✕ 로 종료
- **git**: `git show f69d96c`
- **범위**: frontend / 가이드
- **요약**: /guide 시작 화면(스테이지 5개·클리어 표시)과 앱 최상위 GuideMode 오버레이(강조 틀·한 줄 말풍선·진행 막대·이전/다음, Esc·←/→, 뒤 화면 클릭 막이, 단계별 화면 자동 이동, 왼쪽 아래 원형 ✕ 종료, 스테이지 클리어 알림). 상태는 sessionStorage/localStorage, 서버 변경 없음. 푸터에 가이드 링크.
- **주요 파일**: `root-cloudflare/src/components/GuideMode.jsx`, `root-cloudflare/src/pages/Guide.jsx`, `root-cloudflare/src/lib/guide.js`, `root-cloudflare/src/lib/guideCourses.js`, `root-cloudflare/src/styles/guide.css`, `App.jsx`, `main.jsx`, `Footer.jsx`
- **관련 RDMD**: `RDMD/frontend/14-guide/01-guide-mode-record.md`

[▲ 목차로](#목차)

---

<a id="d54a2bf"></a>

### 371. 2026-10-18 — `d54a2bf`

- **hash (short)**: `d54a2bf`
- **hash (full)**: `d54a2bf3108593090160876b827419f6335f064b`
- **author**: nomura
- **message**: docs(guide): 가이드 모드 기록 추가
- **git**: `git show d54a2bf`
- **범위**: docs / 가이드
- **요약**: RDMD/frontend/14-guide/01-guide-mode-record.md 신규(동작·스테이지 표·구조·확인·수동 테스트)와 frontend README 색인 추가.
- **주요 파일**: `RDMD/frontend/14-guide/01-guide-mode-record.md`, `RDMD/frontend/README.md`
- **관련 RDMD**: `RDMD/frontend/14-guide/01-guide-mode-record.md`

[▲ 목차로](#목차)

---

<a id="3b3853f"></a>

### 372. 2026-10-18 — `3b3853f`

- **hash (short)**: `3b3853f`
- **hash (full)**: `3b3853f8a4a357a6ef62cd0b3bf45983a485a296`
- **author**: nomura
- **message**: feat(attendance): 로그인 시 하루(KST) 1회 출석체크 10포인트 자동 지급
- **git**: `git show 3b3853f`
- **범위**: backend+frontend / 출석체크
- **요약**: 로그인 성공 직후 grantDailyAttendance() 가 한국 시간 하루 첫 로그인이면 LuckProfile 포인트 +10 을 원자적 갱신으로 지급(동시 로그인 중복 방지, 실패해도 로그인 무영향). lastAttendanceDate 필드·원장 source 'attendance'·관리자 라벨 추가, 로그인 응답 attendance 와 로그인 성공 알림 문구.
- **주요 파일**: `backend/utils/attendance.js`, `backend/controllers/authController.js`, `backend/models/LuckProfile.js`, `backend/models/LuckPointLog.js`, `backend/controllers/adminLuckController.js`, `root-cloudflare/src/pages/Login.jsx`
- **관련 RDMD**: `RDMD/backend/08-luck-draw/05-attendance-record.md`

[▲ 목차로](#목차)

---

<a id="29e2543"></a>

### 373. 2026-10-18 — `29e2543`

- **hash (short)**: `29e2543`
- **hash (full)**: `29e2543cc10bc1815d875ee092c9e75b029cfceb`
- **author**: nomura
- **message**: docs(attendance): 출석체크 기록 추가
- **git**: `git show 29e2543`
- **범위**: docs / 출석체크
- **요약**: 08-luck-draw/05-attendance-record.md 신규(동작·구현·확인·알려진 범위·수동 테스트), 04 원장 source 표와 backend README 색인 갱신.
- **주요 파일**: `RDMD/backend/08-luck-draw/05-attendance-record.md`, `RDMD/backend/08-luck-draw/04-point-ledger-admin-api-record.md`, `RDMD/backend/README.md`
- **관련 RDMD**: `RDMD/backend/08-luck-draw/05-attendance-record.md`

[▲ 목차로](#목차)

---

<a id="e151475"></a>

### 374. 2026-10-18 — `e151475`

- **hash (short)**: `e151475`
- **hash (full)**: `e15147537037dee6b43b33e581da1b8adc381326`
- **author**: nomura
- **message**: feat(attendance): 연속 출석 일차별 포인트(10·10·10·25·10·10·50) + 마이페이지 출석판
- **git**: `git show e151475`
- **범위**: backend+frontend / 출석체크
- **요약**: 출석체크를 하루 일괄 10P 에서 연속 7일 주기(10·10·10·25·10·10·50)로 변경. 전날에 이어 로그인하면 다음 일차, 7일차 다음 날·하루 빠지면 1일차로 초기화. attendanceStreak 필드, describeAttendance 계산 공유, GET /api/luck-draw/attendance, 마이페이지 출석판(AttendanceBoard) 7칸 체크 표시, 로그인 알림에 일차 표시.
- **주요 파일**: `backend/utils/attendance.js`, `backend/controllers/luckDrawController.js`, `backend/routes/luckDrawRoutes.js`, `backend/models/LuckProfile.js`, `backend/models/LuckPointLog.js`, `root-cloudflare/src/components/AttendanceBoard.jsx`, `root-cloudflare/src/pages/MyPage.jsx`, `root-cloudflare/src/styles/my-page.css`, `root-cloudflare/src/pages/Login.jsx`
- **관련 RDMD**: `RDMD/backend/08-luck-draw/05-attendance-record.md`

[▲ 목차로](#목차)

---

<a id="da8c9a5"></a>

### 375. 2026-10-18 — `da8c9a5`

- **hash (short)**: `da8c9a5`
- **hash (full)**: `da8c9a51d20d6364e46dabe7f5821c2f32c1295a`
- **author**: nomura
- **message**: docs(attendance): 출석 기록을 연속 일차·출석판 기준으로 갱신
- **git**: `git show da8c9a5`
- **범위**: docs / 출석체크
- **요약**: 05-attendance-record.md 를 연속 7일 주기·출석판 기준으로 다시 씀(규칙 표, 초기화 해석, 구현, 확인, 수동 테스트), 04 원장 예시·README 색인 문구 갱신.
- **주요 파일**: `RDMD/backend/08-luck-draw/05-attendance-record.md`, `RDMD/backend/08-luck-draw/04-point-ledger-admin-api-record.md`, `RDMD/backend/README.md`
- **관련 RDMD**: `RDMD/backend/08-luck-draw/05-attendance-record.md`

[▲ 목차로](#목차)

---

<a id="b869898"></a>

### 376. 2026-10-18 — `b869898`

- **hash (short)**: `b869898`
- **hash (full)**: `b86989890e97e302cb2d2e58ceb19af5edd11568`
- **author**: nomura
- **message**: feat(ai-service): AI 전용 서비스 신설 — FastAPI · LangChain · LangGraph · RAG(사이트 지식 + 공식 티어표)
- **git**: `git show b869898`
- **범위**: ai-service / AI 전용 서비스
- **요약**: 저장소 루트 ai-service/ 신설. FastAPI(/health·/questions·/chat·/reload, X-AI-Key), LangGraph StateGraph(analyze→retrieve→generate/greet/out_of_scope), RAG(knowledge/*.md 8개 + tiers.json 티어·캐릭터 문서, 한국어 2-gram BM25 LangChain 검색기, 캐릭터 이름 색인으로 정확한 티어 정보 주입), Claude(ChatAnthropic, 키 없음·실패 시 문서 답 fallback), 랜덤 추천 질문 3개, pytest 7개. .gitignore 에 venv·캐시.
- **주요 파일**: `ai-service/app/*`, `ai-service/knowledge/*.md`, `ai-service/tests/test_service.py`, `ai-service/requirements.txt`, `ai-service/.env.example`, `ai-service/README.md`, `.gitignore`
- **관련 RDMD**: `RDMD/ai/01-ai-service-record.md`

[▲ 목차로](#목차)

---

<a id="4e50a22"></a>

### 377. 2026-10-18 — `4e50a22`

- **hash (short)**: `4e50a22`
- **hash (full)**: `4e50a22dc4fbb458784155ee05415a19c0a9442e`
- **author**: nomura
- **message**: feat(ai): Express /api/ai 프록시 — 입력 검사·IP당 요청 제한·공유 키·AI 서비스 장애 격리
- **git**: `git show 4e50a22`
- **범위**: backend / AI 프록시
- **요약**: backend/routes/aiRoutes.js 신설, server.js 에 /api/ai 연결. GET /questions·POST /chat 을 ai-service(AI_SERVICE_URL, 기본 127.0.0.1:8000)로 넘김. 질문 500자·이전 대화 12개 제한, IP당 10분 20회(429), X-AI-Key, 45초 타임아웃, 실패 시 503. 대화 저장 안 함. .env.example 에 AI_SERVICE_URL/AI_SERVICE_KEY.
- **주요 파일**: `backend/routes/aiRoutes.js`, `backend/server.js`, `backend/.env.example`
- **관련 RDMD**: `RDMD/ai/01-ai-service-record.md`

[▲ 목차로](#목차)

---

<a id="77cafa9"></a>

### 378. 2026-10-18 — `77cafa9`

- **hash (short)**: `77cafa9`
- **hash (full)**: `77cafa9da711876ae03ff8fb6c2b22406898c5ba`
- **author**: nomura
- **message**: feat(ai): AI 도우미 화면(/ai) — 휴버봇 챗봇 + 랜덤 추천 질문 3개, 푸터·가이드 링크
- **git**: `git show 77cafa9`
- **범위**: frontend / AI 도우미
- **요약**: AiHelper.jsx·ai-helper.css·lib/aiApi.js 신설, /ai 라우트. 추천 질문 칩·다른 질문, 대화창(출처·fallback 배지·답 쓰는 중 표시), Enter 전송(한글 조합 고려)·500자·대화 지우기, sessionStorage 에만 대화 보관. 푸터 AI 도우미 링크, 가이드 페이지 하단 링크. 페이지 머리말 <header> 에 사이트 헤더 전역 스타일이 걸려 어긋나던 것을 div 로(가이드 .guide-hero 포함).
- **주요 파일**: `root-cloudflare/src/pages/AiHelper.jsx`, `root-cloudflare/src/lib/aiApi.js`, `root-cloudflare/src/styles/ai-helper.css`, `App.jsx`, `Footer.jsx`, `pages/Guide.jsx`, `styles/guide.css`
- **관련 RDMD**: `RDMD/ai/01-ai-service-record.md`

[▲ 목차로](#목차)

---

<a id="33d9991"></a>

### 379. 2026-10-18 — `33d9991`

- **hash (short)**: `33d9991`
- **hash (full)**: `33d99912db1844953a0faa98442af627c6b4250f`
- **author**: nomura
- **message**: docs(ai): AI 전용 서비스 문서 대규모 업데이트 — 기능 문서·RDMD/ai·작업 이력·가이드·AI 스킬 3종·진입 문서
- **git**: `git show 33d9991`
- **범위**: docs / AI 전용 서비스 + 10-02~10-18 이력
- **요약**: features/ai-service.md 신설, RDMD/ai/(README·01 기록) 신설, features README·overview·backend-api·my-page(출석판)·luck-draw(출석체크) 갱신, work-history Phase 11(10-02~10-18)·체크리스트·제약, guides development(ai-service 실행·재시작 주의)·new-feature-checklist(AI 지식 동기화), .agents/.claude/.groks ai-service 스킬과 인덱스, CLAUDE.md·AGENTS.md 진입 문구, RDMD README·frontend/backend README 포인터.
- **주요 파일**: `RDMD/features/ai-service.md`, `RDMD/ai/*`, `RDMD/summary/work-history.md`, `RDMD/guides/*`, `.agents/ai-service/skill.md`, `.claude/skills/ai-service/SKILL.md`, `.groks/ai-service/grok_skill.md`, `CLAUDE.md`, `AGENTS.md`
- **관련 RDMD**: `RDMD/features/ai-service.md`

[▲ 목차로](#목차)

---

<a id="f3d32f8"></a>

### 380. 2026-10-18 — `f3d32f8`

- **hash (short)**: `f3d32f8`
- **hash (full)**: `f3d32f8aba291e8a491355639cf5484714a16759`
- **author**: nomura
- **message**: docs(rdmd): 10-02~10-18 누락 기록 보충 — 사이드 메뉴·모바일 헤더, 사이트 전용 SMTP, 7~9티어 정정, 사이트 설정(계절 배경) 백엔드
- **git**: `git show f3d32f8`
- **범위**: docs / RDMD 기록 보충
- **요약**: 기록 파일이 없던 작업 4건을 커밋·코드와 대조해 추가: frontend/01-common/14(사이드 메뉴 계정 영역·모바일 헤더 축소·1.0.2), frontend/02-tier-class/10(7~9티어 정정), backend/03-auth/11(Oracle Email Delivery 사이트 SMTP·선택 근거·체인), backend/06-admin/08(SiteSetting·이벤트 디자인 API·메모리 캐시 전제).
- **주요 파일**: `RDMD/frontend/01-common/14-*.md`, `RDMD/frontend/02-tier-class/10-*.md`, `RDMD/backend/03-auth/11-*.md`, `RDMD/backend/06-admin/08-*.md`
- **관련 RDMD**: `RDMD/frontend/README.md`, `RDMD/backend/README.md`

[▲ 목차로](#목차)

---

<a id="84ff75e"></a>

### 381. 2026-10-18 — `84ff75e`

- **hash (short)**: `84ff75e`
- **hash (full)**: `84ff75e944227e25ed27fceef35a270c156f2521`
- **author**: nomura
- **message**: docs(rdmd): 기록 규칙에 맞게 정리 — AI 기록을 frontend/15-ai·backend/10-ai·ai/ 로 나누고 인덱스(README) 트리·표·타임라인 갱신
- **git**: `git show 84ff75e`
- **범위**: docs / RDMD 구조·인덱스
- **요약**: AI 기능 기록을 화면(frontend/15-ai)·프록시(backend/10-ai)·서비스(ai/)로 나눠 서로 링크. frontend/backend README 의 폴더 트리·표에서 문서 끝에 덧붙었던 14-guide·15-ai·AI 프록시 블록을 해당 섹션 안으로 옮기고 누락된 기록 행(14·10·14·11·08) 추가, RDMD/README 트리·표·날짜, rdmd-writing 폴더 목록·ai 규칙, timeline 확장.
- **주요 파일**: `RDMD/frontend/15-ai/*`, `RDMD/backend/10-ai/*`, `RDMD/ai/*`, `RDMD/README.md`, `RDMD/frontend/README.md`, `RDMD/backend/README.md`, `RDMD/guides/rdmd-writing.md`, `RDMD/summary/timeline.md`
- **관련 RDMD**: `RDMD/ai/README.md`

[▲ 목차로](#목차)

---

<a id="6ddd0ac"></a>

### 382. 2026-10-18 — `6ddd0ac`

- **hash (short)**: `6ddd0ac`
- **hash (full)**: `6ddd0aca181196bcea3f014c160da32c05507d95`
- **author**: nomura
- **message**: docs(features): 공통 인프라·전체 기능 맵을 React 기준으로 재작성하고 기능 문서·작업 이력 현행화
- **git**: `git show 6ddd0ac`
- **범위**: docs / RDMD 기능 문서
- **요약**: common-infra.md·overview.md 를 바닐라(common.js·header.html) 기준에서 현행 React(Layout·Header·Footer·api·paths·AuthContext·theme·계절 배경·라우트표)로 재작성. custom-maker(꾸미기 11종·이펙트 색), auth(사이트 SMTP 우선 체인·환경 변수), tier-class(10-08 7~9티어), 존재하지 않는 바닐라 모듈 README 링크 정정, features README, work-history Phase 11·체크리스트 보정.
- **주요 파일**: `RDMD/features/*.md`, `RDMD/summary/work-history.md`
- **관련 RDMD**: `RDMD/features/common-infra.md`, `RDMD/features/overview.md`

[▲ 목차로](#목차)

---

<a id="218089e"></a>

### 383. 2026-10-18 — `218089e`

- **hash (short)**: `218089e`
- **hash (full)**: `218089ee6717cef10c1460708be9d906e1c9f820`
- **author**: nomura
- **message**: docs(guides): AI 전용 서비스 배포 체크리스트·보안 가이드 추가
- **git**: `git show 218089e`
- **범위**: docs / RDMD 가이드
- **요약**: deploy-checklist 에 ai-service 운영 배포 절차(venv·키·127.0.0.1 바인드·메모리 측정·deploy.sh 미포함)를, security 9절에 키 관리·내부 전용 바인드·요청 제한·프롬프트 인젝션·대화 비저장·HTML 렌더링 금지를, 사고 대응에 AI 키 유출 절차를 추가.
- **주요 파일**: `RDMD/guides/deploy-checklist.md`, `RDMD/guides/security.md`
- **관련 RDMD**: `RDMD/guides/deploy-checklist.md`

[▲ 목차로](#목차)

---

<a id="6ed94a8"></a>

### 384. 2026-10-18 — `6ed94a8`

- **hash (short)**: `6ed94a8`
- **hash (full)**: `6ed94a8a1e4c6e30385eebf6008dfd4afd0a8360`
- **author**: nomura
- **message**: docs(agents): Codex 팩에 ai-service 스킬 추가, 숨김 폴더 이름(.codex·.groks) 링크 정정
- **git**: `git show 6ed94a8`
- **범위**: docs / 에이전트 진입 문서
- **요약**: .codex/ai-service/skill.md 와 인덱스 추가(Claude·Grok 팩과 동일 규칙), CLAUDE.md·AGENTS.md·.agents·.groks 의 codex/·groks/ 경로와 깨진 링크를 실제 폴더 .codex/·.groks/ 로, handoff 스킬의 team 링크 정정.
- **주요 파일**: `.codex/*`, `CLAUDE.md`, `AGENTS.md`, `.agents/*`, `.groks/README.md`
- **관련 RDMD**: `.agents/sync-skills.md`

[▲ 목차로](#목차)

---

<a id="fe29c16"></a>

### 385. 2026-10-18 — `fe29c16`

- **hash (short)**: `fe29c16`
- **hash (full)**: `fe29c160e001d4d84ec59f8904b3ca91bc72914d`
- **author**: nomura
- **message**: docs(mail): utils/mail.js 머리 주석에 사이트 전용 SMTP(0순위) 반영
- **git**: `git show fe29c16`
- **범위**: backend / 주석만
- **요약**: mail.js 맨 위 설명 주석이 Brevo 1순위로 남아 있어 사이트 전용 SMTP 0순위와 자동 대체 동작을 반영(코드 변경 없음).
- **주요 파일**: `backend/utils/mail.js`
- **관련 RDMD**: `RDMD/backend/03-auth/11-site-smtp-mail-record.md`

[▲ 목차로](#목차)

---

<a id="44354b5"></a>

### 386. 2026-10-18 — `44354b5`

- **hash (short)**: `44354b5`
- **hash (full)**: `44354b5ff8590caf9e70c4d17fc5ad359a36aa6c`
- **author**: nomura
- **message**: refactor(ai-service): 가이드 전용 챗봇 코드를 app/guidans_Chat/ 으로 분리하고 에이전트 봇 자리 app/Agent-Bot/ 추가
- **git**: `git show 44354b5`
- **범위**: ai-service / 폴더 구조
- **요약**: knowledge·graph·prompts·llm·questions 를 app/guidans_Chat/ 패키지로 옮기고(git mv, 내용 변경은 import 경로뿐) main.py·tests 의 import 정정. app/Agent-Bot/ 은 계획 단계라 README 만 둔 빈 자리(구현 없음, 하이픈 이름이라 구현 시 import 가능한 이름 필요). 동작·API 변경 없음, pytest 7개 통과.
- **주요 파일**: `ai-service/app/guidans_Chat/*`, `ai-service/app/Agent-Bot/README.md`, `ai-service/app/main.py`, `ai-service/tests/test_service.py`
- **관련 RDMD**: `RDMD/features/ai-service.md`

[▲ 목차로](#목차)

---

<a id="44c140e"></a>

### 387. 2026-10-18 — `44c140e`

- **hash (short)**: `44c140e`
- **hash (full)**: `44c140e64d823b7abdb652703565623fcd5704a4`
- **author**: nomura
- **message**: docs(ai-service): 챗봇 폴더 구분(guidans_Chat·Agent-Bot) 반영 — README·기능 문서·기록·AI 스킬 4종·작업 이력
- **git**: `git show 44c140e`
- **범위**: docs / AI 서비스 구조
- **요약**: ai-service/README 폴더 트리와 파일 경로, features/ai-service.md 에 챗봇 폴더 구분 표, RDMD/ai 기록, .agents·.claude·.groks·.codex ai-service 스킬 Code map(+Agent-Bot 구현 금지 규칙), work-history AI 행을 새 구조로 갱신.
- **주요 파일**: `ai-service/README.md`, `RDMD/features/ai-service.md`, `RDMD/ai/01-ai-service-record.md`, `RDMD/summary/work-history.md`, `.agents/ai-service/skill.md` 외 3팩
- **관련 RDMD**: `RDMD/features/ai-service.md`

[▲ 목차로](#목차)

---

<a id="eee4854"></a>

### 388. 2026-10-18 — `eee4854`

- **hash (short)**: `eee4854`
- **hash (full)**: `eee485479d13f6862dc5b8ee39de3f47eb94a6b4`
- **author**: nomura
- **message**: refactor(ai-service): 챗봇 폴더마다 schema·router·service·models·repository·database 6개 층으로 재구성 + Oracle 연결 층(MongoDB 미사용)
- **git**: `git show eee4854`
- **범위**: ai-service / 층 구조 · Oracle
- **요약**: guidans_Chat 을 schema(요청·응답)·router(GET /questions·POST /chat·POST /reload)·service(GuideChatService + 기존 knowledge·graph·prompts·llm·questions 이동)·models·repository(OracleRepository: 바인드 변수·commit)·database(python-oracledb 풀, 설정이 있을 때만 지연 생성)로 재구성하고 main.py 는 공용(라우터 연결·/health), 키 검사는 deps.py 로 분리. Agent-Bot 에도 같은 6개 층 폴더(README 만). ai-service 는 MongoDB 를 쓰지 않고 Oracle SQL 전용. oracledb 26.0.1·.env.example ORACLE_* 추가. API 경로·응답 동작 불변, pytest 11개(Oracle 층은 가짜 연결) 통과.
- **주요 파일**: `ai-service/app/guidans_Chat/{schema,router,service,models,repository,database}/*`, `ai-service/app/Agent-Bot/*/README.md`, `ai-service/app/main.py`, `ai-service/app/deps.py`, `ai-service/requirements.txt`, `ai-service/.env.example`, `ai-service/tests/*`
- **관련 RDMD**: `RDMD/features/ai-service.md`

[▲ 목차로](#목차)

---

<a id="a864cae"></a>

### 389. 2026-10-18 — `a864cae`

- **hash (short)**: `a864cae`
- **hash (full)**: `a864cae26b21d6234f5c3f0cf785eac23190bdb7`
- **author**: nomura
- **message**: docs(ai-service): 6개 층 구조와 Oracle SQL 전용(MongoDB 미사용) 원칙 반영 — README·기능 문서·기록·보안 가이드·AI 스킬 4종
- **git**: `git show a864cae`
- **범위**: docs / AI 서비스 구조
- **요약**: ai-service README 폴더 트리·층 책임·데이터베이스 원칙(MongoDB 미사용·Oracle SQL·바인드 변수·대화 비저장), features/ai-service.md 의 층 표·DB 원칙 절, RDMD/ai 기록, security.md 의 Oracle 행, work-history, .agents·.claude·.groks·.codex 스킬(Code map·Do not: MongoDB 금지, 층 분리)을 갱신.
- **주요 파일**: `ai-service/README.md`, `RDMD/features/ai-service.md`, `RDMD/ai/01-ai-service-record.md`, `RDMD/guides/security.md`, `RDMD/summary/work-history.md`, AI 스킬 4종
- **관련 RDMD**: `RDMD/features/ai-service.md`

[▲ 목차로](#목차)

---

<a id="e0edfc1"></a>

### 390. 2026-10-18 — `e0edfc1`

- **hash (short)**: `e0edfc1`
- **hash (full)**: `e0edfc16888c243f68ff74bfa4dbae2a312f86ac`
- **author**: nomura
- **message**: feat(ai-service): 생성 모델을 Ollama gemma4:12b 로 바꾸고 ChromaDB + bge-m3 벡터 검색(BM25 와 RRF 하이브리드)을 가이드 챗봇에 추가
- **git**: `git show e0edfc1`
- **범위**: ai-service / guidans_Chat 모델·검색
- **요약**: llm.py 를 provider 선택형(ollama 기본·anthropic·none)으로 바꾸고 ChatOllama 의 생각 모드를 꺼 빈 답 문제를 막음, 모델 워밍업. ChromaDB(database/chroma.py·repository/knowledge_vector_repository.py·models/knowledge_chunk.py)에 지식 조각을 bge-m3 임베딩으로 저장하고 새 조각만 동기화, retrieval.py 에서 BM25 와 RRF 로 합침(벡터 실패 시 BM25 로 계속). graph.py 는 관련성을 벡터 유사도(0.50, 실측)로 판단하고 프롬프트 인젝션을 refuse 노드로 차단. CharacterIndex 짧은 이름 오탐 수정, 프롬프트 7번 규칙, eval_guide_chat.py, 의존성(chromadb·langchain-ollama)·.env.example·.gitignore. pytest 22개 통과, 실제 Ollama 로 18개 질문 점검.
- **주요 파일**: `ai-service/app/config.py`, `ai-service/app/guidans_Chat/service/{llm,embeddings,retrieval,graph,chat_service,knowledge,prompts}.py`, `ai-service/app/guidans_Chat/{database/chroma,repository/knowledge_vector_repository,models/knowledge_chunk}.py`, `ai-service/scripts/eval_guide_chat.py`, `ai-service/tests/*`, `ai-service/requirements.txt`, `ai-service/.env.example`, `.gitignore`
- **관련 RDMD**: `RDMD/ai/02-ollama-chromadb-record.md`

[▲ 목차로](#목차)

---

<a id="dac0947"></a>

### 391. 2026-10-18 — `dac0947`

- **hash (short)**: `dac0947`
- **hash (full)**: `dac094769396738ecba8b00f6631dded4b7e68d3`
- **author**: nomura
- **message**: docs(ai-service): Ollama gemma4:12b·ChromaDB·bge-m3 반영 — README·기능 문서·기록 02·배포/보안/개발 가이드·AI 스킬 4종
- **git**: `git show dac0947`
- **범위**: docs / AI 서비스 모델·검색
- **요약**: ai-service README(구성도·폴더·모델 준비·환경 변수·동작 규칙·운영 배포 선택지), features/ai-service.md(하이브리드 검색·생성 모델·설정·확인·운영 배포), RDMD/ai/02 기록 신설(실측으로 알게 된 것 7가지), 배포 체크리스트(모델 위치 결정·Ollama 포트), 보안(Ollama 내부 전용·인젝션 차단), 개발 가이드(ollama pull·eval 스크립트), AI 스킬 4종(생각 모드·MIN_VECTOR_SIM·내부 전용), CLAUDE.md, work-history.
- **주요 파일**: `ai-service/README.md`, `RDMD/features/ai-service.md`, `RDMD/ai/*`, `RDMD/guides/*`, `RDMD/summary/work-history.md`, AI 스킬 4종, `CLAUDE.md`
- **관련 RDMD**: `RDMD/ai/02-ollama-chromadb-record.md`

[▲ 목차로](#목차)

---

<a id="dd8dd6c"></a>

### 392. 2026-10-18 — `dd8dd6c`

- **hash (short)**: `dd8dd6c`
- **hash (full)**: `dd8dd6cba5737f3f4e0447f6c821278b5dc6e73c`
- **author**: nomura
- **message**: fix(ai-service): .env 같은 줄 뒤 주석(값   # 설명)을 값으로 읽어 임베딩 모델명·keep_alive 가 깨지던 문제 수정
- **git**: `git show dd8dd6c`
- **범위**: ai-service / .env 로더
- **요약**: config._load_dotenv 가 `OLLAMA_EMBED_MODEL=bge-m3   # 설명` 의 주석을 값에 포함해 벡터 색인·Ollama 호출이 실패하고 문서 답으로 떨어지던 버그. 공백 + # 뒤를 떼고 따옴표 안의 #·공백 없는 #은 값으로 유지, 회귀 테스트 추가(23개 통과). 로컬에서 Ollama·ai-service·backend 를 켜 /api/ai 로 LLM 답·범위 밖 거절·인젝션 거절 확인.
- **주요 파일**: `ai-service/app/config.py`, `ai-service/tests/test_service.py`
- **관련 RDMD**: `RDMD/ai/02-ollama-chromadb-record.md`

[▲ 목차로](#목차)

---

<a id="4aa948d"></a>

### 393. 2026-10-18 — `4aa948d`

- **hash (short)**: `4aa948d`
- **hash (full)**: `4aa948de93c98c89db265493e4f853a586d9a822`
- **author**: nomura
- **message**: docs(ai-service): .env 주석 버그 발견·수정 내용 기록
- **git**: `git show 4aa948d`
- **범위**: docs / AI 서비스
- **요약**: 02 기록에 .env 같은 줄 주석 버그(증상·원인·발견 경로·수정)를 추가하고 테스트 수 갱신, ai-service README 에 .env.example 를 그대로 복사해도 된다는 안내.
- **주요 파일**: `RDMD/ai/02-ollama-chromadb-record.md`, `ai-service/README.md`
- **관련 RDMD**: `RDMD/ai/02-ollama-chromadb-record.md`

[▲ 목차로](#목차)

---

<a id="fe12516"></a>

### 394. 2026-10-18 — `fe12516`

- **hash (short)**: `fe12516`
- **hash (full)**: `fe1251664599e45aca352ecd44550e90ef35fd07`
- **author**: nomura
- **message**: fix(ai): 로컬 LLM 이 느릴 때 Express 45초 제한에 걸려 503 이 나던 문제 — 대기 시간을 설정으로(기본 3분, 0 이면 제한 없음)
- **git**: `git show fe12516`
- **범위**: backend + ai-service / 타임아웃
- **요약**: aiRoutes.js 의 AI 대기 제한을 AI_TIMEOUT_MS(기본 180000ms, 0 이면 제한 없음)로, ai-service 의 Ollama 호출 제한을 OLLAMA_TIMEOUT(기본 180초, 0/off 이면 None)으로 바꾸고 채팅·임베딩 클라이언트에 적용. .env.example 두 곳, 설정 테스트 추가(24개 통과). 재시작 후 긴 목록 질문 31초·보통 4~7초에 200 응답.
- **주요 파일**: `backend/routes/aiRoutes.js`, `backend/.env.example`, `ai-service/app/config.py`, `ai-service/app/guidans_Chat/service/{llm,embeddings}.py`, `ai-service/.env.example`, `ai-service/tests/test_service.py`
- **관련 RDMD**: `RDMD/ai/02-ollama-chromadb-record.md`

[▲ 목차로](#목차)

---

<a id="4f94b0e"></a>

### 395. 2026-10-18 — `4f94b0e`

- **hash (short)**: `4f94b0e`
- **hash (full)**: `4f94b0ef1b8fbcc79940db76a7a39a452f2ad09c`
- **author**: nomura
- **message**: docs(ai): 타임아웃 설정과 로컬 GPU 가 느려 503 이 났던 원인·조치 기록
- **git**: `git show 4f94b0e`
- **범위**: docs / AI
- **요약**: 02 기록에 503 원인(Express 45초)·조치·진짜 느린 이유(GPU 메모리 11.8/12.3GB 경합으로 생성 속도 52→9 tok/s)·남은 개선 후보를 추가하고, 프록시 기록·기능 문서·README 의 45초 서술과 환경 변수 표를 갱신.
- **주요 파일**: `RDMD/ai/*`, `RDMD/backend/10-ai/01-ai-proxy-record.md`, `RDMD/backend/README.md`, `RDMD/features/ai-service.md`, `ai-service/README.md`
- **관련 RDMD**: `RDMD/ai/02-ollama-chromadb-record.md`

[▲ 목차로](#목차)

---

<a id="d18a7bb"></a>

### 396. 2026-10-18 — `d18a7bb`

- **hash (short)**: `d18a7bb`
- **hash (full)**: `d18a7bbcf19d32690b8f71cc8602b91d9b8c4979`
- **author**: nomura
- **message**: feat(ai-service): AI 서버(Ollama) ON/OFF 감지 — 꺼져 있으면 LLM 을 기다리지 않고 지식 문서 문장 그대로 답하기
- **git**: `git show d18a7bb`
- **범위**: ai-service / OFF 모드
- **요약**: llm_status.py(Ollama /api/tags 확인·캐시·호출 실패 시 즉시 OFF), doc_answer.py(질문 주제어와 겹치는 줄만 골라 출처와 함께 보여 주는 문서 답, 보여 준 문서만 출처), graph.py 의 gate·refuse 이후 흐름, retrieval.py 의 available(OFF 면 임베딩도 시도 안 함)·lexical_clean, knowledge.py 군더더기 말 제거(strip_question_words)·짧은 이름 단어 단위 일치, GET /status·응답 ai 필드·/health ai, 범위 판단 기준(벡터 0.52·군말 뺀 BM25 12), scripts/dev_service.py(떼어서 띄우기)·calibrate_relevance.py, 점검 스크립트의 Chroma 폴더 분리. OFF 모드 테스트 13개 추가(42개 통과).
- **주요 파일**: `ai-service/app/guidans_Chat/service/{llm_status,doc_answer,graph,retrieval,knowledge,chat_service}.py`, `ai-service/app/guidans_Chat/{router/chat_router,schema/chat,schema/__init__}.py`, `ai-service/scripts/*`, `ai-service/tests/{test_offline_mode,test_service}.py`, `ai-service/.gitignore`
- **관련 RDMD**: `RDMD/ai/03-offline-doc-answer-knowledge-record.md`

[▲ 목차로](#목차)

---

<a id="a20dcd5"></a>

### 397. 2026-10-18 — `a20dcd5`

- **hash (short)**: `a20dcd5`
- **hash (full)**: `a20dcd5e5789d0a3f98e7977a63a96f62fe20664`
- **author**: nomura
- **message**: feat(ai): /ai 화면에 AI 서버 ON/OFF 알림("AI 서버 OFF 상태 (사이트의 정보내용을 끌어다 대답합니다.)") + Express /api/ai/status
- **git**: `git show a20dcd5`
- **범위**: backend + frontend / AI 알림
- **요약**: aiRoutes.js 에 GET /api/ai/status(on|off|down)와 chat 응답의 ai 전달, aiApi.js fetchAiStatus, AiHelper.jsx 상단 알림 바(ON 초록·OFF 주황·down 빨강, 20초 주기·답이 오면 즉시 갱신·503 이면 down)와 OFF 배지 문구, ai-helper.css. 빌드 후 PC·모바일 Chrome 으로 ON/OFF 문구·배지 확인.
- **주요 파일**: `backend/routes/aiRoutes.js`, `root-cloudflare/src/lib/aiApi.js`, `root-cloudflare/src/pages/AiHelper.jsx`, `root-cloudflare/src/styles/ai-helper.css`
- **관련 RDMD**: `RDMD/ai/03-offline-doc-answer-knowledge-record.md`

[▲ 목차로](#목차)

---

<a id="175eb41"></a>

### 398. 2026-10-18 — `175eb41`

- **hash (short)**: `175eb41`
- **hash (full)**: `175eb41a5a0bbc9f04e79177d9efe83abad0bd6e`
- **author**: nomura
- **message**: feat(ai-service): knowledge 고도화 — FAQ·용어집·단계별 사용법·문제 해결·공지/문의/알림·업데이트 이력 6개 추가, 족보 16종 보강, 지식↔코드 동기화 테스트
- **git**: `git show 175eb41`
- **범위**: ai-service / knowledge
- **요약**: knowledge 8개→14개(조각 382→469): 09 FAQ(31문)·10 용어집(별칭)·11 단계별 사용법(12가지)·12 문제 해결(21가지)·13 공지·문의·신고·알림·14 업데이트 이력 신설, 01(테마·홈 화면 추가·후원·버전)·03(PNG 등급별 파일)·05(족보 16종 전부)·07 보강. 화면 문구·서버 응답을 코드로 확인해 작성. tests/test_knowledge_sync.py 가 확률·포인트·족보 배수·한도·출석·퀴즈 상금표를 코드와 비교하며 지식에 파이브 플러시(배수 10)가 빠져 있던 것을 발견.
- **주요 파일**: `ai-service/knowledge/*.md`, `ai-service/tests/test_knowledge_sync.py`
- **관련 RDMD**: `RDMD/ai/03-offline-doc-answer-knowledge-record.md`

[▲ 목차로](#목차)

---

<a id="bcf668d"></a>

### 399. 2026-10-18 — `bcf668d`

- **hash (short)**: `bcf668d`
- **hash (full)**: `bcf668d7a617fe27c5b498de4a9ffb70e5091aec`
- **author**: nomura
- **message**: docs(ai): AI 서버 OFF 모드·지식 고도화 기록 — 기록 03, README·기능 문서·프록시/화면 기록·가이드·AI 스킬 4종, 족보 16종 정정
- **git**: `git show bcf668d`
- **범위**: docs / AI
- **요약**: RDMD/ai/03 신설(요청·변경·실측·찾아 고친 문제·한계), ai-service README(ON/OFF·dev_service·Chroma 폴더 경고·기준값), features/ai-service.md(지식 문서 구성 표·ON/OFF 절), 프록시·화면 기록 갱신, development·new-feature-checklist(동기화 테스트·구어체 FAQ 추가), work-history, AI 스킬 4종(OFF 규칙·Chroma 폴더·동기화 테스트). RDMD luck-draw 문서의 족보 15종 오류를 16종(파이브 플러시)로 정정.
- **주요 파일**: `RDMD/ai/*`, `RDMD/features/ai-service.md`, `RDMD/features/luck-draw.md`, `RDMD/backend/*`, `RDMD/frontend/15-ai/*`, `RDMD/guides/*`, `RDMD/summary/work-history.md`, `ai-service/README.md`, AI 스킬 4종
- **관련 RDMD**: `RDMD/ai/03-offline-doc-answer-knowledge-record.md`

[▲ 목차로](#목차)

<a id="f7bb72d"></a>

### 400. 2026-11-02 — `f7bb72d`

- **hash (short)**: `f7bb72d`
- **hash (full)**: `f7bb72dc04a2b2cad50b607b6b1e3e786a106834`
- **author**: nomura
- **message**: refactor(agents): 에이전트 폴더 구조 통일 — 대문자 이름, 4종 추가, README + skills/<기능>/SKILL.md 19개, 최고 권한 Grok·Claude·Cursor, 공통 룰을 현재 코드 기준으로 개정
- **git**: `git show f7bb72d`
- **범위**: agents
- **요약**: `.agents`·`.claude`·`.codex`·`.groks` 를 대문자 이름으로 바꾸고 `.Antigravity`·`.Cursor`·`.Manus`·`.Qwen` 추가. 8개 폴더를 `README.md` + `skills/<기능>/SKILL.md` 로 통일하고 정본을 복제. 정본을 React 기준으로 갱신, 기존 스킬에만 있던 유효한 내용 이관, `guide`·`event` 스킬 신설. 공통 룰 개정: 경로 규칙을 React Router 로, AI 배포는 창시자 명시 지시 때 Admin AI 만, Cloudflare 지시 대기 문구 정리
- **주요 파일**: `.Agents/*`, `.Claude/*`, `.Codex/*`, `.Grok/*`, `.Antigravity/*`, `.Cursor/*`, `.Manus/*`, `.Qwen/*`
- **관련 RDMD**: `RDMD/frontend/01-common/17-agent-folders-authority-record.md`

[▲ 목차로](#목차)

<a id="27654f7"></a>

### 401. 2026-11-02 — `27654f7`

- **hash (short)**: `27654f7`
- **hash (full)**: `27654f7e588c597490f2189dd27a2cb3c56658ab`
- **author**: nomura
- **message**: docs(agents): 새 폴더 구조·권한·경로 규칙을 문서에 반영 — CLAUDE.md 기능 표 React 기준, team·guides·README 갱신, 작업 기록 17 추가
- **git**: `git show 27654f7`
- **범위**: docs / agents
- **요약**: CLAUDE.md·AGENTS.md·README·team·RDMD 의 에이전트 경로와 권한 문구를 새 구조로 수정. CLAUDE.md 기능 표를 React 경로로 교체, 경로 규칙 문구 갱신, 작업 기록과 work-history 추가
- **주요 파일**: `CLAUDE.md`, `AGENTS.md`, `README.md`, `team/*`, `RDMD/guides/*`, `RDMD/summary/work-history.md`
- **관련 RDMD**: `RDMD/frontend/01-common/17-agent-folders-authority-record.md`

[▲ 목차로](#목차)

<a id="16a8e5b"></a>

### 402. 2026-11-02 — `16a8e5b`

- **hash (short)**: `16a8e5b`
- **hash (full)**: `16a8e5b9292a3616bafceedbe9114ab2a4e02166`
- **author**: nomura
- **message**: feat(tier-class): 2티어 무급 신설 — 6명 이동, 행운 뽑기 풀·AI 지식 문서 반영
- **git**: `git show 16a8e5b`
- **범위**: tier-class / luck-draw / ai
- **요약**: 2티어 정급 아래에 무급을 만들고 6명을 옮김(5명은 3티어 갑급에서, 카니는 2티어 정급에서). 이미지는 옛 글 보호를 위해 옮기지 않음. 행운 뽑기 풀을 맞추고 3티어 풀에 4명 보충. AI 지식의 세부등급 설명 갱신
- **주요 파일**: `root-cloudflare/src/data/tiers.json`, `backend/data/luckPool.js`, `ai-service/knowledge/*`, `ai-service/app/guidans_Chat/service/knowledge.py`, `.Agents/skills/tier-class/*` 외 7개 에이전트 폴더 복제본
- **관련 RDMD**: `RDMD/frontend/02-tier-class/11-tier2-mu-grade-record.md`

[▲ 목차로](#목차)

<a id="1270d9f"></a>

### 403. 2026-11-02 — `1270d9f`

- **hash (short)**: `1270d9f`
- **hash (full)**: `1270d9fa1a939fb2d61fc7069405d838f31dc929`
- **author**: nomura
- **message**: docs(agents): 실무 에이전트 폴더 5종 추가 — Gemini·Ollama·Opencode·Kimi·Windsurf, README + 스킬 19개, 문서 12종 정렬
- **git**: `git show 1270d9f`
- **범위**: docs / agents
- **요약**: `.Gemini`·`.Ollama`·`.Opencode`·`.Kimi`·`.Windsurf` 를 기존 실무 폴더와 같이 `README.md` + 스킬 19개로 추가했다. 스킬 본문은 `.Qwen` 과 같고 제목의 이름만 다르다. 살아 있는 규칙 문서의 에이전트 목록을 12종으로 맞췄다.
- **주요 파일**: `.Gemini/*`, `.Ollama/*`, `.Opencode/*`, `.Kimi/*`, `.Windsurf/*`, `.Agents/*`, `CLAUDE.md`, `AGENTS.md`, `README.md`, `team/*`
- **관련 RDMD**: `RDMD/frontend/01-common/18-agent-folders-five-record.md`

[▲ 목차로](#목차)

<a id="3615231"></a>

### 404. 2026-11-05 — `3615231`

- **hash (short)**: `3615231`
- **hash (full)**: `3615231fde7bc4bbc85cd1997acd71986280bbb6`
- **author**: nomura
- **message**: feat(deploy): AI 서비스 운영 배포 준비 — deploy.sh ai-setup/ai-env·pm2 hbt-ai, 가벼운 설치(requirements-prod.txt·지연 import), 문서·테스트
- **git**: `git show 3615231`
- **범위**: deploy / ai-service
- **요약**: 운영 VM(메모리 1GB·pip 없음) 조건을 읽기 전용으로 점검하고 부족한 것을 채움. chromadb·langchain_ollama 를 쓸 때만 불러오게 바꿔 벡터를 끈 서버에는 설치하지 않아도 되게 하고(테스트 2개 추가), 운영 설치 목록 requirements-prod.txt·운영 env 템플릿을 추가. deploy.sh 에 ai-setup·ai-env 와 ai-service 묶기·설치·재시작·헬스 확인, status/logs ai/rollback 의 AI 처리를 더하고 ecosystem 에 hbt-ai 추가. 묶음을 풀어 띄워 인증·답변·메모리 확인. 서버에는 아직 올리지 않음
- **주요 파일**: `backend/deploy/oracle/deploy.sh`, `ecosystem.config.js`, `README.md`, `ai-service/requirements-prod.txt`, `.env.production.example`, `app/guidans_Chat/database/chroma.py`, `service/embeddings.py`, `tests/test_service.py`, `.Agents/skills/ai-service/SKILL.md` 외 12개 에이전트 폴더 복제본
- **관련 RDMD**: `RDMD/ai/04-production-deploy-prep-record.md`

[▲ 목차로](#목차)

<a id="e206110"></a>

### 405. 2026-11-05 — `e206110`

- **hash (short)**: `e206110`
- **hash (full)**: `e2061106b9b34a4727971833675426d57f9d9b82`
- **author**: nomura
- **message**: docs(legal): 독점 라이선스·기여 수칙·보안 정책 추가 — LICENSE, CONTRIBUTING.md, SECURITY.md (무단 clone 금지 안내)
- **git**: `git show e206110`
- **범위**: docs / legal
- **요약**: 저장소 사용 수칙 문서 3종을 루트에 추가. LICENSE 는 오픈소스가 아닌 독점(All Rights Reserved) 라이선스로, 창시자가 서면 지정한 관리자만 clone·fork·실행·배포할 수 있고 그 외에는 금지. CONTRIBUTING.md 는 권한표·금지 사항·관리자 수칙·이미 clone 한 경우의 조치를 정리. SECURITY.md 는 취약점 비공개 제보와 비밀 정보 처리·유출 대응 절차. 문서만으로는 막을 수 없으므로 GitHub Private 전환·협업자 제한·브랜치 보호 체크리스트를 CONTRIBUTING.md 7항에 넣음(창시자 담당, 아직 미적용). 코드·설정은 변경 없음
- **주요 파일**: `LICENSE`, `CONTRIBUTING.md`, `SECURITY.md`
- **관련 RDMD**: 없음

[▲ 목차로](#목차)

<a id="579fd8c"></a>

### 406. 2026-11-05 — `579fd8c`

- **hash (short)**: `579fd8c`
- **hash (full)**: `579fd8cb10f134d1060a5fc560a60aa54117462c`
- **author**: nomura
- **message**: docs(readme): 루트 README 전면 개편 — 프레임워크·아키텍처 그림, 기능별 GIF·PNG, Mermaid 로직 구조, 재생성 도구 docs/readme
- **git**: `git show 579fd8c`
- **범위**: docs / readme
- **요약**: 루트 README 를 히어로·숫자 표·기능 지도·기술 스택·아키텍처·기능별 장면·로직 다이어그램·실행·환경 변수·주소·API·문제 해결·문서 지도로 새로 작성. 이미지는 임시 Mongo + 가상 데이터로 찍은 GIF 8개·PNG 23장과 HTML 로 렌더링한 다이어그램 5개. backend/.env 가 셸 변수를 덮어쓰므로 guard-env.js 로 운영 DB 연결을 차단하고 캡처. 낡은 바닐라 설명과 서버 IP 를 뺐고, 사실과 달랐던 CONTRIBUTING·SECURITY 의 비공개 문구를 고침. 재생성 도구와 사용법을 docs/readme 에 둠
- **주요 파일**: `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `docs/readme/`
- **관련 RDMD**: `RDMD/frontend/16-docs/01-readme-overhaul-record.md`

[▲ 목차로](#목차)

<a id="32b8ed0"></a>

### 407. 2026-11-05 — `32b8ed0`

- **hash (short)**: `32b8ed0`
- **hash (full)**: `32b8ed0982945e11a932a20bc4509dbcc3215314`
- **author**: nomura
- **message**: docs(readme): 하위 README 33개 고도화 — 로직 구조 Mermaid, 화면·그림 추가, 빠진 API·모델·페이지 보강
- **git**: `git show 32b8ed0`
- **범위**: docs / readme
- **요약**: root-cloudflare·backend·ai-service·oracle·team·RDMD·에이전트 폴더 13종·Agent-Bot 층별 README 에 로직 구조 다이어그램을 넣고, 주요 README 에 배지와 화면을 추가. backend README 의 API·모델 목록과 root-cloudflare 의 페이지·구조 목록에서 빠진 이벤트·가이드·AI·포인트 원장 등을 보강. RDMD 색인의 옛 바닐라 설명을 현재 기준으로 고침. Mermaid 42개 렌더링과 상대 경로를 검사해 통과. root-render README 는 수정 금지라 제외
- **주요 파일**: `root-cloudflare/README.md`, `backend/README.md`, `ai-service/README.md`, `backend/deploy/oracle/README.md`, `team/README.md`, `RDMD/*/README.md`, 에이전트 폴더 `README.md`
- **관련 RDMD**: `RDMD/frontend/16-docs/01-readme-overhaul-record.md`

[▲ 목차로](#목차)

<a id="e2d0df2"></a>

### 408. 2026-11-05 — `e2d0df2`

- **hash (short)**: `e2d0df2`
- **hash (full)**: `e2d0df2de68a8c46ee6f38820a7141b08deb7d38`
- **author**: nomura
- **message**: docs(guides): README 개편 후속 문서 갱신 — 개발·보안 가이드, 신규 기능 체크리스트, rdmd 스킬, 문서 지도, 기록
- **git**: `git show e2d0df2`
- **범위**: docs / guides
- **요약**: 개발 가이드에 backend/.env 우선순위 경고와 React 기준 경로를 넣고, 코딩 컨벤션에 현재 기준 안내를 추가. 보안 가이드에 저장소 접근·공개 자료 절을 추가(문서는 clone 을 기술적으로 막지 못한다는 점 포함). 신규 기능 체크리스트와 rdmd 스킬(정본 + 복제본 12개)에 README 이미지 규칙 추가. CLAUDE.md·AGENTS.md 문서 지도에 CONTRIBUTING·LICENSE·SECURITY·docs/readme 연결. README 개편 기록과 작업 이력 추가
- **주요 파일**: `RDMD/guides/development.md`, `security.md`, `coding-conventions.md`, `new-feature-checklist.md`, `.Agents/skills/rdmd/SKILL.md` 외 12개, `CLAUDE.md`, `AGENTS.md`
- **관련 RDMD**: `RDMD/frontend/16-docs/01-readme-overhaul-record.md`

[▲ 목차로](#목차)

<a id="2d3c5f1"></a>

### 409. 2026-11-05 — `2d3c5f1`

- **hash (short)**: `2d3c5f1`
- **hash (full)**: `2d3c5f1f92712290972f8d32e4bdc7518e39c3bd`
- **author**: nomura
- **message**: chore(gitignore): 추적하지 않는 작업 보고서 JULES_REPORT.md 무시 목록에 추가
- **git**: `git show 2d3c5f1`
- **범위**: chore / gitignore
- **요약**: 에이전트가 만든 `JULES_REPORT.md` 는 추적 대상이 아니므로 `.gitignore` 에 넣었다. 코드·설정 동작은 바뀌지 않음
- **주요 파일**: `.gitignore`
- **관련 RDMD**: 없음

[▲ 목차로](#목차)

<a id="a7d92b3"></a>

### 410. 2026-11-05 — `a7d92b3`

- **hash (short)**: `a7d92b3`
- **hash (full)**: `a7d92b334e451bbb26f211e9d19b0001b0a7e304`
- **author**: nomura
- **message**: docs(legal): LICENSE·SECURITY·CONTRIBUTING 고도화 — 14개 조항 라이선스, 제보 채널 비공개로 정정, 적용된 보안 장치·유출 대응, 관리자 지정·오프보딩 절차
- **git**: `git show a7d92b3`
- **범위**: docs / legal
- **요약**: LICENSE 를 14개 조항(정의·사용 권리·금지·소유권과 기여물·제3자 권리·플랫폼 약관·AI 도구·개인정보·종료·위반 조치·책임 제한·준거법)과 영문 요약으로 다시 씀. SECURITY.md 는 문의 목록 API 가 인증 없이 전체를 돌려줘 문의하기가 비공개 채널이 아니라는 점을 확인해 제보 채널을 GitHub 비공개 제보로 정정하고, 코드에서 확인한 보안 장치 표·심각도·처리 절차·비밀 교체 표·개인정보 규칙을 추가. CONTRIBUTING.md 는 30초 판단 흐름, 확장 권한표, 관리자 지정·온보딩·오프보딩, 커밋·리뷰 규칙, AI 도구, 창시자 저장소 설정 체크리스트를 추가. Mermaid 12개·링크·앵커 검증. 코드 변경 없음, 미해결 취약점의 구체 내용은 공개 저장소라 문서에 적지 않음
- **주요 파일**: `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`, `RDMD/frontend/16-docs/02-legal-docs-overhaul-record.md`
- **관련 RDMD**: `RDMD/frontend/16-docs/02-legal-docs-overhaul-record.md`

[▲ 목차로](#목차)

<a id="6a8b03e"></a>

### 411. 2026-11-08 — `6a8b03e`

- **hash (short)**: `6a8b03e`
- **hash (full)**: `6a8b03eb373df66051eb2e5daf2939092806a49b`
- **author**: nomura
- **message**: feat(backend): Oracle Autonomous DB 연결 모듈과 /api/db-health 추가
- **git**: `git show 6a8b03e`
- **범위**: feat / backend
- **요약**: node-oracledb Thin 모드 + 지갑으로 Oracle Autonomous DB 에 붙는 연결 풀(`backend/db.js`: getPool·query·closePool, poolMax 4)을 추가하고, `SELECT 1 FROM DUAL` 로 연결을 확인하는 `GET /api/db-health` 라우트를 등록. `.env.example` 에 ORACLE_* 키(값 비움), `.gitignore` 에 지갑 파일 패턴 추가, oracledb 의존성 추가. 기존 Mongo 경로는 그대로
- **주요 파일**: `backend/db.js`, `backend/db-health-route.js`, `backend/server.js`, `backend/.env.example`, `backend/package.json`, `.gitignore`
- **관련 RDMD**: 없음

[▲ 목차로](#목차)

<a id="8197618"></a>

### 412. 2026-11-08 — `8197618`

- **hash (short)**: `8197618`
- **hash (full)**: `8197618b473ac23c1f7bb04279bad0aab0c46663`
- **author**: nomura
- **message**: feat(backend): Oracle 샘플 테이블·/api/db-sample 과 원클릭 배포 ship.sh 추가
- **git**: `git show 8197618`
- **범위**: feat / backend · deploy
- **요약**: `scripts/init-sample.js` 로 HBT_SAMPLE 테이블을 만들고(이미 있으면 통과, 비어 있으면 예시 2행), `GET /api/db-sample`(최근 20행)·`POST /api/db-sample`(name 1~50자·note 0~200자 검증, 바인드 변수만, IP 당 분당 10회 제한) 라우트 추가. `deploy/oracle/ship.sh` 는 deploy.sh 를 고치지 않고 호출만 하는 원클릭 배포: 서버 shared/.env 백업 후 없는 ORACLE_* 키만 값 출력 없이 덧붙이고(기존 키는 덮어쓰지 않음), git HEAD 를 임시 worktree 로 꺼내 커밋된 코드만 배포, 샘플 준비·/api/db-health·/api/db-sample 확인, 실패 시 자동 롤백. 접속 정보는 git 무시 대상 `ship.local.env` 에 둔다
- **주요 파일**: `backend/scripts/init-sample.js`, `backend/db-sample-route.js`, `backend/server.js`, `backend/deploy/oracle/ship.sh`, `.gitignore`
- **관련 RDMD**: 없음

[▲ 목차로](#목차)

<a id="849804c"></a>

### 413. 2026-11-11 — `849804c`

- **hash (short)**: `849804c`
- **hash (full)**: `849804c4d1aa60902cbc6f16e5ae6205dab43c13`
- **author**: nomura
- **message**: feat(ai-service): Oracle 저장(통계·대화 원문, 기본 꺼짐)·init_oracle·deploy.sh ai-wallet/oracle-pass/ai-oracle, 새 Oracle VM 전환 기록
- **git**: `git show 849804c`
- **범위**: feat / ai-service · deploy
- **요약**: ai-service 에 Oracle 저장 층을 추가. 스위치 `AI_STORE_STATS`(질문 수·답변 방식·응답 시간 통계, 내용 없음 → `HBT_CHAT_STAT`)와 `AI_STORE_CHAT`(질문·답변 원문 → `HBT_CHAT_LOG`, `AI_CHAT_RETENTION_DAYS` 지나면 자동 삭제)는 둘 다 기본 꺼짐이라 지금처럼 대화를 저장하지 않고, Oracle 접속 정보가 없거나 저장이 실패해도 답변에는 영향이 없다(뒤 스레드 저장). 테이블 모델(DDL 포함)·`ChatStatRepository`/`ChatLogRepository`(바인드 변수만)·`database/migrate.py`(없는 테이블만 생성)·`scripts/init_oracle.py` 를 추가하고 `/health` 에 oracle 설정 여부를 노출. 실제 DB 에 붙여 보고 컬럼 `mode`(Oracle 예약어)를 `answer_mode` 로 바꿨다. `deploy.sh` 에 `ai-wallet`(지갑 업로드)·`oracle-pass`(비밀번호를 숨김 입력→ssh 표준입력으로 서버 두 env 에 반영, 화면·기록에 안 남김)·`ai-oracle`(연결 확인·테이블 생성) 추가, 패키지에 `init_oracle.py` 가 들어가도록 `ai-service/scripts` 통째 제외를 나머지 3개 파일 제외로 변경, `requirements-prod.txt` 에 `oracledb` 추가, `.env.example`·`.env.production.example`·README 정책 문구 갱신. 같은 날 사이트 전체를 새 Oracle VM(158.101.145.56)으로 전환(Ollama gemma4:e4b·bge-m3, 지갑·ADB 접근 제어·DuckDNS·certbot, 옛 서버 백엔드 stop). pytest 51개 통과(저장 테스트는 가짜 연결), 서버에서 실제 질문 1건이 통계 행으로 저장되는 것 확인. 비밀 값(비밀번호·지갑·토큰)은 diff·문서에 없음
- **주요 파일**: `ai-service/app/config.py`, `ai-service/app/guidans_Chat/models/chat_stat.py`, `ai-service/app/guidans_Chat/models/chat_log.py`, `ai-service/app/guidans_Chat/repository/chat_repository.py`, `ai-service/app/guidans_Chat/database/migrate.py`, `ai-service/app/guidans_Chat/service/chat_service.py`, `ai-service/scripts/init_oracle.py`, `ai-service/tests/test_oracle_storage.py`, `backend/deploy/oracle/deploy.sh`, `ai-service/requirements-prod.txt`
- **관련 RDMD**: `RDMD/ai/05-oracle-storage-record.md`

[▲ 목차로](#목차)

<a id="c38bc2a"></a>

### 414. 2026-11-11 — `c38bc2a`

- **hash (short)**: `c38bc2a`
- **hash (full)**: `c38bc2a2da40e08d96e1d9f1d3ebdffdf0e497bb`
- **author**: nomura
- **message**: feat(deploy): HBT_APP 최소 권한 계정 전환·oracle-grant, 사이트 버전 1.1.0, 옛 서버 정리 기록
- **git**: `git show c38bc2a`
- **범위**: feat / deploy · docs · footer
- **요약**: 서버 DB 계정을 `ADMIN` 에서 최소 권한 앱 계정 `HBT_APP`(CREATE SESSION·TABLE·SEQUENCE)으로 전환 — DB 에 `HBT_APP` 이 없던 것이 처음 ORA-01017 의 원인이었고, 서버 안에서 무작위 비밀번호로 만들어 env 두 개에만 넣었다(출력·기록 없음). IDENTITY 컬럼에 CREATE SEQUENCE 가 필요해(ORA-01031) 콘솔 Database Actions 에서 GRANT 했고, 같은 일을 반복할 수 있게 `deploy.sh oracle-grant`(ADMIN 비밀번호 숨김 입력, 저장 안 함)를 추가. 사이트 버전 `SITE_VERSION` 1.0.5 → 1.1.0 과 AI 지식 문서 `14-site-updates.md`(현재 버전·1.1.0 항목)·`RDMD/features/ai-service.md` 를 맞췄다. 옛 서버는 pm2 앱 삭제·nginx/certbot 해제·배포 코드 삭제(비밀 백업은 유지), `ship.local.env`(git 무시)는 새 VM 으로 변경. `RDMD/ai/05-oracle-storage-record.md` 갱신. pytest 51개 통과, 서버에서 `HBT_APP` 으로 db-health·db-sample·AI 통계 저장 확인. `ADMIN` 스키마의 테스트 테이블 3개는 이후 415번에서 삭제
- **주요 파일**: `root-cloudflare/src/components/Footer.jsx`, `ai-service/knowledge/14-site-updates.md`, `backend/deploy/oracle/deploy.sh`, `RDMD/ai/05-oracle-storage-record.md`, `RDMD/features/ai-service.md`
- **관련 RDMD**: `RDMD/ai/05-oracle-storage-record.md`

[▲ 목차로](#목차)

<a id="9ee197f"></a>

### 415. 2026-11-11 — `9ee197f`

- **hash (short)**: `9ee197f`
- **hash (full)**: `9ee197f70dffe961bfa14653316eb4cbdb2dc35b`
- **author**: nomura
- **message**: docs(ai): ADMIN 스키마 테스트 테이블 삭제 반영
- **git**: `git show 9ee197f`
- **범위**: docs / ai
- **요약**: 처음 `ADMIN` 계정으로 만들었던 테스트 테이블 3개(`ADMIN.HBT_CHAT_STAT`·`HBT_CHAT_LOG`·`HBT_SAMPLE`)를 콘솔 Database Actions SQL 에서 `DROP TABLE … PURGE` 로 지우고 확인 조회로 `HBT_APP` 소유 3개만 남은 것을 확인한 뒤, 기록 문서(`05-oracle-storage-record.md`)와 414번 요약의 "남아 있다" 문구를 사실에 맞게 고쳤다. 코드 변경 없음
- **주요 파일**: `RDMD/ai/05-oracle-storage-record.md`, `RDMD/commit_history/nomura.md`
- **관련 RDMD**: `RDMD/ai/05-oracle-storage-record.md`

[▲ 목차로](#목차)

<a id="febe87f"></a>

### 416. 2026-11-12 — `febe87f`

- **hash (short)**: `febe87f`
- **hash (full)**: `febe87f174e44aa55e773bc4c9973ed3b94e9c3a`
- **author**: nomura
- **message**: feat(ai-service): 휴버대 에이전트 봇 구현 — 티어표 초안·분석·요약·브리핑·검색 도구와 NDJSON 스트리밍
- **git**: `git show febe87f`
- **범위**: feat / ai-service (app/Agent-Bot)
- **요약**: 계획 단계로 폴더만 있던 `ai-service/app/Agent-Bot/` 에 에이전트 봇을 구현했다(창시자 지시). 가이드 챗봇이 "설명"만 하는 것과 달리 요청을 작업으로 바꿔 도구를 실행한다: `tier_build`(프롬프트로 커스텀 티어표 초안 — 공식 티어표 바탕에 범위·이동·한 단계 올리기/내리기·제외·랜덤·제목, 무거움) · `review`(커스텀 메이커 배치를 공식과 비교, 보통) · `digest`(게시판 인기·최신 글/공지 요약, 보통) · `briefing`(내 포인트·출석·뽑기·게시글 현황, 보통) · `search`(캐릭터·게시판·공지 통합 검색, 가벼움). 이용법 질문은 가이드 챗봇과 겹쳐 무료로 `/ai` 를 안내하고, 게시글 대리 작성·행운 뽑기 대리 실행은 오남용 우려로 넣지 않았다. 폴더 이름의 하이픈 때문에 `app/agent_loader.py` 가 `importlib` 로 `app.agent_bot` 패키지로 올린다. 층은 가이드 챗봇과 같은 6개(schema·router·service·models·repository·database)이고 MongoDB·Oracle 을 직접 쓰지 않는다(게시판·공지는 사이트 백엔드 조회 API 를 urllib 로 호출, 대화 저장 없음). 흐름은 LangGraph(plan → 도구 노드)이며, 빠르게 답하도록 작업 판별은 규칙이 먼저(0초)이고 애매한 말만 LLM 에 JSON 으로 묻는다. 결과물은 계산 즉시 먼저 내보내고 해설만 LLM 이 스트리밍으로 쓴다(`POST /agent/run` NDJSON: plan·step·result·token·reset·done·error, `GET /agent/info`). 모델은 따로 지정하지 않으면 가이드 챗봇과 같은 `OLLAMA_MODEL`(운영 gemma4:e4b)·같은 `num_ctx`·생각 모드 끔으로 모델 재적재를 피한다. AI 서버 OFF·LLM 실패 시 도구가 만든 정해진 해설로 대신한다. 설정 `AGENT_OLLAMA_MODEL`·`AGENT_SUMMARY_TOKENS`·`AGENT_SITE_API_URL`·`AGENT_SITE_API_TIMEOUT` 추가. 테스트 `tests/test_agent_bot.py`(가짜 LLM·가짜 조회 API) 추가, `test_service.py` 의 "Agent-Bot 은 코드 없음" 검사를 층별 패키지 검사로 변경. gemma4:e4b 실측(RTX 4070 SUPER): 결과물 0.07초, 첫 글자 0.2~0.5초, 전체 3~5.5초, LLM 판별 0.9초.
- **주요 파일**: `ai-service/app/Agent-Bot/`, `ai-service/app/agent_loader.py`, `ai-service/app/main.py`, `ai-service/app/config.py`, `ai-service/tests/test_agent_bot.py`, `ai-service/tests/test_service.py`, `ai-service/.env.example`, `ai-service/.env.production.example`
- **관련 RDMD**: `RDMD/ai/06-agent-bot-record.md`

[▲ 목차로](#목차)

<a id="cb4e9a9"></a>

### 417. 2026-11-12 — `cb4e9a9`

- **hash (short)**: `cb4e9a9`
- **hash (full)**: `cb4e9a9fb8d56ae67190e7c8d42cc33db04c4791`
- **author**: nomura
- **message**: feat(backend): 에이전트 봇 프록시 /api/ai/agent — 작업 강도별 포인트 차감·환불, 스트림 전달, 전용 조회 API
- **git**: `git show cb4e9a9`
- **범위**: feat / backend (ai) · ai-service knowledge · deploy(nginx)
- **요약**: `controllers/aiAgentController.js` 신설, `routes/aiRoutes.js` 에 연결. `GET /api/ai/agent/info`(요금표·작업 목록·내 포인트·AI 서버 상태, 로그인 없이도 요금표 조회) · `POST /api/ai/agent/run`(requireAuth, 회원 전용 — 관리자 계정은 포인트가 없어 403) · `GET /api/ai/agent/data/posts|notices`(ai-service 도구 전용 조회 — `AI_SERVICE_KEY` 가 있으면 X-AI-Key 일치, 없으면 이 서버 안에서 직접 온 요청만 허용, 공개 글·공지의 가벼운 필드만). 실행 시 회원 현재 상태(포인트·뽑기·출석·내 글 집계)를 읽어 ai-service 에 넘기고(토큰·이메일은 넘기지 않음) NDJSON 스트림을 브라우저로 그대로 흘려보낸다. `plan` 이벤트에서 작업 강도별 요금 `AGENT_COSTS`(가벼움 2P · 보통 4P · 무거움 8P · 무료 0P)를 조건부 갱신(`points >= cost`)으로 차감하고 원장(`LuckPointLog` source `agent_bot`)에 남기며, 오류 이벤트·중간 끊김·시간 초과 시 환불한다. AI 서버 OFF 면 AI 해설이 없으므로 가벼움 요금까지만 받는다. 회원당 10분 12회 제한, 동시에 한 작업, 잔액이 최소 요금 미만이면 402, 브라우저가 끊으면 위쪽 요청도 중단(이미 차감한 포인트는 환불하지 않음 — 받고 끊기 방지), 15초마다 ping 으로 중간 프록시 끊김 방지, `AI_AGENT_TIMEOUT_MS`(기본 5분). 관리자 포인트 내역에 `에이전트 봇` 라벨 추가. nginx 템플릿에 `/api/ai/agent/run` 전용 location(버퍼링 끔, 330초) 추가. 지식 문서(08·09·10·01·05·14)에 에이전트 봇 설명·요금을 넣고 `tests/test_knowledge_sync.py` 에 요금·한도·작업 이름 대조 테스트를 추가했다(pytest 85개 통과). 격리 포트에서 임시 회원으로 실측: 20P → 8·4·4·2 차감, 잔액 부족 시 차감 없이 안내, 오류 이벤트·끊김 시 8P 환불, AI OFF 2P — 원장으로 확인 후 임시 회원·원장 삭제.
- **주요 파일**: `backend/controllers/aiAgentController.js`, `backend/routes/aiRoutes.js`, `backend/models/LuckPointLog.js`, `backend/controllers/adminLuckController.js`, `backend/.env.example`, `backend/deploy/oracle/nginx-human-bug-tier.conf`, `ai-service/knowledge/08-guide-and-ai.md`, `ai-service/knowledge/09-faq.md`, `ai-service/tests/test_knowledge_sync.py`
- **관련 RDMD**: `RDMD/ai/06-agent-bot-record.md`

[▲ 목차로](#목차)

<a id="3559ed2"></a>

### 418. 2026-11-12 — `3559ed2`

- **hash (short)**: `3559ed2`
- **hash (full)**: `3559ed289c91741f93074770655429ff6b4bedb4`
- **author**: nomura
- **message**: feat(agent-bot): 오른쪽 아래 원형 버튼·대형 모달 추가 — 모달을 닫아도 작업 계속, 요금표 상시 표시, 초안을 커스텀 메이커로 열기
- **git**: `git show 3559ed2`
- **범위**: feat / frontend (root-cloudflare) — agent-bot · custom-maker · ai
- **요약**: 화면 오른쪽 아래에 원형 버튼 "휴버대 에이전트 봇"(`components/AgentBot.jsx`)을 띄우고, 누르면 대형 모달이 열린다. 상태(대화·진행 중인 스트림)는 라우트 바깥의 `context/AgentBotContext.jsx`(main.jsx 에서 App 을 감쌈)에 있어 모달을 닫거나 다른 페이지로 이동·스크롤해도 작업이 끝까지 진행되고, 그동안 버튼에 "작업 중…" 고리가, 끝나면 "작업 완료 ✓"가 표시된다. 모달 왼쪽에는 작업 목록·강도별 요금(서버 `GET /api/ai/agent/info` 값)과 포인트 규칙(차감 시점·무료 범위·환불·AI OFF 요금·요청 한도·대화 미저장)을 항상 보여 주고, 헤더에 AI 서버 상태와 보유 포인트를 표시한다. 메시지마다 작업 이름·강도·차감 포인트, 진행 단계, 결과 카드(티어표 초안·분석·요약·브리핑·검색), 해설을 그린다. 초안 카드의 "커스텀 메이커에서 열기"는 `zonesToMakerState` 로 저장 형식으로 바꿔 저장하고 `MAKER_REPLACED_EVENT` 로 열려 있는 커스텀 메이커에도 반영한다(기존 배치가 있으면 확인). 느려지지 않게 해설 글자는 ref 에 모았다가 requestAnimationFrame 마다 한 번에 반영하고 메시지는 memo 로 마지막 것만 다시 그린다. `lib/api.js` 에 NDJSON 스트림 래퍼 `apiStream`, `lib/agentApi.js` 추가. 비로그인·관리자는 안내만 보이고, 로그인·관리자 화면과 가이드 모드 중에는 버튼을 숨긴다. `/ai` 머리말에 에이전트 봇으로 가는 안내 추가. 가짜 API + 헤드리스 크롬으로 PC·모바일·다크·비로그인 화면과 "닫고 /board 로 이동해도 작업 계속 → 완료 → 커스텀 메이커 63명 반영" 흐름을 확인했다.
- **주요 파일**: `root-cloudflare/src/components/AgentBot.jsx`, `root-cloudflare/src/context/AgentBotContext.jsx`, `root-cloudflare/src/lib/agentApi.js`, `root-cloudflare/src/lib/api.js`, `root-cloudflare/src/lib/makerState.js`, `root-cloudflare/src/styles/agent-bot.css`, `root-cloudflare/src/main.jsx`, `root-cloudflare/src/pages/CustomMaker.jsx`, `root-cloudflare/src/pages/AiHelper.jsx`, `root-cloudflare/src/styles/ai-helper.css`
- **관련 RDMD**: `RDMD/ai/06-agent-bot-record.md`

[▲ 목차로](#목차)

<a id="7ec4957"></a>

### 419. 2026-11-12 — `7ec4957`

- **hash (short)**: `7ec4957`
- **hash (full)**: `7ec49578c081b55d08f8b705d3661b25da9bc31a`
- **author**: nomura
- **message**: docs(agent-bot): 에이전트 봇 문서화 — 기능 설명·기록 3종 신설, 스킬 정본+12종·README·가이드·작업 이력 갱신, 낡은 AI 배포 상태 표기 정정
- **git**: `git show 7ec4957`
- **범위**: docs / agent-bot · ai-service · 스킬(.Agents + 12종) · RDMD 전반
- **요약**: 에이전트 봇 구현(416~418)에 맞춰 문서를 전체 점검해 고쳤다. 신설: 기능 설명 `RDMD/features/agent-bot.md`(작업·요금·말로 정할 수 있는 조건·넣은 기능과 뺀 기능 평가·구조·느려지지 않게 한 것·설정·운영 반영 방법·확인한 것과 못 한 것), 기록 `RDMD/ai/06-agent-bot-record.md`(판단·구성·실측 표·찾아 고친 것·남은 일), `RDMD/backend/10-ai/02-agent-bot-proxy-record.md`(API·실행 순서·요금·원장으로 확인한 결과), `RDMD/frontend/15-ai/02-agent-bot-ui-record.md`(파일·동작·성능·화면 확인). 스킬 정본 `.Agents/skills/ai-service/SKILL.md` 와 에이전트 폴더 12종 복제본에서 "Agent-Bot 계획 단계·구현 금지"를 지우고 코드 지도·에이전트 봇 규칙(이름·배치는 도구가 계산, 요금은 `AGENT_COSTS` 한 곳, plan 에서 차감·실패 시 환불, 쓰기 대행 금지, 모델·num_ctx 를 가이드 챗봇과 같게)·상태를 넣었다. `ai-service/app/Agent-Bot/README.md` 와 층별 README 6개를 구현 내용으로 다시 썼고 `ai-service/README.md` 에 에이전트 봇 절·폴더 트리를 추가했다. 루트 `README.md`(기능 소개·페이지/API 표·트리), `CLAUDE.md`, `AGENTS.md`, `.Agents/README.md`, `RDMD/README.md`, features(ai-service·README·overview·backend-api·luck-draw·custom-maker·admin), guides(path-and-api 의 `apiStream`, security 9절, deploy-checklist 에이전트 봇 반영 순서), ai/backend/frontend README 인덱스를 갱신했다. 점검 중 발견한 낡은 표기도 바로잡았다: 2026-11-11 새 Oracle VM 전환으로 휴버봇이 이미 운영 중인데 "아직 운영 서버에 올리지 않았다/운영 배포 전"으로 남아 있던 README·features/ai-service·deploy-checklist·스킬 상태·work-history 체크리스트·timeline 을 기록 05 의 사실에 맞췄고, work-history·timeline 에 빠져 있던 11-08(Oracle DB)·11-11(새 VM·1.1.0)·11-12(에이전트 봇) 행을 채웠다. 코드 변경은 `guidans_Chat/__init__.py` 주석 한 줄뿐이다.
- **주요 파일**: `RDMD/features/agent-bot.md`, `RDMD/ai/06-agent-bot-record.md`, `RDMD/backend/10-ai/02-agent-bot-proxy-record.md`, `RDMD/frontend/15-ai/02-agent-bot-ui-record.md`, `.Agents/skills/ai-service/SKILL.md`, `ai-service/app/Agent-Bot/README.md`, `ai-service/README.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`, `RDMD/summary/work-history.md`, `RDMD/guides/deploy-checklist.md`, `RDMD/guides/security.md`
- **관련 RDMD**: `RDMD/features/agent-bot.md` · `RDMD/ai/06-agent-bot-record.md`

[▲ 목차로](#목차)

<a id="4b81199"></a>

### 420. 2026-11-12 ? `4b81199`

- **hash (short)**: `4b81199`
- **hash (full)**: `4b81199939e4d12bf440c25812a92e604ad62be4`
- **author**: nomura
- **message**: docs(oracle): Autonomous DB ?? ?? ?? ??
- **git**: `git show 4b81199`
- **??**: docs
- **??**: ?? ?? Oracle Autonomous DB ?? HTML? ???? ????. DB ?? ??, ?? ?? ??, AI ?? ???, ??????? ??? ?? DB ?? ??? ???.
- **?? ??**: `docs/oracle-autonomous-db-guide.html`, `RDMD/commit_history/nomura.md`
- **??**: HTML ID ??, ?? ????? ??, ??? JavaScript ??, ?? ? ?? ?? ??. ???? ??? ?? Oracle ??? ???.

[? ???](#??)

<a id="af20676"></a>

### 421. 2026-11-12 — `af20676`

- **hash (short)**: `af20676`
- **hash (full)**: `af20676e676f454258b73231b5eac4d01f74a8fc`
- **author**: nomura
- **message**: fix(tier-class): 2티어 을급 코바야시 유키사다 누락 복원
- **git**: `git show af20676`
- **범위**: fix / tier-class
- **요약**: 정본 `tiers.json`(React) 의 2티어 을급에서 `코바야시 유키사다`가 빠져 있었다. 동결된 바닐라 정본 `root-render/tier-class/tier2.html` 에는 토가리 겐야와 소리마치 코지로 사이에 있는데, React 전환(tiers.json 추출) 때 누락된 것으로 보인다. 이미지(`2 tier/kobayashi.jpg`)는 `root-cloudflare/public` 에 이미 있어 바로 복원했다. 같은 자리(토가리 겐야 다음, 소리마치 코지로 앞)에 넣었다. `npx vite build` 통과, ai-service pytest 85개 통과(캐릭터 수 영향 없음).
- **주요 파일**: `root-cloudflare/src/data/tiers.json`
- **관련 RDMD**: _(없음)_

[▲ 목차로](#목차)

<a id="bb5a584"></a>

### 422. 2026-11-17 — `bb5a584`

- **hash (short)**: `bb5a584`
- **hash (full)**: `bb5a5844f98eb055d6d9ab1bc8469c6dcac44366`
- **author**: nomura
- **message**: feat(agent-bot): 엔진 선택 도입 — 무료 엔진(Ollama) 하루 횟수 제한, Claude 엔진(모델·effort)과 AI 전용 포인트 휴버토큰·충전 신청
- **git**: `git show bb5a584`
- **범위**: feat / backend(ai) · ai-service(Agent-Bot) · knowledge
- **요약**: 에이전트 봇의 요금 체계를 바꿨다(창시자 지시). 행운 뽑기 포인트 차감(2·4·8P)을 없애고 엔진을 둘로 나눴다. ① 무료 엔진(서버 Ollama): 토큰 없이 하루(KST) 20번(`FREE_DAILY_LIMIT`), 실패하면 횟수를 되돌린다. ② Claude 엔진: 회원이 모델(Haiku 4.5·5.5, Sonnet 5.0·5.5, Opus 5.0·5.5, Fable 5.1·5.2)과 effort(small·medium·high·extra high = API 의 low·medium·high·xhigh)를 골라 쓰고 AI 전용 포인트 "휴버토큰"이 든다. 요금 정본 `backend/utils/aiTokens.js`: 1토큰≈$0.001, 평균 한 번(입력 2,500+출력 700토큰)을 모델 API 가격으로 계산한 평균값(Haiku 5.5 1 · Haiku 4.5 6 · Sonnet 12 · Opus 5.5 24 · Opus 5 30 · Fable 5.2 48 · Fable 5.1 60) × effort 배수(0.6·1·1.6·2.4, 올림)를 정액으로 받는다. 지갑 `AiTokenWallet`(처음 500 지급 + 무료 횟수), 원장 `AiTokenLog`, 충전 신청 `AiTokenOrder` 모델 신설. 결제 대행이 없어 충전은 묶음 구매 신청(1,000토큰 2,000원 · 3,000토큰 5,500원 · 10,000토큰 17,000원)·후원 확인 신청을 넣으면 관리자가 승인할 때 적립한다(`aiTokenController`: `GET /api/ai/tokens`, `POST /api/ai/tokens/orders`, 관리자 `GET /api/admin/ai-tokens/orders`·`POST …/approve|reject`·`POST /api/admin/ai-tokens/grant`, 승인은 pending 일 때만 한 번, 대기 3건 제한, 결제 정보는 받지 않음). `aiAgentController` 는 요청의 `engine`을 검사해 plan 이벤트에서 휴버토큰 차감 또는 무료 횟수 1회를 받고, 오류·끊김·시간 초과와 "Claude 가 답을 못 쓴 경우(engine_used≠claude)"에 환불한다. LLM 을 안 쓰는 통합 검색은 Claude 엔진을 골라도 토큰이 들지 않는다. ai-service: `service/claude.py` 신설(공식 `anthropic` SDK 스트리밍, `output_config.effort`, Haiku 4.5 는 effort 미전송, 거절 대비 서버 쪽 fallbacks — 받지 않으면 없이 재시도, thinking·temperature 미전송), 요청 스키마에 `engine`, plan 에 `uses_llm`·`engine`, done 에 `engine_used`. 작업이 끊기지 않게 해설은 고른 엔진 → 무료 엔진 → 정해진 해설 순으로 시도하고, 애매한 말의 작업 분류도 Claude 실패 시 무료 엔진으로 넘어간다. `/agent/info` 에 `claude`(키 유무)·`uses_llm`. `anthropic==1.15.0` 고정, `.env.example` 에 키 안내(`ANTHROPIC_API_KEY` 가 있으면 Claude 엔진이 켜진다), `AI_TOKEN_PAY_GUIDE`. 지식 문서(08·09·05·14·10·01)와 동기화 테스트를 새 요금으로 교체, 가짜 Claude 클라이언트 테스트 8개 추가 — pytest 93개 통과. 격리 서버 + 임시 회원 + 실제 gemma4:e4b 로 확인: 무료 실행 시 횟수 20→19, 키 없는 Claude 실행은 58토큰 차감 후 환불되고 답은 무료 엔진이 이어서 씀, 하루 한도 초과 429, 구매 신청 승인 +1,000·중복 승인 409, 후원 신청은 토큰 수를 정해야 승인(+2,500), 회원 토큰으로 관리자 API 403, 행운 포인트는 변화 없음. 임시 자료는 삭제. 실제 Claude API 호출은 키가 없어 확인하지 못했다.
- **주요 파일**: `backend/utils/aiTokens.js`, `backend/controllers/aiAgentController.js`, `backend/controllers/aiTokenController.js`, `backend/models/AiTokenWallet.js`, `backend/models/AiTokenLog.js`, `backend/models/AiTokenOrder.js`, `backend/routes/aiRoutes.js`, `backend/routes/adminRoutes.js`, `ai-service/app/Agent-Bot/service/claude.py`, `ai-service/app/Agent-Bot/service/agent_service.py`, `ai-service/app/Agent-Bot/schema/agent.py`, `ai-service/knowledge/08-guide-and-ai.md`, `ai-service/tests/test_agent_bot.py`, `ai-service/tests/test_knowledge_sync.py`
- **관련 RDMD**: `RDMD/ai/07-agent-engines-hubertoken-record.md`

[▲ 목차로](#목차)

<a id="dc9f084"></a>

### 423. 2026-11-17 — `dc9f084`

- **hash (short)**: `dc9f084`
- **hash (full)**: `dc9f0844c2b2c853a90917200ff393e250c09864`
- **author**: nomura
- **message**: feat(agent-bot): 엔진·모델·effort 선택 UI, 휴버토큰 잔액·요금표·충전 신청 패널, 관리자 휴버토큰 관리 화면
- **git**: `git show dc9f084`
- **범위**: feat / frontend (root-cloudflare) — agent-bot · admin
- **요약**: 에이전트 봇 모달 왼쪽에 "엔진 고르기"(`AgentBotPanels.jsx` EnginePicker)를 넣었다: 무료 엔진(오늘 남은 횟수) / Claude 엔진(휴버토큰 잔액) 탭, Claude 는 모델 select(Haiku·Sonnet·Opus·Fable 묶음, 평균 토큰 표시)와 effort 4단계(small·medium·high·extra high — effort 를 지원하지 않는 모델은 비활성), 한 번에 드는 휴버토큰을 실행 전에 보여 준다. 고른 엔진은 이 기기에 기억한다(localStorage `hbtAgentEngine`). 헤더의 토큰 버튼이나 "휴버토큰 충전 · 요금표"를 누르면 대화 자리에 충전 패널(TokenShop)이 뜬다: 잔액, 모델×effort 요금표, 묶음 구매 신청, 후원 페이지 링크 + 후원 확인 신청, 결제 정보를 적지 말라는 안내, 내 신청 상태, 최근 원장. 메시지의 작업 줄에 실제로 든 값(−N 휴버토큰 · 모델 · effort / 무료 엔진 · 오늘 N회 남음 / 무료)을, 환불되면 사유와 "답은 무료 엔진이 이어서 썼어요"를 표시한다. 작업 목록은 강도만 보이고 통합 검색에는 "토큰 0" 표시, 규칙 안내 문구를 새 요금으로 교체. `AgentBotContext` 는 tokens·free·engine 상태를 들고 plan/done/error 이벤트의 잔액·남은 횟수를 반영한다. `agentApi.js` 에 `fetchMyTokens`·`createTokenOrder`, runAgent 에 engine. 관리자 대시보드에 "🪙 휴버토큰 관리"(`AdminAiTokens.jsx`): 신청 목록(대기·승인·거절·전체), 적립 토큰 입력 후 승인/거절, 닉네임으로 직접 지급·회수. `npx vite build` 통과, 가짜 API + 헤드리스 크롬으로 엔진 선택 → Claude(Sonnet 5.5 · high = 20토큰) 실행 → 잔액 480 반영 → 충전 패널 화면을 확인했다.
- **주요 파일**: `root-cloudflare/src/components/AgentBotPanels.jsx`, `root-cloudflare/src/components/AgentBot.jsx`, `root-cloudflare/src/context/AgentBotContext.jsx`, `root-cloudflare/src/lib/agentApi.js`, `root-cloudflare/src/components/AdminAiTokens.jsx`, `root-cloudflare/src/pages/AdminDashboard.jsx`, `root-cloudflare/src/styles/agent-bot.css`
- **관련 RDMD**: `RDMD/ai/07-agent-engines-hubertoken-record.md`

[▲ 목차로](#목차)

<a id="97e2372"></a>

### 424. 2026-11-17 — `97e2372`

- **hash (short)**: `97e2372`
- **hash (full)**: `97e2372c03ce4e826b3ae1cf5af712a1b1a7ff72`
- **author**: nomura
- **message**: feat(mobile): React Native(Expo SDK 58) 모바일 앱 뼈대 — 서버 연결 상태 확인 화면, Android·iOS 빌드 설정, /api/site/status
- **git**: `git show 97e2372`
- **범위**: feat / mobile(신설) · backend(site)
- **요약**: 저장소 루트에 `mobile/`(React Native 0.88 + Expo SDK 58, JavaScript — 웹 프론트와 같은 언어·React 방식)을 만들었다. 창시자 지시대로 "뼈대 + 연결 + 상태 확인"만: `App.js` 한 화면이 사이트 API(`/api/site/status`)·공지(`/api/notices?limit=1`)·AI 도우미(`/api/ai/status`)·에이전트 봇(`/api/ai/agent/info`)을 동시에 확인해 초록/빨강과 응답 시간을 보여 주고, 서버 주소를 바꿔(로컬 `http://PC-IP:5000`) 다시 확인할 수 있다. 앱 전용 서버 없이 웹과 같은 `/api`(Cloudflare Pages 프록시 → Oracle 백엔드)를 쓴다. 경량화: 의존성은 expo·expo-constants·expo-status-bar·expo-build-properties·react·react-native 뿐(화면 이동·상태 라이브러리 없음), Hermes 번들, Android 릴리스 ProGuard·shrinkResources, 묶는 그림은 아이콘 하나, 요청 동시 전송·8초 제한·결과 한 번에 그리기. Android·iOS 통합 배포: `eas.json` 에 preview(바로 설치하는 APK)·production(AAB/IPA) 프로필, `npm run build:apk|build:android|build:ios`, 앱 ID `com.humanbugtier.app`, 서명 키·빌드 산출물은 gitignore. 백엔드에 모바일용 가벼운 상태 API `GET /api/site/status`(api·db 상태·시각, 시크릿 없음, no-store)를 추가 — `/health` 는 /api 밖이라 Pages 프록시를 지나지 못하기 때문. 확인: `npx expo install --check` 통과, `expo export` 로 Android(596개 모듈)·iOS 번들 생성(각 약 1.5MB Hermes), 확인 로직을 Node 로 운영 주소에 실행(공지·AI·에이전트 봇 OK, `/api/site/status` 는 미배포라 404). 실제 기기 실행·EAS 빌드는 Expo 계정이 필요해 하지 않았다.
- **주요 파일**: `mobile/App.js`, `mobile/index.js`, `mobile/src/api.js`, `mobile/src/config.js`, `mobile/app.json`, `mobile/eas.json`, `mobile/package.json`, `mobile/package-lock.json`, `mobile/README.md`, `mobile/.gitignore`, `mobile/assets/icon.png`, `backend/routes/siteRoutes.js`
- **관련 RDMD**: `mobile/README.md` · `RDMD/frontend/16-mobile/01-mobile-skeleton-record.md`

[▲ 목차로](#목차)

<a id="9e1bf3c"></a>

### 425. 2026-11-17 — `9e1bf3c`

- **hash (short)**: `9e1bf3c`
- **hash (full)**: `9e1bf3c96368a293f25a993d85d45d4e3676550a`
- **author**: nomura
- **message**: docs(architecture): 아이콘형 간편 아키텍처·폴더별 간편 구조 그림 추가, 휴버토큰·모바일 반영 문서 전체 갱신
- **git**: `git show 9e1bf3c`
- **범위**: docs / readme · diagrams · RDMD · 스킬(.Agents + 12종)
- **요약**: 창시자가 보여 준 예시(로고로 서버·통신을 그린 그림)처럼 직관적인 간편 아키텍처 그림 `docs/readme/diagrams/architecture-simple.png`(클라이언트 웹·모바일 → Cloudflare Pages → Oracle VM 안 웹 서버 nginx·Node·Express / AI 서버 FastAPI·LangGraph·Ollama → MongoDB Atlas · Claude API · Oracle Autonomous DB · 외부 연동)을 만들어 루트 README "시스템 아키텍처" 바로 아래에 넣었다. 폴더별 간편 상세 구조 그림 5장(`arch-frontend`·`arch-backend`·`arch-ai`·`arch-mobile`·`arch-docs`)을 만들어 루트 README(접힘)와 `root-cloudflare/`·`backend/`·`ai-service/`·`mobile/`·`docs/readme/` README 맨 위에 넣었다. 기존 그림도 현재 상태로 고쳤다: 기술 스택(모바일 열 추가, 컬렉션 25개, Ollama·Claude 엔진), 시스템 아키텍처(ai-service "배포 준비 완료" → "운영 중", 브라우저·앱, Oracle Autonomous DB 상자, 답변 모델 설명). 그림 도구 `render-diagrams.js` 에 새 그림 6개와 "이름을 주면 그 그림만 다시 만들기"를 더했다(바뀐 8장만 256색으로 줄임). 문서 갱신: 루트 README(한눈에 숫자 25개·Claude 모델 8, Anthropic SDK·React Native 행, 에이전트 봇 절을 엔진·휴버토큰으로 교체, 모바일 절, 화면·API 표에 `/api/ai/tokens`·`/api/admin/ai-tokens`·`/api/site/status`, 폴더 트리·배포·문제 해결·문서 지도), 기능 설명 `RDMD/features/agent-bot.md`(요금 절을 "엔진과 요금"·"휴버토큰"으로 교체 — 모델×effort 요금표·근거·충전·관리자, 설정·운영 반영·확인), 새 기록 `RDMD/ai/07-agent-engines-hubertoken-record.md`, features(ai-service·README·overview·backend-api·luck-draw·admin), guides(security 휴버토큰 규칙 3줄, deploy-checklist 엔진·휴버토큰 반영 순서), 인덱스(RDMD·ai·frontend 16-mobile·backend), 작업 이력·타임라인(11-16·11-17), 옛 기록 02(백엔드·화면)에 요금 변경 안내. 스킬 정본 `.Agents/skills/ai-service/SKILL.md` 와 12종 복제본에 엔진·휴버토큰 규칙(요금표는 `utils/aiTokens.js` 한 곳, plan 에서 받고 실패·Claude 미사용 시 환불, thinking·temperature 미전송, 충전은 관리자 승인)과 상태를 반영, `CLAUDE.md`·`AGENTS.md` 에 모바일과 새 요금 규칙. `ai-service` 의 `Agent-Bot/README.md`·`planner.py` 주석 문구도 새 요금으로 고쳤다(코드 동작 변경 없음). pytest 93개 통과.
- **주요 파일**: `docs/readme/diagrams/architecture-simple.png`, `docs/readme/diagrams/arch-frontend.png`, `docs/readme/diagrams/arch-backend.png`, `docs/readme/diagrams/arch-ai.png`, `docs/readme/diagrams/arch-mobile.png`, `docs/readme/diagrams/arch-docs.png`, `docs/readme/tools/render-diagrams.js`, `README.md`, `RDMD/features/agent-bot.md`, `RDMD/ai/07-agent-engines-hubertoken-record.md`, `.Agents/skills/ai-service/SKILL.md`, `CLAUDE.md`, `AGENTS.md`
- **관련 RDMD**: `RDMD/ai/07-agent-engines-hubertoken-record.md` · `RDMD/features/agent-bot.md`

[▲ 목차로](#목차)

<a id="2eaa1b8"></a>

### 426. 2026-11-17 — `2eaa1b8`

- **hash (short)**: `2eaa1b8`
- **hash (full)**: `2eaa1b85115bc5af27ffafee8efcaf1724ebac2b`
- **author**: nomura
- **message**: feat(mobile): 앱 기반 구축 — 하단 탭·화면 이동, 테마, 보안 저장 로그인 기반, 홈·공식 티어표·공지·서버 상태 화면
- **git**: `git show 2eaa1b8`
- **범위**: feat / mobile
- **요약**: 뼈대(상태 확인 화면 하나)를 실제 앱 구조로 확장하기 시작했다(창시자 지시 "제대로 구축하고 화면에 구현"). 기반: React Navigation(하단 탭 + 네이티브 스택, 탭 아이콘은 이모지로 폰트를 안 묶음), `theme.js`(웹과 같은 앰버 라이트/다크, 기기 설정을 따름), `storage.js`(expo-secure-store, 웹 미리보기는 localStorage), `api.js`(웹과 같은 /api 를 부르는 fetch 래퍼 `apiRequest` — 예외를 던지지 않고 { ok, status, data } 반환, 8초 제한, 토큰 거부 시 자동 로그아웃 훅 · NDJSON 스트림 `apiStream` 은 expo/fetch 로 — 에이전트 봇 화면용), `auth.js`(AuthProvider: 저장된 토큰·서버 주소 복원, 로그인/로그아웃, 서버 주소 변경), `ui.js`(Btn·Card·Chip·Img(expo-image 디스크 캐시)·Loading·ErrorBox·`useFetch`), `lib/tiers.js`(웹 정본 tiers.json 을 `scripts/sync-tiers.js` 로 복사한 번들 데이터 + 서버 이미지 URL 변환), `lib/format.js`(날짜·공지 마크다운 파서 — 웹 noticeFormat 과 같은 문법). 화면: 홈(로고·바로가기 6개·최근 공지 3개·당겨서 새로고침), 공식 티어표(1~9티어 칩 선택, 세부 등급별 3열 SectionList 가상화 — 화면에 보이는 줄만 그림, 탭하면 큰 이미지·티어·등급), 공지(목록 전체/공지/새 소식 필터, 상세는 RichText 가 마크다운을 RN 부품으로 렌더 — 제목·목록·인용·이미지·링크·굵게), 서버 연결 상태(뼈대 화면을 옮김 + 서버 주소 바꾸기), 더보기 메뉴. 게시판·에이전트 봇·커스텀 메이커·행운 뽑기·로그인 탭/화면은 다음 커밋에서 붙인다(홈 바로가기만 미리 있음). 확인: Android 번들 생성(880개 모듈, 2.1MB Hermes), 웹 미리보기(react-native-web)를 헤드리스 크롬 390px 폭으로 열어 운영 API 에 붙여 홈·티어표(3티어 56명, 이미지 로드)·공지 화면을 캡처해 확인.
- **주요 파일**: `mobile/App.js`, `mobile/src/navigation.jsx`, `mobile/src/api.js`, `mobile/src/auth.js`, `mobile/src/storage.js`, `mobile/src/theme.js`, `mobile/src/ui.js`, `mobile/src/lib/tiers.js`, `mobile/src/lib/format.js`, `mobile/src/components/RichText.jsx`, `mobile/src/screens/`, `mobile/src/data/tiers.json`, `mobile/scripts/sync-tiers.js`, `mobile/package.json`
- **관련 RDMD**: `mobile/README.md` · `RDMD/frontend/16-mobile/02-mobile-screens-record.md`

[▲ 목차로](#목차)

<a id="c8b012c"></a>

### 427. 2026-11-17 — `c8b012c`

- **hash (short)**: `c8b012c`
- **hash (full)**: `c8b012c958d48a011075cccd963d0731f180c27d`
- **author**: nomura
- **message**: feat(mobile): 게시판(목록·검색·무한 스크롤·상세·추천·댓글)·로그인·내 정보·행운 뽑기 화면, 게시판 가벼운 목록 API
- **git**: `git show c8b012c`
- **범위**: feat / mobile · backend(tierlists)
- **요약**: 앱에 게시판과 계정 흐름을 붙였다. 게시판 탭: 제목/@작성자 검색, 20개씩 무한 스크롤(`onEndReached`)·당겨서 새로고침, 썸네일 카드. 상세: 게시글의 tierData(등급 정의·배치·꾸미기)를 `TierView` 가 한 등급씩 읽기 전용으로 그리고(칸 이름 규칙 `<등급번호>_<세부등급>`은 웹과 같음, 테두리 색·이펙트별 배경색만 입히고 움직이는 이펙트는 앱에서 생략해 가볍게 — `lib/tierStyle.js`), 추천 토글·댓글 목록/등록/삭제(본인 판정은 웹과 같은 이메일 우선 규칙, 로그인 필요 시 안내 후 로그인 화면). 로그인 화면: 웹과 같은 아이디(닉네임)+비밀번호, 성공하면 보안 저장소에 토큰 저장, 하루 첫 로그인의 출석 포인트 안내, 가입·찾기는 웹으로 안내. 내 정보 탭: 계정, 행운 포인트·뽑은 횟수·최고 티어, 출석, 휴버토큰·무료 횟수 카드(당겨서 새로고침), 메뉴(행운 뽑기·공지·서버 상태·웹), 로그아웃. 행운 뽑기: 오늘의 행운 티어 — 회원은 하루 20회·쿨다운·포인트·최근 기록, 게스트는 24시간 1회 체크(기기에 기억), 릴 연출 2.2초 뒤 결과 이미지·티어·증감, 티어별 확률·포인트 표, 포커·랜덤 뽑기는 웹으로 안내. 백엔드: `GET /api/tierlists?view=list&limit=&skip=` 가벼운 목록 추가 — 배치 데이터(tierData)를 빼고 카드 필드만, 최대 50개 페이지(웹은 옛 응답 그대로 — 게시글 7개 목록 약 149KB 에서 배치를 빼 모바일 데이터를 아낌). 확인: Android 번들(2.1MB대), 웹 미리보기를 390px 로 열어 운영 API 에 붙여 게시판 목록·게시글 상세(1티어 배치 이미지)·행운 뽑기(게스트 결과)·내 정보를 캡처해 확인. 운영 서버에는 `view=list` 가 아직 없어 앱은 옛 전체 응답으로도 동작한다(페이지 판정이 '개수 = 20'이라 한 번에 끝남).
- **주요 파일**: `mobile/src/screens/BoardScreens.jsx`, `mobile/src/screens/LoginScreen.jsx`, `mobile/src/screens/MyScreen.jsx`, `mobile/src/screens/LuckDrawScreen.jsx`, `mobile/src/components/TierView.jsx`, `mobile/src/lib/tierStyle.js`, `mobile/src/navigation.jsx`, `backend/controllers/tierController.js`
- **관련 RDMD**: `RDMD/frontend/16-mobile/02-mobile-screens-record.md`

[▲ 목차로](#목차)

<a id="143d828"></a>

### 428. 2026-11-17 — `143d828`

- **hash (short)**: `143d828`
- **hash (full)**: `143d828c2a92c587f68fe71932153ecd63c5b08b`
- **author**: nomura
- **message**: feat(mobile): 커스텀 메이커 화면 — 탭 배치·옮기기·꾸미기·자동 저장·게시판 업로드, 02 화면 구축 기록
- **git**: `git show 143d828`
- **범위**: feat / mobile
- **요약**: 앱에 커스텀 메이커를 붙였다. 모바일은 끌어다 놓기 대신 탭 배치: 칸의 ＋ 로 캐릭터 고르기(검색·연속 선택·다시 누르면 빼기, 다른 칸에 있으면 흐리게), 놓인 캐릭터를 누르면 다른 티어·세부 등급으로 옮기거나 빼기. 같은 캐릭터는 한 칸에만. 배치·꾸미기는 웹과 같은 형식으로 AsyncStorage 에 0.4초 모아 자동 저장하고, 불러올 때 현재 카탈로그로 id·이미지를 다시 맞춘다. 꾸미기는 티어별 테두리 색 10종·배경 이펙트 11종(모든 티어 적용/되돌리기). 게시판 업로드는 로그인 필요 — 웹과 같은 payload(tierState·tierDefinitions·style.byGrade, 이미지 경로 /tier-media/tier-image/ 정규화, 첫 캐릭터 썸네일)로 POST /api/tierlists 후 올린 글 상세로 이동. 에이전트 봇 초안용 saveDraft·toZones 포함. PNG/PDF 저장은 앱 무게 때문에 보류. 의존성 @react-native-async-storage/async-storage 1개 추가. 앞선 426·427 커밋이 가리키던 RDMD/frontend/16-mobile/02-mobile-screens-record.md 를 작성. 확인: Android 번들 성공, 웹 미리보기 390px 로 배치·이동 시트·고르기 화면 캡처.
- **주요 파일**: `mobile/src/lib/maker.js`, `mobile/src/screens/CustomMakerScreen.jsx`, `mobile/src/navigation.jsx`, `mobile/package.json`, `mobile/package-lock.json`, `RDMD/frontend/16-mobile/02-mobile-screens-record.md`
- **관련 RDMD**: `RDMD/frontend/16-mobile/02-mobile-screens-record.md`

[▲ 목차로](#목차)

<a id="64e3e0e"></a>

### 429. 2026-11-17 — `64e3e0e`

- **hash (short)**: `64e3e0e`
- **hash (full)**: `64e3e0efc276bd00fd13d6c95c57376fb26eefe7`
- **author**: nomura
- **message**: feat(mobile): 에이전트 봇 탭·휴버토큰 화면 — 엔진 선택·스트리밍·결과 카드 5종·초안을 메이커로 열기, 모바일 문서 갱신
- **git**: `git show 64e3e0e`
- **범위**: feat / mobile · docs
- **요약**: 앱에 에이전트 봇을 붙였다. 하단 탭(🤖 에이전트)과 AgentProvider(앱 맨 위 — 다른 탭에서도 작업이 끝까지 감, 작업 중 탭에 …, 끝나면 ● 배지, 대화는 메모리에만·로그아웃 시 삭제). 해설 글자는 ref 에 모아 80ms 마다 한 번 반영, 정지 버튼(AbortController), 사용자가 위로 올려 읽으면 자동 스크롤 멈춤. 엔진 시트: 무료(오늘 남은 횟수) / Claude(모델 패밀리별 선택·effort 칩·한 번에 드는 휴버토큰, API 키 없으면 경고) — 요금·모델은 서버 /api/ai/agent/info 값 그대로(앱에 숫자 없음), 마지막 선택 기기에 기억. 계획 줄에 비용·남은 횟수·환불 안내. 결과 카드 5종(티어표 초안·비교 분석·게시판/공지 모아 보기·내 현황·통합 검색) — 게시글·공지는 앱 화면으로 이동, 티어표 초안은 saveDraft 후 커스텀 메이커로 열기, 분석 요청에는 지금 메이커 배치(toZones)를 같이 보냄. 비회원은 로그인 안내 화면. 휴버토큰 화면: 보유량, 모델×effort 요금표, 구매 신청·후원 신청(후원 페이지 열기), 신청·사용 내역, 결제 정보 입력 금지 안내. 내 정보 메뉴에 휴버토큰·커스텀 메이커 추가. 문서: mobile/README 를 화면 구축 단계로 전면 갱신(화면표·파일 구조·의존성·미리보기), 02 기록에 에이전트 절 추가, RDMD frontend/README·README·features·work-history 갱신. 확인: Android 번들 성공, 웹 미리보기 390px 로 가짜 에이전트 API(스트림)에 붙여 예시 질문→계획·단계·카드·스트리밍·배지, 초안→메이커 64명 반영, 휴버토큰 화면 캡처. 실제 Claude 호출은 서버 키가 없어 못 함.
- **주요 파일**: `mobile/App.js`, `mobile/src/agent.js`, `mobile/src/screens/AgentScreen.jsx`, `mobile/src/screens/TokenShopScreen.jsx`, `mobile/src/screens/MyScreen.jsx`, `mobile/src/navigation.jsx`, `mobile/README.md`, `RDMD/frontend/16-mobile/02-mobile-screens-record.md`, `RDMD/frontend/README.md`, `RDMD/README.md`, `RDMD/features/overview.md`, `RDMD/summary/work-history.md`
- **관련 RDMD**: `RDMD/frontend/16-mobile/02-mobile-screens-record.md`

[▲ 목차로](#목차)

<a id="b845f44"></a>

### 430. 2026-11-17 — `b845f44`

- **hash (short)**: `b845f44`
- **hash (full)**: `b845f448cf64a6ea79d8df88b1684602248649b7`
- **author**: nomura
- **message**: fix(mobile): 홈 바로가기 카드가 한 줄로 쌓이던 문제 — 화면 폭 기준 픽셀로 항상 가로 2칸
- **git**: `git show b845f44`
- **범위**: fix / mobile
- **요약**: 홈의 바로가기 카드가 width 48.5% + gap 10 조합이라 화면 폭에 따라 반올림으로 두 번째 칸이 다음 줄로 밀려 세로 한 줄로 쌓였다. useWindowDimensions 로 (폭 − 좌우 여백 32 − 간격 10) / 2 픽셀 폭을 계산해 항상 가로 2칸이 되게 했다. 웹 미리보기 360px·390px 에서 2열 확인.
- **주요 파일**: `mobile/src/screens/HomeScreen.jsx`
- **관련 RDMD**: `RDMD/frontend/16-mobile/02-mobile-screens-record.md`

[▲ 목차로](#목차)

<a id="62b5de6"></a>

### 431. 2026-12-02 — `62b5de6`

- **hash (short)**: `62b5de6`
- **hash (full)**: `62b5de6d975f3f86181e4bbcb33af79de83daa20`
- **author**: nomura
- **message**: chore(footer): 사이트 버전 1.1.0 → 1.1.5, AI 지식 문서 업데이트 이력 반영
- **git**: `git show 62b5de6`
- **범위**: chore / footer · ai-service knowledge
- **요약**: `Footer.jsx` 의 `SITE_VERSION` 을 1.1.0 에서 1.1.5 로 올리고, AI 지식 문서 `14-site-updates.md` 의 "지금 버전"과 1.1.5 항목(에이전트 봇 작업 종류·무료 엔진 하루 20회·사이트 상태 정보)을 추가. 코드 로직 변경 없음
- **주요 파일**: `root-cloudflare/src/components/Footer.jsx`, `ai-service/knowledge/14-site-updates.md`
- **관련 RDMD**: 없음

[▲ 목차로](#목차)

<a id="1d0f7f2"></a>

### 432. 2026-12-23 — `1d0f7f2`

- **hash (short)**: `1d0f7f2`
- **hash (full)**: `1d0f7f22e71d6b8f9ad7953d2c4c53df50210a67`
- **author**: nomura
- **message**: feat(tier): 1티어에 콘고 추가, 1티어 이미지 4장 교체(이바 칸토·노무라·사카키 쇼스케·세라 렌지로)
- **git**: `git show 1d0f7f2`
- **범위**: feat / tier-class · mobile
- **요약**: 공식 티어표 1티어에 콘고를 추가(`1 tier/kongo.jpg`)하고, 1티어 이미지 4장(iba kanto·nomura·sakaki choske·sera renjiro)을 새 파일로 교체. 웹 정본 `tiers.json` 과 모바일 앱 복사본에 같은 항목 반영.
- **주요 파일**: `root-cloudflare/src/data/tiers.json`, `mobile/src/data/tiers.json`, `root-cloudflare/public/tier-media/tier-image/1 tier/`
- **관련 RDMD**: 없음

[▲ 목차로](#목차)
