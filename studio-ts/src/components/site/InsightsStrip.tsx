import Link from 'next/link'
import clsx from 'clsx'

import { SiteButton } from './Button'
import { SectionHeading } from './SectionHeading'

export type InsightLink = {
  category: string
  title: string
  href: string
  image?: string
  description?: string
  date?: string
}

const formatDate = (date?: string) =>
  date
    ? new Date(`${date.slice(0, 10)}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
    : undefined

/**
 * The three most recent articles as text cards: topic, title, short
 * description and a “Read the article” link (Jeff, December 28: no photos,
 * cards that lift slightly on hover). Pass Sanity articles through
 * `getInsightLinks`.
 */
export function InsightsStrip({
  title = 'Insights for owners',
  id,
  items,
  allHref = '/articles',
  allLabel = 'All insights',
}: {
  title?: string
  /** Heading id, so the surrounding section can point to it. */
  id?: string
  items: InsightLink[]
  allHref?: string
  allLabel?: string
  /** Kept for older call sites; the cards no longer show photos. */
  images?: boolean
}) {
  return (
    <div className="flex flex-col gap-8">
      <SectionHeading
        id={id}
        title={title}
        size="small"
        action={
          <SiteButton href={allHref} variant="text">
            {allLabel} <span aria-hidden="true">&nbsp;→</span>
          </SiteButton>
        }
      />
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {items.slice(0, 3).map((item, index) => (
          <li key={item.href + item.title} data-reveal="" style={{ transitionDelay: `${index * 90}ms` }} className="flex">
            <Link
              href={item.href}
              className={clsx(
                'group flex w-full flex-col rounded-card border border-line border-t-[3px] border-t-ink bg-white p-6 text-ink shadow-[0_1px_2px_rgba(31,42,46,0.06)] sm:p-7',
                'transition duration-300 ease-out hover:-translate-y-1 hover:border-t-salt-marsh hover:shadow-[0_18px_36px_-18px_rgba(31,42,46,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0',
                'focus-visible:-translate-y-1 focus-visible:border-t-salt-marsh focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-salt-marsh',
              )}
            >
              <span className="text-sm font-semibold text-cranberry">
                {item.category}
                {formatDate(item.date) && <span className="font-normal text-muted"> · {formatDate(item.date)}</span>}
              </span>
              <h3 className="mt-3 font-heading text-[1.375rem] leading-snug font-bold text-balance">{item.title}</h3>
              {item.description && <p className="mt-3 line-clamp-4 flex-1 text-small text-body">{item.description}</p>}
              <span className="mt-6 font-semibold text-salt-marsh">
                Read the article{' '}
                <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none">
                  →
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
