'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { SiteButton, primaryAction } from './Button'
import { SiteContainer } from './Container'

export const mainNavigation = [
  { label: 'How we raise your price', href: '/sell-your-business' },
  { label: 'Planning ahead', href: '/build-business-value' },
  { label: 'Value snapshot', href: '/business-value-assessment' },
  { label: 'Insights', href: '/articles' },
  { label: 'About', href: '/about' },
]

function isCurrent(pathname: string | null, href: string) {
  if (!pathname) return false
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  // The menu remembers which page it was opened on, so it closes itself
  // whenever the page changes.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn !== null && openOn === pathname
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null)
  const menuId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenOn(null)
        buttonRef.current?.focus()
      }
    }
    // A click or tap outside the header, or tabbing past the menu, closes it.
    function onOutside(event: Event) {
      if (!headerRef.current?.contains(event.target as Node)) setOpenOn(null)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('focusin', onOutside)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('focusin', onOutside)
    }
  }, [open])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-ink focus:outline-2 focus:outline-salt-marsh"
      >
        Skip to content
      </a>
      <header ref={headerRef} className="relative z-30 border-b border-line bg-white">
        <SiteContainer className="flex min-h-[4.75rem] items-center justify-between gap-4 py-3">
          <Link
            href="/"
            className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-salt-marsh"
          >
            <Image
              src="/logo-wordmark-light.svg"
              alt="Tidal Point Partners home"
              width={168}
              height={35}
              className="h-8 w-auto sm:h-[2.2rem]"
              priority
              unoptimized
            />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-7 text-small font-medium">
              {mainNavigation.map((item) => {
                const current = isCurrent(pathname, item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={current ? 'page' : undefined}
                      className={clsx(
                        'rounded-sm py-2 text-ink underline-offset-8 transition hover:text-salt-marsh hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-salt-marsh',
                        current && 'underline decoration-2 decoration-salt-marsh',
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <SiteButton
              href={primaryAction.href}
              size="small"
              className="max-sm:hidden"
            >
              {primaryAction.label}
            </SiteButton>
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen(!open)}
              className="inline-flex size-11 items-center justify-center rounded-md text-ink hover:bg-cedar focus-visible:outline-2 focus-visible:outline-salt-marsh xl:hidden"
            >
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </SiteContainer>

        {/* Phone and tablet navigation */}
        <div
          id={menuId}
          hidden={!open}
          className="absolute inset-x-0 top-full border-b border-line bg-white shadow-[0_16px_40px_rgba(31,42,46,0.10)] xl:hidden"
        >
          <SiteContainer className="py-4">
            <nav aria-label="Main">
              <ul className="flex flex-col">
                {mainNavigation.map((item) => {
                  const current = isCurrent(pathname, item.href)
                  return (
                    <li key={item.href} className="border-b border-line last:border-b-0">
                      <Link
                        href={item.href}
                        aria-current={current ? 'page' : undefined}
                        onClick={() => setOpen(false)}
                        className={clsx(
                          'flex min-h-12 items-center text-copy font-medium text-ink hover:text-salt-marsh focus-visible:outline-2 focus-visible:outline-salt-marsh',
                          current && 'text-salt-marsh underline decoration-2 underline-offset-8',
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <SiteButton href={primaryAction.href} className="mt-4 w-full sm:hidden">
              {primaryAction.label}
            </SiteButton>
          </SiteContainer>
        </div>
      </header>
    </>
  )
}
