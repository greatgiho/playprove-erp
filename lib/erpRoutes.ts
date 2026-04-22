/**
 * 레거시 `navigate(pageKey)`의 pageKey와 Next 경로 `/{pageKey}`를 1:1로 맞춥니다.
 * 키를 추가·삭제할 때는 `middleware.ts`·`docs/ui-flow.md`도 함께 갱신합니다.
 */
export const ERP_LEGACY_PAGE_KEYS = [
  'dashboard',
  'roster',
  'attendance',
  'injury',
  'dues',
  'depthchart',
  'mypage',
  'myfeed',
  'notices',
  'performance',
  'simulator',
  'rapidcheck',
  'iip_coach',
  'my_iip',
  'ai_tactical',
  'growth',
] as const;

export type ErpLegacyPageKey = (typeof ERP_LEGACY_PAGE_KEYS)[number];

export function isErpLegacyPageKey(segment: string): segment is ErpLegacyPageKey {
  return (ERP_LEGACY_PAGE_KEYS as readonly string[]).includes(segment);
}

/** 정적 파일 등 라우팅에서 제외할 경로 첫 세그먼트 */
/** 미들웨어에서 ERP 화면으로 오인하지 않을 경로 (정적·API 등) */
export const ERP_STATIC_PATH_PREFIXES = [
  '_next',
  'css',
  'js',
  'favicon.ico',
  'api',
  'tables',
] as const;
