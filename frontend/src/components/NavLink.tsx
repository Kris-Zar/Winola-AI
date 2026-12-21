import type { MouseEvent, ReactNode } from 'react'
import { withBasePath } from '../data/routes'

interface NavLinkProps {
  to: string
  className?: string
  ariaCurrent?: 'page' | undefined
  ariaLabel?: string
  onNavigate: (path: string) => void
  children: ReactNode
}

export function NavLink({
  to,
  className,
  ariaCurrent,
  ariaLabel,
  onNavigate,
  children,
}: NavLinkProps) {
  const href = withBasePath(to)

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    onNavigate(to)
  }

  return (
    <a
      href={href}
      className={className}
      aria-current={ariaCurrent}
      aria-label={ariaLabel}
      onClick={handleClick}
    >
      {children}
    </a>
  )
}
