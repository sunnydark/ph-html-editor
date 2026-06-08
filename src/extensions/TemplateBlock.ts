import { Node, mergeAttributes } from '@tiptap/core'

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    templateBlock: {
      setTemplateBlock: (collection: string) => ReturnType
      unsetTemplateBlock: () => ReturnType
    }
  }
}

export const TemplateBlock = Node.create({
  name: 'templateBlock',
  group: 'block',
  content: 'block+',
  defining: true,

  addAttributes() {
    return {
      collection: {
        default: null,
        parseHTML: (element) => element.getAttribute('data-collection'),
        renderHTML: (attributes) => ({
          'data-collection': attributes.collection,
        }),
      },
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-template-block]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      mergeAttributes(
        { 'data-template-block': '', class: 'ph-template-block' },
        HTMLAttributes
      ),
      0,
    ]
  },

  addCommands() {
    return {
      setTemplateBlock:
        (collection: string) =>
        ({ commands }) => {
          return commands.wrapIn(this.name, { collection })
        },
      unsetTemplateBlock:
        () =>
        ({ commands }) => {
          return commands.lift(this.name)
        },
    }
  },
})
