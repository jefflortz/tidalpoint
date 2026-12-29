import Link from 'next/link'
import clsx from 'clsx'

import { SiteContainer } from './Container'
import { PhotoBackdrop } from './PhotoBlock'

const darkTextLink =
  'rounded-sm font-medium text-white underline decoration-1 underline-offset-4 hover:text-cranberry-light hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

export const articleTextLink =
  'rounded-sm font-medium text-salt-marsh underline decoration-1 underline-offset-4 hover:text-ink hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salt-marsh'

/**
 * The top of an article (mockup: Article): “Insights / topic” trail, the page's
 * h1, summary line and byline, in the 760px reading column.
 */
export function ArticleHeader({
  topic,
  title,
  lead,
  byline,
  backdrop,
  backdropTone = 'marsh',
  actions,
}: {
  topic: { label: string; href?: string }
  title: React.ReactNode
  lead?: React.ReactNode
  byline?: React.ReactNode
  /** The article photo, shown faintly behind a salt marsh band (Idea 5). */
  backdrop?: string
  backdropTone?: 'ink' | 'marsh'
  /** Buttons under the lead (valuation guide: the snapshot, Jeff, December 29). */
  actions?: React.ReactNode
}) {
  const dark = Boolean(backdrop)
  const link = dark ? darkTextLink : articleTextLink
  const header = (
    <SiteContainer
      className={clsx('max-w-[47.5rem]!', dark ? 'relative py-14 sm:py-20' : 'pt-14 pb-8 sm:pt-16')}
    >
      <header className="flex flex-col gap-6">
        <nav aria-label="Breadcrumb" className="text-small">
          <ol className="flex flex-wrap gap-1.5">
            <li>
              <Link href="/articles" className={link}>
                Insights
              </Link>
            </li>
            <li className={dark ? 'text-on-dark' : 'text-muted'}>
              <span aria-hidden="true">/ </span>
              {topic.href ? (
                <Link href={topic.href} className={link}>
                  {topic.label}
                </Link>
              ) : (
                topic.label
              )}
            </li>
          </ol>
        </nav>
        <h1 className={clsx('font-heading text-article-title font-bold text-balance', dark && 'text-white')}>
          {title}
        </h1>
        {lead && <p className={clsx('text-article-lead', dark ? 'text-on-dark' : 'text-body')}>{lead}</p>}
        {byline && <p className={clsx('text-small', dark ? 'text-on-dark' : 'text-muted')}>{byline}</p>}
        {actions && <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-1">{actions}</div>}
      </header>
    </SiteContainer>
  )
  if (!backdrop) return header
  return (
    <div className={clsx('relative isolate overflow-hidden', backdropTone === 'ink' ? 'bg-ink' : 'bg-salt-marsh')}>
      <PhotoBackdrop src={backdrop} priority />
      {header}
    </div>
  )
}

/** The wider frame for the article photo under the header. */
export function ArticlePhotoFrame({ children }: { children: React.ReactNode }) {
  return <SiteContainer className="max-w-[68rem]!">{children}</SiteContainer>
}

/** The 760px reading column for the article text and what follows it. */
export function ArticleColumn({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <SiteContainer className={clsx('flex max-w-[47.5rem]! flex-col gap-6 pt-12 pb-20', className)}>
      {children}
    </SiteContainer>
  )
}

/** A small titled note at the end of an article (sources, about the author). */
export function ArticleNote({
  id,
  title,
  children,
}: {
  id: string
  title: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-2 border-t border-line pt-6">
      <h2 id={id} className="font-semibold">
        {title}
      </h2>
      {children}
    </section>
  )
}
