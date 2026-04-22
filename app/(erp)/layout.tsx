'use client';

import { useLayoutEffect } from 'react';
import { ErpRouterSync } from '@/components/ErpRouterSync';
import { Header } from '@/components/layout/Header';
import { LegacyScripts } from '@/components/LegacyScripts';
import { Sidebar } from '@/components/layout/Sidebar';

/**
 * ERP 공통 쉘 + 레거시 스크립트.
 * `__ERP_USE_NEXT_LINKS__`가 true이면 app.js가 사이드바 nav 클릭을 가로채지 않습니다(Next Link 사용).
 */
export default function ErpLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  useLayoutEffect(() => {
    (window as Window & { __ERP_USE_NEXT_LINKS__?: boolean }).__ERP_USE_NEXT_LINKS__ = true;
  }, []);

  return (
    <>
      <Sidebar />

      <div className="overlay" id="overlay" />

      <div className="main-wrap" id="mainWrap">
        <Header />
        <main className="page-content" id="pageContent" />
      </div>

      <div className="modal-backdrop" id="modalBackdrop">
        <div className="modal-box" id="modalBox">
          <div className="modal-header">
            <h3 className="modal-title" id="modalTitle" />
            <button type="button" className="modal-close" id="modalClose">
              <i className="fas fa-times" />
            </button>
          </div>
          <div className="modal-body" id="modalBody" />
        </div>
      </div>

      <div className="toast" id="toast" />

      <ErpRouterSync />
      <LegacyScripts />
      {children}
    </>
  );
}
