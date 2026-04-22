'use client';

/**
 * 상단 바(메뉴 버튼·페이지 제목·뷰 배지·날짜·알림).
 * `#pageTitle`, `#notifWrap` 등 id는 레거시 스크립트가 직접 갱신합니다.
 */
import { legacyCall } from './legacyCall';

export function Header() {
  return (
    <header className="topbar">
      <button type="button" className="menu-btn" id="menuBtn">
        <i className="fas fa-bars" />
      </button>
      <div className="topbar-title" id="pageTitle">
        팀 대시보드
      </div>
      <div className="topbar-right">
        <div className="view-mode-badge" id="viewModeBadge">
          <i className="fas fa-shield-alt" /> <span id="viewModeLabel">Admin</span>
        </div>
        <span className="date-badge" id="todayDate" />
        <div className="notif-wrap" id="notifWrap">
          <button type="button" className="notif-btn" id="notifBtn" onClick={() => legacyCall('toggleNotifPanel')}>
            <i className="fas fa-bell" />
            <span className="notif-dot" id="notifDot" style={{ display: 'none' }} />
          </button>
          <div className="notif-panel" id="notifPanel">
            <div className="notif-panel-header">
              <span style={{ fontWeight: 800, fontSize: 14 }}>알림</span>
              <button
                type="button"
                onClick={() => legacyCall('markAllRead')}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 11,
                  color: 'var(--primary)',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                모두 읽음
              </button>
            </div>
            <div className="notif-list" id="notifList">
              <div
                style={{
                  textAlign: 'center',
                  padding: 20,
                  color: 'var(--gray-500)',
                  fontSize: 13,
                }}
              >
                알림 없음
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
