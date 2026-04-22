'use client';

import { useEffect } from 'react';
import type { ErpLegacyPageKey } from '@/lib/erpRoutes';

/**
 * Next URL이 바뀔 때마다 레거시 `navigate(pageKey)`를 호출해 `#pageContent`를 갱신합니다.
 * 스크립트 로드가 늦을 수 있어 짧은 폴링 후 타임아웃 시 한국어 콘솔 에러를 남깁니다.
 */
export function useErpPage(pageKey: ErpLegacyPageKey) {
  useEffect(() => {
    let cancelled = false;
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const attempt = () => {
      if (cancelled) return;
      const navigateFn = (window as unknown as { navigate?: (p: string) => void }).navigate;
      if (typeof navigateFn === 'function') {
        navigateFn(pageKey);
        if (intervalId) clearInterval(intervalId);
        intervalId = undefined;
      }
    };

    attempt();
    intervalId = setInterval(attempt, 50);

    const timeoutId = setTimeout(() => {
      if (intervalId) clearInterval(intervalId);
      intervalId = undefined;
      if (cancelled) return;
      const navigateFn = (window as unknown as { navigate?: (p: string) => void }).navigate;
      if (typeof navigateFn !== 'function') {
        console.error(
          '[라우터]',
          `레거시 navigate()를 ${pageKey} 화면에 연결하지 못했습니다. public/js 로드·콘솔 오류를 확인한 뒤 새로고침 해 주세요.`
        );
      }
    }, 15000);

    return () => {
      cancelled = true;
      if (intervalId) clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [pageKey]);
}
