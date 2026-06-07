import { Extension } from '@tiptap/core'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'

export interface SearchReplaceStorage {
  searchTerm: string
  matchIndex: number
  matchCount: number
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    searchReplace: {
      setSearchTerm: (term: string) => ReturnType
      findNext: () => ReturnType
      findPrev: () => ReturnType
      replaceOne: (replacement: string) => ReturnType
      replaceAll: (replacement: string) => ReturnType
      clearSearch: () => ReturnType
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Storage {
    searchReplace: SearchReplaceStorage
  }
}

interface SearchState {
  searchTerm: string
  matches: Array<{ from: number; to: number }>
  matchIndex: number
  decorations: DecorationSet
}

const searchPluginKey = new PluginKey('searchReplace')

function findMatches(doc: any, term: string): Array<{ from: number; to: number }> {
  if (!term) return []
  const matches: Array<{ from: number; to: number }> = []
  const lowerTerm = term.toLowerCase()

  doc.descendants((node: any, pos: number) => {
    if (!node.isText) return
    const text = node.text!.toLowerCase()
    let index = text.indexOf(lowerTerm)
    while (index !== -1) {
      matches.push({ from: pos + index, to: pos + index + term.length })
      index = text.indexOf(lowerTerm, index + 1)
    }
  })

  return matches
}

function buildDecorations(
  doc: any,
  matches: Array<{ from: number; to: number }>,
  activeIndex: number
): DecorationSet {
  if (!matches.length) return DecorationSet.empty
  const decorations = matches.map((match, i) =>
    Decoration.inline(match.from, match.to, {
      class: i === activeIndex ? 'ph-search-active' : 'ph-search-match',
    })
  )
  return DecorationSet.create(doc, decorations)
}

export const SearchReplaceExtension = Extension.create({
  name: 'searchReplace',

  addStorage() {
    return {
      searchTerm: '',
      matchIndex: 0,
      matchCount: 0,
    }
  },

  addCommands() {
    return {
      setSearchTerm:
        (term: string) =>
        ({ editor, dispatch, tr }) => {
          if (dispatch) {
            tr.setMeta(searchPluginKey, { type: 'setSearch', term })
            dispatch(tr)
          }
          editor.storage.searchReplace.searchTerm = term
          return true
        },
      findNext:
        () =>
        ({ editor, dispatch, tr }) => {
          if (dispatch) {
            tr.setMeta(searchPluginKey, { type: 'nextMatch' })
            dispatch(tr)
          }
          return true
        },
      findPrev:
        () =>
        ({ editor, dispatch, tr }) => {
          if (dispatch) {
            tr.setMeta(searchPluginKey, { type: 'prevMatch' })
            dispatch(tr)
          }
          return true
        },
      replaceOne:
        (replacement: string) =>
        ({ editor, state, dispatch, tr }) => {
          const pluginState = searchPluginKey.getState(state) as SearchState | undefined
          if (!pluginState || !pluginState.matches.length) return false
          const match = pluginState.matches[pluginState.matchIndex]
          if (!match) return false
          if (dispatch) {
            tr.insertText(replacement, match.from, match.to)
            tr.setMeta(searchPluginKey, { type: 'afterReplace' })
            dispatch(tr)
          }
          return true
        },
      replaceAll:
        (replacement: string) =>
        ({ editor, state, dispatch, tr }) => {
          const pluginState = searchPluginKey.getState(state) as SearchState | undefined
          if (!pluginState || !pluginState.matches.length) return false
          if (dispatch) {
            const matches = [...pluginState.matches].reverse()
            for (const match of matches) {
              tr.insertText(replacement, match.from, match.to)
            }
            tr.setMeta(searchPluginKey, { type: 'afterReplace' })
            dispatch(tr)
          }
          return true
        },
      clearSearch:
        () =>
        ({ dispatch, tr }) => {
          if (dispatch) {
            tr.setMeta(searchPluginKey, { type: 'clear' })
            dispatch(tr)
          }
          return true
        },
    }
  },

  addProseMirrorPlugins() {
    const editor = this.editor

    return [
      new Plugin<SearchState>({
        key: searchPluginKey,
        state: {
          init(): SearchState {
            return {
              searchTerm: '',
              matches: [],
              matchIndex: 0,
              decorations: DecorationSet.empty,
            }
          },
          apply(tr, prev, _oldState, newState): SearchState {
            const meta = tr.getMeta(searchPluginKey)
            if (!meta) {
              if (tr.docChanged && prev.searchTerm) {
                const matches = findMatches(newState.doc, prev.searchTerm)
                const matchIndex = Math.min(prev.matchIndex, Math.max(0, matches.length - 1))
                editor.storage.searchReplace.matchCount = matches.length
                editor.storage.searchReplace.matchIndex = matchIndex
                return {
                  searchTerm: prev.searchTerm,
                  matches,
                  matchIndex,
                  decorations: buildDecorations(newState.doc, matches, matchIndex),
                }
              }
              return prev
            }

            switch (meta.type) {
              case 'setSearch': {
                const term = meta.term as string
                const matches = findMatches(newState.doc, term)
                editor.storage.searchReplace.searchTerm = term
                editor.storage.searchReplace.matchCount = matches.length
                editor.storage.searchReplace.matchIndex = 0
                return {
                  searchTerm: term,
                  matches,
                  matchIndex: 0,
                  decorations: buildDecorations(newState.doc, matches, 0),
                }
              }
              case 'nextMatch': {
                if (!prev.matches.length) return prev
                const nextIndex = (prev.matchIndex + 1) % prev.matches.length
                editor.storage.searchReplace.matchIndex = nextIndex
                return {
                  ...prev,
                  matchIndex: nextIndex,
                  decorations: buildDecorations(newState.doc, prev.matches, nextIndex),
                }
              }
              case 'prevMatch': {
                if (!prev.matches.length) return prev
                const prevIndex =
                  (prev.matchIndex - 1 + prev.matches.length) % prev.matches.length
                editor.storage.searchReplace.matchIndex = prevIndex
                return {
                  ...prev,
                  matchIndex: prevIndex,
                  decorations: buildDecorations(newState.doc, prev.matches, prevIndex),
                }
              }
              case 'afterReplace': {
                const matches = findMatches(newState.doc, prev.searchTerm)
                const matchIndex = Math.min(prev.matchIndex, Math.max(0, matches.length - 1))
                editor.storage.searchReplace.matchCount = matches.length
                editor.storage.searchReplace.matchIndex = matchIndex
                return {
                  searchTerm: prev.searchTerm,
                  matches,
                  matchIndex,
                  decorations: buildDecorations(newState.doc, matches, matchIndex),
                }
              }
              case 'clear': {
                editor.storage.searchReplace.searchTerm = ''
                editor.storage.searchReplace.matchCount = 0
                editor.storage.searchReplace.matchIndex = 0
                return {
                  searchTerm: '',
                  matches: [],
                  matchIndex: 0,
                  decorations: DecorationSet.empty,
                }
              }
              default:
                return prev
            }
          },
        },
        props: {
          decorations(state) {
            return (this as any).getState(state)?.decorations ?? DecorationSet.empty
          },
        },
      }),
    ]
  },
})
