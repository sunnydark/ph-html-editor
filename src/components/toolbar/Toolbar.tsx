import { useEffect, useState } from 'react'
import type { Editor } from '@tiptap/core'
import type { EditorMode, ToolbarConfig, ToolbarGroup, TemplateField, TemplateCollection } from '../../types'
import { ToolbarButton } from './ToolbarButton'
import { ToolbarSeparator } from './ToolbarSeparator'
import { ToolbarDropdown } from './ToolbarDropdown'
import { ColorPicker } from './ColorPicker'
import { LinkDialog } from './LinkDialog'
import { ImageDialog } from './ImageDialog'
import { TableGridPicker, TableContextMenu } from './TableMenu'
import { FindReplaceBar } from './FindReplaceBar'
import { FieldsDropdown } from './FieldsDropdown'
import * as Icons from './icons'

const ip = { size: 16, strokeWidth: 2 } as const

interface ToolbarProps {
  editor: Editor | null
  mode: EditorMode
  onModeSwitch: (mode: EditorMode) => void
  onFullscreen: () => void
  isFullscreen: boolean
  config?: ToolbarConfig
  fields?: TemplateField[]
  collections?: TemplateCollection[]
}

const FONT_FAMILIES = [
  { value: '', label: 'Default' },
  { value: 'Arial', label: 'Arial' },
  { value: 'Helvetica', label: 'Helvetica' },
  { value: 'Georgia', label: 'Georgia' },
  { value: 'Times New Roman', label: 'Times New Roman' },
  { value: 'Courier New', label: 'Courier New' },
  { value: 'Verdana', label: 'Verdana' },
  { value: 'Trebuchet MS', label: 'Trebuchet MS' },
]

const FONT_SIZES = [
  { value: '', label: 'Size' },
  { value: '12px', label: '12' },
  { value: '14px', label: '14' },
  { value: '16px', label: '16' },
  { value: '18px', label: '18' },
  { value: '20px', label: '20' },
  { value: '24px', label: '24' },
  { value: '28px', label: '28' },
  { value: '32px', label: '32' },
  { value: '36px', label: '36' },
  { value: '48px', label: '48' },
  { value: '72px', label: '72' },
]

const HEADINGS = [
  { value: '0', label: 'Paragraph' },
  { value: '1', label: 'Heading 1' },
  { value: '2', label: 'Heading 2' },
  { value: '3', label: 'Heading 3' },
  { value: '4', label: 'Heading 4' },
  { value: '5', label: 'Heading 5' },
  { value: '6', label: 'Heading 6' },
]

export function Toolbar({
  editor,
  mode,
  onModeSwitch,
  onFullscreen,
  isFullscreen,
  config,
  fields,
  collections,
}: ToolbarProps) {
  const [showLinkDialog, setShowLinkDialog] = useState(false)
  const [showImageDialog, setShowImageDialog] = useState(false)
  const [showFindReplace, setShowFindReplace] = useState(false)
  const [, forceUpdate] = useState(0)

  useEffect(() => {
    if (!editor) return
    const handler = () => forceUpdate((n) => n + 1)
    editor.on('selectionUpdate', handler)
    editor.on('transaction', handler)
    return () => {
      editor.off('selectionUpdate', handler)
      editor.off('transaction', handler)
    }
  }, [editor])

  if (!editor) return null
  if (config?.renderToolbar) return <>{config.renderToolbar(editor)}</>

  const hidden = new Set(config?.hidden ?? [])
  const show = (group: ToolbarGroup) => !hidden.has(group)

  const currentHeading = (() => {
    for (let i = 1; i <= 6; i++) {
      if (editor.isActive('heading', { level: i })) return String(i)
    }
    return '0'
  })()

  const handleHeadingChange = (value: string) => {
    const level = parseInt(value, 10)
    if (level === 0) {
      editor.chain().focus().setParagraph().run()
    } else {
      editor.chain().focus().toggleHeading({ level: level as 1 | 2 | 3 | 4 | 5 | 6 }).run()
    }
  }

  return (
    <div className="ph-toolbar">
      <div className="ph-toolbar-row">
        {show('history') && (
          <>
            <ToolbarButton icon={<Icons.IconUndo {...ip} />} title="Undo (Ctrl+Z)" onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} />
            <ToolbarButton icon={<Icons.IconRedo {...ip} />} title="Redo (Ctrl+Y)" onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} />
            <ToolbarSeparator />
          </>
        )}

        {show('view') && (
          <>
            <ToolbarButton
              icon={<Icons.IconSource {...ip} />}
              title={mode === 'wysiwyg' ? 'Source View' : 'Visual Editor'}
              onClick={() => onModeSwitch(mode === 'wysiwyg' ? 'source' : 'wysiwyg')}
              active={mode === 'source'}
            />
            <ToolbarButton icon={<Icons.IconFullscreen {...ip} />} title="Fullscreen" onClick={onFullscreen} active={isFullscreen} />
            <ToolbarSeparator />
          </>
        )}

        {mode === 'wysiwyg' && (
          <>
            {show('font') && (
              <>
                <ToolbarDropdown
                  value={currentHeading}
                  options={HEADINGS}
                  onChange={handleHeadingChange}
                  title="Heading Level"
                  width={110}
                />
                <ToolbarDropdown
                  value={editor.getAttributes('textStyle').fontFamily || ''}
                  options={FONT_FAMILIES}
                  onChange={(v) => {
                    if (v) editor.chain().focus().setFontFamily(v).run()
                    else editor.chain().focus().unsetFontFamily().run()
                  }}
                  title="Font Family"
                  width={120}
                />
                <ToolbarDropdown
                  value={editor.getAttributes('textStyle').fontSize || ''}
                  options={FONT_SIZES}
                  onChange={(v) => {
                    if (v) editor.chain().focus().setFontSize(v).run()
                    else editor.chain().focus().unsetFontSize().run()
                  }}
                  title="Font Size"
                  width={65}
                />
                <ToolbarSeparator />
              </>
            )}

            {show('formatting') && (
              <>
                <ToolbarButton icon={<Icons.IconBold {...ip} />} title="Bold (Ctrl+B)" onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive('bold')} />
                <ToolbarButton icon={<Icons.IconItalic {...ip} />} title="Italic (Ctrl+I)" onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive('italic')} />
                <ToolbarButton icon={<Icons.IconUnderline {...ip} />} title="Underline (Ctrl+U)" onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive('underline')} />
                <ToolbarButton icon={<Icons.IconStrikethrough {...ip} />} title="Strikethrough" onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive('strike')} />
                <ToolbarButton icon={<Icons.IconSubscript {...ip} />} title="Subscript" onClick={() => editor.chain().focus().toggleSubscript().run()} active={editor.isActive('subscript')} />
                <ToolbarButton icon={<Icons.IconSuperscript {...ip} />} title="Superscript" onClick={() => editor.chain().focus().toggleSuperscript().run()} active={editor.isActive('superscript')} />
                <ToolbarButton icon={<Icons.IconClearFormat {...ip} />} title="Clear Formatting" onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()} />
                <ToolbarSeparator />
              </>
            )}

            {show('color') && (
              <>
                <ColorPicker
                  color={editor.getAttributes('textStyle').color}
                  onChange={(c) => editor.chain().focus().setColor(c).run()}
                  onClear={() => editor.chain().focus().unsetColor().run()}
                  title="Text Color"
                  icon={<Icons.IconTextColor {...ip} />}
                />
                <ColorPicker
                  color={editor.getAttributes('highlight').color}
                  onChange={(c) => editor.chain().focus().toggleHighlight({ color: c }).run()}
                  onClear={() => editor.chain().focus().unsetHighlight().run()}
                  title="Highlight Color"
                  icon={<Icons.IconBgColor {...ip} />}
                />
                <ToolbarSeparator />
              </>
            )}

            {show('alignment') && (
              <>
                <ToolbarButton icon={<Icons.IconAlignLeft {...ip} />} title="Align Left" onClick={() => editor.chain().focus().setTextAlign('left').run()} active={editor.isActive({ textAlign: 'left' })} />
                <ToolbarButton icon={<Icons.IconAlignCenter {...ip} />} title="Align Center" onClick={() => editor.chain().focus().setTextAlign('center').run()} active={editor.isActive({ textAlign: 'center' })} />
                <ToolbarButton icon={<Icons.IconAlignRight {...ip} />} title="Align Right" onClick={() => editor.chain().focus().setTextAlign('right').run()} active={editor.isActive({ textAlign: 'right' })} />
                <ToolbarButton icon={<Icons.IconAlignJustify {...ip} />} title="Justify" onClick={() => editor.chain().focus().setTextAlign('justify').run()} active={editor.isActive({ textAlign: 'justify' })} />
                <ToolbarSeparator />
              </>
            )}

            {show('lists') && (
              <>
                <ToolbarButton icon={<Icons.IconBulletList {...ip} />} title="Bullet List" onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive('bulletList')} />
                <ToolbarButton icon={<Icons.IconOrderedList {...ip} />} title="Ordered List" onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive('orderedList')} />
                <ToolbarButton icon={<Icons.IconTaskList {...ip} />} title="Task List" onClick={() => editor.chain().focus().toggleTaskList().run()} active={editor.isActive('taskList')} />
                <ToolbarSeparator />
              </>
            )}

            {show('indent') && (
              <>
                <ToolbarButton icon={<Icons.IconIndent {...ip} />} title="Indent" onClick={() => editor.chain().focus().indent().run()} />
                <ToolbarButton icon={<Icons.IconOutdent {...ip} />} title="Outdent" onClick={() => editor.chain().focus().outdent().run()} />
                <ToolbarSeparator />
              </>
            )}

            {show('insert') && (
              <>
                <ToolbarButton icon={<Icons.IconLink {...ip} />} title="Insert Link" onClick={() => setShowLinkDialog(true)} active={editor.isActive('link')} />
                <ToolbarButton icon={<Icons.IconImage {...ip} />} title="Insert Image" onClick={() => setShowImageDialog(true)} />
                <ToolbarButton icon={<Icons.IconHorizontalRule {...ip} />} title="Horizontal Rule" onClick={() => editor.chain().focus().setHorizontalRule().run()} />
                <ToolbarButton icon={<Icons.IconBlockquote {...ip} />} title="Blockquote" onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive('blockquote')} />
                <ToolbarSeparator />
              </>
            )}

            {show('table') && (
              <>
                <TableGridPicker editor={editor} />
                <ToolbarSeparator />
              </>
            )}

            <ToolbarButton icon={<Icons.IconSearch {...ip} />} title="Find & Replace (Ctrl+H)" onClick={() => setShowFindReplace(!showFindReplace)} active={showFindReplace} />

            {show('fields') && fields && fields.length > 0 && (
              <>
                <ToolbarSeparator />
                <FieldsDropdown editor={editor} fields={fields} />
              </>
            )}
          </>
        )}
      </div>

      {mode === 'wysiwyg' && editor.isActive('table') && (
        <TableContextMenu editor={editor} collections={collections} />
      )}

      {showFindReplace && mode === 'wysiwyg' && (
        <FindReplaceBar editor={editor} onClose={() => setShowFindReplace(false)} />
      )}

      {showLinkDialog && <LinkDialog editor={editor} onClose={() => setShowLinkDialog(false)} />}
      {showImageDialog && <ImageDialog editor={editor} onClose={() => setShowImageDialog(false)} />}
    </div>
  )
}
