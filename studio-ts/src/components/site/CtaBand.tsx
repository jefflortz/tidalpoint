import clsx from 'clsx'
import Image from 'next/image'

import { SiteButton, phone, primaryAction, snapshotAction } from './Button'
import { SiteContainer } from './Container'

/**
 * The closing call to action at the bottom of a page.
 * Defaults to the site-wide main and secondary actions.
 */
export function CtaBand({
  title,
  lead,
  tone = 'marsh',
  action = primaryAction,
  secondary = { ...snapshotAction, label: 'Or get your free value snapshot' },
  showPhone = true,
  phoneLabel,
  photo,
  id = 'talk',
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  tone?: 'marsh' | 'ink'
  action?: { label: string; href: string }
  secondary?: { label: string; href: string } | null
  showPhone?: boolean
  /** Words before the phone number, e.g. “Prefer to talk?” */
  phoneLabel?: string
  /** A small round portrait beside the heading (decorative; the heading carries the meaning). */
  photo?: string
  id?: string
}) {
  const headingId = `${id}-heading`
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={clsx('text-white', tone === 'marsh' ? 'bg-salt-marsh' : 'bg-ink')}
    >
      <SiteContainer className="flex flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-center lg:justify-between lg:py-[5.5rem]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        {photo && (
          <Image src={photo} alt="" width={96} height={96} className="size-20 shrink-0 rounded-full object-cover object-[center_25%] sm:size-24" />
        )}
        <div className="flex max-w-[40rem] flex-col gap-3">
          <h2 id={headingId} className="font-heading text-h2 font-bold text-balance">
            {title}
          </h2>
          {lead && <p className="text-lead text-on-dark">{lead}</p>}
        </div>
        </div>
        <div className="flex flex-col items-start gap-3">
          <SiteButton href={action.href} variant="light">
            {action.label}
          </SiteButton>
          {secondary && (
            <SiteButton href={secondary.href} variant="text-light">
              {secondary.label}
            </SiteButton>
          )}
          {showPhone && (
            <p className="text-small text-on-dark">
              {phoneLabel && <>{phoneLabel} </>}
              <a
              href={phone.href}
              className="rounded-sm text-small text-on-dark hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-white"
            >
                {phone.display}
              </a>
            </p>
          )}
        </div>
      </SiteContainer>
    </section>
  )
}
