import { useCallback, useRef, useState } from 'react'

interface ColorPickerProps {
  color: string | undefined
  onChange: (color: string) => void
  onClear: () => void
  title: string
  icon: React.ReactNode
}

const PRESETS = [
  '#000000', '#434343', '#666666', '#999999', '#b7b7b7', '#cccccc', '#d9d9d9', '#ffffff',
  '#980000', '#ff0000', '#ff9900', '#ffff00', '#00ff00', '#00ffff', '#4a86e8', '#0000ff',
  '#9900ff', '#ff00ff', '#e6b8af', '#f4cccc', '#fce5cd', '#fff2cc', '#d9ead3', '#d0e0e3',
  '#c9daf8', '#cfe2f3', '#d9d2e9', '#ead1dc',
]

export function ColorPicker({ color, onChange, onClear, title, icon }: ColorPickerProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleBlur = useCallback((e: React.FocusEvent) => {
    if (!containerRef.current?.contains(e.relatedTarget as Node)) {
      setOpen(false)
    }
  }, [])

  return (
    <div ref={containerRef} className="ph-color-picker" onBlur={handleBlur}>
      <button
        type="button"
        className="ph-toolbar-btn"
        aria-label={title}
        data-tooltip={title}
        onClick={() => setOpen(!open)}
      >
        {icon}
        <span
          className="ph-color-indicator"
          style={{ backgroundColor: color || 'transparent' }}
        />
      </button>
      {open && (
        <div className="ph-color-picker-popup" tabIndex={-1}>
          <div className="ph-color-presets">
            {PRESETS.map((c) => (
              <button
                key={c}
                type="button"
                className="ph-color-swatch"
                style={{ backgroundColor: c }}
                title={c}
                onClick={() => {
                  onChange(c)
                  setOpen(false)
                }}
              />
            ))}
          </div>
          <div className="ph-color-picker-footer">
            <input
              type="color"
              value={color || '#000000'}
              onChange={(e) => {
                onChange(e.target.value)
                setOpen(false)
              }}
              title="Custom color"
            />
            <button
              type="button"
              className="ph-color-clear"
              onClick={() => {
                onClear()
                setOpen(false)
              }}
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
