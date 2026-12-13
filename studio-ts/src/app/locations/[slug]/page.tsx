import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'
import { notFound } from 'next/navigation'

import {
  CtaBand,
  InsightsStrip,
  LocationHero,
  LocationTrail,
  Placeholder,
  Section,
  SectionHeading,
  SiteButton,
  SiteShell,
  TownsBox,
  primaryAction,
  snapshotAction,
} from '@/components/site'
import { getInsightLinks } from '@/lib/insight-links'
import { getRegion, regionCtaLead, sharedLevers, type RegionText } from '@/lib/regions'
import { getLocationPage, getLocationSlugs } from '@/sanity/content'

const siteUrl = 'https://tidalpointpartners.com'

export async function generateStaticParams() {
  // Only regions with a page design (src/lib/regions.ts) are built.
  return (await getLocationSlugs()).filter((slug) => getRegion(slug)).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const region = getRegion(slug)
  const page = region ? await getLocationPage(slug) : null
  if (!region || !page) return {}
  const canonical = page.canonicalUrl ?? `/locations/${slug}`
  return {
    title: region.seoTitle,
    description: region.seoDescription,
    alternates: { canonical },
    // Only set when the page opts out; otherwise the layout's preview noindex applies.
    ...(page.noIndex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title: region.seoTitle,
      description: region.seoDescription,
      url: canonical,
      type: 'website',
      images: [page.socialImage ?? shareImage],
    },
  }
}

/** Approved wording as plain text; Claude's drafts marked until Jeff approves them. */
function Copy({ value }: { value: RegionText }) {
  return value.draft ? <Placeholder>DRAFT: {value.text}</Placeholder> : <>{value.text}</>
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const region = getRegion(slug)
  if (!region) notFound()
  const [page, insights] = await Promise.all([getLocationPage(slug), getInsightLinks()])
  if (!page) notFound()

  const url = `${siteUrl}/locations/${slug}`
  const towns = region.towns ?? page.areasServed ?? []
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: region.title,
      description: region.seoDescription,
      about: { '@id': `${siteUrl}/#organization` },
      inLanguage: 'en-US',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Where we work', item: `${siteUrl}/locations` },
        { '@type': 'ListItem', position: 3, name: region.name, item: url },
      ],
    },
  ]

  const levers = [
    { title: 'Remove the discounts', body: <Copy value={region.removeDiscounts} /> },
    { title: 'Sell the upside', body: sharedLevers.sellUpside },
    { title: 'Create competition', body: sharedLevers.competition },
  ]

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <LocationHero
        trail={<LocationTrail region={region.name} />}
        title={region.title}
        lead={<p><Copy value={region.intro} /></p>}
        photo={{ placeholder: region.photo, ...region.image }}
        actions={
          <>
            <SiteButton href={primaryAction.href} variant="light">
              {primaryAction.label}
            </SiteButton>
            <SiteButton href={snapshotAction.href} variant="text-light">
              Or get your free value snapshot
            </SiteButton>
          </>
        }
      />

      <Section labelledBy="buyers-heading">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          <div className="flex min-w-0 flex-col gap-4 lg:flex-[1_1_30rem]">
            <h2 id="buyers-heading" className="font-heading text-h2-sm font-bold text-balance">
              {region.buyersTitle}
            </h2>
            <p className="text-lead text-body">
              <Copy value={region.buyers} />
            </p>
            <p className="text-lead text-body">
              <Placeholder>
                LOCAL MARKET NOTE: buyer types active in the region, lender appetite, recent local deals you can
                reference.
              </Placeholder>
            </p>
          </div>
          {towns.length > 0 && (
            <div className="min-w-0 lg:flex-[1_1_21rem] lg:self-start">
              <TownsBox title={region.townsTitle} towns={towns} />
            </div>
          )}
        </div>
      </Section>

      <Section tone="cedar" labelledBy="levers-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading id="levers-heading" title="How we raise your price here" />
          <ul className="grid gap-8 md:grid-cols-3">
            {levers.map((lever) => (
              <li key={lever.title} className="flex flex-col gap-2 border-t-2 border-ink pt-4">
                <h3 className="font-heading text-h3 font-bold">{lever.title}</h3>
                <p className="text-body">{lever.body}</p>
              </li>
            ))}
          </ul>
          <p>
            <SiteButton href="/sell-your-business" variant="text">
              How we raise your sale price <span aria-hidden="true">→</span>
            </SiteButton>
          </p>
        </div>
      </Section>

      {insights.length > 0 && (
        <Section labelledBy="insights-heading" spacing="compact">
          <InsightsStrip id="insights-heading" title={region.insightsTitle} items={insights} />
        </Section>
      )}

      <CtaBand title={region.ctaTitle} lead={regionCtaLead} />
    </SiteShell>
  )
}
