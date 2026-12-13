import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import {
  ArticleBody,
  ArticleColumn,
  ArticleHeader,
  ArticleNote,
  ArticlePhotoFrame,
  InsightsStrip,
  PhotoBlock,
  Section,
  SiteShell,
  articleTextLink,
  SnapshotPrompt,
  snapshotAction,
} from '@/components/site'
import { formatDate } from '@/lib/formatDate'
import { toInsightLink } from '@/lib/insight-links'
import { readingMinutes } from '@/lib/reading-time'
import { topicFor } from '@/lib/topics'
import { getArticle, getArticleSlugs, getArticles, type ArticleDocument } from '@/sanity/content'
import { articleEditorial } from '../editorial'

const siteUrl = 'https://tidalpointpartners.com'

/** About the author (mockup: Article). */
const authorBio =
  'Jeff Lortz is the founder of Tidal Point Partners and leads every sale. He was previously CEO of two private-equity-backed companies.'

/** Articles about owner dependence get the mockup's matching snapshot prompt. */
const ownerDependenceArticles = new Set([
  'why-your-business-still-runs-through-you',
  'how-to-set-decision-rights-without-losing-control',
])

export async function generateStaticParams() {
  return (await getArticleSlugs()).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const { isEnabled: previewing } = await draftMode()
  const article = await getArticle(slug, { previewing })
  if (!article) return {}
  const canonical = article.canonicalUrl ?? `/articles/${slug}`
  return {
    title: article.seoTitle ?? article.title,
    description: article.metaDescription ?? article.description,
    alternates: { canonical },
    // Only set when the article opts out; otherwise the layout's preview noindex applies.
    ...(article.noIndex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title: article.socialTitle ?? article.title,
      description: article.socialDescription ?? article.description,
      url: canonical,
      type: 'article',
      publishedTime: article.date,
      modifiedTime: article.updatedAt,
      images: [article.socialImage ?? article.featuredImage ?? shareImage],
    },
  }
}

function ArticleSchema({ article, topic }: { article: ArticleDocument; topic: string }) {
  const url = `${siteUrl}${article.href}`
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url}#article`,
      mainEntityOfPage: url,
      headline: article.title,
      description: article.description,
      datePublished: article.date,
      dateModified: article.updatedAt ?? article.date,
      articleSection: topic,
      author: {
        '@type': 'Person',
        name: article.author.name,
        ...(article.author.name === 'Jeff Lortz'
          ? { '@id': `${siteUrl}/about#person`, jobTitle: 'Founder', url: `${siteUrl}/about` }
          : {
              jobTitle: article.author.role,
              ...(article.author.profileUrl ? { url: new URL(article.author.profileUrl, siteUrl).href } : {}),
            }),
        worksFor: { '@id': `${siteUrl}/#organization` },
      },
      publisher: { '@id': `${siteUrl}/#organization` },
      image: article.featuredImage,
      inLanguage: 'en-US',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Insights', item: `${siteUrl}/articles` },
        { '@type': 'ListItem', position: 3, name: article.title, item: url },
      ],
    },
  ]
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { isEnabled: previewing } = await draftMode()
  const article = await getArticle(slug, { previewing })
  if (!article) notFound()

  const topic = topicFor(article.category)
  // Related: same topic first, then the newest.
  const others = (await getArticles()).filter((item) => item._id !== article._id)
  const related = [
    ...others.filter((item) => topicFor(item.category).slug === topic.slug),
    ...others.filter((item) => topicFor(item.category).slug !== topic.slug),
  ]
    .slice(0, 3)
    .map(toInsightLink)

  // Reviewed staging copy: shown on previews only (see editorial.ts).
  const [intro, ...guideLinks] = process.env.VERCEL_ENV === 'production' ? [] : (articleEditorial[slug] ?? [])
  const prompt = ownerDependenceArticles.has(slug)
    ? {
        title: 'How much does your business depend on you?',
        lead: 'Your free value snapshot shows it, and what it may be costing you.',
      }
    : { title: 'Curious what your business is worth?', lead: 'Get your free value snapshot in a few minutes.' }

  return (
    <SiteShell>
      <ArticleSchema article={article} topic={topic.label} />

      <article>
        <ArticleHeader
          topic={{ label: topic.label, href: `/articles?topic=${topic.slug}` }}
          title={article.title}
          lead={article.description}
          byline={
            <>
              {article.author.name} · <time dateTime={article.date}>{formatDate(article.date)}</time> ·{' '}
              {readingMinutes(article.body)} min read
            </>
          }
        />

        <ArticlePhotoFrame>
          <PhotoBlock
            ratio="banner"
            src={article.featuredImage}
            alt={article.featuredImageAlt ?? ''}
            placeholder="Article photo"
            sizes="(min-width: 1088px) 1024px, 100vw"
            priority
          />
        </ArticlePhotoFrame>

        <ArticleColumn>
          {intro && <p className="text-article text-ink">{intro}</p>}
          <ArticleBody value={article.body} />

          {guideLinks.length > 0 && (
            <section aria-labelledby="related-guides" className="flex flex-col gap-3 pt-4">
              <h2 id="related-guides" className="font-heading text-h3 font-bold">
                Related guides and next steps
              </h2>
              <ul className="flex list-disc flex-col gap-2 pl-6 text-article">
                {guideLinks.map(([destination, label]) => (
                  <li key={destination}>
                    <Link
                      href={destination.startsWith('/') ? destination : `/articles/${destination}`}
                      className={articleTextLink}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="pt-4">
            <SnapshotPrompt title={prompt.title} lead={prompt.lead} action={snapshotAction} />
          </div>

          {article.sources && article.sources.length > 0 && (
            <ArticleNote id="sources-heading" title="Sources and further reading">
              <ol className="flex list-decimal flex-col gap-2 pl-6 text-small text-body">
                {article.sources.map((source) => (
                  <li key={source._key}>
                    {source.url ? (
                      <a href={source.url} className={articleTextLink}>
                        {source.title}
                      </a>
                    ) : (
                      <span className="font-semibold text-ink">{source.title}</span>
                    )}
                    {source.publisher && <span> ({source.publisher})</span>}
                  </li>
                ))}
              </ol>
            </ArticleNote>
          )}

          <ArticleNote id="author-heading" title="About the author">
            <p className="text-body">
              {article.author.name === 'Jeff Lortz' ? authorBio : article.author.shortBio}
            </p>
          </ArticleNote>
        </ArticleColumn>
      </article>

      {related.length > 0 && (
        <Section labelledBy="related-heading" spacing="compact" className="border-t border-line">
          <InsightsStrip id="related-heading" title="Related insights" items={related} />
        </Section>
      )}
    </SiteShell>
  )
}
