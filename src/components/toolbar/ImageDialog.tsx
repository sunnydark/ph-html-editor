import { useCallback, useRef, useState } from 'react'
import type { Editor } from '@tiptap/core'

interface ImageDialogProps {
  editor: Editor
  onClose: () => void
}

export function ImageDialog({ editor, onClose }: ImageDialogProps) {
  const [tab, setTab] = useState<'url' | 'upload'>('url')
  const [url, setUrl] = useState('')
  const [alt, setAlt] = useState('')
  const [base64, setBase64] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setBase64(reader.result as string)
    }
    reader.readAsDataURL(file)
  }, [])

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const src = tab === 'url' ? url : base64
      if (!src) return
      editor.chain().focus().setImage({ src, alt: alt || undefined }).run()
      onClose()
    },
    [editor, tab, url, base64, alt, onClose]
  )

  return (
    <div className="ph-dialog-overlay" onClick={onClose}>
      <form
        className="ph-dialog"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <h3 className="ph-dialog-title">Insert Image</h3>
        <div className="ph-dialog-tabs">
          <button
            type="button"
            className={`ph-dialog-tab ${tab === 'url' ? 'ph-dialog-tab--active' : ''}`}
            onClick={() => setTab('url')}
          >
            URL
          </button>
          <button
            type="button"
            className={`ph-dialog-tab ${tab === 'upload' ? 'ph-dialog-tab--active' : ''}`}
            onClick={() => setTab('upload')}
          >
            Upload
          </button>
        </div>
        {tab === 'url' ? (
          <label className="ph-dialog-field">
            <span>Image URL</span>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/image.png"
              autoFocus
            />
          </label>
        ) : (
          <label className="ph-dialog-field">
            <span>Upload File</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
            />
            {base64 && (
              <img src={base64} alt="Preview" className="ph-image-preview" />
            )}
          </label>
        )}
        <label className="ph-dialog-field">
          <span>Alt Text</span>
          <input
            type="text"
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            placeholder="Image description"
          />
        </label>
        <div className="ph-dialog-actions">
          <button type="button" className="ph-btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="submit"
            className="ph-btn ph-btn--primary"
            disabled={tab === 'url' ? !url : !base64}
          >
            Insert
          </button>
        </div>
      </form>
    </div>
  )
}
