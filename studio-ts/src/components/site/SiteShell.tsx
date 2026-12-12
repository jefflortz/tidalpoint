import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

/** Page frame for every redesigned page: header, main content, footer. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div data-site-shell className="flex min-h-full w-full flex-col bg-white font-sans text-copy text-ink">
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-auto focus:outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
