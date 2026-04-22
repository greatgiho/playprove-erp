'use client';

import { useEffect } from 'react';

/**
 * 기존 바닐라 ERP 스크립트를 **순서 보장**으로 주입합니다.
 * Chart.js CDN → data → … → app 순서가 깨지면 전역 초기화가 실패할 수 있습니다.
 */
const LEGACY_SCRIPTS = [
  'https://cdn.jsdelivr.net/npm/chart.js',
  '/js/data.js',
  '/js/gamification.js',
  '/js/viewcontrol.js',
  '/js/coaching.js',
  '/js/simulator.js',
  '/js/iip.js',
  '/js/mypage.js',
  '/js/notifications.js',
  '/js/app.js',
] as const;

let injectStarted = false;

function injectScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () =>
      reject(
        new Error(
          `스크립트를 불러오지 못했습니다: ${src}. 네트워크와 public 경로를 확인해 주세요.`
        )
      );
    document.body.appendChild(s);
  });
}

export function LegacyScripts() {
  useEffect(() => {
    if (injectStarted) return;
    injectStarted = true;

    (async () => {
      for (const src of LEGACY_SCRIPTS) {
        await injectScript(src);
      }
    })().catch((err) => {
      console.error(
        '[레거시 스크립트]',
        '앱에 필요한 JavaScript 파일 로드에 실패했습니다. 개발자 도구(F12) → 콘솔 탭의 위 메시지를 복사해 주세요.',
        err
      );
    });
  }, []);

  return null;
}
