import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import Image from 'next/image'

import {
  Card,
  CardRow,
  CtaBand,
  Eyebrow,
  FounderNote,
  InsightsStrip,
  Section,
  SectionHeading,
  SiteButton,
  SiteContainer,
  SiteShell,
  SnapshotSample,
  StatStrip,
  TwoColumnSplit,
  ValueChart,
  primaryAction,
  snapshotAction,
} from '@/components/site'
import { levers } from '@/lib/levers'
import { getInsightLinks } from '@/lib/insight-links'
import { getHomePageSchema, homeDescription } from './schema'

export const metadata: Metadata = {
  title: { absolute: 'Business Broker in New England | Tidal Point Partners' },
  description: homeDescription,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Your business is worth more than last year’s earnings | Tidal Point Partners',
    description: homeDescription,
    url: '/', type: 'website',
    images: [shareImage],
  },
}

// On the home page the delivery truck illustrates “Ready to sell”, so
// Workforce productivity uses the conveyor here (Jeff, December 2026).
const homeLevers = levers.map((lever) =>
  lever.title === 'Workforce productivity' ? { ...lever, photo: '/images/site/library/conveyor.jpg' } : lever,
)

const priceLevers = [
  ['Remove the discounts', 'Before listing, we fix what buyers would mark down: owner-held relationships, unsupported add-backs, messy books.'],
  ['Sell the upside', 'We package the growth a buyer can realistically capture, so offers reflect what the business can become.'],
  ['Create competition', 'Through the Legacy Business Brokers platform, your business can reach more than 2,400 registered buyers, under NDA.'],
]

export default async function Home() {
  const schema = getHomePageSchema()
  const insights = await getInsightLinks()

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative isolate overflow-hidden bg-ink text-white" aria-labelledby="home-heading">
        <Image
          src="/images/locations/plymouth-south-shore.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[center_55%]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/75 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(31,42,46,0.88)_0%,rgba(31,42,46,0.66)_45%,rgba(31,42,46,0.08)_82%)]" />
        <SiteContainer className="relative flex flex-col gap-5 pt-20 pb-28 sm:gap-6 sm:pt-24 sm:pb-36 lg:pt-28 lg:pb-40">
          <p className="text-small font-semibold text-on-dark">Business Brokers and M&amp;A Advisors</p>
          <h1 id="home-heading" className="max-w-[44rem] font-heading text-display font-semibold text-balance">
            Your business is worth more than last year’s earnings.
          </h1>
          <p className="max-w-[36rem] text-lead text-on-dark">
            For owners of trades, service, distribution and light manufacturing companies across New England. We find what a buyer would discount, fix it, then run a competitive sale.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-1">
            <SiteButton href={primaryAction.href} variant="light">{primaryAction.label}</SiteButton>
            <SiteButton href={snapshotAction.href} variant="text-light">{snapshotAction.label}</SiteButton>
          </div>
        </SiteContainer>
        <p className="absolute top-4 right-8 hidden text-caption text-white/80 lg:block">Plymouth, Massachusetts</p>
      </section>

      <Section tone="cedar" spacing="none">
        <div className="flex flex-col gap-12 pb-14 sm:pb-16 lg:pb-20">
          <FounderNote
            className="relative z-10 -mt-16 sm:-mt-20"
            photo="/images/people/jeff-lortz-2026.jpg"
            name="Jeff Lortz"
            quote="I live and work here. I ran two private-equity-backed companies, so I know what buyers pay for and what they discount. I lead every sale myself, from the first conversation to the closing table."
            details={<>founder · Certified Business Intermediary (Legacy Business Brokers) · <a href="tel:+17742034525" className="hover:underline">(774) 203-4525</a></>}
          />
          <StatStrip
            variant="inline"
            title={<>Tidal Point sells through the <strong className="text-ink">Legacy Business Brokers</strong> platform, so your sale reaches a national network of buyers.</>}
            stats={[
              { value: '2,400+', label: 'registered buyers' },
              { value: '30+', label: 'licensed brokers' },
              { value: '$60M+', label: 'closed across the network' },
              { value: '$1M–$50M', label: 'companies served' },
            ]}
            note="Network figures from Legacy Business Brokers. Tidal Point Partners is independently owned and operated."
          />
        </div>
      </Section>

      <Section labelledBy="plans-heading">
        <div className="flex flex-col gap-8">
          <h2 id="plans-heading" className="font-heading text-h2 font-bold text-balance">Where are you in your plans?</h2>
          <CardRow columns={2}>
            <Card
              tone="white"
              photo="/images/site/library/delivery-truck.jpg"
              photoTreatment="natural"
              photoSize="large"
              eyebrow="Ready to sell"
              title="Sell for more, on your timeline"
              titleSize="large"
              action={
                <SiteButton href="/sell-your-business" variant="text">
                  How we raise your sale price <span aria-hidden="true">&nbsp;→</span>
                </SiteButton>
              }
              className="border border-line border-t-0"
            >
              <p>We fix what buyers would discount, show them the upside already in your business, and run a competitive sale through closing.</p>
            </Card>
            <Card
              tone="white"
              photo="/images/site/library/warehouse-aisle.jpg"
              photoTreatment="natural"
              photoSize="large"
              eyebrow="Selling in 2 to 3 years"
              title="Build the value first, then sell it"
              titleSize="large"
              action={
                <SiteButton href="/build-business-value" variant="text">
                  See how planning ahead works <span aria-hidden="true">&nbsp;→</span>
                </SiteButton>
              }
              className="border border-line border-t-0"
            >
              <p>A Tidal Point advisor helps you pull the biggest levers now, so the business is worth more, and easier to sell, when you’re ready.</p>
            </Card>
          </CardRow>
        </div>
      </Section>

      <Section tone="cedar" labelledBy="price-heading">
        <TwoColumnSplit
          ratio="even"
          first={
            <>
              <h2 id="price-heading" className="font-heading text-h2 font-bold text-balance">Three things move your price.</h2>
              <p className="text-lg text-body">
                Buyers pay for earnings times a multiple, and the multiple reflects risk. A typical listing shows last year’s numbers and leaves buyers to guess at the rest. When buyers guess, they discount.
              </p>
              <ol className="flex flex-col gap-5">
                {priceLevers.map(([title, text], index) => (
                  <li key={title} className="flex items-baseline gap-5">
                    <span className="w-6 shrink-0 text-small font-bold text-cranberry">{String(index + 1).padStart(2, '0')}</span>
                    <p className="text-body"><strong className="text-ink">{title}.</strong> {text}</p>
                  </li>
                ))}
              </ol>
              <p>
                <SiteButton href="/sell-your-business" variant="text" className="font-semibold">
                  How we raise your sale price <span aria-hidden="true">→</span>
                </SiteButton>
              </p>
            </>
          }
          second={<ValueChart />}
        />
      </Section>

      <Section tone="ink" id="snapshot" labelledBy="snapshot-heading" backdrop="/images/site/library/calculator.jpg">
        <TwoColumnSplit
          ratio="wide-first"
          first={
            <>
              <Eyebrow dark>Free Business Value Snapshot</Eyebrow>
              <h2 id="snapshot-heading" className="font-heading text-h2 font-bold text-balance">
                Start with your number, and your levers.
              </h2>
              <p className="text-lg text-on-dark">
                Answer a few minutes of questions and your free snapshot report appears instantly: a value range, what a buyer would notice and the levers most likely to raise your price. Want more? Schedule a detailed review and we’ll go through the numbers with you on a call.
              </p>
              <p className="text-on-dark">Private unless you choose to share it. If your numbers don’t support a range yet, it tells you what’s missing.</p>
              <div className="pt-1">
                <SiteButton href={snapshotAction.href} variant="light">{snapshotAction.label}</SiteButton>
              </div>
            </>
          }
          second={<SnapshotSample className="lg:ml-auto lg:max-w-[28.75rem]" />}
        />
      </Section>

      <Section tone="cedar" labelledBy="levers-heading">
        <div className="flex flex-col gap-9">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <SectionHeading
              id="levers-heading"
              eyebrow="Value creation advisory"
              title="The levers we work on"
              lead="Selling in 2 to 3 years? A Tidal Point value creation advisor works with you and your team on the levers buyers pay for. Your snapshot and value plan decide which matter most for your business. Most engagements focus on three to five."
            />
            <SiteButton href="/build-business-value" variant="text" className="shrink-0 font-semibold">
              See how planning ahead works <span aria-hidden="true">→</span>
            </SiteButton>
          </div>
          <CardRow columns={3}>
            {homeLevers.map(({ title, photo, description }) => (
              <Card key={title} tone="white" title={title} photo={photo} photoTreatment="natural" className="!p-6 !shadow-none border border-line border-t-0">
                <p>{description}</p>
              </Card>
            ))}
          </CardRow>
        </div>
      </Section>

      {insights.length > 0 && (
        <Section spacing="compact" labelledBy="insights-heading">
          <InsightsStrip id="insights-heading" title="Insights for owners" items={insights} images={false} />
        </Section>
      )}

      <CtaBand
        title="Thinking about selling, now or later?"
        lead="Start with a confidential conversation with Jeff. Free, with no obligation."
        photo="/images/people/jeff-lortz-2026.jpg"
      />
    </SiteShell>
  )
}
