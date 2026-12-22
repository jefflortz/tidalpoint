import clsx from 'clsx'

import { phone } from './Button'

/**
 * The phone number set large under a heavy rule, with a short label and the
 * service-area line (Contact page, Direction B, Jeff, December 2026).
 * Must match the Google Business Profile: (774) 203-4525, Plymouth, MA.
 */
export function PhoneCallout({ label = 'Prefer the phone?', className }: { label?: string; className?: string }) {
  return (
    <div className={clsx('flex flex-col gap-1 border-t-2 border-ink pt-5', className)}>
      <p className="text-sm font-semibold text-muted">{label}</p>
      <a
        href={phone.href}
        className="self-start rounded-sm font-heading text-[2rem] leading-tight font-bold tracking-tight text-ink hover:text-salt-marsh focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salt-marsh sm:text-[2.25rem]"
      >
        {phone.display}
      </a>
      <p className="text-small text-muted">Plymouth, Massachusetts</p>
    </div>
  )
}
