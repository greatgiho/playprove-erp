# PlayProve ERP — DB·API 스키마

> PM·개발 공용. **테이블/API 계약이 바뀌면 이 문서를 같은 PR에서 갱신**합니다.

**저장소(로컬) 기준 경로:** `/Users/giho/playprove/Dev/playprove-erp`

## 1. 현재 API 방식 (REST Table)

- **클라이언트:** `public/js/data.js`의 `API` 객체.
- **베이스 URL:** 브라우저와 동일 오리진의 상대 경로 `tables/{테이블명}` (예: `/tables/players?page=1&limit=200`).
- **응답 형식(목록):** JSON에 `data` 배열이 있으면 사용, 없으면 빈 배열.

에러 시 사용자·PM이 이해할 수 있도록 **한국어 메시지**와 콘솔 로그(`[PlayProve API]`)를 남깁니다.

---

## 2. 테이블 목록 (13)

| 테이블 | 용도 |
|--------|------|
| `players` | 선수 기본 정보 |
| `events` | 일정 (훈련/경기/미팅) |
| `attendance` | 출결 |
| `injury_reports` | 부상 리포트 |
| `monthly_dues` | 월별 회비 |
| `notices` | 공지 |
| `notifications` | 개인 알림 |
| `condition_logs` | 컨디션 로그 |
| `player_grades` | 등급 (Rookie→Captain) |
| `performance_scores` | 역량 평가 5대 지표 |
| `drill_library` | 드릴 라이브러리 |
| `iip_assignments` | IIP 과제 배정 |
| `practice_checkins` | 훈련 즉시평가 |

> **주의:** 실제 컬럼·FK·인덱스는 백엔드(PlayProve Table API 또는 향후 Supabase) 스키마를 기준으로 합니다. 이 문서는 **프론트가 호출하는 리소스 이름**을 정리한 것입니다.

---

## 3. CRUD 요약 (`API` 객체)

| 메서드 | HTTP | 경로 |
|--------|------|------|
| `get` | GET | `tables/{table}?page=&limit=` |
| `getOne` | GET | `tables/{table}/{id}` |
| `post` | POST | `tables/{table}` |
| `put` | PUT | `tables/{table}/{id}` |
| `patch` | PATCH | `tables/{table}/{id}` |
| `del` | DELETE | `tables/{table}/{id}` |

---

## 4. 향후: Supabase (`.cursorrules` 정렬)

- **원칙:** Raw SQL 문자열 대신 **Supabase JS 클라이언트** + **TypeScript 생성 타입**으로 이전합니다.
- **인증:** Supabase Auth (예: 카카오) 후 역할(Admin/Coach/Player)을 클레임 또는 프로필 테이블과 동기화.
- **보안:** RLS로 선수별 개인 데이터 격리.

마이그레이션 시 이 문서에 **테이블별 Supabase 리소스명·RLS 정책 요약** 절을 추가합니다.

---

## 5. 프론트 라우팅과 API 경로

- ERP 화면 URL은 **`/{pageKey}`** 형태(`lib/erpRoutes.ts`). 데이터 API는 기존과 같이 **`/tables/{테이블명}`** 상대 경로입니다.
- `middleware.ts`는 `/tables/*`, `/css/*`, `/js/*` 등 **비 ERP 경로는 통과**시키고, 알 수 없는 최상위 세그먼트만 `/dashboard`로 돌립니다.

---

## 변경 이력

| 날짜 | 내용 |
|------|------|
| 2026-04-22 | REST Table API 기준 초안, Supabase 로드맵 정리 |
| 2026-04-22 | `data.js` API 실패 시 한국어 메시지·`[PlayProve API]` 콘솔 로그 정책 반영 |
| 2026-04-22 | Next App Router URL·미들웨어·`/tables` 예외 정리 |
| 2026-04-22 | 로컬 저장소 경로 상단 안내 추가 |
