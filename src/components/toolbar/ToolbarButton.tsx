import type { ReactNode } from 'react'

interface ToolbarButtonProps {
  icon: ReactNode
  title: string
  onClick: () => void
  active?: boolean
  disabled?: boolean
}

export function ToolbarButton({ icon, title, onClick, active, disabled }: ToolbarButtonProps) {
  return (
    <button
      type="button"
      className={`ph-toolbar-btn ${active ? 'ph-toolbar-btn--active' : ''}`}
      aria-label={title}
      data-tooltip={title}
      onClick={onClick}
      disabled={disabled}
    >
      {icon}
    </button>
  )
}
