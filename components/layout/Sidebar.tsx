'use client';

/**
 * 좌측 고정 사이드바. 메뉴는 Next `Link`로 라우팅하고, 본문은 레거시 `navigate()`가 그립니다.
 * `id`·일부 클래스는 `public/js/app.js`와 맞춰 두었으므로 변경 시 JS도 함께 확인합니다.
 */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { legacyCall } from './legacyCall';

function ErpNavLink({
  pageKey,
  className = '',
  children,
}: {
  pageKey: string;
  className?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const href = `/${pageKey}`;
  const active = pathname === href || pathname === `${href}/`;
  return (
    <Link
      href={href}
      className={`nav-item${active ? ' active' : ''}${className ? ` ${className}` : ''}`}
      data-page={pageKey}
      prefetch={false}
      onClick={() => legacyCall('closeSidebar')}
    >
      {children}
    </Link>
  );
}

export function Sidebar() {
  return (
    <aside className="sidebar" id="sidebar">
      <div className="sidebar-header">
        <div className="logo-wrap">
          <div className="logo-icon">p</div>
          <div className="logo-text">
            <span className="logo-brand">play</span>
            <span className="logo-brand2">prove</span>
            <span className="logo-sub">Coaching Hub v3</span>
          </div>
        </div>
        <button type="button" className="sidebar-close" id="sidebarClose">
          <i className="fas fa-times" />
        </button>
      </div>

      <div className="view-switcher" id="viewSwitcher">
        <button
          type="button"
          className="view-btn active"
          data-view="admin"
          onClick={() => legacyCall('switchView', 'admin')}
        >
          <i className="fas fa-shield-alt" /> Admin
        </button>
        <button
          type="button"
          className="view-btn"
          data-view="coach"
          onClick={() => legacyCall('switchView', 'coach')}
        >
          <i className="fas fa-chalkboard-teacher" /> Coach
        </button>
        <button
          type="button"
          className="view-btn"
          data-view="player"
          onClick={() => legacyCall('switchView', 'player')}
        >
          <i className="fas fa-running" /> Player
        </button>
      </div>

      <div className="sidebar-team">
        <div className="team-badge">🏈</div>
        <div>
          <div className="team-name">서울 드래곤즈</div>
          <div className="team-season">2026 시즌</div>
        </div>
      </div>

      <div className="sidebar-scroll">
        <div className="sidebar-section-label view-admin view-coach">MANAGEMENT</div>
        <nav className="sidebar-nav view-admin view-coach">
          <ErpNavLink pageKey="dashboard">
            <i className="fas fa-th-large" />
            <span>팀 대시보드</span>
          </ErpNavLink>
          <ErpNavLink pageKey="roster">
            <i className="fas fa-users" />
            <span>선수단 관리</span>
          </ErpNavLink>
          <ErpNavLink pageKey="attendance">
            <i className="fas fa-calendar-check" />
            <span>출결 관리</span>
          </ErpNavLink>
          <ErpNavLink pageKey="injury">
            <i className="fas fa-medkit" />
            <span>부상·컨디션</span>
          </ErpNavLink>
          <ErpNavLink pageKey="dues" className="view-admin">
            <i className="fas fa-won-sign" />
            <span>회비 관리</span>
            <span className="nav-tag-admin">ADMIN</span>
          </ErpNavLink>
          <ErpNavLink pageKey="depthchart">
            <i className="fas fa-sitemap" />
            <span>뎁스 차트</span>
          </ErpNavLink>
        </nav>

        <div
          className="sidebar-section-label view-admin view-coach"
          style={{ marginTop: 10, borderTop: '1px solid rgba(255,255,255,.1)', paddingTop: 12 }}
        >
          COACHING
        </div>
        <nav className="sidebar-nav view-admin view-coach">
          <ErpNavLink pageKey="performance">
            <i className="fas fa-star" />
            <span>역량 평가</span>
            <span className="nav-badge-new">v3</span>
          </ErpNavLink>
          <ErpNavLink pageKey="simulator">
            <i className="fas fa-dice-d20" />
            <span>Roster 시뮬레이터</span>
            <span className="nav-badge-new">v3</span>
          </ErpNavLink>
          <ErpNavLink pageKey="rapidcheck">
            <i className="fas fa-bolt" />
            <span>훈련 즉시평가</span>
            <span className="nav-badge-new">v3</span>
          </ErpNavLink>
          <ErpNavLink pageKey="iip_coach">
            <i className="fas fa-dumbbell" />
            <span>IIP 관리</span>
            <span className="nav-badge-new">v3</span>
          </ErpNavLink>
          <ErpNavLink pageKey="ai_tactical">
            <i className="fas fa-robot" />
            <span>AI 전술 어시스턴트</span>
            <span className="nav-badge-new">v3</span>
          </ErpNavLink>
          <ErpNavLink pageKey="growth">
            <i className="fas fa-chart-line" />
            <span>성장 속도 분석</span>
            <span className="nav-badge-new">v3</span>
          </ErpNavLink>
        </nav>

        <div
          className="sidebar-section-label"
          style={{ marginTop: 10, borderTop: '1px solid rgba(255,255,255,.1)', paddingTop: 12 }}
        >
          MY SPACE
        </div>
        <nav className="sidebar-nav">
          <ErpNavLink pageKey="mypage">
            <i className="fas fa-user-circle" />
            <span>내 페이지</span>
          </ErpNavLink>
          <ErpNavLink pageKey="my_iip" className="view-player">
            <i className="fas fa-tasks" />
            <span>나의 훈련 과제</span>
            <span className="nav-badge-new">v3</span>
          </ErpNavLink>
          <ErpNavLink pageKey="myfeed">
            <i className="fas fa-rss" />
            <span>My Feed</span>
          </ErpNavLink>
          <ErpNavLink pageKey="notices">
            <i className="fas fa-bullhorn" />
            <span>공지사항</span>
          </ErpNavLink>
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="player-switcher">
          <div
            style={{
              fontSize: 10,
              color: 'rgba(255,255,255,.4)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              marginBottom: 6,
            }}
          >
            현재 접속 (데모)
          </div>
          <select
            id="currentPlayerSelect"
            onChange={(e) => legacyCall('switchCurrentPlayer', e.target.value)}
            style={{
              width: '100%',
              padding: '7px 10px',
              borderRadius: 6,
              background: 'rgba(255,255,255,.12)',
              border: '1px solid rgba(255,255,255,.2)',
              color: '#fff',
              fontSize: 12,
              cursor: 'pointer',
              outline: 'none',
            }}
          />
        </div>
        <Link
          href="/mypage"
          className="user-info"
          id="sidebarUserInfo"
          style={{ marginTop: 10, cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}
          prefetch={false}
          onClick={() => legacyCall('closeSidebar')}
        >
          <div className="user-avatar" id="sidebarAvatar">
            ?
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="user-name" id="sidebarName">
              로딩 중...
            </div>
            <div className="user-role" id="sidebarRole" />
          </div>
          <i
            className="fas fa-chevron-right"
            style={{ color: 'rgba(255,255,255,.3)', fontSize: 11, flexShrink: 0 }}
          />
        </Link>
      </div>
    </aside>
  );
}
