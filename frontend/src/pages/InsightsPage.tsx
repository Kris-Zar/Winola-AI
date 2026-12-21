import { Calendar } from 'lucide-react'
import { ASSETS } from '../data/assets'
import {
  CREATIVE_PROJECTS,
  INSIGHTS_DATA,
  SHARED_METRICS,
} from '../data/fixtures'
import { PageHeading } from '../components/PageHeading'
import { MetricStrip } from '../components/MetricStrip'
import { InsightPanel } from '../components/InsightPanel'
import './InsightsPage.css'

const Y_MIN = 4
const Y_MAX = 10
const PLOT_TOP = 18
const PLOT_BOTTOM = 178
const PLOT_LEFT = 54
const PLOT_RIGHT = 594
const GRID_TICKS = [10, 8, 6, 4]

function getX(index: number, count: number): number {
  if (count <= 1) return PLOT_LEFT
  return PLOT_LEFT + (index / (count - 1)) * (PLOT_RIGHT - PLOT_LEFT)
}

function getY(value: number): number {
  return (
    PLOT_BOTTOM - ((value - Y_MIN) / (Y_MAX - Y_MIN)) * (PLOT_BOTTOM - PLOT_TOP)
  )
}

interface InsightsPageProps {
  onNavigate: (path: string) => void
}

export function InsightsPage({ onNavigate }: InsightsPageProps) {
  const points = INSIGHTS_DATA.trendPoints
  const videoPolyline = points
    .map((pt, i) => `${getX(i, points.length).toFixed(1)},${getY(pt.videoRate).toFixed(1)}`)
    .join(' ')
  const imagePolyline = points
    .map((pt, i) => `${getX(i, points.length).toFixed(1)},${getY(pt.imageRate).toFixed(1)}`)
    .join(' ')

  const topCreatives = INSIGHTS_DATA.topCreativeIds
    .map((id) => CREATIVE_PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <div className="insights-page">
      <PageHeading
        eyebrow={INSIGHTS_DATA.eyebrow}
        title={INSIGHTS_DATA.title}
        actions={
          <div className="insights-toolbar-pills">
            <span className="pill-neutral">{INSIGHTS_DATA.sampleLabel}</span>
            <span className="pill-neutral">
              <Calendar size={12} strokeWidth={1.6} aria-hidden="true" />
              <span>{INSIGHTS_DATA.windowLabel}</span>
            </span>
            <div className="insights-platform-group" aria-label="Platform scope">
              {INSIGHTS_DATA.platforms.map((platform, idx) => (
                <span
                  key={platform}
                  className={`insights-platform-tab${
                    idx === 0 ? ' is-active' : ''
                  }`}
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        }
      />

      <div className="insights-metrics-wrap">
        <MetricStrip
          metrics={SHARED_METRICS}
          ariaLabel="Sample 30-day campaign totals"
        />
      </div>

      <div className="insights-main-grid">
        <section className="insights-chart-card" aria-label="Engagement trend chart">
          <div className="insights-chart-header">
            <div>
              <h2 className="insights-chart-title">
                {INSIGHTS_DATA.chartTitle}
              </h2>
              <p className="insights-chart-subtitle">
                {INSIGHTS_DATA.chartSubtitle}
              </p>
            </div>

            <div className="insights-legend">
              <span className="insights-legend-item">
                <span
                  className="insights-legend-swatch"
                  style={{ backgroundColor: '#9A4526' }}
                  aria-hidden="true"
                />
                <span>Video ads · {INSIGHTS_DATA.videoAvg}</span>
              </span>
              <span className="insights-legend-item">
                <span
                  className="insights-legend-swatch"
                  style={{ backgroundColor: '#46532F' }}
                  aria-hidden="true"
                />
                <span>Image banners · {INSIGHTS_DATA.imageAvg}</span>
              </span>
            </div>
          </div>

          <svg
            viewBox="0 0 620 212"
            className="insights-svg"
            role="img"
            aria-labelledby="insights-svg-title insights-svg-desc"
          >
            <title id="insights-svg-title">
              30-day engagement rate trend comparing video ads and image banners
            </title>
            <desc id="insights-svg-desc">
              Video ads trend from 6.9% to 8.1% with a 7.6% average, while image
              banners trend from 5.7% to 6.3% with a 6.0% average across equal
              impressions, yielding a 6.8% blended rate.
            </desc>

            {GRID_TICKS.map((tick) => {
              const y = getY(tick)
              return (
                <g key={tick}>
                  <line
                    x1={PLOT_LEFT}
                    y1={y}
                    x2={PLOT_RIGHT}
                    y2={y}
                    stroke="#DED3C7"
                    strokeWidth="1"
                  />
                  <text
                    x={PLOT_LEFT - 10}
                    y={y + 4}
                    textAnchor="end"
                    fill="#62574D"
                    fontSize="11.5"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {tick}%
                  </text>
                </g>
              )
            })}

            <polyline
              fill="none"
              stroke="#46532F"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={imagePolyline}
            />
            <polyline
              fill="none"
              stroke="#9A4526"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={videoPolyline}
            />

            {points.map((pt, i) => {
              const x = getX(i, points.length)
              return (
                <g key={pt.date}>
                  <circle
                    cx={x}
                    cy={getY(pt.imageRate)}
                    r="4"
                    fill="#46532F"
                    stroke="#F3ECE3"
                    strokeWidth="2"
                  />
                  <circle
                    cx={x}
                    cy={getY(pt.videoRate)}
                    r="4.2"
                    fill="#9A4526"
                    stroke="#F3ECE3"
                    strokeWidth="2"
                  />
                  <text
                    x={x}
                    y="202"
                    textAnchor="middle"
                    fill="#62574D"
                    fontSize="11.5"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {pt.date}
                  </text>
                </g>
              )
            })}
          </svg>

          <p className="insights-chart-summary">
            Video creatives averaged {INSIGHTS_DATA.videoAvg} engagement vs.{' '}
            {INSIGHTS_DATA.imageAvg} for static images with equal impressions (
            {INSIGHTS_DATA.overallAvg} overall, {INSIGHTS_DATA.relativeLift}).
          </p>
        </section>

        <InsightPanel
          variant="editorial"
          eyebrow="AI INSIGHT · SAMPLE"
          title={INSIGHTS_DATA.insightHeadline}
          body={INSIGHTS_DATA.insightDetail}
          nextStepLabel="Next step"
          nextStepText={INSIGHTS_DATA.nextStepText}
          ctaLabel={INSIGHTS_DATA.nextStepCta}
          nextStepTo="/create"
          onNavigate={onNavigate}
        />
      </div>

      <section
        className="insights-creatives-section"
        aria-label="Top performing creatives"
      >
        <div className="insights-creatives-header">
          <h2 className="section-title">Top creatives</h2>
          <span className="insights-creatives-meta">
            Sample ranking · Last 30 days
          </span>
        </div>

        <div className="insights-table-card">
          <div className="insights-table-head" aria-hidden="true">
            <span>Creative</span>
            <span>Format</span>
            <span>Reach</span>
            <span>Clicks</span>
            <span>Engagement</span>
          </div>

          {topCreatives.map((creative) => (
            <div key={creative.id} className="insights-table-row">
              <div className="insights-creative-cell">
                <img
                  src={ASSETS[creative.asset]}
                  alt={creative.alt}
                  className="insights-creative-thumb"
                  style={
                    creative.objectPosition
                      ? { objectPosition: creative.objectPosition }
                      : undefined
                  }
                />
                <span className="insights-creative-title">{creative.title}</span>
              </div>

              <div className="insights-cell-wrap">
                <span className="insights-mobile-label">Format</span>
                <span className="insights-cell-format">
                  {creative.format} · {creative.durationOrRatio}
                </span>
              </div>

              <div className="insights-cell-wrap">
                <span className="insights-mobile-label">Reach</span>
                <span className="insights-cell-num">{creative.reach}</span>
              </div>

              <div className="insights-cell-wrap">
                <span className="insights-mobile-label">Clicks</span>
                <span className="insights-cell-num">{creative.clicks}</span>
              </div>

              <div className="insights-cell-wrap">
                <span className="insights-mobile-label">Engagement</span>
                <span className="insights-cell-eng">{creative.engagement}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
