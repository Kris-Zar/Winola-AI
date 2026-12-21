import { ArrowRight, Film, Image as ImageIcon } from 'lucide-react'
import { ASSETS } from '../data/assets'
import { CREATE_BANNER_DATA } from '../data/fixtures'
import { PageHeading } from '../components/PageHeading'
import { FieldRow } from '../components/FieldRow'
import { PreviewFrame } from '../components/PreviewFrame'
import { NavLink } from '../components/NavLink'
import './CreatePage.css'

interface CreateBannerPageProps {
  onNavigate: (path: string) => void
}

export function CreateBannerPage({ onNavigate }: CreateBannerPageProps) {
  return (
    <div className="create-page">
      <PageHeading
        eyebrow={CREATE_BANNER_DATA.eyebrow}
        title={CREATE_BANNER_DATA.title}
        subtitle={CREATE_BANNER_DATA.subtitle}
      />

      <div className="create-format-row" aria-label="Ad format selection">
        <NavLink
          to="/create"
          className="create-format-tile"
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
          className="create-format-tile is-selected"
          ariaCurrent="page"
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
        <section className="create-brief-panel" aria-label="Banner campaign brief">
          <h2 className="create-brief-heading">Campaign brief</h2>

          <FieldRow label="Campaign">{CREATE_BANNER_DATA.campaign}</FieldRow>
          <FieldRow label="Placement">
            <div className="create-spec-pills">
              <span className="create-spec-pill">
                {CREATE_BANNER_DATA.placement}
              </span>
              <span className="create-spec-pill">
                {CREATE_BANNER_DATA.ratio}
              </span>
            </div>
          </FieldRow>

          <FieldRow label="Headline">“{CREATE_BANNER_DATA.headline}”</FieldRow>

          <FieldRow label="Call to action">
            <span className="create-spec-pill">
              {CREATE_BANNER_DATA.ctaLabel}
            </span>
          </FieldRow>

          <FieldRow label="Brand palette">
            <div className="create-swatch-list">
              {CREATE_BANNER_DATA.swatches.map((swatch) => (
                <span key={swatch.name} className="create-swatch-item">
                  <span
                    className="create-swatch-dot"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <span>{swatch.name}</span>
                </span>
              ))}
            </div>
          </FieldRow>

          <FieldRow label="Product" isLast>
            <div className="create-product-chip">
              <img
                src={ASSETS.skincareJar}
                alt={CREATE_BANNER_DATA.productName}
                className="create-product-thumb"
              />
              <div>
                <p className="create-product-name">
                  {CREATE_BANNER_DATA.productName}
                </p>
                <p className="create-product-sub">
                  {CREATE_BANNER_DATA.productSub}
                </p>
              </div>
            </div>
          </FieldRow>

          <div className="create-brief-actions">
            <span className="create-brief-note">Safe margins verified</span>
            <button type="button" disabled className="btn-primary-rust">
              {CREATE_BANNER_DATA.submitLabel}
            </button>
          </div>
        </section>

        <PreviewFrame
          title="Banner preview"
          metaBadge={`${CREATE_BANNER_DATA.placement} · ${CREATE_BANNER_DATA.ratio}`}
          footer={
            <div className="alt-crops-grid" aria-label="Alternate banner crops">
              {CREATE_BANNER_DATA.alternateCrops.map((crop) => (
                <div key={crop.label} className="alt-crop-card">
                  <div className="alt-crop-thumb">
                    <img
                      src={ASSETS.skincareJar}
                      alt={`${CREATE_BANNER_DATA.campaign} ${crop.ratio} crop`}
                    />
                  </div>
                  <div>
                    <p className="alt-crop-title">{crop.label}</p>
                    <p className="alt-crop-note">{crop.note}</p>
                  </div>
                </div>
              ))}
            </div>
          }
        >
          <div className="banner-poster-card">
            <img
              src={ASSETS.skincareJar}
              alt="Matte cream skincare jar on warm limestone with olive branches"
              className="banner-poster-img"
            />
            <div className="banner-safe-overlay">
              <div className="banner-safe-frame">
                <div>
                  <p className="banner-copy-eyebrow">
                    {CREATE_BANNER_DATA.campaign}
                  </p>
                  <p className="banner-copy-headline">
                    {CREATE_BANNER_DATA.headline}
                  </p>
                  <p className="banner-copy-sub">
                    {CREATE_BANNER_DATA.subheadline}
                  </p>
                </div>

                <span className="banner-cta-pill">
                  <span>{CREATE_BANNER_DATA.ctaLabel}</span>
                  <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </PreviewFrame>
      </div>
    </div>
  )
}
