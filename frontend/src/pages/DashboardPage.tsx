import { ArrowRight, Sparkles } from 'lucide-react'
import { ASSETS } from '../data/assets'
import {
  CREATIVE_PROJECTS,
  DASHBOARD_DATA,
  SHARED_METRICS,
} from '../data/fixtures'
import { MetricStrip } from '../components/MetricStrip'
import { InsightPanel } from '../components/InsightPanel'
import { CreativeCard } from '../components/CreativeCard'
import { NavLink } from '../components/NavLink'
import './DashboardPage.css'

interface DashboardPageProps {
  onNavigate: (path: string) => void
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const recentProjects = DASHBOARD_DATA.recentProjectsIds
    .map((id) => CREATIVE_PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <div className="dashboard-page">
      <section className="dashboard-hero-grid" aria-label="Workspace welcome">
        <div className="dashboard-hero-intro">
          <p className="eyebrow">{DASHBOARD_DATA.eyebrow}</p>
          <h1 className="hero-title">
            Create with <em>clarity.</em>
          </h1>
          <p className="dashboard-hero-copy">{DASHBOARD_DATA.heroBody}</p>
          <NavLink
            to="/create"
            className="btn-primary-rust"
            onNavigate={onNavigate}
          >
            <span>{DASHBOARD_DATA.primaryCta}</span>
            <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </NavLink>
        </div>

        <div className="dashboard-hero-media">
          <img
            src={ASSETS.heroHeadphones}
            alt={DASHBOARD_DATA.heroImageAlt}
            className="dashboard-hero-img"
          />
          <div className="dashboard-hero-caption">
            <div className="dashboard-hero-caption-title">
              <Sparkles
                size={14}
                strokeWidth={1.6}
                className="dashboard-hero-caption-icon"
                aria-hidden="true"
              />
              <span>{DASHBOARD_DATA.heroCaptionTitle}</span>
            </div>
            <p className="dashboard-hero-caption-text">
              {DASHBOARD_DATA.heroCaptionBody}
            </p>
          </div>
        </div>
      </section>

      <section
        className="dashboard-lower-grid"
        aria-label="Performance and recent projects"
      >
        <div className="dashboard-left-stack">
          <MetricStrip metrics={SHARED_METRICS} />

          <InsightPanel
            variant="compact"
            title={DASHBOARD_DATA.insightTitle}
            body={DASHBOARD_DATA.insightBody}
            nextStepLabel={DASHBOARD_DATA.nextStepLabel}
            nextStepText={DASHBOARD_DATA.nextStepBody}
            nextStepTo="/create"
            onNavigate={onNavigate}
          />
        </div>

        <section
          className="dashboard-projects-column"
          aria-label="Recent projects"
        >
          <div className="dashboard-projects-header">
            <h2 className="section-title">Recent Projects</h2>
            <NavLink
              to="/library"
              className="dashboard-view-all"
              onNavigate={onNavigate}
            >
              <span>View all</span>
              <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </NavLink>
          </div>

          <div className="dashboard-projects-grid">
            {recentProjects.map((project) => (
              <CreativeCard
                key={project.id}
                project={project}
                variant="compact"
              />
            ))}
          </div>
        </section>
      </section>
    </div>
  )
}
