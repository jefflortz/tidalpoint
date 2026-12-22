import clsx from 'clsx'

import { Eyebrow } from './SectionHeading'
import { SiteContainer } from './Container'

/**
 * A slim band of headline figures under a page opening, with a short
 * introduction and a source note. Used on the home page to introduce the
 * Legacy Business Brokers platform (Jeff, December 2026). The figures are the
 * network's, not Tidal Point's, so the source note must stay.
 */
export function StatStrip({
  eyebrow,
  title,
  stats,
  note,
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  stats: { value: string; label: string }[]
  note: React.ReactNode
  className?: string
}) {
  return (
    <section aria-labelledby="stat-strip-heading" className={clsx('border-b border-line bg-white', className)}>
      <SiteContainer className="flex flex-col gap-7 py-10 sm:py-12">
        <div className="flex flex-col gap-2">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 id="stat-strip-heading" className="max-w-[46rem] font-heading text-h3 font-bold text-balance">
            {title}
          </h2>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1 border-t-2 border-ink pt-4">
              <dt className="order-2 text-small text-body">{stat.label}</dt>
              <dd className="order-1 font-heading text-[1.625rem] leading-tight font-bold whitespace-nowrap text-ink sm:text-[2.5rem]">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-caption text-muted">{note}</p>
      </SiteContainer>
    </section>
  )
}
