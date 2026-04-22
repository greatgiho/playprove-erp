export {};

declare global {
  interface Window {
    /** Next 사이드바에서 `Link` 사용 시 레거시 nav 리스너를 붙이지 않음 (`public/js/app.js`) */
    __ERP_USE_NEXT_LINKS__?: boolean;
    /** `ErpRouterSync`가 주입하는 `router.push` 래퍼 */
    __ERP_ROUTER_PUSH__?: (path: string) => void;
  }
}
