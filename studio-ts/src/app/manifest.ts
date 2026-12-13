import { type MetadataRoute } from 'next'

import { siteDescription } from './schema'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Tidal Point Partners',
    short_name: 'Tidal Point',
    description: siteDescription,
    start_url: '/',
    display: 'standalone',
    // White and ink from the design system (manifest values can't use Tailwind tokens).
    background_color: '#FFFFFF',
    theme_color: '#1F2A2E',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/favicon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
