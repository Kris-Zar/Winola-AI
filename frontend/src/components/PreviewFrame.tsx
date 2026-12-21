import type { ReactNode } from 'react'
import './PreviewFrame.css'

interface PreviewFrameProps {
  title: string
  metaBadge: string
  children: ReactNode
  footer?: ReactNode
}

export function PreviewFrame({
  title,
  metaBadge,
  children,
  footer,
}: PreviewFrameProps) {
  return (
    <section className="preview-frame" aria-label={title}>
      <div className="preview-frame-header">
        <span className="preview-frame-title">{title}</span>
        <span className="pill-neutral">{metaBadge}</span>
      </div>
      <div className="preview-frame-stage">{children}</div>
      {footer ? <div className="preview-frame-footer">{footer}</div> : null}
    </section>
  )
}
