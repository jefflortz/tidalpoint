import clsx from 'clsx'
import Image from 'next/image'

import { SiteContainer } from './Container'
import { PhotoBackdrop } from './PhotoBlock'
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
  backdrop,
  photo,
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
  /**
   * A faint photo behind a dark band (ink or salt marsh). Pass light button
   * variants in `actions` when this is set.
   */
  backdrop?: { src: string; tone?: 'ink' | 'marsh' }
  /**
   * A full photo shown as shot behind the opening, darkened on the text side
   * (Direction B, Jeff, December 2026). Pass light button variants in `actions`.
   */
  photo?: { src: string; position?: string }
  /** Extra content under the opening (e.g. the home page’s two path cards). */
  children?: React.ReactNode
  className?: string
}) {
  const dark = Boolean(backdrop || photo)
  const tone = backdrop?.tone ?? 'ink'
  return (
    <section
      className={clsx(
        dark
          ? ['relative isolate overflow-hidden text-white', tone === 'marsh' ? 'bg-salt-marsh' : 'bg-ink']
          : 'bg-cedar text-ink',
        className,
      )}
    >
      {backdrop && !photo && <PhotoBackdrop src={backdrop.src} priority />}
      {photo && (
        <>
          <Image src={photo.src} alt="" fill priority sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: photo.position ?? 'center' }} data-parallax="" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/80 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(31,42,46,0.9)_0%,rgba(31,42,46,0.7)_50%,rgba(31,42,46,0.15)_85%)]" />
        </>
      )}
      <SiteContainer
        className={clsx(
          'flex flex-col gap-12 pt-14 pb-16 sm:pt-16 lg:pt-20 lg:pb-[4.5rem]',
          dark && 'relative lg:pt-24 lg:pb-24',
        )}
      >
        <div
          className={clsx(
            'flex flex-col gap-12',
            aside && 'lg:flex-row lg:items-center lg:gap-14',
          )}
        >
          <div className={clsx('flex min-w-0 flex-col gap-5 sm:gap-6', aside ? 'lg:flex-[1.4]' : 'max-w-[55rem]')}>
            {eyebrow && (
              // Cranberry light fails contrast on salt marsh over a photo; use soft white there.
              <Eyebrow dark={dark} className={clsx(dark && (tone === 'marsh' || photo) && 'text-on-dark!')}>
                {eyebrow}
              </Eyebrow>
            )}
            <Title className={clsx('font-heading text-display font-bold text-balance', dark && 'text-white')}>{title}</Title>
            {lead && <p className={clsx('max-w-[47.5rem] text-lead', dark ? 'text-on-dark' : 'text-body')}>{lead}</p>}
            {actions && (
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-1">{actions}</div>
            )}
          </div>
          {aside && <div className="min-w-0 text-ink lg:max-w-[27.5rem] lg:flex-1">{aside}</div>}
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
    <div className="flex flex-col gap-4 rounded-card bg-white p-7 shadow-card">
      <p className="font-heading text-xl leading-snug font-bold">{title}</p>
      {items && <Checklist items={items} />}
      {children}
    </div>
  )
}

export function Checklist({
  items,
  dark = false,
  ruled = false,
}: {
  items: React.ReactNode[]
  dark?: boolean
  /** Thin rules between items instead of spacing (Direction B, Value snapshot page). */
  ruled?: boolean
}) {
  return (
    <ul className={clsx('flex flex-col', ruled ? 'border-b border-line' : 'gap-4')}>
      {items.map((item, index) => (
        <li key={index} className={clsx('flex items-start gap-3', ruled && 'border-t border-line py-3')}>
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
