import clsx from 'clsx'

import { SiteContainer } from './Container'
import { Eyebrow } from './SectionHeading'

/**
 * The top of every page: label, the page's one h1, lead paragraph, actions,
 * and an optional card beside it (stacks under the text on phones).
 */
export function PageOpening({
  eyebrow,
  title,
  titleAs: Title = 'h1',
  lead,
  actions,
  aside,
  children,
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  /** Always h1 on real pages. Only the building-blocks preview uses h2. */
  titleAs?: 'h1' | 'h2'
  lead?: React.ReactNode
  actions?: React.ReactNode
  aside?: React.ReactNode
  /** Extra content under the opening (e.g. the home page’s two path cards). */
  children?: React.ReactNode
  className?: string
}) {
  return (
    <section className={clsx('bg-cedar text-ink', className)}>
      <SiteContainer className="flex flex-col gap-12 pt-14 pb-16 sm:pt-16 lg:pt-20 lg:pb-[4.5rem]">
        <div
          className={clsx(
            'flex flex-col gap-12',
            aside && 'lg:flex-row lg:items-center lg:gap-14',
          )}
        >
          <div className={clsx('flex min-w-0 flex-col gap-5 sm:gap-6', aside ? 'lg:flex-[1.4]' : 'max-w-[55rem]')}>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <Title className="font-heading text-display font-bold text-balance">{title}</Title>
            {lead && <p className="max-w-[47.5rem] text-lead text-body">{lead}</p>}
            {actions && (
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-1">{actions}</div>
            )}
          </div>
          {aside && <div className="min-w-0 lg:max-w-[27.5rem] lg:flex-1">{aside}</div>}
        </div>
        {children}
      </SiteContainer>
    </section>
  )
}

/** The white card that sits beside a page opening, with a checklist. */
export function OpeningCard({
  title,
  items,
  children,
}: {
  title: React.ReactNode
  items?: React.ReactNode[]
  children?: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 rounded-[10px] bg-white p-7 shadow-[0_1px_2px_rgba(31,42,46,0.06),0_16px_40px_rgba(31,42,46,0.10)]">
      <p className="font-heading text-xl leading-snug font-bold">{title}</p>
      {items && <Checklist items={items} />}
      {children}
    </div>
  )
}

export function Checklist({ items, dark = false }: { items: React.ReactNode[]; dark?: boolean }) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={clsx('mt-0.5 size-[1.375rem] shrink-0', dark ? 'text-cranberry-light' : 'text-salt-marsh')}
          >
            <path d="M5 12l5 5 9-10" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
