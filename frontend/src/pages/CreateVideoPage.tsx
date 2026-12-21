import { Film, Image as ImageIcon, Play } from 'lucide-react'
import { ASSETS } from '../data/assets'
import { CREATE_VIDEO_DATA } from '../data/fixtures'
import { PageHeading } from '../components/PageHeading'
import { FieldRow } from '../components/FieldRow'
import { PreviewFrame } from '../components/PreviewFrame'
import { NavLink } from '../components/NavLink'
import './CreatePage.css'

interface CreateVideoPageProps {
  onNavigate: (path: string) => void
}

export function CreateVideoPage({ onNavigate }: CreateVideoPageProps) {
  return (
    <div className="create-page">
      <PageHeading
        eyebrow={CREATE_VIDEO_DATA.eyebrow}
        title={CREATE_VIDEO_DATA.title}
        subtitle={CREATE_VIDEO_DATA.subtitle}
      />

      <div className="create-format-row" aria-label="Ad format selection">
        <NavLink
          to="/create"
          className="create-format-tile is-selected"
          ariaCurrent="page"
          onNavigate={onNavigate}
        >
          <Film
            size={18}
            strokeWidth={1.6}
            className="create-format-icon"
            aria-hidden="true"
          />
          <div>
            <p className="create-format-title">Video Ad</p>
            <p className="create-format-sub">Vertical reel · 9:16</p>
          </div>
        </NavLink>

        <NavLink
          to="/create/banner"
          className="create-format-tile"
          onNavigate={onNavigate}
        >
          <ImageIcon
            size={18}
            strokeWidth={1.6}
            className="create-format-icon"
            aria-hidden="true"
          />
          <div>
            <p className="create-format-title">Banner / Image</p>
            <p className="create-format-sub">Feed still · 4:5</p>
          </div>
        </NavLink>
      </div>

      <div className="create-split">
        <section className="create-brief-panel" aria-label="Video campaign brief">
          <h2 className="create-brief-heading">Campaign brief</h2>

          <FieldRow label="Campaign">{CREATE_VIDEO_DATA.campaign}</FieldRow>
          <FieldRow label="Objective">{CREATE_VIDEO_DATA.objective}</FieldRow>
          <FieldRow label="Audience">{CREATE_VIDEO_DATA.audience}</FieldRow>

          <FieldRow label="Product">
            <div className="create-product-chip">
              <img
                src={ASSETS.pureSoundVertical}
                alt={CREATE_VIDEO_DATA.productName}
                className="create-product-thumb"
              />
              <div>
                <p className="create-product-name">
                  {CREATE_VIDEO_DATA.productName}
                </p>
                <p className="create-product-sub">
                  {CREATE_VIDEO_DATA.productSub}
                </p>
              </div>
            </div>
          </FieldRow>

          <FieldRow label="Brief" stacked>
            “{CREATE_VIDEO_DATA.brief}”
          </FieldRow>

          <FieldRow label="Visual style">
            <span className="create-spec-pill">{CREATE_VIDEO_DATA.style}</span>
          </FieldRow>

          <FieldRow label="Placement & spec" isLast>
            <div className="create-spec-pills">
              <span className="create-spec-pill">
                {CREATE_VIDEO_DATA.placement}
              </span>
              <span className="create-spec-pill">{CREATE_VIDEO_DATA.ratio}</span>
              <span className="create-spec-pill">
                {CREATE_VIDEO_DATA.duration}
              </span>
            </div>
          </FieldRow>

          <div className="create-brief-actions">
            <span className="create-brief-note">3 storyboard scenes staged</span>
            <button type="button" disabled className="btn-primary-rust">
              {CREATE_VIDEO_DATA.submitLabel}
            </button>
          </div>
        </section>

        <PreviewFrame
          title="Reel preview"
          metaBadge={`${CREATE_VIDEO_DATA.placement} · ${CREATE_VIDEO_DATA.ratio}`}
          footer={
            <div className="storyboard-grid" aria-label="Video storyboard frames">
              {CREATE_VIDEO_DATA.storyboard.map((beat) => (
                <div key={beat.frame} className="storyboard-item">
                  <div className="storyboard-thumb">
                    <img
                      src={ASSETS[beat.asset]}
                      alt={beat.caption}
                      style={{
                        objectPosition: beat.objectPosition,
                        transform: beat.transform,
                        transformOrigin: beat.transformOrigin,
                      }}
                    />
                  </div>
                  <span className="storyboard-time">{beat.frame}</span>
                  <span className="storyboard-caption">{beat.caption}</span>
                </div>
              ))}
            </div>
          }
        >
          <div className="video-poster-card">
            <img
              src={ASSETS.pureSoundVertical}
              alt="Ivory ANC Headphones in warm morning limestone light for Pure Sound reel"
              className="video-poster-img"
            />
            <div className="video-poster-overlay">
              <div className="video-poster-top">
                <span className="video-duration-badge">0:15</span>
                <span className="video-play-glyph" aria-hidden="true">
                  <Play size={16} strokeWidth={1.6} />
                </span>
              </div>

              <div className="video-poster-bottom">
                <span className="video-poster-eyebrow">
                  {CREATE_VIDEO_DATA.posterSub}
                </span>
                <p className="video-poster-headline">
                  {CREATE_VIDEO_DATA.posterHeadline}
                </p>
              </div>
            </div>
          </div>
        </PreviewFrame>
      </div>
    </div>
  )
}
