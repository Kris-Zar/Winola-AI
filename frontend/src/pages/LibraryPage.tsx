import { ChevronDown, Search } from 'lucide-react'
import { CREATIVE_PROJECTS, LIBRARY_DATA } from '../data/fixtures'
import { PageHeading } from '../components/PageHeading'
import { CreativeCard } from '../components/CreativeCard'
import './LibraryPage.css'

export function LibraryPage() {
  return (
    <div className="library-page">
      <PageHeading
        eyebrow={LIBRARY_DATA.eyebrow}
        title={LIBRARY_DATA.title}
        actions={<span className="pill-neutral">{LIBRARY_DATA.countLabel}</span>}
      />

      <div className="library-toolbar">
        <div className="library-search-box">
          <Search size={16} strokeWidth={1.6} aria-hidden="true" />
          <input
            type="text"
            disabled
            value=""
            placeholder={LIBRARY_DATA.searchPlaceholder}
            aria-label={LIBRARY_DATA.searchPlaceholder}
            className="library-search-input"
          />
        </div>

        <div className="library-controls-right">
          <div className="library-filter-group" aria-label="Format filter">
            {LIBRARY_DATA.filters.map((filter, idx) => (
              <span
                key={filter}
                className={`library-filter-pill${idx === 0 ? ' is-active' : ''}`}
              >
                {filter}
              </span>
            ))}
          </div>

          <span className="library-sort-chip">
            <span>{LIBRARY_DATA.sortLabel}</span>
            <ChevronDown size={14} strokeWidth={1.6} aria-hidden="true" />
          </span>
        </div>
      </div>

      <section className="library-grid" aria-label="Saved campaign creatives">
        {CREATIVE_PROJECTS.map((project) => (
          <CreativeCard key={project.id} project={project} variant="library" />
        ))}
      </section>
    </div>
  )
}
