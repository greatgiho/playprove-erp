# PlayProve Team ERP — Coaching Hub v3

## 프로젝트 개요
아마추어 미식축구팀 **서울 드래곤즈** 전용 팀 운영 ERP 웹앱.  
선수단 관리, 출결/부상/회비, 역량 평가, IIP(개인 훈련 처방), AI 전술 어시스턴트, 게이미피케이션까지 통합된 올인원 코칭 허브.

**로컬 저장소 경로:** `/Users/giho/playprove/Dev/playprove-erp` (Cursor·터미널에서 `cd` 할 때 이 경로를 사용합니다.)

**진입점 (Next.js):** `npm run dev` → `/` → 자동으로 **`/dashboard`** (`middleware` + `app/page.tsx`)  
**화면 URL:** `/roster`, `/attendance`, … (`app/(erp)/{화면}/page.tsx` — 목록은 `lib/erpRoutes.ts`)  
**진입점 (정적 HTML):** `index_v2.html` (로컬 서버 또는 `public/` 경로 기준)

**PM·개발 공용 문서:** [UI·화면 흐름](docs/ui-flow.md) · [DB·API 스키마](docs/db-schema.md)

---

## ✅ 현재 완성 기능 (v3)

### MANAGEMENT 모듈 (Admin / Coach 전용)
| 페이지 | 경로 | 설명 |
|--------|------|------|
| 팀 대시보드 | `/dashboard` | KPI 카드, 출결 도넛 차트, 유닛 분포 바 차트, 부상자 리스트, 다가오는 일정 |
| 선수단 관리 | `/roster` | 12명 로스터 테이블, 유닛/상태 필터, 선수 추가/수정/상세 모달 |
| 출결 관리 | `/attendance` | 이벤트별 출석 체크(참석/불참/미정), 사유 입력, 일정 추가 |
| 부상·컨디션 | `/injury` | 활성 부상 리스트, 통증 강도 시각화, 회복 완료, 리포트 입력 |
| 회비 관리 | `/dues` | 월별×선수 매트릭스, 납부 토글, 납부율 프로그레스 바 (Admin 전용) |
| 뎁스 차트 | `/depthchart` | O/D/ST 탭, 포지션별 1~3선, 금/은/동 뱃지 |

### COACHING 모듈 (Admin / Coach 전용) — **v3 신규**
| 페이지 | 경로 | 설명 |
|--------|------|------|
| 역량 평가 | `/performance` | 5대 역량(신체/스킬/전술/출석/멘탈) 1-10점 입력, 레이더 차트, 동기도 점수(스킬40%+출석60%), 코치 코멘트 키워드 자동 추출, 팀 비교 차트 |
| Roster 시뮬레이터 | `/simulator` | 유닛별 전력 점수(O/D/ST 100점 척도), 선수 제외 시뮬레이션, 전력 손실 TOP5, 위험도 분류 |
| 훈련 즉시평가 | `/rapidcheck` | Post-Practice Rapid Check UI (1-5 스타 + 노력도 태그 + 집중 영역 칩), 요약 바 차트 |
| IIP 관리 | `/iip_coach` | 드릴 라이브러리(10개), 선수별 과제 배정, 완료율/XP 트래킹, 코치 대시보드 |
| AI 전술 어시스턴트 | `/ai_tactical` | 룰 기반 AI 응답(훈련 프로그램 자동 생성, 전술 제안, 약점 분석, 부상 현황), 오늘의 훈련 카드 |
| 성장 속도 분석 | `/growth` | Growth Velocity 지수(IIP완료율×40 + 출석트렌드×40 + 컨디션상승률×20), 팀 랭킹, 성장지수 바 차트 |

### MY SPACE 모듈 (선수 포함 전체)
| 페이지 | 경로 | 설명 |
|--------|------|------|
| 내 페이지 | `/mypage` | 4개 탭: 개인 대시보드 / 등급&리더보드 / 성장 분석 / 알림 설정 |
| 나의 훈련 과제 | `/my_iip` | IIP 배정 과제 목록, XP 진행바, 완료 보고, 드릴 상세 |
| My Feed | `/myfeed` | 포지션 그룹 필터링 공지 피드, 핀/탭(전체/중요/경기/훈련/장비) |
| 공지사항 | `/notices` | 팀 전체 공지, 핀 고정, 카테고리 필터 |

---

## 🏗️ 뷰 기반 접근 제어
| 뷰 | 접근 가능 페이지 | 설명 |
|----|-----------------|------|
| **Admin** | 전체 | 회비 관리 포함 전체 접근 |
| **Coach** | Management + Coaching + MY SPACE | 회비 제외 |
| **Player** | MY SPACE (`/mypage`, `/my_iip`, `/myfeed`, `/notices`, `/depthchart`) | 개인 데이터만 |

---

## 📊 데이터 아키텍처

### 테이블 목록 (13개)
| 테이블 | 레코드 수 | 용도 |
|--------|-----------|------|
| `players` | 12명 | 선수 기본 정보 |
| `events` | ~ | 일정 (훈련/경기/미팅) |
| `attendance` | ~ | 출결 기록 |
| `injury_reports` | ~ | 부상 리포트 |
| `monthly_dues` | ~ | 월별 회비 |
| `notices` | ~ | 공지사항 |
| `notifications` | 4건 | 개인 알림 |
| `condition_logs` | ~ | 컨디션 로그 |
| `player_grades` | 12건 | 선수 등급 (Rookie→Captain) |
| `performance_scores` | 12건 | 역량 평가 (5대 지표) |
| `drill_library` | 10건 | 드릴 라이브러리 |
| `iip_assignments` | 8건 | IIP 과제 배정 |
| `practice_checkins` | ~ | 즉시평가 체크인 |

### 게이미피케이션 등급 시스템
```
Rookie (0-99pt) → Regular (100-249pt) → Veteran (250-499pt) → Captain (500+pt)
포인트: 출석×10 + 연속출석 보너스 + 회비납부×5 + 컨디션기록×3
```

### 동기도 점수 (선수 공개용)
```
Motivational Score = 스킬(40%) + 출석노력(60%)  최대 10점
```

### 성장 속도 (Growth Velocity)
```
GV = IIP완료율(40%) + 최근출석트렌드(40%) + 컨디션상승률(20%)  0~100점
```

---

## 📁 파일 구조
```
app/(erp)/               ← ERP 레이아웃 + 화면별 page.tsx (/dashboard, /roster, …)
app/page.tsx             ← / → /dashboard 리다이렉트
middleware.ts            ← 허용되지 않은 경로 → /dashboard, /tables·/css 등 통과
components/              ← Sidebar·Header, ErpRouterSync, LegacyScripts 등
lib/erpRoutes.ts         ← 화면 키·정적 경로(미들웨어와 동기)
public/css/              ← 기본 디자인 + v3 스타일
public/js/               ← 레거시 navigate + 화면별 렌더
docs/                    ← ui-flow.md, db-schema.md (규칙상 변경 시 동기화)
index_v2.html            ← 정적 실행용 (선택)
package.json             ← next dev / build
```

---

## 🚀 다음 개발 권장사항
1. **실제 인증** — Supabase Auth (카카오 로그인), JWT/세션 기반 역할 분리
2. **Row Level Security** — DB 레벨 선수 개인 데이터 격리
3. **푸시 알림** — Service Worker + Web Push API로 실제 모바일 푸시
4. **AI API 연동** — OpenAI/Claude API 연결 (현재는 룰 기반 시뮬레이션)
5. **시즌 비교** — 복수 평가 라운드(Eval Round) 간 성장 추이 차트
6. **드릴 영상** — video_url 필드 활용한 인앱 드릴 영상 뷰어
7. **팀 채팅/공지 푸시** — 실시간 알림 (Supabase Realtime)

---

## 🛠️ 기술 스택
- **앱 쉘**: Next.js 15 · React 19 (레거시 SPA는 `public/js`에서 주입)
- **Frontend**: HTML5 · CSS3 · Vanilla JavaScript (ES6+)
- **차트**: Chart.js (레이더, 도넛, 바, 라인)
- **아이콘**: Font Awesome 6.4.0
- **폰트**: Google Fonts (Inter · Bebas Neue)
- **데이터**: PlayProve RESTful Table API
- **브랜드 색상**: Maroon `#7B1818`
