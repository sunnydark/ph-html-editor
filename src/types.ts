import type { Editor } from '@tiptap/core'
import type { ReactNode } from 'react'

export interface TemplateField {
  name: string
  label?: string
  category: string
}

export interface TemplateCollection {
  name: string
  label?: string
  fields?: TemplateField[]
}

export type EditorMode = 'wysiwyg' | 'source'

export type LanguageMode = 'html' | 'xml' | 'json'

export type ToolbarGroup =
  | 'history'
  | 'formatting'
  | 'font'
  | 'color'
  | 'alignment'
  | 'lists'
  | 'indent'
  | 'insert'
  | 'table'
  | 'fields'
  | 'view'

export interface ToolbarConfig {
  hidden?: ToolbarGroup[]
  renderToolbar?: (editor: Editor) => ReactNode
}

export interface PhHtmlEditorProps {
  value?: string
  onChange?: (html: string) => void
  fields?: TemplateField[]
  collections?: TemplateCollection[]
  mode?: EditorMode
  readOnly?: boolean
  toolbar?: ToolbarConfig
  className?: string
  style?: React.CSSProperties
  placeholder?: string
  sourceLanguage?: LanguageMode
  minHeight?: number
  maxHeight?: number
  theme?: 'light' | 'dark'
}

export interface PhHtmlEditorRef {
  getHTML(): string
  getText(): string
  setHTML(html: string): void
  focus(): void
  clear(): void
  getEditor(): Editor | null
}
