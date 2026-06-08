import React, { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { TextStyle, FontFamily, FontSize, Color } from '@tiptap/extension-text-style'
import Underline from '@tiptap/extension-underline'
import Highlight from '@tiptap/extension-highlight'
import TextAlign from '@tiptap/extension-text-align'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import { Table, TableCell, TableHeader } from '@tiptap/extension-table'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Placeholder from '@tiptap/extension-placeholder'

import { TemplateVariable, buildSuggestionConfig } from './extensions/TemplateVariable'
import { RepeatableTableRow } from './extensions/RepeatableTableRow'
import { TemplateBlock } from './extensions/TemplateBlock'
import { IndentExtension } from './extensions/Indent'
import { SearchReplaceExtension } from './extensions/SearchReplace'
import { Toolbar } from './components/toolbar/Toolbar'
import { SourceView } from './components/source-view/SourceView'
import { FieldSuggestionList } from './components/suggestion/FieldSuggestion'
import { formatHtml } from './utils/formatHtml'
import type { PhHtmlEditorProps, PhHtmlEditorRef, EditorMode, TemplateField, TemplateCollection } from './types'

import './styles/editor.css'

function buildExtensions(fields: TemplateField[], collections: TemplateCollection[], placeholder?: string, fieldsRef?: React.RefObject<TemplateField[]>) {
  const extensions: any[] = [
    StarterKit.configure({
      heading: { levels: [1, 2, 3, 4, 5, 6] },
    }),
    Underline,
    TextStyle,
    FontFamily,
    FontSize,
    Color,
    Highlight.configure({ multicolor: true }),
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),
    Image.configure({ inline: false, allowBase64: true }),
    Link.configure({ openOnClick: false, autolink: true }),
    Subscript,
    Superscript,
    Table.configure({ resizable: true }),
    RepeatableTableRow,
    TableCell,
    TableHeader,
    TaskList,
    TaskItem.configure({ nested: true }),
    IndentExtension,
    SearchReplaceExtension,
    TemplateBlock,
  ]

  if (placeholder) {
    extensions.push(Placeholder.configure({ placeholder }))
  }

  if (fields.length > 0 && fieldsRef) {
    extensions.push(
      TemplateVariable.configure({
        fields,
        suggestion: buildSuggestionConfig(fieldsRef, FieldSuggestionList),
      })
    )
  }

  return extensions
}

export const PhHtmlEditor = React.forwardRef<PhHtmlEditorRef, PhHtmlEditorProps>(
  (props, ref) => {
    const {
      value = '',
      onChange,
      fields = [],
      collections = [],
      mode: initialMode = 'wysiwyg',
      readOnly = false,
      toolbar,
      className,
      style,
      placeholder,
      sourceLanguage = 'html',
      minHeight = 300,
      maxHeight,
      theme = 'light',
    } = props

    const [mode, setMode] = useState<EditorMode>(initialMode)
    const [sourceValue, setSourceValue] = useState(value)
    const [isFullscreen, setIsFullscreen] = useState(false)
    const isInternalChange = useRef(false)
    const fieldsRef = useRef<TemplateField[]>(fields)
    fieldsRef.current = fields

    const editor = useEditor({
      extensions: buildExtensions(fields, collections, placeholder, fieldsRef),
      content: value,
      editable: !readOnly,
      onUpdate: ({ editor: ed }) => {
        if (isInternalChange.current) return
        const html = ed.getHTML()
        setSourceValue(html)
        onChange?.(html)
      },
    })

    useEffect(() => {
      if (!editor || editor.isDestroyed) return
      editor.setEditable(!readOnly)
    }, [editor, readOnly])

    useEffect(() => {
      if (!editor || editor.isDestroyed) return
      const currentHTML = editor.getHTML()
      if (value !== currentHTML) {
        isInternalChange.current = true
        editor.commands.setContent(value, { emitUpdate: false })
        setSourceValue(value)
        isInternalChange.current = false
      }
    }, [value, editor])

    const handleModeSwitch = useCallback(
      (newMode: EditorMode) => {
        if (newMode === 'wysiwyg' && editor) {
          isInternalChange.current = true
          editor.commands.setContent(sourceValue, { emitUpdate: false })
          isInternalChange.current = false
          onChange?.(sourceValue)
        } else if (newMode === 'source' && editor) {
          setSourceValue(formatHtml(editor.getHTML()))
        }
        setMode(newMode)
      },
      [editor, sourceValue, onChange]
    )

    const handleSourceChange = useCallback(
      (newValue: string) => {
        setSourceValue(newValue)
        onChange?.(newValue)
      },
      [onChange]
    )

    useImperativeHandle(
      ref,
      () => ({
        getHTML: () => {
          if (mode === 'source') return sourceValue
          return editor?.getHTML() ?? ''
        },
        getText: () => editor?.getText() ?? '',
        setHTML: (html: string) => {
          isInternalChange.current = true
          editor?.commands.setContent(html, { emitUpdate: false })
          setSourceValue(html)
          isInternalChange.current = false
        },
        focus: () => { editor?.commands.focus() },
        clear: () => {
          editor?.commands.clearContent()
          setSourceValue('')
        },
        getEditor: () => editor ?? null,
      }),
      [editor, mode, sourceValue]
    )

    const rootClass = [
      'ph-html-editor',
      `ph-theme-${theme}`,
      isFullscreen ? 'ph-fullscreen' : '',
      readOnly ? 'ph-readonly' : '',
      className ?? '',
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <div className={rootClass} style={style}>
        {!readOnly && (
          <Toolbar
            editor={editor}
            mode={mode}
            onModeSwitch={handleModeSwitch}
            onFullscreen={() => setIsFullscreen((f) => !f)}
            isFullscreen={isFullscreen}
            config={toolbar}
            fields={fields}
            collections={collections}
          />
        )}
        <div
          className="ph-editor-body"
          style={{
            minHeight,
            maxHeight: maxHeight || undefined,
            overflowY: maxHeight ? 'auto' : undefined,
          }}
        >
          {mode === 'wysiwyg' ? (
            <EditorContent editor={editor} className="ph-editor-content" />
          ) : (
            <SourceView
              value={sourceValue}
              onChange={handleSourceChange}
              language={sourceLanguage}
              readOnly={readOnly}
              theme={theme}
            />
          )}
        </div>
      </div>
    )
  }
)

PhHtmlEditor.displayName = 'PhHtmlEditor'
