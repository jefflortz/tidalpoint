import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import { PageSchema } from '@/components/PageSchema'
import {
  Card,
  CardRow,
  CtaBand,
  PageOpening,
  PersonBadge,
  Placeholder,
  ProcessSteps,
  QuoteBox,
  Section,
  SectionHeading,
  SiteButton,
  SiteShell,
  snapshotAction,
} from '@/components/site'
import { getPersonSchema } from '../schema'

const description =
  'Tidal Point Partners is a business brokerage in Plymouth, MA, led by Jeff Lortz. We sell trades, service, distribution and light manufacturing businesses across Southern New England, and help owners build value first.'

export const metadata: Metadata = {
  title: { absolute: 'About Tidal Point Partners and Jeff Lortz' },
  description,
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Tidal Point Partners | Business Brokerage in Southern New England',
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
        backdrop={{ src: '/images/site/library/empty-office.jpg', tone: 'marsh' }}
        lead="We work with owners of trades, service, distribution and light manufacturing businesses across Southeastern New England, most with $1–5M in revenue. Some are ready to sell now. Others are three to five years out and want to build value first. We sell businesses, and we help owners make them worth more before they do."
      />

      <Section labelledBy="engagement-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading id="engagement-heading" title="How an engagement runs" />
          <ProcessSteps
            layout="labeled"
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

      <Section tone="cedar" labelledBy="practices-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading id="practices-heading" title="Two practices, one firm" />
          <CardRow columns={2}>
            <Card
              tone="white"
              eyebrow="Selling in the next year or two"
              title="Business brokerage"
              titleSize="large"
              action={
                <SiteButton href="/sell-your-business" variant="text">
                  How we raise your sale price <span aria-hidden="true">→</span>
                </SiteButton>
              }
            >
              <div className="text-ink">
                <PersonBadge
                  photo={{ src: '/images/people/jeff-lortz.jpg', alt: 'Jeff Lortz' }}
                  name="Led by Jeff Lortz, Founder"
                  detail="Former CEO of two private-equity-backed companies"
                />
              </div>
              <p>
                Jeff leads every sale personally, from preparing the business through closing. Before Tidal Point he
                ran companies whose value was judged by investors, held senior roles through acquisitions and an IPO,
                and served as a nuclear-trained US Navy officer.
              </p>
            </Card>
            <Card
              tone="ink"
              eyebrow="Selling in three to five years"
              title="Value creation"
              titleSize="large"
              action={
                <SiteButton href="/build-business-value" variant="text-light">
                  How planning ahead works <span aria-hidden="true">→</span>
                </SiteButton>
              }
            >
              <div className="text-white">
                <PersonBadge
                  dark
                  name="A team of value creation advisors"
                  detail={
                    <>
                      <Placeholder>Number</Placeholder> advisors, each a former owner or senior operator
                    </>
                  }
                />
              </div>
              <p>
                Your advisor builds a three-year plan with you, meets with your leadership team regularly and holds
                the work to measurable goals. We re-value the business each year, so progress shows up in the number
                that matters.
              </p>
            </Card>
          </CardRow>
        </div>
      </Section>

      <Section labelledBy="standards-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading id="standards-heading" title="What we hold ourselves to" />
          <CardRow columns={3} gap="wide">
            <Card tone="rule" title="Show the reasoning" photo="/images/site/library/calculator.jpg">
              <p>
                Every value range comes with the earnings and assumptions behind it. If we can’t support a number, we
                say what’s missing.
              </p>
            </Card>
            <Card tone="rule" title="Your timing, your decision" photo="/images/site/library/empty-office.jpg">
              <p>We recommend a path. You choose it. A valuation never commits you to selling or hiring us.</p>
            </Card>
            <Card tone="rule" title="Confidential by default" photo="/images/site/library/flanges.jpg">
              <p>What you tell us stays with us. Nothing goes to a buyer or partner without your written OK.</p>
            </Card>
          </CardRow>
          <QuoteBox
            quote={<Placeholder>A short quote from a client or referral partner.</Placeholder>}
            attribution={<Placeholder>Name, Title, Company, Town</Placeholder>}
          />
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
