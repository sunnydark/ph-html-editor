import { Node, mergeAttributes, InputRule } from '@tiptap/core'
import { ReactRenderer } from '@tiptap/react'
import Suggestion, { type SuggestionOptions, type SuggestionProps } from '@tiptap/suggestion'
import tippy, { type Instance as TippyInstance } from 'tippy.js'
import type { TemplateField } from '../types'

export interface TemplateVariableOptions {
  HTMLAttributes: Record<string, unknown>
  suggestion: Partial<SuggestionOptions>
  fields: TemplateField[]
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
      fields: [],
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

  addInputRules() {
    const fields = this.options.fields
    return [
      new InputRule({
        find: /\{\{([A-Za-z0-9_. ]+)\}\}$/,
        handler: ({ state, range, match, chain }) => {
          const fieldName = match[1]
          const fieldExists = fields.some((f) => f.name === fieldName)
          if (!fieldExists) return null
          chain().deleteRange(range).insertContentAt(range.from, {
            type: 'templateVariable',
            attrs: { fieldName },
          }).run()
        },
      }),
    ]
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
      let popup: TippyInstance[]

      return {
        onStart: (props) => {
          renderer = new ReactRenderer(component, {
            props,
            editor: props.editor,
          })

          if (!props.clientRect) return

          popup = tippy('body', {
            getReferenceClientRect: props.clientRect as () => DOMRect,
            appendTo: () => document.body,
            content: renderer.element,
            showOnCreate: true,
            interactive: true,
            trigger: 'manual',
            placement: 'bottom-start',
          })
        },
        onUpdate: (props) => {
          renderer?.updateProps(props)

          if (!props.clientRect) return
          popup?.[0]?.setProps({
            getReferenceClientRect: props.clientRect as () => DOMRect,
          })
        },
        onKeyDown: (props) => {
          if (props.event.key === 'Escape') {
            popup?.[0]?.hide()
            return true
          }
          return (renderer?.ref as any)?.onKeyDown?.(props) ?? false
        },
        onExit: () => {
          popup?.[0]?.destroy()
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
