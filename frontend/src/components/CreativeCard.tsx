import { Film, Image as ImageIcon, MoreVertical } from 'lucide-react'
import { ASSETS } from '../data/assets'
import type { CreativeProject } from '../data/fixtures'
import './CreativeCard.css'

interface CreativeCardProps {
  project: CreativeProject
  variant?: 'compact' | 'library'
}

export function CreativeCard({
  project,
  variant = 'compact',
}: CreativeCardProps) {
  const imageSrc = ASSETS[project.asset]

  if (variant === 'library') {
    const FormatIcon = project.format === 'Video' ? Film : ImageIcon
    const specLine =
      project.format === 'Video'
        ? `${project.format} · ${project.durationOrRatio} · ${project.aspectMeta}`
        : `${project.format} · ${project.aspectMeta}`

    return (
      <article className="creative-card-library">
        <div className="creative-card-media-wrap">
          <img
            src={imageSrc}
            alt={project.alt}
            className="creative-card-library-img"
            style={
              project.objectPosition
                ? { objectPosition: project.objectPosition }
                : undefined
            }
          />
          <span className="creative-card-format-badge">
            <FormatIcon size={12} strokeWidth={1.6} aria-hidden="true" />
            <span>{project.format}</span>
          </span>
        </div>

        <div className="creative-card-body">
          <div className="creative-card-title-row">
            <h2 className="creative-card-title">{project.title}</h2>
            <MoreVertical
              size={16}
              strokeWidth={1.6}
              className="creative-card-more-muted"
              aria-hidden="true"
            />
          </div>
          <div className="creative-card-meta-row">
            <span>{specLine}</span>
            <span>{project.date}</span>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="creative-card-compact">
      <img
        src={imageSrc}
        alt={project.alt}
        className="creative-card-compact-img"
        style={
          project.objectPosition
            ? { objectPosition: project.objectPosition }
            : undefined
        }
      />
      <div className="creative-card-scrim">
        <div className="creative-card-top">
          <MoreVertical
            size={16}
            strokeWidth={1.6}
            className="creative-card-more-overlay"
            aria-hidden="true"
          />
        </div>
        <div>
          <h3 className="creative-card-overlay-title">{project.title}</h3>
          <p className="creative-card-overlay-meta">
            {project.format} · {project.durationOrRatio}
          </p>
        </div>
      </div>
    </article>
  )
}
