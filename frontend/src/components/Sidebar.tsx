import { ArrowRight, Sparkles } from 'lucide-react'
import type { NavTabId } from '../data/routes'
import { ASSETS } from '../data/assets'
import { NAV_ITEMS } from '../data/navItems'
import { NavLink } from './NavLink'

interface SidebarProps {
  activeTab: NavTabId
  onNavigate: (path: string) => void
}

export function Sidebar({ activeTab, onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar-rail" aria-label="Primary navigation">
      <div>
        <div className="sidebar-brand">
          <NavLink
            to="/dashboard"
            ariaLabel="Winola AI Dashboard"
            onNavigate={onNavigate}
          >
            <img
              src={ASSETS.winolaLogo}
              alt="Winola AI"
              className="sidebar-logo"
            />
          </NavLink>
        </div>

        <nav className="sidebar-nav" aria-label="Studio sections">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = item.id === activeTab
            return (
              <NavLink
                key={item.id}
                to={item.path}
                className={`sidebar-nav-item${isActive ? ' is-active' : ''}`}
                ariaCurrent={isActive ? 'page' : undefined}
                onNavigate={onNavigate}
              >
                <Icon
                  size={18}
                  strokeWidth={1.6}
                  className="sidebar-nav-icon"
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>
      </div>

      <div className="sidebar-footer">
        <NavLink
          to="/settings"
          className="upgrade-card"
          ariaLabel="View plan and workspace settings"
          onNavigate={onNavigate}
        >
          <div className="upgrade-card-header">
            <span className="upgrade-card-title">
              <Sparkles
                size={14}
                strokeWidth={1.6}
                className="upgrade-card-sparkle"
                aria-hidden="true"
              />
              <span>Upgrade Plan</span>
            </span>
            <ArrowRight
              size={14}
              strokeWidth={1.6}
              className="upgrade-card-arrow"
              aria-hidden="true"
            />
          </div>
          <p className="upgrade-card-copy">
            Get more generations and higher quality outputs.
          </p>
        </NavLink>
      </div>
    </aside>
  )
}
