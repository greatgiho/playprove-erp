'use client';

import { useErpPage } from '@/hooks/useErpPage';
import type { ErpLegacyPageKey } from '@/lib/erpRoutes';

/**
 * 본문은 여전히 레거시가 innerHTML로 채웁니다. 이 컴포넌트는 URL ↔ 화면만 동기화합니다.
 */
export function ErpLegacyPage({ pageKey }: { pageKey: ErpLegacyPageKey }) {
  useErpPage(pageKey);
  return null;
}
