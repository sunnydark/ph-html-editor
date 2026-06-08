import { useCallback, useState } from 'react'
import type { Editor } from '@tiptap/core'
import type { TemplateCollection } from '../../types'
import { ToolbarButton } from './ToolbarButton'
import { ToolbarSeparator } from './ToolbarSeparator'
import * as Icons from './icons'

const ip = { size: 16, strokeWidth: 2 } as const

interface TableMenuProps {
  editor: Editor
}

interface TableContextMenuProps {
  editor: Editor
  collections?: TemplateCollection[]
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
        aria-label="Insert Table"
        data-tooltip="Insert Table"
        onClick={() => setOpen(!open)}
      >
        <Icons.IconTable {...ip} />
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

export function TableContextMenu({ editor, collections }: TableContextMenuProps) {
  const [showRepeatPicker, setShowRepeatPicker] = useState(false)

  if (!editor.isActive('table')) return null

  const currentRepeat = (() => {
    const { selection } = editor.state
    const pos = selection.$from
    for (let depth = pos.depth; depth > 0; depth--) {
      const node = pos.node(depth)
      if (node.type.name === 'tableRow') {
        return node.attrs.repeatCollection || null
      }
    }
    return null
  })()

  const hasCollections = collections && collections.length > 0

  return (
    <div className="ph-table-context-menu">
      <ToolbarButton icon={<Icons.IconRowAbove {...ip} />} title="Add row above" onClick={() => editor.chain().focus().addRowBefore().run()} />
      <ToolbarButton icon={<Icons.IconRowBelow {...ip} />} title="Add row below" onClick={() => editor.chain().focus().addRowAfter().run()} />
      <ToolbarButton icon={<Icons.IconColLeft {...ip} />} title="Add column left" onClick={() => editor.chain().focus().addColumnBefore().run()} />
      <ToolbarButton icon={<Icons.IconColRight {...ip} />} title="Add column right" onClick={() => editor.chain().focus().addColumnAfter().run()} />
      <ToolbarSeparator />
      <ToolbarButton icon={<Icons.IconDelRow {...ip} />} title="Delete row" onClick={() => editor.chain().focus().deleteRow().run()} />
      <ToolbarButton icon={<Icons.IconDelCol {...ip} />} title="Delete column" onClick={() => editor.chain().focus().deleteColumn().run()} />
      <ToolbarSeparator />
      <ToolbarButton icon={<Icons.IconMerge {...ip} />} title="Merge cells" onClick={() => editor.chain().focus().mergeCells().run()} />
      <ToolbarButton icon={<Icons.IconSplit {...ip} />} title="Split cell" onClick={() => editor.chain().focus().splitCell().run()} />
      <ToolbarSeparator />
      <ToolbarButton icon={<Icons.IconHeader {...ip} />} title="Toggle header row" onClick={() => editor.chain().focus().toggleHeaderRow().run()} />
      <ToolbarButton icon={<Icons.IconDeleteTable {...ip} />} title="Delete table" onClick={() => editor.chain().focus().deleteTable().run()} />
      {hasCollections && (
        <>
          <ToolbarSeparator />
          <div className="ph-repeat-picker-container">
            <ToolbarButton
              icon={<Icons.IconRepeat {...ip} />}
              title={currentRepeat ? `Repeating: ${currentRepeat} (click to remove)` : 'Repeat row for collection'}
              onClick={() => {
                if (currentRepeat) {
                  editor.chain().focus().unsetRowRepeat().run()
                  setShowRepeatPicker(false)
                } else {
                  setShowRepeatPicker(!showRepeatPicker)
                }
              }}
              active={!!currentRepeat}
            />
            {showRepeatPicker && !currentRepeat && (
              <div className="ph-repeat-picker-popup">
                <div className="ph-repeat-picker-header">Select collection:</div>
                {collections.map((col) => (
                  <button
                    key={col.name}
                    type="button"
                    className="ph-repeat-picker-item"
                    onClick={() => {
                      editor.chain().focus().setRowRepeat(col.name).run()
                      setShowRepeatPicker(false)
                    }}
                  >
                    {col.label ?? col.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
