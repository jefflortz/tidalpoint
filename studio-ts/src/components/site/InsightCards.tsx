import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { SiteButton } from './Button'
import { PhotoBlock } from './PhotoBlock'

export type TopicTab = { label: string; href: string; current: boolean }

/**
 * The Insights hub's topic filter (mockup: Insights). Real links, so each
 * filtered list has its own address and works without JavaScript.
 */
export function TopicTabs({
  tabs,
  label = 'Topics',
  dark = false,
}: {
  tabs: TopicTab[]
  label?: string
  /** On an ink or salt marsh band. */
  dark?: boolean
}) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2.5">
        {tabs.map((tab) => (
          <li key={tab.href}>
            <Link
              href={tab.href}
              scroll={false}
              aria-current={tab.current ? 'page' : undefined}
              className={clsx(
                'inline-flex min-h-11 items-center rounded-full border px-4 text-small font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
                dark
                  ? tab.current
                    ? 'border-white bg-white text-ink focus-visible:outline-white'
                    : 'border-white/70 text-white hover:border-white focus-visible:outline-white'
                  : tab.current
                    ? 'border-ink bg-ink text-white focus-visible:outline-salt-marsh'
                    : 'border-muted/70 bg-white text-ink hover:border-ink focus-visible:outline-salt-marsh',
              )}
            >
              {tab.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export type ArticleCardData = {
  href: string
  title: string
  topic: string
  description?: string
  image?: string
  imageAlt?: string
}

/** The large featured article at the top of the Insights hub. */
export function FeaturedArticle({
  article,
  headingLevel: Heading = 'h2',
}: {
  article: ArticleCardData
  headingLevel?: 'h2' | 'h3'
}) {
  return (
    <Link
      href={article.href}
      className="group flex flex-col gap-8 rounded-card text-ink focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-salt-marsh lg:flex-row lg:items-center lg:gap-10"
    >
      <div className="min-w-0 lg:flex-[1_1_32.5rem]">
        {article.image ? (
          <div className="photo-wash relative aspect-[16/10] overflow-hidden rounded-card bg-photo-slot">
            <Image
              src={article.image}
              alt={article.imageAlt ?? ''}
              fill
              priority
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="object-cover"
            />
          </div>
        ) : (
          <PhotoBlock ratio="article" placeholder="Article photo" />
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-3.5 lg:flex-[1_1_25rem]">
        <p className="text-sm font-semibold text-cranberry">Featured · {article.topic}</p>
        <Heading className="font-heading text-h2-sm font-bold text-balance group-hover:text-salt-marsh">
          {article.title}
        </Heading>
        {article.description && <p className="text-lead text-body">{article.description}</p>}
        <p className="font-semibold text-salt-marsh group-hover:underline group-hover:underline-offset-4">
          Read the article <span aria-hidden="true">→</span>
        </p>
      </div>
    </Link>
  )
}

/** Article cards in a wrapping grid: topic, title and one line (mockup: Insights). */
export function ArticleGrid({
  articles,
  headingLevel: Heading = 'h2',
}: {
  articles: ArticleCardData[]
  headingLevel?: 'h2' | 'h3'
}) {
  return (
    <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <li key={article.href}>
          <Link
            href={article.href}
            className="group flex h-full flex-col gap-2.5 rounded-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-salt-marsh"
          >
            {article.image && (
              <span className="photo-wash relative mb-2 block aspect-[16/10] overflow-hidden rounded-card bg-photo-slot">
                <Image src={article.image} alt="" fill sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </span>
            )}
            <span className="text-sm font-semibold text-cranberry">{article.topic}</span>
            <Heading className="font-heading text-h3 font-bold group-hover:text-salt-marsh group-hover:underline group-hover:underline-offset-4">
              {article.title}
            </Heading>
            {article.description && <span className="text-base text-body">{article.description}</span>}
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** The dark prompt inside an article that points to the value snapshot (mockup: Article). */
export function SnapshotPrompt({
  title,
  lead,
  action,
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  action: { label: string; href: string }
}) {
  return (
    <aside className="flex flex-col gap-5 rounded-card bg-ink p-7 text-white sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-8">
      <div className="flex flex-col gap-1.5 sm:flex-[1_1_22rem]">
        <p className="font-heading text-h3 font-bold">{title}</p>
        {lead && <p className="text-on-dark">{lead}</p>}
      </div>
      <SiteButton href={action.href} variant="light">
        {action.label}
      </SiteButton>
    </aside>
  )
}
