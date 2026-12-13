import { MetadataRoute } from 'next'

import { getRegion } from '@/lib/regions'
import { getArticles, getIndexableLocationPages } from '@/sanity/content'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://tidalpointpartners.com'
  // Date of the redesign; update when a page's content changes.
  const releaseOneLastModified = new Date('2026-12-13T00:00:00.000Z')
  const [articles, locations] = await Promise.all([
    getArticles(),
    getIndexableLocationPages(),
  ])

  return [
    {
      url: `${baseUrl}/`,
      lastModified: releaseOneLastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/business-value-assessment`,
      lastModified: releaseOneLastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: releaseOneLastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/sell-your-business`,
      lastModified: releaseOneLastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/build-business-value`,
      lastModified: releaseOneLastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources/what-is-my-business-worth`,
      lastModified: releaseOneLastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: releaseOneLastModified,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/locations`,
      lastModified: releaseOneLastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...articles.map((article) => ({
      url: `${baseUrl}${article.href}`,
      lastModified: new Date(article.date),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    // Only Sanity locations with a region page exist on the site.
    ...locations.filter((location) => getRegion(location.slug)).map((location) => ({
      url: `${baseUrl}/locations/${location.slug}`,
      lastModified: new Date(location.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${baseUrl}/contact`,
      lastModified: releaseOneLastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ]
}
