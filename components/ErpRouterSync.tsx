'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/**
 * 레거시 `navigate(page)`가 브라우저 주소창과 히스토리를 따라가도록 `router.push`를 전역에 연결합니다.
 */
export function ErpRouterSync() {
  const router = useRouter();

  useEffect(() => {
    window.__ERP_ROUTER_PUSH__ = (path: string) => {
      router.push(path);
    };
    return () => {
      delete window.__ERP_ROUTER_PUSH__;
    };
  }, [router]);

  return null;
}
