import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from 'react'
import type { SuggestionProps } from '@tiptap/suggestion'
import type { TemplateField } from '../../types'

export interface FieldSuggestionListRef {
  onKeyDown: (props: { event: KeyboardEvent }) => boolean
}

export const FieldSuggestionList = forwardRef<FieldSuggestionListRef, SuggestionProps>(
  (props, ref) => {
    const [selectedIndex, setSelectedIndex] = useState(0)
    const items = props.items as TemplateField[]

    const grouped = useMemo(() => {
      const map = new Map<string, TemplateField[]>()
      for (const field of items) {
        const list = map.get(field.category) ?? []
        list.push(field)
        map.set(field.category, list)
      }
      return Array.from(map.entries())
    }, [items])

    const flatItems = useMemo(() => items, [items])

    const selectItem = useCallback(
      (index: number) => {
        const item = flatItems[index]
        if (item) {
          props.command(item as any)
        }
      },
      [flatItems, props]
    )

    useEffect(() => {
      setSelectedIndex(0)
    }, [items])

    useImperativeHandle(ref, () => ({
      onKeyDown: ({ event }) => {
        if (event.key === 'ArrowUp') {
          setSelectedIndex((i) => (i - 1 + flatItems.length) % flatItems.length)
          return true
        }
        if (event.key === 'ArrowDown') {
          setSelectedIndex((i) => (i + 1) % flatItems.length)
          return true
        }
        if (event.key === 'Enter') {
          selectItem(selectedIndex)
          return true
        }
        return false
      },
    }))

    if (!items.length) {
      return (
        <div className="ph-suggestion-list">
          <div className="ph-suggestion-empty">No fields found</div>
        </div>
      )
    }

    let globalIndex = 0
    return (
      <div className="ph-suggestion-list">
        {grouped.map(([category, fields]) => (
          <div key={category} className="ph-suggestion-group">
            <div className="ph-suggestion-category">{category}</div>
            {fields.map((field) => {
              const idx = globalIndex++
              return (
                <button
                  key={field.name}
                  className={`ph-suggestion-item ${idx === selectedIndex ? 'ph-suggestion-item--active' : ''}`}
                  onClick={() => selectItem(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  type="button"
                >
                  <span className="ph-suggestion-item-name">
                    {field.label ?? field.name}
                  </span>
                  <span className="ph-suggestion-item-code">
                    {`{{${field.name}}}`}
                  </span>
                </button>
              )
            })}
          </div>
        ))}
      </div>
    )
  }
)

FieldSuggestionList.displayName = 'FieldSuggestionList'
