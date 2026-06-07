import { Node, mergeAttributes } from '@tiptap/core'
import { ReactRenderer } from '@tiptap/react'
import Suggestion, { type SuggestionOptions, type SuggestionProps } from '@tiptap/suggestion'
import type { TemplateField } from '../types'

export interface TemplateVariableOptions {
  HTMLAttributes: Record<string, unknown>
  suggestion: Partial<SuggestionOptions>
}

export const TemplateVariable = Node.create<TemplateVariableOptions>({
  name: 'templateVariable',
  group: 'inline',
  inline: true,
  selectable: false,
  atom: true,

  addOptions() {
    return {
      HTMLAttributes: {},
      suggestion: {
        char: '{{',
        allowSpaces: false,
        startOfLine: false,
      },
    }
  },

  addAttributes() {
    return {
      fieldName: {
        default: null,
        parseHTML: (element) => element.getAttribute('data-field-name'),
        renderHTML: (attributes) => ({
          'data-field-name': attributes.fieldName,
        }),
      },
    }
  },

  parseHTML() {
    return [{ tag: 'span[data-template-variable]' }]
  },

  renderHTML({ node, HTMLAttributes }) {
    return [
      'span',
      mergeAttributes(
        { 'data-template-variable': '', class: 'ph-template-variable' },
        this.options.HTMLAttributes,
        HTMLAttributes
      ),
      `{{${node.attrs.fieldName}}}`,
    ]
  },

  renderText({ node }) {
    return `{{${node.attrs.fieldName}}}`
  },

  addKeyboardShortcuts() {
    return {
      Backspace: () =>
        this.editor.commands.command(({ tr, state }) => {
          let isVariable = false
          const { selection } = state
          const { empty, anchor } = selection
          if (!empty) return false
          state.doc.nodesBetween(anchor - 1, anchor, (node, pos) => {
            if (node.type.name === this.name) {
              isVariable = true
              tr.insertText('', pos, pos + node.nodeSize)
            }
          })
          return isVariable
        }),
    }
  },

  addProseMirrorPlugins() {
    return [
      Suggestion({
        editor: this.editor,
        ...this.options.suggestion,
      }),
    ]
  },
})

export function buildSuggestionConfig(
  fieldsRef: React.RefObject<TemplateField[]>,
  component: React.ComponentType<SuggestionProps>
): Partial<SuggestionOptions> {
  return {
    char: '{{',
    allowSpaces: false,
    items: ({ query }) => {
      const fields = fieldsRef.current ?? []
      const q = query.toLowerCase()
      return fields
        .filter(
          (f) =>
            f.name.toLowerCase().includes(q) ||
            (f.label ?? '').toLowerCase().includes(q) ||
            f.category.toLowerCase().includes(q)
        )
        .slice(0, 20)
    },
    render: () => {
      let renderer: ReactRenderer

      return {
        onStart: (props) => {
          renderer = new ReactRenderer(component, {
            props,
            editor: props.editor,
          })
        },
        onUpdate: (props) => {
          renderer?.updateProps(props)
        },
        onKeyDown: (props) => {
          if (props.event.key === 'Escape') {
            renderer?.destroy()
            return true
          }
          return (renderer?.ref as any)?.onKeyDown?.(props) ?? false
        },
        onExit: () => {
          renderer?.destroy()
        },
      }
    },
    command: ({ editor, range, props }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .insertContent({
          type: 'templateVariable',
          attrs: { fieldName: (props as unknown as TemplateField).name },
        })
        .run()
    },
  }
}
