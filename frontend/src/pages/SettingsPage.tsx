import { ASSETS } from '../data/assets'
import { SETTINGS_DATA, WORKSPACE_PROFILE } from '../data/fixtures'
import { PageHeading } from '../components/PageHeading'
import { FieldRow } from '../components/FieldRow'
import './SettingsPage.css'

export function SettingsPage() {
  return (
    <div className="settings-page">
      <PageHeading
        eyebrow={SETTINGS_DATA.eyebrow}
        title={SETTINGS_DATA.title}
        subtitle={SETTINGS_DATA.subtitle}
      />

      <div className="settings-columns">
        <div className="settings-column">
          <section aria-label="Workspace profile">
            <h2 className="settings-section-title">Workspace profile</h2>
            <FieldRow label="Profile">
              {WORKSPACE_PROFILE.userName} · {WORKSPACE_PROFILE.role}
            </FieldRow>
            <FieldRow label="Workspace">
              {WORKSPACE_PROFILE.workspaceName}
            </FieldRow>
            <FieldRow label="Timezone">{WORKSPACE_PROFILE.timezone}</FieldRow>
            <FieldRow label="Currency" isLast>
              {WORKSPACE_PROFILE.currency}
            </FieldRow>
          </section>

          <section aria-label="Brand identity">
            <h2 className="settings-section-title">Brand identity</h2>

            <FieldRow label="Wordmark">
              <div className="settings-logo-pad">
                <img src={ASSETS.winolaLogo} alt="Winola AI wordmark" />
              </div>
            </FieldRow>

            <FieldRow label="Brand colors" stacked>
              <div className="settings-swatches-grid">
                {SETTINGS_DATA.brandSwatches.map((swatch) => (
                  <div key={swatch.name} className="settings-swatch-card">
                    <span
                      className="settings-swatch-chip"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="settings-swatch-name">{swatch.name}</p>
                      <p className="settings-swatch-hex">{swatch.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FieldRow>

            <FieldRow label="Typography" stacked isLast>
              <div className="settings-type-specimen">
                <p className="settings-type-display">
                  Newsreader — Editorial <em>clarity.</em>
                </p>
                <p className="settings-type-ui">
                  DM Sans Regular / Medium / Semibold for controls and tabular
                  figures.
                </p>
              </div>
            </FieldRow>
          </section>
        </div>

        <div className="settings-column">
          <section aria-label="Meta channels">
            <h2 className="settings-section-title">Connected channels</h2>
            <div>
              {SETTINGS_DATA.channels.map((channel) => (
                <div key={channel.name} className="settings-channel-row">
                  <div>
                    <p className="settings-channel-name">{channel.name}</p>
                    <p className="settings-channel-detail">{channel.detail}</p>
                  </div>
                  <span className="pill-neutral">{channel.status}</span>
                </div>
              ))}
            </div>
          </section>

          <section aria-label="Generation defaults">
            <h2 className="settings-section-title">Generation defaults</h2>
            {SETTINGS_DATA.defaults.map((item, idx) => (
              <FieldRow
                key={item.label}
                label={item.label}
                isLast={idx === SETTINGS_DATA.defaults.length - 1}
              >
                {item.value}
              </FieldRow>
            ))}
          </section>

          <section className="settings-plan-box" aria-label="Workspace plan">
            <div>
              <h2 className="settings-plan-title">
                {WORKSPACE_PROFILE.planName}
              </h2>
              <p className="settings-plan-note">{WORKSPACE_PROFILE.planNote}</p>
            </div>
            <span className="pill-neutral">Static preview</span>
          </section>
        </div>
      </div>
    </div>
  )
}
