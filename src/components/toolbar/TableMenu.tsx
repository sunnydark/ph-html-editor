import { useCallback, useState } from 'react'
import type { Editor } from '@tiptap/core'

interface TableMenuProps {
  editor: Editor
}

export function TableGridPicker({ editor }: TableMenuProps) {
  const [rows, setRows] = useState(0)
  const [cols, setCols] = useState(0)
  const [open, setOpen] = useState(false)

  const handleInsert = useCallback(
    (r: number, c: number) => {
      editor
        .chain()
        .focus()
        .insertTable({ rows: r, cols: c, withHeaderRow: true })
        .run()
      setOpen(false)
    },
    [editor]
  )

  return (
    <div className="ph-table-picker-container">
      <button
        type="button"
        className="ph-toolbar-btn"
        title="Insert Table"
        onClick={() => setOpen(!open)}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="1" y="1" width="14" height="14" rx="1" />
          <line x1="1" y1="5.5" x2="15" y2="5.5" />
          <line x1="1" y1="10.5" x2="15" y2="10.5" />
          <line x1="5.5" y1="1" x2="5.5" y2="15" />
          <line x1="10.5" y1="1" x2="10.5" y2="15" />
        </svg>
      </button>
      {open && (
        <div className="ph-table-grid-popup">
          <div className="ph-table-grid">
            {Array.from({ length: 8 }, (_, r) =>
              Array.from({ length: 8 }, (_, c) => (
                <div
                  key={`${r}-${c}`}
                  className={`ph-table-grid-cell ${r < rows && c < cols ? 'ph-table-grid-cell--active' : ''}`}
                  onMouseEnter={() => {
                    setRows(r + 1)
                    setCols(c + 1)
                  }}
                  onClick={() => handleInsert(r + 1, c + 1)}
                />
              ))
            )}
          </div>
          <div className="ph-table-grid-label">
            {rows > 0 && cols > 0 ? `${rows} × ${cols}` : 'Select size'}
          </div>
        </div>
      )}
    </div>
  )
}

export function TableContextMenu({ editor }: TableMenuProps) {
  if (!editor.isActive('table')) return null

  return (
    <div className="ph-table-context-menu">
      <button type="button" onClick={() => editor.chain().focus().addRowBefore().run()} title="Add row above">
        Row Above
      </button>
      <button type="button" onClick={() => editor.chain().focus().addRowAfter().run()} title="Add row below">
        Row Below
      </button>
      <button type="button" onClick={() => editor.chain().focus().addColumnBefore().run()} title="Add column left">
        Col Left
      </button>
      <button type="button" onClick={() => editor.chain().focus().addColumnAfter().run()} title="Add column right">
        Col Right
      </button>
      <button type="button" onClick={() => editor.chain().focus().deleteRow().run()} title="Delete row">
        Del Row
      </button>
      <button type="button" onClick={() => editor.chain().focus().deleteColumn().run()} title="Delete column">
        Del Col
      </button>
      <button type="button" onClick={() => editor.chain().focus().mergeCells().run()} title="Merge cells">
        Merge
      </button>
      <button type="button" onClick={() => editor.chain().focus().splitCell().run()} title="Split cell">
        Split
      </button>
      <button type="button" onClick={() => editor.chain().focus().toggleHeaderRow().run()} title="Toggle header row">
        Header
      </button>
      <button type="button" onClick={() => editor.chain().focus().deleteTable().run()} title="Delete table">
        Delete Table
      </button>
    </div>
  )
}
