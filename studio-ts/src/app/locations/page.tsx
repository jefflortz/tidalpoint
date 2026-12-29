import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import { PageSchema } from '@/components/PageSchema'
import {
  CtaBand,
  PageOpening,
  PhoneCallout,
  PlanPaths,
  RegionCards,
  Section,
  SiteButton,
  SiteContainer,
  SiteShell,
  primaryAction,
  snapshotAction,
} from '@/components/site'
import { regions } from '@/lib/regions'
import { getIndexableLocationSummaries } from '@/sanity/content'
import { fitTitle } from '@/app/schema'

const description =
  'Tidal Point Partners is based in Plymouth and helps owners sell businesses across the South Coast, the South Shore, Cape Cod and Southeastern New England.'

export const metadata: Metadata = {
  title: fitTitle('Selling a Business in Southern New England'),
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
        lead="We’re based in Plymouth and work with owners across the South Coast, the South Shore, Cape Cod and the rest of Southeastern New England. Local buyers, local lenders and local conditions all shape what a business will sell for."
        actions={
          <>
            <SiteButton href={primaryAction.href}>{primaryAction.label}</SiteButton>
            <SiteButton href={snapshotAction.href} variant="text">
              Or get your free value snapshot
            </SiteButton>
          </>
        }
        aside={<PhoneCallout className="lg:mt-24" />}
      />

      {cards.length > 0 && (
        <section aria-label="Regions" className="bg-white">
          <SiteContainer className="py-16 sm:py-20 lg:pb-24">
            <RegionCards regions={cards} layout="large" />
          </SiteContainer>
        </section>
      )}

      <Section tone="cedar" labelledBy="plans-heading">
        <div className="flex flex-col gap-10">
          <h2 id="plans-heading" className="font-heading text-h2-sm font-bold text-balance">Where are you in your plans?</h2>
          <PlanPaths
            paths={[
              {
                eyebrow: 'Ready to sell',
                title: 'Sell for more, on your timeline',
                lead: 'We fix what buyers would discount, show them the upside already in your business, and run a competitive sale through closing.',
                link: { href: '/sell-your-business', label: 'How we raise your sale price' },
              },
              {
                eyebrow: 'Selling in 2 to 3 years',
                title: 'Build the value first, then sell it',
                lead: 'A Tidal Point advisor helps you pull the biggest levers now, so the business is worth more, and easier to sell, when you’re ready.',
                link: { href: '/build-business-value', label: 'See how planning ahead works' },
              },
            ]}
          />
        </div>
      </Section>

      <CtaBand
        title="Wherever you are in the region, start here."
        lead="A confidential conversation about your business and your timing."
      />
    </SiteShell>
  )
}
