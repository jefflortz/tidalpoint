import Image from 'next/image'
import Link from 'next/link'

import { assessmentPath } from '@/components/AssessmentCta'
import { Container } from '@/components/Container'

const navigation = [
  { label: 'Sell Your Business', href: '/sell-your-business' },
  { label: 'Build Business Value', href: '/build-business-value' },
  { label: 'What Is My Business Worth?', href: '/resources/what-is-my-business-worth' },
  { label: 'Who We Help', href: '/clients' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/articles' },
]

export function PrototypeHeader({ invert = false }: { invert?: boolean }) {
  const text = invert ? 'text-white' : 'text-tidal-navy'

  return (
    <>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3 focus:text-tidal-navy focus:outline-2 focus:outline-tidal-navy">Skip to content</a>
    <header className={invert ? 'absolute inset-x-0 top-0 z-30 bg-tidal-navy' : 'bg-tidal-warm-white'}>
      <Container>
        <div className="flex min-h-24 items-center justify-between gap-3 border-b border-current/10">
          <Link href="/" aria-label="Tidal Point Partners home">
            <Image
              src={invert ? '/logo-wordmark-dark.svg' : '/logo-wordmark-light.svg'}
              alt="Tidal Point Partners"
              width={190}
              height={40}
              className="h-7 w-auto sm:h-8"
            />
          </Link>
          <nav aria-label="Main navigation" className="hidden xl:block">
            <ul className={`flex items-center gap-5 text-sm font-semibold ${text}`}>
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link className="transition hover:text-tidal-teal" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href={assessmentPath}
              data-assessment-placement="header"
              className={`inline-flex whitespace-nowrap rounded-sm px-3 py-3 text-xs font-semibold sm:px-5 sm:text-sm ${
                invert ? 'bg-white text-tidal-navy' : 'bg-tidal-navy text-white'
              }`}
            >
              <span className="sm:hidden">Free Assessment</span><span className="hidden sm:inline">Free Business Value Assessment</span>
            </Link>
            <details className={`group relative xl:hidden ${text}`}>
              <summary className="cursor-pointer list-none rounded-sm border border-current/25 px-3 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4">
                Menu
              </summary>
              <nav className="absolute right-0 top-14 z-10 w-72 max-w-[calc(100vw-3rem)] bg-tidal-navy p-6 text-white shadow-2xl" aria-label="Main navigation">
                <ul className="space-y-4 text-base font-semibold">
                  {navigation.map((item) => (
                    <li key={item.label}>
                      <Link href={item.href}>{item.label}</Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/contact" className="inline-flex rounded-sm bg-white px-4 py-3 text-sm font-semibold text-tidal-navy">
                      Start a Conversation
                    </Link>
                  </li>
                </ul>
              </nav>
            </details>
          </div>
        </div>
      </Container>
    </header>
    </>
  )
}

export function PrototypeFooter() {
  return (
    <footer className="bg-tidal-navy py-14 text-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Image src="/logo-wordmark-dark.svg" alt="Tidal Point Partners" width={190} height={40} />
            <p className="mt-5 max-w-md text-base leading-7 text-white/70">
              Business Value Creation &amp; M&amp;A Advisory for owners of privately held businesses.
            </p>
            <p className="mt-3 font-display text-2xl text-white">Build Value. Realize Value.</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal">Explore</p>
            <div className="mt-5 grid gap-3 text-sm text-white/75">
              <Link href="/sell-your-business">Sell Your Business</Link>
              <Link href="/build-business-value">Build Business Value</Link>
              <Link href="/resources/what-is-my-business-worth">What Is My Business Worth?</Link>
              <Link href="/clients">Who We Help</Link>
              <Link href={assessmentPath} data-assessment-placement="footer">Free Business Value Assessment</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal">Based in Plymouth, Massachusetts</p>
            <p className="mt-5 text-sm leading-6 text-white/70">
              Tidal Point Partners is a DBA of Agile Operator, LLC.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}

