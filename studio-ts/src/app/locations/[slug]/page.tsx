import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'
import { notFound } from 'next/navigation'

import {
  FaqList,
  CtaBand,
  InsightsStrip,
  LocationHero,
  LocationTrail,
  Placeholder,
  PlanPaths,
  ProcessSteps,
  Section,
  SiteButton,
  SiteShell,
  TownsBox,
  TwoColumnSplit,
  primaryAction,
  snapshotAction,
} from '@/components/site'
import { getInsightLinks } from '@/lib/insight-links'
import { levers as valueLevers } from '@/lib/levers'
import { getRegion, regionCtaLead, sharedLevers, type RegionText } from '@/lib/regions'
import { getLocationPage, getLocationSlugs } from '@/sanity/content'
import { fitTitle } from '@/app/schema'
import { getFaqSchema } from '@/lib/faq-schema'
import { getRegionFaq } from '@/lib/region-faq'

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
    title: fitTitle(region.seoTitle),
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
  const faq = getRegionFaq(region, towns)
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
      // Which service Tidal Point offers in this region, for search and AI answers (Jeff, December 29).
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: `Business brokerage in ${region.name}`,
      serviceType: 'Business brokerage',
      url,
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: towns.length > 0
        ? towns.map((town) => ({ '@type': 'Place', name: town }))
        : { '@type': 'Place', name: region.name },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([...schema, getFaqSchema(faq)]) }} />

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
        {towns.length > 0 ? (
        <TwoColumnSplit
          ratio="wide-first"
          align="start"
          variant="divided"
          className="border-t-2 border-ink pt-8"
          first={
            <>
              <h2 id="buyers-heading" className="font-heading text-h2-sm font-bold text-balance">
                {region.buyersTitle}
              </h2>
              <p className="text-lead text-body">
                <Copy value={region.buyers} />
              </p>
              {/* Local market note hidden until Jeff writes one per region (Dec 22). */}
            </>
          }
          second={<TownsBox title={region.townsTitle} towns={towns} ruled />}
        />
        ) : (
          <div className="flex max-w-[47.5rem] flex-col gap-5 border-t-2 border-ink pt-8">
            <>
              <h2 id="buyers-heading" className="font-heading text-h2-sm font-bold text-balance">
                {region.buyersTitle}
              </h2>
              <p className="text-lead text-body">
                <Copy value={region.buyers} />
              </p>
              {/* Local market note hidden until Jeff writes one per region (Dec 22). */}
            </>
          </div>
        )}
      </Section>

      <Section tone="cedar" labelledBy="plans-heading">
        <div className="flex flex-col gap-10">
          <h2 id="plans-heading" className="font-heading text-h2-sm font-bold text-balance">Where are you in your plans?</h2>
          <PlanPaths
            layout="detailed"
            paths={[
              {
                eyebrow: 'Ready to sell',
                title: 'How we raise your price here',
                lead: 'We fix what buyers would discount, show them the upside already in your business, and run a competitive sale through closing.',
                list: (
                  <ProcessSteps
                    layout="list"
                    ruled
                    numbering="padded"
                    announceSteps={false}
                    steps={levers.map((lever) => ({ title: lever.title, description: lever.body }))}
                  />
                ),
                link: { href: '/sell-your-business', label: 'How we raise your sale price' },
              },
              {
                eyebrow: 'Selling in 2 to 3 years',
                title: 'Build the value first, then sell it',
                lead: 'A Tidal Point advisor helps you pull the biggest levers now, so the business is worth more, and easier to sell, when you’re ready.',
                list: (
                  <ProcessSteps
                    layout="list"
                    ruled
                    numbering="padded"
                    announceSteps={false}
                    steps={valueLevers.map((lever) => ({ title: lever.title }))}
                  />
                ),
                link: { href: '/build-business-value#levers-heading', label: 'See how planning ahead works' },
              },
            ]}
          />
        </div>
      </Section>

      <Section width="narrow" spacing="compact" labelledBy="faq-heading">
        <div className="flex flex-col gap-7">
          <h2 id="faq-heading" className="font-heading text-h2-sm font-bold">Common questions</h2>
          <FaqList items={faq.map(([question, answer]) => ({ question, answer: <p>{answer}</p> }))} />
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
