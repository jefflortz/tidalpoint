import Link from 'next/link'
import clsx from 'clsx'

import { SiteContainer } from './Container'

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
}: {
  topic: { label: string; href?: string }
  title: React.ReactNode
  lead?: React.ReactNode
  byline?: React.ReactNode
}) {
  return (
    <SiteContainer className="max-w-[47.5rem]! pt-14 pb-8 sm:pt-16">
      <header className="flex flex-col gap-6">
        <nav aria-label="Breadcrumb" className="text-small">
          <ol className="flex flex-wrap gap-1.5">
            <li>
              <Link href="/articles" className={articleTextLink}>
                Insights
              </Link>
            </li>
            <li className="text-muted">
              <span aria-hidden="true">/ </span>
              {topic.href ? (
                <Link href={topic.href} className="rounded-sm hover:text-ink hover:underline">
                  {topic.label}
                </Link>
              ) : (
                topic.label
              )}
            </li>
          </ol>
        </nav>
        <h1 className="font-heading text-[clamp(2.125rem,1.5rem+2.2vw,3rem)] leading-[1.1] font-bold tracking-[-0.015em] text-balance">
          {title}
        </h1>
        {lead && (
          <p className="text-[clamp(1.1875rem,1.1rem+0.4vw,1.3125rem)] leading-normal text-body">{lead}</p>
        )}
        {byline && <p className="text-small text-muted">{byline}</p>}
      </header>
    </SiteContainer>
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
