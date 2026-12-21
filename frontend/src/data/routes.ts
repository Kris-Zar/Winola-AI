export type NavTabId = 'dashboard' | 'create' | 'insights' | 'library' | 'settings'

export type RouteId =
  | 'dashboard'
  | 'create-video'
  | 'create-banner'
  | 'insights'
  | 'library'
  | 'settings'

export interface RouteMeta {
  id: RouteId
  path: string
  activeTab: NavTabId
  documentTitle: string
}

const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '')

export function withBasePath(routePath: string): string {
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`
  if (!BASE_PREFIX) return normalized
  return normalized === '/' ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${normalized}`
}

export function stripBasePath(pathname: string): string {
  let path = pathname || '/'
  if (BASE_PREFIX && path.startsWith(BASE_PREFIX)) {
    path = path.slice(BASE_PREFIX.length) || '/'
  }
  return path.replace(/\/+$/, '') || '/'
}

export const ROUTES: Record<RouteId, RouteMeta> = {
  dashboard: {
    id: 'dashboard',
    path: '/dashboard',
    activeTab: 'dashboard',
    documentTitle: 'Dashboard — Winola AI',
  },
  'create-video': {
    id: 'create-video',
    path: '/create',
    activeTab: 'create',
    documentTitle: 'Create Video — Winola AI',
  },
  'create-banner': {
    id: 'create-banner',
    path: '/create/banner',
    activeTab: 'create',
    documentTitle: 'Create Banner — Winola AI',
  },
  insights: {
    id: 'insights',
    path: '/insights',
    activeTab: 'insights',
    documentTitle: 'Insights — Winola AI',
  },
  library: {
    id: 'library',
    path: '/library',
    activeTab: 'library',
    documentTitle: 'Library — Winola AI',
  },
  settings: {
    id: 'settings',
    path: '/settings',
    activeTab: 'settings',
    documentTitle: 'Settings — Winola AI',
  },
}

export function resolveRouteFromPathname(pathname: string): RouteMeta {
  const clean = stripBasePath(pathname)

  switch (clean) {
    case '/':
    case '/dashboard':
      return ROUTES.dashboard
    case '/create':
      return ROUTES['create-video']
    case '/create/banner':
      return ROUTES['create-banner']
    case '/insights':
      return ROUTES.insights
    case '/library':
      return ROUTES.library
    case '/settings':
      return ROUTES.settings
    default:
      return ROUTES.dashboard
  }
}
