import { useCallback, useState } from 'react'
import type { Editor } from '@tiptap/core'

interface LinkDialogProps {
  editor: Editor
  onClose: () => void
}

export function LinkDialog({ editor, onClose }: LinkDialogProps) {
  const existingLink = editor.getAttributes('link')
  const [url, setUrl] = useState(existingLink.href || '')
  const [target, setTarget] = useState(existingLink.target || '_blank')

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (!url) {
        editor.chain().focus().unsetLink().run()
      } else {
        editor
          .chain()
          .focus()
          .setLink({
            href: url,
            target,
            rel: target === '_blank' ? 'noopener noreferrer' : undefined,
          })
          .run()
      }
      onClose()
    },
    [editor, url, target, onClose]
  )

  const handleRemove = useCallback(() => {
    editor.chain().focus().unsetLink().run()
    onClose()
  }, [editor, onClose])

  return (
    <div className="ph-dialog-overlay" onClick={onClose}>
      <form
        className="ph-dialog"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <h3 className="ph-dialog-title">Insert Link</h3>
        <label className="ph-dialog-field">
          <span>URL</span>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            autoFocus
          />
        </label>
        <label className="ph-dialog-field">
          <span>Target</span>
          <select value={target} onChange={(e) => setTarget(e.target.value)}>
            <option value="_blank">New Window (_blank)</option>
            <option value="_self">Same Window (_self)</option>
            <option value="_parent">Parent Frame (_parent)</option>
            <option value="_top">Top Frame (_top)</option>
          </select>
        </label>
        <div className="ph-dialog-actions">
          {existingLink.href && (
            <button type="button" className="ph-btn ph-btn--danger" onClick={handleRemove}>
              Remove Link
            </button>
          )}
          <button type="button" className="ph-btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="ph-btn ph-btn--primary">
            {existingLink.href ? 'Update' : 'Insert'}
          </button>
        </div>
      </form>
    </div>
  )
}
