import clsx from 'clsx'

import { SiteButton } from './Button'

export type PlanPath = {
  eyebrow: React.ReactNode
  title: React.ReactNode
  lead: React.ReactNode
  /** Optional list under the lead (detailed layout), e.g. numbered levers. */
  list?: React.ReactNode
  link: { href: string; label: React.ReactNode }
}

/**
 * The two paths side by side: “Ready to sell” and “Selling in 2 to 3 years”
 * (Locations hub and region pages, Direction B, Jeff, December 2026).
 * - `compact`: a heavy rule above each path, text only.
 * - `detailed`: one heavy rule across, a thin line between the paths, and a list
 *   under each lead. Stacks on phones.
 */
export function PlanPaths({
  paths,
  layout = 'compact',
  headingAs: Heading = 'h3',
  className,
}: {
  paths: [PlanPath, PlanPath]
  layout?: 'compact' | 'detailed'
  headingAs?: 'h2' | 'h3'
  className?: string
}) {
  const detailed = layout === 'detailed'
  return (
    <div
      className={clsx(
        'grid grid-cols-1 lg:grid-cols-2',
        detailed ? 'border-t-2 border-ink pt-8' : 'gap-12',
        className,
      )}
    >
      {paths.map((path, index) => (
        <div
          key={index}
          data-reveal=""
          className={clsx(
            'flex min-w-0 flex-col gap-3',
            !detailed && 'border-t-2 border-ink pt-5',
            detailed && index === 0 && 'pb-12 lg:pr-14 lg:pb-0',
            detailed && index === 1 && 'border-t border-line pt-12 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14',
          )}
        >
          <p className="text-sm font-semibold tracking-wide text-cranberry">{path.eyebrow}</p>
          <Heading className={clsx('font-heading leading-tight font-bold text-balance', detailed ? 'text-[1.875rem]' : 'text-[1.625rem]')}>
            {path.title}
          </Heading>
          <p className="text-body">{path.lead}</p>
          {path.list && <div className="mt-2">{path.list}</div>}
          <p className="mt-auto pt-3">
            <SiteButton href={path.link.href} variant="text">
              {path.link.label} <span aria-hidden="true">→</span>
            </SiteButton>
          </p>
        </div>
      ))}
    </div>
  )
}
