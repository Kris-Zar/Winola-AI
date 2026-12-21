import type { MetricItem } from '../data/fixtures'
import './MetricStrip.css'

interface MetricStripProps {
  metrics: readonly MetricItem[]
  ariaLabel?: string
}

export function MetricStrip({
  metrics,
  ariaLabel = 'Campaign performance metrics',
}: MetricStripProps) {
  return (
    <section className="metric-strip" aria-label={ariaLabel}>
      {metrics.map((item) => (
        <div key={item.id} className="metric-cell">
          <span className="metric-label">{item.label}</span>
          <div className="metric-value-row">
            <span className="metric-value tabular-nums">{item.value}</span>
            <span className="pill-positive">{item.delta}</span>
          </div>
        </div>
      ))}
    </section>
  )
}
