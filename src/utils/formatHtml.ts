const VOID_ELEMENTS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr',
])

const INLINE_ELEMENTS = new Set([
  'a', 'abbr', 'b', 'bdi', 'bdo', 'br', 'cite', 'code', 'data',
  'del', 'dfn', 'em', 'i', 'ins', 'kbd', 'mark', 'q', 'rp', 'rt',
  'ruby', 's', 'samp', 'small', 'span', 'strong', 'sub', 'sup',
  'time', 'u', 'var', 'wbr',
])

export function formatHtml(html: string): string {
  if (!html) return ''

  let result = ''
  let indent = 0
  const tab = '  '

  // Normalize: remove existing whitespace between tags
  const normalized = html.replace(/>\s+</g, '><').trim()

  // Split into tokens (tags and text content)
  const tokens = normalized.match(/(<[^>]+>)|([^<]+)/g)
  if (!tokens) return html

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]

    if (token.startsWith('</')) {
      // Closing tag
      const tagName = token.match(/<\/(\w+)/)?.[1]?.toLowerCase() ?? ''
      if (!INLINE_ELEMENTS.has(tagName)) {
        indent--
        result += `${tab.repeat(Math.max(0, indent))}${token}\n`
      } else {
        result += token
      }
    } else if (token.startsWith('<')) {
      // Opening tag or self-closing
      const tagName = token.match(/<(\w+)/)?.[1]?.toLowerCase() ?? ''
      const isSelfClosing = token.endsWith('/>') || VOID_ELEMENTS.has(tagName)

      if (INLINE_ELEMENTS.has(tagName)) {
        result += token
      } else {
        result += `${tab.repeat(indent)}${token}\n`
        if (!isSelfClosing) {
          indent++
        }
      }
    } else {
      // Text content
      const trimmed = token.trim()
      if (trimmed) {
        // Check if previous token was a block-level opening tag
        const prevToken = i > 0 ? tokens[i - 1] : ''
        const prevTagName = prevToken.match(/<(\w+)/)?.[1]?.toLowerCase() ?? ''
        if (prevToken.startsWith('<') && !prevToken.startsWith('</') && !INLINE_ELEMENTS.has(prevTagName)) {
          result += `${tab.repeat(indent)}${trimmed}\n`
        } else {
          result += trimmed
        }
      }
    }
  }

  // Clean up: remove trailing spaces on lines, collapse multiple blank lines
  return result
    .split('\n')
    .map(line => line.trimEnd())
    .filter((line, i, arr) => !(line === '' && arr[i - 1] === ''))
    .join('\n')
    .trim()
}
