import { ArrowRight, Sparkles, TrendingUp } from 'lucide-react'
import { NavLink } from './NavLink'
import './InsightPanel.css'

interface InsightPanelProps {
  variant?: 'compact' | 'editorial'
  eyebrow?: string
  title: string
  body: string
  nextStepLabel: string
  nextStepText: string
  ctaLabel?: string
  nextStepTo?: string
  onNavigate?: (path: string) => void
}

export function InsightPanel({
  variant = 'compact',
  eyebrow,
  title,
  body,
  nextStepLabel,
  nextStepText,
  ctaLabel,
  nextStepTo,
  onNavigate,
}: InsightPanelProps) {
  if (variant === 'editorial') {
    return (
      <section className="insight-panel-editorial" aria-label={title}>
        <div>
          <p className="eyebrow insight-editorial-eyebrow">
            <Sparkles size={13} strokeWidth={1.6} aria-hidden="true" />
            <span>{eyebrow ?? title}</span>
          </p>
          <h2 className="insight-editorial-headline">{title}</h2>
          <p className="insight-editorial-detail">{body}</p>
        </div>

        <div className="insight-editorial-footer">
          <div className="insight-editorial-next">
            <span className="insight-trend-badge" aria-hidden="true">
              <TrendingUp size={16} strokeWidth={1.6} />
            </span>
            <div>
              <p className="insight-editorial-next-label">{nextStepLabel}</p>
              <p className="insight-editorial-next-text">{nextStepText}</p>
            </div>
          </div>

          {ctaLabel && nextStepTo && onNavigate ? (
            <NavLink
              to={nextStepTo}
              className="btn-outline-quiet"
              onNavigate={onNavigate}
            >
              <span>{ctaLabel}</span>
              <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </NavLink>
          ) : ctaLabel ? (
            <span className="btn-outline-quiet">
              <span>{ctaLabel}</span>
              <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </span>
          ) : null}
        </div>
      </section>
    )
  }

  return (
    <section className="insight-panel-compact" aria-label={title}>
      <div className="insight-left">
        <Sparkles
          size={18}
          strokeWidth={1.6}
          className="insight-sparkle-icon"
          aria-hidden="true"
        />
        <div>
          <h2 className="insight-compact-title">{title}</h2>
          <p className="insight-compact-body">{body}</p>
        </div>
      </div>

      <div className="insight-right">
        <div>
          <p className="insight-next-label">{nextStepLabel}</p>
          <p className="insight-next-copy">{nextStepText}</p>
        </div>
        {nextStepTo && onNavigate ? (
          <NavLink
            to={nextStepTo}
            className="insight-arrow-box"
            ariaLabel="Go to Create Ad"
            onNavigate={onNavigate}
          >
            <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </NavLink>
        ) : (
          <span className="insight-arrow-box" aria-hidden="true">
            <ArrowRight size={15} strokeWidth={1.6} />
          </span>
        )}
      </div>
    </section>
  )
}
