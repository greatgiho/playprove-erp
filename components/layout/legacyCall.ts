/**
 * 레거시 `public/js` 스크립트가 `window`에 붙인 전역 함수를 React에서 호출할 때 사용합니다.
 * Next SSR 단계에서는 `window`가 없어 즉시 반환합니다.
 * @param name 전역 함수 이름 (예: `navigate`, `switchView`)
 */
export function legacyCall(name: string, ...args: unknown[]) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as Record<string, ((...a: unknown[]) => unknown) | undefined>;
  const fn = w[name];
  if (typeof fn === 'function') fn(...args);
}
