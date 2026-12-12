import { Footer } from '@/components/Footer'
import { PrototypeHeader } from '@/components/PrototypeShell'

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PrototypeHeader />
      <div className="relative isolate flex w-full flex-col bg-tidal-warm-white pt-9">
        <main id="main-content" tabIndex={-1} className="w-full flex-auto">{children}</main>
        <Footer />
      </div>
    </>
  )
}
