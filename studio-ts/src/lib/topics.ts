// Insights topics (mockup: Insights). Articles keep their Sanity category; this
// maps each category to one of the four topics shown on the site.

export const topics = [
  { slug: 'selling', label: 'Selling' },
  { slug: 'valuation', label: 'Valuation' },
  { slug: 'value-creation', label: 'Value creation' },
  { slug: 'local-markets', label: 'Local markets' },
] as const

export type Topic = (typeof topics)[number]

/** Topic for articles whose Sanity category isn't one of the four yet. */
const fallbackTopic = topics[2]

/**
 * A Sanity category named like a topic (“Selling”, “Valuation”, “Value creation”,
 * “Local markets”) files the article there. Any other category (today: Growth
 * Strategy, Leadership, Operations) counts as Value creation until it is retagged.
 */
export function topicFor(category?: string | null): Topic {
  const name = (category ?? '').trim().toLowerCase()
  return topics.find((topic) => topic.label.toLowerCase() === name) ?? fallbackTopic
}

export function topicBySlug(slug?: string | null): Topic | undefined {
  return topics.find((topic) => topic.slug === slug)
}
