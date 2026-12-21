import type { ReactNode } from 'react'
import { Bell, ChevronDown } from 'lucide-react'
import type { NavTabId } from '../data/routes'
import { ASSETS } from '../data/assets'
import { WORKSPACE_PROFILE } from '../data/fixtures'
import { NAV_ITEMS } from '../data/navItems'
import { NavLink } from './NavLink'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import './AppShell.css'

interface AppShellProps {
  activeTab: NavTabId
  onNavigate: (path: string) => void
  children: ReactNode
}

export function AppShell({ activeTab, onNavigate, children }: AppShellProps) {
  return (
    <div className="app-shell">
      <Sidebar activeTab={activeTab} onNavigate={onNavigate} />

      <div className="workspace-column">
        <div className="mobile-chrome">
          <header className="mobile-header-row" aria-label="Mobile studio header">
            <NavLink
              to="/dashboard"
              ariaLabel="Winola AI Dashboard"
              onNavigate={onNavigate}
            >
              <img
                src={ASSETS.winolaLogo}
                alt="Winola AI"
                className="mobile-logo"
              />
            </NavLink>
            <div className="mobile-utilities">
              <span className="topbar-bell" aria-label="Notifications">
                <Bell size={18} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span className="topbar-avatar-group">
                <span className="topbar-avatar">
                  {WORKSPACE_PROFILE.avatarInitial}
                </span>
                <ChevronDown
                  size={13}
                  strokeWidth={1.6}
                  className="topbar-chevron"
                  aria-hidden="true"
                />
              </span>
            </div>
          </header>

          <nav className="mobile-nav-strip" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = item.id === activeTab
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={`mobile-nav-item${isActive ? ' is-active' : ''}`}
                  ariaCurrent={isActive ? 'page' : undefined}
                  onNavigate={onNavigate}
                >
                  <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span className="mobile-nav-label">{item.label}</span>
                </NavLink>
              )
            })}
          </nav>
        </div>

        <Topbar />

        <main className="workspace-main">{children}</main>
      </div>
    </div>
  )
}
