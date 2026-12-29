export const siteDescription =
  'Tidal Point Partners is a business brokerage in Plymouth, MA, helping owners of privately held businesses across New England sell for the highest price the business can support.'

export const homeDescription =
  'A business brokerage in Plymouth, MA, built around one goal: the highest price your business can support, whether you sell soon or a few years out.'

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://tidalpointpartners.com/#website',
        url: 'https://tidalpointpartners.com/',
        name: 'Tidal Point Partners',
        alternateName: 'Tidal Point',
        publisher: {
          '@id': 'https://tidalpointpartners.com/#organization',
        },
        inLanguage: 'en-US',
      },
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': 'https://tidalpointpartners.com/#organization',
        name: 'Tidal Point Partners',
        alternateName: 'Tidal Point',
        url: 'https://tidalpointpartners.com/',
        description: siteDescription,
        logo: {
          '@type': 'ImageObject',
          url: 'https://tidalpointpartners.com/favicon-512.png',
          width: 512,
          height: 512,
        },
        image: 'https://tidalpointpartners.com/opengraph-image',
        // Service-area business: the Google Business Profile shows Plymouth, MA
        // with no street address, so none is published here.
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Plymouth',
          addressRegion: 'MA',
          addressCountry: 'US',
        },
        email: 'info@tidalpointpartners.com',
        telephone: '+1-774-203-4525',
        // The four regions on /locations.
        areaServed: [
          'South Coast of Massachusetts',
          'Plymouth and the South Shore',
          'Cape Cod',
          'Southeastern New England',
          'New England',
        ].map((name) => ({ '@type': 'Place', name })),
        sameAs: [
          'https://www.linkedin.com/company/tidal-point-partners',
          'https://x.com/tidalpointpart',
          'https://www.facebook.com/tidalpointpartners',
          'https://www.instagram.com/tidalpointpartners/',
        ],
      },
    ],
  }
}

export function getHomePageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://tidalpointpartners.com/#webpage',
    url: 'https://tidalpointpartners.com/',
    name: 'Your business is worth more than last year’s earnings.',
    description: homeDescription,
    isPartOf: {
      '@id': 'https://tidalpointpartners.com/#website',
    },
    about: {
      '@id': 'https://tidalpointpartners.com/#organization',
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      '@id': 'https://tidalpointpartners.com/#primaryimage',
      url: 'https://tidalpointpartners.com/opengraph-image',
      width: 1200,
      height: 630,
    },
    inLanguage: 'en-US',
  }
}

export function getWebPageSchema({
  path,
  name,
  description,
  type = 'WebPage',
  mainEntityId,
}: {
  path: string
  name: string
  description: string
  type?: 'WebPage' | 'CollectionPage' | 'ContactPage' | 'ProfilePage'
  mainEntityId?: string
}) {
  const url = `https://tidalpointpartners.com${path}`

  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: {
      '@id': 'https://tidalpointpartners.com/#website',
    },
    about: {
      '@id': 'https://tidalpointpartners.com/#organization',
    },
    ...(mainEntityId ? { mainEntity: { '@id': mainEntityId } } : {}),
    inLanguage: 'en-US',
  }
}

export function getPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://tidalpointpartners.com/about#person',
    name: 'Jeff Lortz',
    jobTitle: 'Founder',
    url: 'https://tidalpointpartners.com/about',
    worksFor: {
      '@id': 'https://tidalpointpartners.com/#organization',
    },
    email: 'info@tidalpointpartners.com',
    image: 'https://tidalpointpartners.com/images/people/jeff-lortz-home.jpg',
    sameAs: ['https://www.linkedin.com/in/saas-ceo'],
  }
}

/**
 * Page titles get “ | Tidal Point Partners” added by the layout. Google shows about
 * 60 characters, so a title that would run past that is shown on its own instead
 * (Jeff, December 29). Google usually adds the site name itself.
 */
export function fitTitle(title: string): string | { absolute: string } {
  return title.length + ' | Tidal Point Partners'.length <= 60 ? title : { absolute: title }
}
