import { useEffect, useRef } from 'react'
import { EditorView } from '@codemirror/view'
import { EditorState } from '@codemirror/state'
import { basicSetup } from 'codemirror'
import { html } from '@codemirror/lang-html'
import { xml } from '@codemirror/lang-xml'
import { json } from '@codemirror/lang-json'
import { oneDark } from '@codemirror/theme-one-dark'
import type { LanguageMode } from '../../types'

interface SourceViewProps {
  value: string
  onChange: (value: string) => void
  language: LanguageMode
  readOnly: boolean
  theme: 'light' | 'dark'
}

const languageExtensions = {
  html: () => html(),
  xml: () => xml(),
  json: () => json(),
}

export function SourceView({ value, onChange, language, readOnly, theme }: SourceViewProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef<EditorView | null>(null)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  useEffect(() => {
    if (!containerRef.current) return

    const langExtension = languageExtensions[language]()

    const state = EditorState.create({
      doc: value,
      extensions: [
        basicSetup,
        langExtension,
        ...(theme === 'dark' ? [oneDark] : []),
        EditorState.readOnly.of(readOnly),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString())
          }
        }),
        EditorView.theme({
          '&': { height: '100%', fontSize: '13px' },
          '.cm-scroller': { overflow: 'auto' },
        }),
      ],
    })

    const view = new EditorView({ state, parent: containerRef.current })
    viewRef.current = view

    return () => {
      view.destroy()
      viewRef.current = null
    }
  }, [language, theme, readOnly])

  useEffect(() => {
    const view = viewRef.current
    if (!view) return
    const currentDoc = view.state.doc.toString()
    if (currentDoc !== value) {
      view.dispatch({
        changes: { from: 0, to: currentDoc.length, insert: value },
      })
    }
  }, [value])

  return <div ref={containerRef} className="ph-source-view" />
}
