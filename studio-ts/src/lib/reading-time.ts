/** Minutes to read a Sanity article body, at about 230 words a minute. */
export function readingMinutes(body: Array<Record<string, unknown>>) {
  let words = 0
  const count = (text: unknown) => {
    if (typeof text === 'string') words += text.split(/\s+/).filter(Boolean).length
  }
  for (const block of body ?? []) {
    if (Array.isArray(block.children)) {
      for (const span of block.children as Array<Record<string, unknown>>) count(span.text)
    }
    count(block.body)
    count(block.title)
    count(block.caption)
    if (Array.isArray(block.questions)) block.questions.forEach(count)
  }
  return Math.max(1, Math.round(words / 230))
}
