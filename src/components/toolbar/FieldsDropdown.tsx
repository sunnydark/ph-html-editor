import { useCallback, useMemo, useRef, useState } from 'react'
import type { Editor } from '@tiptap/core'
import type { TemplateField } from '../../types'

interface FieldsDropdownProps {
  editor: Editor
  fields: TemplateField[]
}

export function FieldsDropdown({ editor, fields }: FieldsDropdownProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const filtered = useMemo(() => {
    if (!search) return fields
    const q = search.toLowerCase()
    return fields.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        (f.label ?? '').toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
    )
  }, [fields, search])

  const grouped = useMemo(() => {
    const map = new Map<string, TemplateField[]>()
    for (const field of filtered) {
      const list = map.get(field.category) ?? []
      list.push(field)
      map.set(field.category, list)
    }
    return Array.from(map.entries())
  }, [filtered])

  const handleInsert = useCallback(
    (field: TemplateField) => {
      editor
        .chain()
        .focus()
        .insertContent({
          type: 'templateVariable',
          attrs: { fieldName: field.name },
        })
        .run()
      setOpen(false)
      setSearch('')
    },
    [editor]
  )

  const handleBlur = useCallback((e: React.FocusEvent) => {
    if (!containerRef.current?.contains(e.relatedTarget as Node)) {
      setOpen(false)
      setSearch('')
    }
  }, [])

  const handleToggle = useCallback(() => {
    setOpen((prev) => {
      if (!prev) {
        setTimeout(() => searchInputRef.current?.focus(), 0)
      }
      return !prev
    })
    setSearch('')
  }, [])

  return (
    <div ref={containerRef} className="ph-fields-dropdown" onBlur={handleBlur}>
      <button
        type="button"
        className={`ph-toolbar-btn ph-fields-btn ${open ? 'ph-toolbar-btn--active' : ''}`}
        title="Insert Field"
        onClick={handleToggle}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 2C2.5 2 2 3 2 4s.5 2.5 1 3C2.5 7.5 2 8.5 2 10s.5 4 2 4" />
          <path d="M12 2c1.5 0 2 1 2 2s-.5 2.5-1 3c.5.5 1 1.5 1 3s-.5 4-2 4" />
          <circle cx="6" cy="8" r="1" fill="currentColor" stroke="none" />
          <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
          <circle cx="10" cy="8" r="1" fill="currentColor" stroke="none" />
        </svg>
        <span className="ph-fields-btn-label">Fields</span>
      </button>
      {open && (
        <div className="ph-fields-popup" tabIndex={-1}>
          <div className="ph-fields-search-container">
            <input
              ref={searchInputRef}
              type="text"
              className="ph-fields-search"
              placeholder="Search fields..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setOpen(false)
                  setSearch('')
                }
              }}
            />
          </div>
          <div className="ph-fields-list">
            {grouped.length === 0 && (
              <div className="ph-fields-empty">No fields found</div>
            )}
            {grouped.map(([category, categoryFields]) => (
              <div key={category} className="ph-fields-group">
                <div className="ph-fields-category">{category}</div>
                {categoryFields.map((field) => (
                  <button
                    key={field.name}
                    type="button"
                    className="ph-fields-item"
                    onClick={() => handleInsert(field)}
                  >
                    <span className="ph-fields-item-label">
                      {field.label ?? field.name}
                    </span>
                    <span className="ph-fields-item-code">
                      {`{{${field.name}}}`}
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
