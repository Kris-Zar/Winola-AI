import { Bell, ChevronDown } from 'lucide-react'
import { WORKSPACE_PROFILE } from '../data/fixtures'

export function Topbar() {
  return (
    <header className="desktop-topbar" aria-label="Workspace utilities">
      <div className="topbar-bell" aria-label="Notifications">
        <Bell size={19} strokeWidth={1.6} aria-hidden="true" />
      </div>
      <div className="topbar-avatar-group" aria-label={WORKSPACE_PROFILE.userName}>
        <span className="topbar-avatar">{WORKSPACE_PROFILE.avatarInitial}</span>
        <ChevronDown
          size={14}
          strokeWidth={1.6}
          className="topbar-chevron"
          aria-hidden="true"
        />
      </div>
    </header>
  )
}
