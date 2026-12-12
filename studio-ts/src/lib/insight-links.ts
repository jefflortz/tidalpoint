import type { InsightLink } from '@/components/site'
import { getArticles } from '@/sanity/content'

/**
 * Three real articles for an insights strip: featured ones first, then the newest.
 * Returns an empty list if Sanity can’t be reached, so the page still renders.
 */
export async function getInsightLinks(count = 3): Promise<InsightLink[]> {
  try {
    const articles = await getArticles()
    return [...articles]
      .sort((a, b) => Number(b.featured) - Number(a.featured))
      .slice(0, count)
      .map((article) => ({
        category: article.category || 'Insights',
        title: article.title,
        href: article.href,
      }))
  } catch (error) {
    console.error('Could not load insights', error)
    return []
  }
}
