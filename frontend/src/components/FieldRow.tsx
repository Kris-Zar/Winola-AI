import type { ReactNode } from 'react'
import './FieldRow.css'

interface FieldRowProps {
  label: string
  children: ReactNode
  stacked?: boolean
  isLast?: boolean
}

export function FieldRow({
  label,
  children,
  stacked = false,
  isLast = false,
}: FieldRowProps) {
  return (
    <div
      className={`field-row${stacked ? ' is-stacked' : ''}${
        isLast ? ' is-last' : ''
      }`}
    >
      <span className="field-row-label">{label}</span>
      <div className="field-row-value">{children}</div>
    </div>
  )
}
