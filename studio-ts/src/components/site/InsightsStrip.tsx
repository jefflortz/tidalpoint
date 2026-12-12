import Link from 'next/link'

import { SiteButton } from './Button'
import { CardRow } from './CardRow'
import { SectionHeading } from './SectionHeading'

export type InsightLink = { category: string; title: string; href: string }

/**
 * Three linked article titles with a topic label and a link to the hub.
 * Pass Sanity articles as { category, title, href }.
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
      <CardRow columns={3} gap="wide">
        {items.slice(0, 3).map((item) => (
          <Link
            key={item.href + item.title}
            href={item.href}
            className="group flex flex-col gap-2 border-t-2 border-ink pt-4 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-salt-marsh"
          >
            <span className="text-sm font-semibold text-cranberry">{item.category}</span>
            <span className="font-heading text-[1.3125rem] leading-snug font-bold group-hover:text-salt-marsh group-hover:underline group-hover:underline-offset-4">
              {item.title}
            </span>
          </Link>
        ))}
      </CardRow>
    </div>
  )
}
