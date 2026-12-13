import {getArticles} from '@/sanity/content'
import {regions} from '@/lib/regions'

const baseUrl = 'https://tidalpointpartners.com'

function clean(value: string) {
  return value.replace(/\s+/g, ' ').trim()
}

export async function GET() {
  const articles = await getArticles()

  const articleLinks = articles.map(
    (article) =>
      `- [${clean(article.title)}](${baseUrl}${article.href}): ${clean(article.description)}`,
  )

  const locationLinks = regions.map(
    (region) => `- [${region.name}](${baseUrl}/locations/${region.slug}): ${region.seoDescription}`,
  )

  const content = [
    '# Tidal Point Partners',
    '',
    '> A business brokerage for owners of privately held businesses across Southern New England, built around one goal: the highest price your business can support.',
    '',
    'Tidal Point Partners is based in Plymouth, Massachusetts. Jeff Lortz leads every sale personally, from preparing the business through closing. Owners selling in three to five years can work with a Tidal Point value creation advisor first, and sell with Tidal Point when they are ready. Phone: (774) 203-4525. Tidal Point Partners is not affiliated with other similarly named advisory firms.',
    '',
    '## Core Pages',
    '',
    `- [Home](${baseUrl}/): How Tidal Point finds the value levers in a business and puts them to work in a sale.`,
    `- [How we raise your price](${baseUrl}/sell-your-business): Selling your business with Tidal Point, from preparation through closing.`,
    `- [Planning ahead](${baseUrl}/build-business-value): For owners selling in three to five years: build the value now, sell it when ready.`,
    `- [Free Business Value Snapshot](${baseUrl}/business-value-assessment): A value range, what a buyer would notice and the levers most likely to raise your price.`,
    `- [What is my business worth?](${baseUrl}/resources/what-is-my-business-worth): How buyers evaluate earnings, owner dependence, customers, systems, risk and growth.`,
    `- [About](${baseUrl}/about): The firm and its founder, Jeff Lortz.`,
    `- [Insights](${baseUrl}/articles): Practical articles for owners thinking about selling, now or later.`,
    '',
    '## Where We Work',
    '',
    ...locationLinks,
    '',
    '## Selected Insights',
    '',
    ...articleLinks,
    '',
    '## Contact',
    '',
    `- [Talk to us about selling](${baseUrl}/contact): A confidential conversation. Free, with no obligation.`,
    '',
  ].join('\n')

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
    },
  })
}
