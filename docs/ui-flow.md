# PlayProve ERP — UI·화면 흐름

> PM·개발 공용. **화면/라우팅/권한 로직이 바뀌면 이 문서를 같은 PR에서 갱신**합니다.

**저장소(로컬) 기준 경로:** `/Users/giho/playprove/Dev/playprove-erp`

## 1. 앱 진입 구조 (Next.js App Router + 레거시 렌더)

- **프레임워크:** Next.js 15 App Router.
- **루트 `/`:** `middleware.ts` 및 `app/page.tsx`에서 **`/dashboard`로 리다이렉트**.
- **ERP 쉘:** `app/(erp)/layout.tsx` — `Sidebar` + `Header` + `#pageContent` + 모달/토스트 + `ErpRouterSync` + `LegacyScripts`.
- **화면별 URL:** `app/(erp)/{pageKey}/page.tsx` — 예: `/dashboard`, `/roster`, `/my_iip`. 허용 키 목록은 `lib/erpRoutes.ts`의 `ERP_LEGACY_PAGE_KEYS`.
- **본문 DOM:** 여전히 `public/js/app.js`의 `navigate(pageKey)`가 `#pageContent`에 `innerHTML`로 주입합니다.
- **동기화:** 각 Next 페이지는 `ErpLegacyPage` → `useErpPage(pageKey)`로 마운트 시 `navigate`를 호출합니다. 레거시가 `navigate`만 호출할 때는 `window.__ERP_ROUTER_PUSH__`로 **주소창을 `/{pageKey}`에 맞춥니다** (`components/ErpRouterSync.tsx`).

```mermaid
flowchart TB
  subgraph next [Next.js]
    MW[middleware.ts]
    R["/dashboard … 라우트"]
    Lay["app/(erp)/layout.tsx"]
    P["…/page.tsx + ErpLegacyPage"]
    Sync[ErpRouterSync]
    Side[Sidebar Link]
  end
  MW --> R
  R --> Lay
  Lay --> Side
  Lay --> Sync
  R --> P
  P --> Nav[navigate pageKey]
  Sync --> RP[router.push]
  Nav --> DOM["#pageContent innerHTML"]
  Side --> RP
  RP --> R
```

---

## 2. 라우팅 규칙

| 계층 | 역할 |
|------|------|
| **Next `Link`** | 사이드바에서 화면 이동. `prefetch={false}`로 레거시와 충돌 완화. |
| **`navigate(pageKey)`** | 제목·active 클래스·`renderPage`·`afterRender`·필요 시 `router.push`. |
| **`readPageKeyFromUrl()`** (`app.js`) | 직접 URL로 진입 시 첫 세그먼트를 pageKey로 사용. 목록은 `ERP_ROUTE_PAGE_KEYS` (**`lib/erpRoutes.ts`와 동기 유지**). |
| **`window.__ERP_USE_NEXT_LINKS__`** | `true`이면 사이드바 `.nav-item`에 레거시 클릭 리스너를 붙이지 않음(Next `Link`와 중복 방지). |

---

## 3. 페이지 키 ↔ URL

| URL 경로 | pageKey | 화면(요약) |
|----------|---------|------------|
| `/dashboard` | `dashboard` | 팀 대시보드 |
| `/roster` | `roster` | 선수단 |
| `/attendance` | `attendance` | 출결 |
| `/injury` | `injury` | 부상·컨디션 |
| `/dues` | `dues` | 회비 (Admin) |
| `/depthchart` | `depthchart` | 뎁스 차트 |
| `/performance` … `/growth` | 동일 | 코칭 v3 |
| `/mypage`, `/my_iip`, `/myfeed`, `/notices` | 동일 | MY SPACE |

---

## 4. 뷰 모드 (Admin / Coach / Player)

상단/사이드의 뷰 전환은 `switchView` → `_currentView` 갱신 → 배지·메뉴 표시 → (Player면) `navigate('mypage')`로 URL도 `/mypage`로 맞춤.

```mermaid
flowchart TD
  A[사용자가 Admin/Coach/Player 클릭] --> B[switchView]
  B --> C[_currentView 저장]
  C --> D[뷰 배지·사이드바 가시성 갱신]
  D --> E{뷰가 Player?}
  E -->|예| F[navigate mypage]
  E -->|아니오| G[현재 페이지 유지]
  F --> H[canAccess / guardPage]
  G --> H
```

- **권한 테이블:** `public/js/viewcontrol.js`의 `PAGE_ACCESS`.
- **차단 시:** `guardPage` HTML.

---

## 5. 데이터 로딩

- `bootstrapApp` → `loadAll()` → 전역 `State`.
- 실패 시 토스트 + 한국어 콘솔 (`data.js`, `app.js`).

---

## 6. Flowchart First

정산·권한·상태 전이 등 복잡한 신규 로직은 **Mermaid 초안 → PM 합의 → 구현** 순서를 권장합니다.

---

## 변경 이력

| 날짜 | 내용 |
|------|------|
| 2026-04-22 | Next 쉘 + Sidebar/Header 분리, 초안 |
| 2026-04-22 | `growth` `PAGE_ACCESS` 반영 |
| 2026-04-22 | **App Router 경로별 `page.tsx` + `Link`/`useRouter` 브릿지**, 문서 전면 갱신 |
| 2026-04-22 | 로컬 저장소 경로 `playprove-erp` 반영 (README·본 문서 상단) |
