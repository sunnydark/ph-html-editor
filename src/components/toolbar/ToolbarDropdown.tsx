interface ToolbarDropdownProps {
  value: string
  options: Array<{ value: string; label: string }>
  onChange: (value: string) => void
  title: string
  width?: number
}

export function ToolbarDropdown({ value, options, onChange, title, width }: ToolbarDropdownProps) {
  return (
    <select
      className="ph-toolbar-dropdown"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      title={title}
      style={width ? { width } : undefined}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}
