import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'
import { draftMode } from 'next/headers'

import { PageSchema } from '@/components/PageSchema'
import {
  ArticleGrid,
  CtaBand,
  Eyebrow,
  FeaturedArticle,
  NewsletterSignup,
  PhotoBackdrop,
  Section,
  SiteContainer,
  SiteShell,
  TopicTabs,
  primaryAction,
  snapshotAction,
  type ArticleCardData,
} from '@/components/site'
import { topicBySlug, topicFor, topics } from '@/lib/topics'
import { getArticles, type ArticleSummary } from '@/sanity/content'

const title = 'Practical advice for owners thinking about selling, now or later'
const description =
  'Practical advice for owners of privately held businesses in Southern New England thinking about selling, now or later: selling, valuation and building value.'

export const metadata: Metadata = {
  title: 'Insights for Business Owners',
  description,
  // Topic views (?topic=…) are the same page filtered; they all point here.
  alternates: { canonical: '/articles' },
  openGraph: {
    title: 'Insights for Business Owners | Tidal Point Partners',
    description,
    url: '/articles',
    type: 'website',
    images: [shareImage],
  },
}

function toCard(article: ArticleSummary): ArticleCardData {
  const topic = topicFor(article.category).label
  return {
    href: article.href,
    title: article.title,
    topic: article.draft ? `Draft · ${topic}` : topic,
    description: article.description,
    image: article.featuredImage,
    imageAlt: article.featuredImageAlt,
  }
}

export default async function Articles({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>
}) {
  const { isEnabled: previewing } = await draftMode()
  const [articles, query] = await Promise.all([getArticles({ previewing }), searchParams])

  // Tabs only for topics that have articles, so no tab leads to an empty list.
  const used = new Set(articles.map((article) => topicFor(article.category).slug))
  const available = topics.filter((topic) => used.has(topic.slug))
  const requested = topicBySlug(Array.isArray(query.topic) ? query.topic[0] : query.topic)
  const current = requested && used.has(requested.slug) ? requested : undefined

  const shown = current
    ? articles.filter((article) => topicFor(article.category).slug === current.slug)
    : articles
  // Newest first; an article marked “featured” in Sanity leads.
  const featured = shown.find((article) => article.featured) ?? shown[0]
  const rest = shown.filter((article) => article !== featured)

  const tabs = [
    { label: 'All', href: '/articles', current: !current },
    ...available.map((topic) => ({
      label: topic.label,
      href: `/articles?topic=${topic.slug}`,
      current: current?.slug === topic.slug,
    })),
  ]

  return (
    <SiteShell>
      <PageSchema path="/articles" name="Insights" description={description} type="CollectionPage" />

      <section className="relative isolate overflow-hidden bg-ink text-white">
        <PhotoBackdrop src="/images/site/home-hvac-ductwork.jpg" priority />
        <SiteContainer className="relative flex flex-col gap-[1.125rem] pt-14 pb-12 sm:pt-16 lg:pt-24 lg:pb-20">
          <Eyebrow dark>Insights</Eyebrow>
          <h1 className="max-w-[53.75rem] font-heading text-display font-bold text-balance">{title}</h1>
          {tabs.length > 1 && (
            <div className="pt-2">
              <TopicTabs tabs={tabs} label="Filter insights by topic" dark />
            </div>
          )}
        </SiteContainer>
      </section>

      <Section labelledBy="articles-heading" spacing="none">
        <div className="flex flex-col gap-14 pt-14 pb-20 sm:pt-16 lg:pb-24">
          <h2 id="articles-heading" className="sr-only">
            {current ? `${current.label} articles` : 'All articles'}
          </h2>
          {/* Announce the filtered list to screen readers after a tab is chosen. */}
          <p className="sr-only" role="status">
            {shown.length} {shown.length === 1 ? 'article' : 'articles'}
            {current ? ` about ${current.label.toLowerCase()}` : ''}
          </p>
          {featured && <FeaturedArticle article={toCard(featured)} headingLevel="h3" />}
          {rest.length > 0 && <ArticleGrid articles={rest.map(toCard)} headingLevel="h3" />}
          {shown.length === 0 && <p className="text-body">New articles are on the way.</p>}
        </div>
      </Section>

      <Section tone="cedar" spacing="compact">
        <NewsletterSignup />
      </Section>

      <CtaBand
        title="Curious what your business is worth?"
        lead="Get your free snapshot report instantly."
        action={snapshotAction}
        secondary={{ ...primaryAction, label: 'Or talk to us about selling' }}
      />
    </SiteShell>
  )
}
