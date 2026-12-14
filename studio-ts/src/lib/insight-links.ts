import type { InsightLink } from '@/components/site'
import { getArticles, type ArticleSummary } from '@/sanity/content'
import { topicFor } from '@/lib/topics'

export const toInsightLink = (article: ArticleSummary): InsightLink => ({
  category: topicFor(article.category).label,
  title: article.title,
  href: article.href,
  image: article.featuredImage || undefined,
})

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
      .map(toInsightLink)
  } catch (error) {
    console.error('Could not load insights', error)
    return []
  }
}
