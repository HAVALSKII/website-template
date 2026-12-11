
/**
 * Извлекает текст из AST Nuxt Content (Minimark).
 */
function extractText(node: unknown): string {
  if (typeof node === 'string') {
    return node
  }

  if (Array.isArray(node)) {
    // Узел Minimark: [tag, props, children]
    if (typeof node[0] === 'string') {
      return node.slice(2).map(extractText).join(' ')
    }

    return node.map(extractText).join(' ')
  }

  if (typeof node !== 'object' || node === null) {
    return ''
  }

  const item = node as Record<string, unknown>

  // Корневой объект Minimark
  if (Array.isArray(item.value)) {
    return extractText(item.value)
  }

  if (Array.isArray(item.children)) {
    return extractText(item.children)
  }

  return ''
}

/**
 * Рассчитывает примерное время чтения статьи.
 */
export function calculateReadingTime(
  content: unknown,
  wordsPerMinute = 200,
): number {
  const text = extractText(content).trim()

  const words = text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? []

  return Math.max(1, Math.ceil(words.length / wordsPerMinute))
}
