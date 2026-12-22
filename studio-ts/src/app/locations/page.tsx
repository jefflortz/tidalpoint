import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import { PageSchema } from '@/components/PageSchema'
import {
  CtaBand,
  PageOpening,
  RegionCards,
  SiteButton,
  SiteContainer,
  SiteShell,
  primaryAction,
  snapshotAction,
} from '@/components/site'
import { regions } from '@/lib/regions'
import { getIndexableLocationSummaries } from '@/sanity/content'

const description =
  'Tidal Point Partners is based in Plymouth and helps owners sell businesses across the South Coast, the South Shore, Cape Cod and Southeastern New England.'

export const metadata: Metadata = {
  title: 'Selling a Business in Southern New England',
  description,
  alternates: { canonical: '/locations' },
  openGraph: {
    title: 'Selling a Business in Southern New England | Tidal Point Partners',
    description,
    url: '/locations',
    type: 'website',
    images: [shareImage],
  },
}

export default async function LocationsPage() {
  // Only regions whose page is live in Sanity get a card.
  const live = new Set((await getIndexableLocationSummaries()).map((page) => page.slug))
  const cards = regions
    .filter((region) => live.has(region.slug))
    .map((region) => ({
      href: `/locations/${region.slug}`,
      name: region.name,
      towns: region.hubTowns,
      photo: { placeholder: region.photo, ...region.image },
    }))

  return (
    <SiteShell>
      <PageSchema path="/locations" name="Where we work" description={description} type="CollectionPage" />
      <PageOpening
        eyebrow="Where we work"
        title="Selling a business in Southern New England"
        backdrop={{ src: '/images/site/library/warehouse-aisle.jpg', tone: 'marsh' }}
        lead="We’re based in Plymouth and work with owners across the South Coast, the South Shore, Cape Cod and the rest of Southeastern New England. Local buyers, local lenders and local conditions all shape what a business will sell for."
        actions={
          <>
            <SiteButton href={primaryAction.href} variant="light">{primaryAction.label}</SiteButton>
            <SiteButton href={snapshotAction.href} variant="text-light">
              Or get your free value snapshot
            </SiteButton>
          </>
        }
      />

      {cards.length > 0 && (
        <section aria-label="Regions" className="bg-cedar">
          <SiteContainer className="pb-16 sm:pb-20 lg:pb-24">
            <RegionCards regions={cards} />
          </SiteContainer>
        </section>
      )}

      <CtaBand
        title="Wherever you are in the region, start here."
        lead="A confidential conversation about your business and your timing."
      />
    </SiteShell>
  )
}
