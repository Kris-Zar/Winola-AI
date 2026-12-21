import { useCallback, useEffect, useState } from 'react'
import {
  resolveRouteFromPathname,
  stripBasePath,
  withBasePath,
  type RouteId,
} from './data/routes'
import { AppShell } from './components/AppShell'
import { DashboardPage } from './pages/DashboardPage'
import { CreateVideoPage } from './pages/CreateVideoPage'
import { CreateBannerPage } from './pages/CreateBannerPage'
import { InsightsPage } from './pages/InsightsPage'
import { LibraryPage } from './pages/LibraryPage'
import { SettingsPage } from './pages/SettingsPage'

function renderPage(routeId: RouteId, onNavigate: (path: string) => void) {
  switch (routeId) {
    case 'dashboard':
      return <DashboardPage onNavigate={onNavigate} />
    case 'create-video':
      return <CreateVideoPage onNavigate={onNavigate} />
    case 'create-banner':
      return <CreateBannerPage onNavigate={onNavigate} />
    case 'insights':
      return <InsightsPage onNavigate={onNavigate} />
    case 'library':
      return <LibraryPage />
    case 'settings':
      return <SettingsPage />
  }
}

export function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname)
  const route = resolveRouteFromPathname(pathname)

  const navigate = useCallback((to: string) => {
    const cleanTarget = stripBasePath(to)
    const fullTarget = withBasePath(cleanTarget)
    const currentClean = stripBasePath(window.location.pathname)

    if (cleanTarget !== currentClean) {
      window.history.pushState(null, '', fullTarget)
    }

    setPathname(fullTarget)
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    function handlePopState() {
      setPathname(window.location.pathname)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.title = route.documentTitle
  }, [route.documentTitle])

  return (
    <AppShell activeTab={route.activeTab} onNavigate={navigate}>
      {renderPage(route.id, navigate)}
    </AppShell>
  )
}

export default App
