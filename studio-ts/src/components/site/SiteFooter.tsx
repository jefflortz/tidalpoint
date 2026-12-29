import Image from 'next/image'
import Link from 'next/link'

import { phone } from './Button'
import { SiteContainer } from './Container'

const columns = [
  {
    title: 'Selling',
    links: [
      { label: 'How we raise your price', href: '/sell-your-business' },
      { label: 'Free value snapshot', href: '/business-value-assessment' },
      { label: 'What’s my business worth?', href: '/resources/what-is-my-business-worth' },
      { label: 'Talk to us', href: '/contact' },
    ],
  },
  {
    title: 'Planning ahead',
    links: [
      { label: 'Value creation', href: '/build-business-value' },
      { label: 'Insights', href: '/articles' },
      { label: 'About', href: '/about' },
    ],
  },
  {
    title: 'Where we work',
    links: [
      { label: 'South Coast', href: '/locations/south-coast-massachusetts' },
      { label: 'Plymouth & South Shore', href: '/locations/plymouth-south-shore' },
      { label: 'Cape Cod', href: '/locations/cape-cod' },
      { label: 'Southeastern New England', href: '/locations/southeastern-new-england' },
    ],
  },
]

const linkClass =
  'rounded-sm text-on-dark transition hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-small text-on-dark">
      <SiteContainer className="flex flex-col gap-10 pt-14 pb-9">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="flex max-w-xs flex-col gap-3.5">
            <Image
              src="/logo-wordmark-dark.svg"
              alt="Tidal Point Partners"
              width={160}
              height={33}
              className="h-8 w-auto self-start"
              unoptimized
            />
            <p>Business brokerage and value creation for owners across New England.</p>
            <p>
              Plymouth, Massachusetts ·{' '}
              <a href={phone.href} className={linkClass}>
                {phone.display}
              </a>
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-12">
            {columns.map((column) => (
              <div key={column.title} className="flex min-w-40 flex-col gap-2">
                <h2 className="mb-1 font-semibold text-white">{column.title}</h2>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/15 pt-5 text-caption sm:flex-row sm:items-center sm:justify-between">
          <p>
            Tidal Point Partners is a DBA of Agile Operator, LLC, independently owned and operated, and
            licenses the Legacy Business Brokers platform. Value ranges are estimates, not formal appraisals.
          </p>
          <ul className="flex gap-5">
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/cookies" className={linkClass}>
                Cookies
              </Link>
            </li>
          </ul>
        </div>
      </SiteContainer>
    </footer>
  )
}
