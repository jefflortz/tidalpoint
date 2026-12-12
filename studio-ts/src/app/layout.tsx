import { type Metadata } from 'next'
import {draftMode} from 'next/headers'
import {VisualEditing} from 'next-sanity/visual-editing'
import { Cormorant_Garamond, Inter, Libre_Franklin } from 'next/font/google'
import clsx from 'clsx'

import '@/styles/tailwind.css'
import { Analytics } from './Analytics'
import {DraftModeBanner} from '@/components/DraftModeBanner'
import { getOrganizationSchema } from './schema'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

// Redesign heading font (build brief): Libre Franklin 700 for all headings.
const libreFranklin = Libre_Franklin({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-libre-franklin',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://tidalpointpartners.com'),
  applicationName: 'Tidal Point Partners',
  title: {
    template: '%s | Tidal Point Partners',
    default: 'Business Value Creation & M&A Advisory',
  },
  description:
    'Business Value Creation and M&A Advisory helping owners build value, prepare for a future sale and find the right buyer.',
  authors: [{ name: 'Tidal Point Partners', url: '/' }],
  creator: 'Tidal Point Partners',
  publisher: 'Tidal Point Partners',
  referrer: 'origin-when-cross-origin',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Tidal Point Partners',
    title: 'Business Value Creation & M&A Advisory',
    description:
      'Business Value Creation and M&A Advisory helping owners build value, prepare for a future sale and find the right buyer.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Business Value Creation & M&A Advisory',
    description:
      'Business Value Creation and M&A Advisory helping owners build value, prepare for a future sale and find the right buyer.',
  },
  robots: {
    index: process.env.VERCEL_ENV === 'production',
    follow: process.env.VERCEL_ENV === 'production',
    googleBot: {
      index: process.env.VERCEL_ENV === 'production',
      follow: process.env.VERCEL_ENV === 'production',
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      {
        url: '/favicon-512.png',
        type: 'image/png',
        sizes: '512x512',
      },
      {
        url: '/favicon.ico',
        type: 'image/x-icon',
        sizes: '48x48',
      },
    ],
    shortcut: '/favicon.ico',
    apple: {
      url: '/apple-touch-icon.png',
      type: 'image/png',
      sizes: '180x180',
    },
  },
  manifest: '/manifest.webmanifest',
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  const schema = getOrganizationSchema()
  const {isEnabled: previewing} = await draftMode()

  return (
    <html
      lang="en"
      className={clsx(
        cormorantGaramond.variable,
        inter.variable,
        libreFranklin.variable,
        'h-full bg-tidal-navy text-base antialiased',
      )}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        {children}
        {previewing && <VisualEditing />}
        {previewing && <DraftModeBanner />}
        <Analytics />
      </body>
    </html>
  )
}
