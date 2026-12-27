import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import { PageSchema } from '@/components/PageSchema'
import {
  Card,
  CardRow,
  CtaBand,
  LeverHeading,
  PageOpening,
  PersonBadge,
  Portrait,
  ProcessSteps,
  Section,
  SectionHeading,
  SiteButton,
  SiteShell,
  TwoColumnSplit,
  snapshotAction,
} from '@/components/site'
import { getPersonSchema } from '../schema'

const description =
  'Tidal Point Partners is a business brokerage in Plymouth, MA, led by Jeff Lortz. We sell trades, service, distribution and light manufacturing businesses across New England, and help owners build value first.'

export const metadata: Metadata = {
  title: { absolute: 'About Tidal Point Partners and Jeff Lortz' },
  description,
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Tidal Point Partners | Business Brokerage in New England',
    description,
    url: '/about',
    type: 'profile',
    images: [shareImage],
  },
}

export default function About() {
  return (
    <SiteShell>
      <PageSchema
        path="/about"
        name="About Tidal Point Partners"
        description={description}
        type="ProfilePage"
        mainEntityId="https://tidalpointpartners.com/about#person"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getPersonSchema()) }} />

      <PageOpening
        eyebrow="About Tidal Point Partners"
        title="A business brokerage built to get owners the highest price their business can support."
        lead="We work with owners of trades, service, distribution and light manufacturing businesses across New England, most with $1–5M in revenue. Some are ready to sell now. Others are two to three years out and want to build value first. We sell businesses, and we help owners make them worth more before they do."
        aside={<Portrait src="/images/people/jeff-lortz-2026.jpg" alt="Jeff Lortz" name="Jeff Lortz" role="Founder" priority />}
      />

      <Section labelledBy="why-heading">
        <TwoColumnSplit
          ratio="narrow-first"
          align="start"
          className="border-t-2 border-ink pt-6"
          first={
            <h2 id="why-heading" className="font-heading text-h2 font-bold">
              Why Tidal Point
            </h2>
          }
          second={
            <p className="text-[1.25rem] leading-relaxed text-ink sm:text-[1.375rem]">
              A well-run company moves like a tide: steady and predictable, season after season. Then something turns
              it. You decide it’s time to sell, or the business reaches an inflection point, like closing a funding
              round, launching a new product or entering a new market. Each of those moments changes what the business
              is worth and who might want to buy it. We help owners understand what the turn means for the value of
              their business, so the change happens on their terms.
            </p>
          }
        />
      </Section>

      <Section tone="cedar" labelledBy="practices-heading">
        <div className="flex flex-col gap-12 lg:gap-14">
          <SectionHeading id="practices-heading" title="Two practices, one firm" />
          <TwoColumnSplit
            align="start"
            variant="divided"
            first={
              <>
                <LeverHeading layout="stacked" number={1} id="brokerage-heading" headingAs="h3" label="Ready to sell" title="Business brokerage" />
                <div className="text-ink">
                  <PersonBadge ruled name="Led by Jeff Lortz, Founder" detail="Former CEO of two private-equity-backed companies" />
                </div>
                <p className="text-body">
                  Jeff leads every sale personally, from preparing the business through closing. Before Tidal Point he
                  ran companies whose value was judged by investors, held senior roles through acquisitions and an IPO,
                  and served as a nuclear-trained US Navy officer.
                </p>
                <SiteButton href="/sell-your-business" variant="text" className="self-start">
                  How we raise your sale price <span aria-hidden="true">→</span>
                </SiteButton>
              </>
            }
            second={
              <>
                <LeverHeading layout="stacked" number={2} id="value-creation-heading" headingAs="h3" label="Selling in 2 to 3 years" title="Value creation" />
                <div className="text-ink">
                  <PersonBadge ruled name="A team of value creation advisors" detail="Each a former owner or senior operator" />
                </div>
                <p className="text-body">
                  Your advisor builds a three-year plan with you, meets with your leadership team regularly and holds
                  the work to measurable goals. We re-value the business each year, so progress shows up in the number
                  that matters.
                </p>
                <SiteButton href="/build-business-value" variant="text" className="self-start">
                  How planning ahead works <span aria-hidden="true">→</span>
                </SiteButton>
              </>
            }
          />
        </div>
      </Section>

      <Section labelledBy="engagement-heading">
        <div className="flex flex-col gap-9">
          <SectionHeading id="engagement-heading" title="How an engagement runs" />
          <ProcessSteps
            layout="labeled"
            numbering="padded"
            steps={[
              {
                title: 'Value snapshot',
                description: 'A few minutes of questions. Your snapshot report, with your value range and top levers, appears instantly.',
              },
              {
                title: 'Detailed review',
                description: 'Schedule one when you’re ready. We prepare your Business Value & Options Report and go through it with you on a call.',
              },
              { title: 'Choose a path', description: 'Sell now, build value first, or wait. There is no obligation either way.' },
              {
                title: 'Do the work',
                description: 'A sale process led by Jeff, or a multi-year plan with a value creation advisor.',
              },
              { title: 'Sell well', description: 'When you are ready, the same firm takes the business to market.' },
            ]}
          />
        </div>
      </Section>

      <Section tone="cedar" labelledBy="standards-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading id="standards-heading" title="What we hold ourselves to" />
          <CardRow columns={3} gap="wide">
            <Card tone="rule" title="Show the reasoning">
              <p>
                Every value range comes with the earnings and assumptions behind it. If we can’t support a number, we
                say what’s missing.
              </p>
            </Card>
            <Card tone="rule" title="Your timing, your decision">
              <p>We recommend a path. You choose it. A valuation never commits you to selling or hiring us.</p>
            </Card>
            <Card tone="rule" title="Confidential by default">
              <p>What you tell us stays with us. Nothing goes to a buyer or partner without your written OK.</p>
            </Card>
          </CardRow>
          {/* Client quote hidden until Jeff has a real, approved quote (Dec 22). Add it back with the QuoteBox block. */}
        </div>
      </Section>

      <CtaBand
        title="Start with the numbers."
        lead="A few minutes of questions. A value range and your top priorities. No obligation."
        action={snapshotAction}
        secondary={null}
        phoneLabel="Prefer to talk?"
      />
    </SiteShell>
  )
}
