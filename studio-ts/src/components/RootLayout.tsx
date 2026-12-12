import { Footer } from '@/components/Footer'
import { LegacyHeader } from '@/components/legacy/LegacyShell'

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LegacyHeader />
      <div className="relative isolate flex w-full flex-col bg-tidal-warm-white pt-9">
        <main id="main-content" tabIndex={-1} className="w-full flex-auto">{children}</main>
        <Footer />
      </div>
    </>
  )
}
