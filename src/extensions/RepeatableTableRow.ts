import { TableRow } from '@tiptap/extension-table'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    repeatableTableRow: {
      setRowRepeat: (collection: string) => ReturnType
      unsetRowRepeat: () => ReturnType
    }
  }
}

const repeatDecorationKey = new PluginKey('repeatRowDecorations')

export const RepeatableTableRow = TableRow.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      repeatCollection: {
        default: null,
        parseHTML: (element) => element.getAttribute('data-repeat-collection') || null,
        renderHTML: (attributes) => {
          if (!attributes.repeatCollection) return {}
          return {
            'data-repeat-collection': attributes.repeatCollection,
            class: 'ph-repeat-row',
          }
        },
      },
    }
  },

  addCommands() {
    return {
      setRowRepeat:
        (collection: string) =>
        ({ tr, state }) => {
          const { selection } = state
          const pos = selection.$from
          for (let depth = pos.depth; depth > 0; depth--) {
            const node = pos.node(depth)
            if (node.type.name === 'tableRow') {
              const rowPos = pos.before(depth)
              tr.setNodeMarkup(rowPos, undefined, {
                ...node.attrs,
                repeatCollection: collection,
              })
              return true
            }
          }
          return false
        },
      unsetRowRepeat:
        () =>
        ({ tr, state }) => {
          const { selection } = state
          const pos = selection.$from
          for (let depth = pos.depth; depth > 0; depth--) {
            const node = pos.node(depth)
            if (node.type.name === 'tableRow') {
              const rowPos = pos.before(depth)
              tr.setNodeMarkup(rowPos, undefined, {
                ...node.attrs,
                repeatCollection: null,
              })
              return true
            }
          }
          return false
        },
    }
  },

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: repeatDecorationKey,
        props: {
          decorations: (state) => {
            const decorations: Decoration[] = []
            state.doc.descendants((node, pos) => {
              if (node.type.name === 'tableRow' && node.attrs.repeatCollection) {
                const label = document.createElement('span')
                label.className = 'ph-repeat-label'
                label.textContent = `↻ ${node.attrs.repeatCollection}`
                label.title = `This row repeats for each item in "${node.attrs.repeatCollection}"`
                decorations.push(
                  Decoration.widget(pos + 2, label, { side: -1 })
                )
              }
            })
            return DecorationSet.create(state.doc, decorations)
          },
        },
      }),
    ]
  },
})
