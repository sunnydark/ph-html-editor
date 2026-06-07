import { useCallback, useState } from 'react'
import type { Editor } from '@tiptap/core'

interface FindReplaceBarProps {
  editor: Editor
  onClose: () => void
}

export function FindReplaceBar({ editor, onClose }: FindReplaceBarProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [replacement, setReplacement] = useState('')

  const matchCount = editor.storage.searchReplace?.matchCount ?? 0
  const matchIndex = editor.storage.searchReplace?.matchIndex ?? 0

  const handleSearch = useCallback(
    (value: string) => {
      setSearchTerm(value)
      editor.commands.setSearchTerm(value)
    },
    [editor]
  )

  const handleClose = useCallback(() => {
    editor.commands.clearSearch()
    onClose()
  }, [editor, onClose])

  return (
    <div className="ph-find-replace-bar">
      <div className="ph-find-replace-row">
        <input
          type="text"
          className="ph-find-input"
          placeholder="Find..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          autoFocus
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.shiftKey ? editor.commands.findPrev() : editor.commands.findNext()
            }
            if (e.key === 'Escape') handleClose()
          }}
        />
        <span className="ph-find-count">
          {searchTerm ? `${matchCount > 0 ? matchIndex + 1 : 0}/${matchCount}` : ''}
        </span>
        <button type="button" className="ph-toolbar-btn" title="Previous" onClick={() => editor.commands.findPrev()}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="10,9 7,5 4,9" />
          </svg>
        </button>
        <button type="button" className="ph-toolbar-btn" title="Next" onClick={() => editor.commands.findNext()}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="4,5 7,9 10,5" />
          </svg>
        </button>
      </div>
      <div className="ph-find-replace-row">
        <input
          type="text"
          className="ph-find-input"
          placeholder="Replace..."
          value={replacement}
          onChange={(e) => setReplacement(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') editor.commands.replaceOne(replacement)
            if (e.key === 'Escape') handleClose()
          }}
        />
        <button
          type="button"
          className="ph-toolbar-btn"
          title="Replace"
          onClick={() => editor.commands.replaceOne(replacement)}
        >
          Replace
        </button>
        <button
          type="button"
          className="ph-toolbar-btn"
          title="Replace All"
          onClick={() => editor.commands.replaceAll(replacement)}
        >
          All
        </button>
      </div>
      <button type="button" className="ph-toolbar-btn ph-find-close" title="Close" onClick={handleClose}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="3" y1="3" x2="11" y2="11" />
          <line x1="11" y1="3" x2="3" y2="11" />
        </svg>
      </button>
    </div>
  )
}
