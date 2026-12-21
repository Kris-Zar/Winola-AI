import type { ReactNode } from 'react'
import './PageHeading.css'

interface PageHeadingProps {
  eyebrow?: string
  title: ReactNode
  subtitle?: string
  variant?: 'hero' | 'internal'
  actions?: ReactNode
}

export function PageHeading({
  eyebrow,
  title,
  subtitle,
  variant = 'internal',
  actions,
}: PageHeadingProps) {
  return (
    <div className="page-heading">
      <div className="page-heading-copy">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className={variant === 'hero' ? 'hero-title' : 'page-title'}>
          {title}
        </h1>
        {subtitle ? <p className="page-heading-subtitle">{subtitle}</p> : null}
      </div>
      {actions ? <div className="page-heading-actions">{actions}</div> : null}
    </div>
  )
}
