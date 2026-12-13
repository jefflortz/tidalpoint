/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  async headers() {
    if (process.env.VERCEL_ENV === 'production') return []
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }] }]
  },
  async redirects() {
    return [
      // Canonicalize the Vercel preview domain — keep it out of the index.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'tidalpoint.vercel.app' }],
        destination: 'https://tidalpointpartners.com/:path*',
        permanent: true,
      },
      // www → apex — tidalpointpartners.com is the canonical domain.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.tidalpointpartners.com' }],
        destination: 'https://tidalpointpartners.com/:path*',
        permanent: true,
      },
      // Retired Website 2.0 prototype pages (removed in the redesign).
      {
        source: '/prototype',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/prototype/:path*',
        destination: '/',
        statusCode: 301,
      },
      // Pages retired in the redesign (build brief page map). Each goes straight
      // to its closest new page in one permanent redirect, never a chain.
      { source: '/services', destination: '/sell-your-business', statusCode: 301 },
      { source: '/services/revenue-growth', destination: '/sell-your-business', statusCode: 301 },
      { source: '/services/ceo-coaching', destination: '/sell-your-business', statusCode: 301 },
      { source: '/services/performance-planning', destination: '/sell-your-business', statusCode: 301 },
      { source: '/clients', destination: '/', statusCode: 301 },
      { source: '/team/jeff-lortz', destination: '/about', statusCode: 301 },
    ]
  },
}

export default nextConfig
