import { BarChart2, Folder, Home, Settings, Sparkles } from 'lucide-react'
import type { NavTabId } from './routes'

export interface NavItemConfig {
  id: NavTabId
  label: string
  path: string
  icon: typeof Home
}

export const NAV_ITEMS: readonly NavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: Home },
  { id: 'create', label: 'Create', path: '/create', icon: Sparkles },
  { id: 'insights', label: 'Insights', path: '/insights', icon: BarChart2 },
  { id: 'library', label: 'Library', path: '/library', icon: Folder },
  { id: 'settings', label: 'Settings', path: '/settings', icon: Settings },
]
