import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import {
  Card,
  CardRow,
  CtaBand,
  Eyebrow,
  InsightsStrip,
  PhotoBlock,
  PhotoThumb,
  Placeholder,
  QuoteBox,
  Section,
  SectionHeading,
  SiteButton,
  SiteContainer,
  SiteShell,
  SnapshotSample,
  TimelineLanes,
  TwoColumnSplit,
  ValueChart,
  primaryAction,
  snapshotAction,
  type Lane,
} from '@/components/site'
import { getInsightLinks } from '@/lib/insight-links'
import { getHomePageSchema, homeDescription } from './schema'

export const metadata: Metadata = {
  title: { absolute: 'Business Broker in Southern New England | Tidal Point Partners' },
  description: homeDescription,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Get paid for what your business can become | Tidal Point Partners',
    description: homeDescription,
    url: '/', type: 'website',
    images: [shareImage],
  },
}

const lanes: Lane[] = [
  {
    label: 'Selling in 1–2 years',
    stages: [
      { title: 'Value snapshot', description: 'Your range and levers', tone: 'tint' },
      { title: 'Prepare', description: 'Fix discounts in weeks', tone: 'sage' },
      { title: 'Go to market', description: 'Upside packaged, buyers competing', tone: 'marsh', span: 2 },
      { title: 'Close', description: 'Diligence to closing', tone: 'ink' },
    ],
  },
  {
    label: 'Selling in 3–5 years',
    stages: [
      { title: 'Value snapshot', description: 'Your range and levers', tone: 'tint' },
      { title: 'Value plan', description: 'Pick the levers worth pulling', tone: 'sage' },
      { title: 'Build value with an advisor', description: 'Regular working sessions, re-valued every year', tone: 'blush', span: 3 },
      { title: 'Sell', description: 'With Tidal Point', tone: 'ink' },
    ],
  },
]

export default async function Home() {
  const schema = getHomePageSchema()
  const insights = await getInsightLinks()

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-cedar text-ink">
        <SiteContainer className="flex flex-col gap-12 pt-14 pb-16 sm:pt-16 lg:pt-20 lg:pb-[4.5rem]">
          <div className="flex max-w-[55rem] flex-col gap-5 sm:gap-6">
            <p className="text-small font-semibold text-salt-marsh">Business brokerage · Southeastern New England</p>
            <h1 className="font-heading text-display font-bold text-balance">
              Get paid for what your business can become, not just what it earned last year.
            </h1>
            <p className="max-w-[47.5rem] text-lead text-body">
              Tidal Point is a business brokerage built around one goal: the highest price your business can support. Whether you’re selling soon or a few years out, we find the value levers in your business and put them to work.
            </p>
          </div>
          <CardRow columns={2}>
            <Card
              tone="ink"
              eyebrow="Selling in the next year or two"
              title="Sell for more, on your timeline"
              titleAs="h2"
              titleSize="large"
              action={<SiteButton href={primaryAction.href} variant="light">{primaryAction.label}</SiteButton>}
            >
              <p>We fix what buyers would discount, show them the upside already in your business, and run a competitive sale through closing.</p>
            </Card>
            <Card
              tone="white"
              eyebrow={<span className="text-salt-marsh">Selling in three to five years</span>}
              title="Build the value first, then sell it"
              titleAs="h2"
              titleSize="large"
              action={<SiteButton href="/build-business-value">See how planning ahead works</SiteButton>}
            >
              <p>A Tidal Point advisor helps you pull the biggest levers now, so the business is worth more, and easier to sell, when you’re ready.</p>
            </Card>
          </CardRow>
          <p className="text-copy text-body">
            Not sure where you are?{' '}
            <SiteButton href={snapshotAction.href} variant="text" className="font-semibold">
              Get your free Business Value Snapshot
            </SiteButton>{' '}
            and see your range and your biggest levers in a few minutes.
          </p>
        </SiteContainer>
      </section>

      <div className="bg-cedar">
        <SiteContainer className="pb-16 lg:pb-[4.5rem]">
          <PhotoBlock
            ratio="wide"
            src="/images/site/home-hvac-ductwork.jpg"
            alt="Silver HVAC ductwork running across the ceiling of a commercial building"
            placeholder="a working local business, e.g. a service crew outside a shop on a South Shore main street"
          />
        </SiteContainer>
      </div>

      <Section labelledBy="listings-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="listings-heading"
            title="Why most listings leave money on the table"
            lead="Buyers pay for earnings times a multiple, and the multiple reflects risk. A typical listing shows last year’s numbers and leaves buyers to guess at the rest. When buyers guess, they discount."
          />
          <CardRow columns={2}>
            <Card
              tone="cedar"
              title={<span className="text-muted">What a typical listing shows</span>}
              items={[
                'Last year’s revenue and earnings',
                'A list of equipment and customers',
                '“Great growth potential,” with nothing behind it',
                'Risks buyers find on their own, late in the deal',
              ]}
            />
            <Card
              tone="marsh"
              title="What we show buyers"
              items={[
                'Earnings that are documented and defensible',
                'The value drivers already working: recurring contracts, a capable team, loyal customers',
                'A credible value creation plan a buyer can execute after closing',
                'Known risks, already addressed or explained up front',
              ]}
            />
          </CardRow>
        </div>
      </Section>

      <Section tone="cedar" labelledBy="levers-heading">
        <TwoColumnSplit
          ratio="even"
          first={
            <>
              <h2 id="levers-heading" className="font-heading text-h2 font-bold text-balance">
                Three levers between the asking price and the sale price
              </h2>
              <div className="flex items-start gap-5"><PhotoThumb src="/images/site/library/flanges.jpg" /><p className="text-lg text-body"><strong className="text-ink">Remove the discounts.</strong> Before listing, we fix what buyers would mark down: owner-held customer relationships, unsupported add-backs, messy books.</p></div>
              <div className="flex items-start gap-5"><PhotoThumb src="/images/site/library/scaffolding.jpg" /><p className="text-lg text-body"><strong className="text-ink">Sell the upside.</strong> We package the growth a buyer can realistically capture, so offers reflect what the business can become.</p></div>
              <div className="flex items-start gap-5"><PhotoThumb src="/images/site/library/converging-pipes.jpg" /><p className="text-lg text-body"><strong className="text-ink">Create competition.</strong> We find and qualify more of the right buyers, and compare offers on cash at closing, not just the headline number.</p></div>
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

      <Section id="ahead" labelledBy="timelines-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="timelines-heading"
            title="Same levers, different timelines"
            lead="Selling soon, we work with the value already in the business. With three to five years, you can build more of it before you sell, and we’re still the firm that sells it."
          />
          <TimelineLanes lanes={lanes} />
          <p className="text-body">Planning ahead isn’t a requirement for selling with us. If you’re ready now, we’ll sell now.</p>
        </div>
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

      <Section labelledBy="why-heading">
        <div className="flex flex-col gap-10">
          <h2 id="why-heading" className="font-heading text-h2 font-bold text-balance">Why owners choose Tidal Point</h2>
          <CardRow columns={3} gap="wide">
            <Card tone="rule" title="We think like buyers" photo="/images/site/library/factory-hall.jpg">
              <p>Our founder ran companies for private-equity owners. We know what buyers pay for and what they discount.</p>
            </Card>
            <Card tone="rule" title="One firm, now or later" photo="/images/site/library/conveyor.jpg">
              <p>The firm that helps you build value is the firm that sells the business. Nothing is lost in a hand-off.</p>
            </Card>
            <Card tone="rule" title="Confidential and straight" photo="/images/site/library/steel-tubes.jpg">
              <p>Nothing goes to a buyer without your OK, and we’ll tell you plainly what the market will and won’t pay for.</p>
            </Card>
          </CardRow>
          <QuoteBox
            quote={<Placeholder>A short quote from a client or referral partner.</Placeholder>}
            attribution={<Placeholder>Name, Title, Company, Town</Placeholder>}
          />
        </div>
      </Section>

      {insights.length > 0 && (
        <Section spacing="compact" labelledBy="insights-heading">
          <InsightsStrip id="insights-heading" title="Insights for owners" items={insights} />
        </Section>
      )}

      <CtaBand
        title="Thinking about selling, now or later?"
        lead="Start with a confidential conversation. Free, with no obligation."
      />
    </SiteShell>
  )
}
