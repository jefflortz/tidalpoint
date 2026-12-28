import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import { PageSchema } from '@/components/PageSchema'
import {
  Card,
  CtaBand,
  FaqList,
  InsightsStrip,
  OpeningCard,
  PageOpening,
  ProcessSteps,
  Section,
  SectionHeading,
  SiteButton,
  SiteShell,
  planningAction,
  snapshotAction,
  LeverExplorer,
  TimelineLanes,
  type Lane,
} from '@/components/site'
import { buildFaq } from '@/lib/build-faq'
import { getFaqSchema } from '@/lib/faq-schema'
import { getInsightLinks } from '@/lib/insight-links'
import { buyerLevers } from '@/lib/levers'

const description = 'Selling in two to three years? Grow earnings, reduce how much the business depends on you and make it easier to buy, with a Tidal Point value creation advisor. Then we sell it.'
export const metadata: Metadata = { title: 'Prepare Your Business for Sale | Planning Ahead', description, alternates: { canonical: '/build-business-value' }, openGraph: { title: 'Prepare Your Business for Sale | Tidal Point Partners', description, url: '/build-business-value', type: 'website', images: [shareImage] } }


const lanes: Lane[] = [
  {
    label: 'Ready to sell',
    stages: [
      { title: 'Value snapshot', description: 'Your range and levers', tone: 'tint' },
      { title: 'Prepare', description: 'Fix discounts in weeks', tone: 'sage' },
      { title: 'Go to market', description: 'Upside packaged, buyers competing', tone: 'marsh', span: 2 },
      { title: 'Close', description: 'Diligence to closing', tone: 'ink' },
    ],
  },
  {
    label: 'Selling in 2 to 3 years',
    stages: [
      { title: 'Value snapshot', description: 'Your range and levers', tone: 'tint' },
      { title: 'Value plan', description: 'Pick the levers worth pulling', tone: 'sage' },
      { title: 'Build value with an advisor', description: 'Regular working sessions, re-valued every year', tone: 'blush', span: 2 },
      { title: 'Sell', description: 'With Tidal Point', tone: 'ink' },
    ],
  },
]

export default async function BuildBusinessValue() {
  const insights = await getInsightLinks()

  return (
    <SiteShell>
      <PageSchema path="/build-business-value" name="Planning ahead" description={description} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqSchema(buildFaq)) }} />

      <PageOpening
        eyebrow="Value creation advisory · Selling in 2 to 3 years"
        title="Build the value now. Sell it when you’re ready."
        photo={{ src: 'https://cdn.sanity.io/images/5w70fpy3/production/6fd5cfccfea34aac5f52f25434f32620ccbd8af0-2560x1440.jpg', position: 'center' }}
        lead="With a few years before a sale, you can pull bigger levers: grow earnings, reduce how much the business depends on you, and make it easier to buy. A Tidal Point value creation advisor works alongside you, and when the time comes, we sell it."
        actions={
          <>
            <SiteButton href={planningAction.href} variant="light">{planningAction.label}</SiteButton>
            <SiteButton href={snapshotAction.href} variant="text-light">Or get your free value snapshot</SiteButton>
          </>
        }
        aside={
          <OpeningCard
            title="A good fit if:"
            items={[
              'You expect to sell in two to three years',
              'The business still runs through you',
              'You’ve heard a number and want it to be higher',
              'You want a plan with measurable targets, not general coaching',
            ]}
          />
        }
      />

      <Section labelledBy="why-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="why-heading"
            title="Why two to three years matters"
            lead="Some fixes take weeks: cleaning up the books, documenting add-backs. Others need a year or more to show up in results a buyer will pay for: a management team that runs without you, recurring revenue with a track record. Starting now gives them time to count."
          />
          <TimelineLanes lanes={lanes} />
        </div>
      </Section>

      <Section tone="cedar" labelledBy="levers-heading">
        <div className="flex flex-col gap-9">
          <SectionHeading
            id="levers-heading"
            title="The levers, through a buyer’s eyes"
            lead="Buyers pay less for risk they can see. Each lever answers a question a buyer will ask. Your snapshot and value plan decide which matter most for your business; most engagements focus on three to five. Choose a lever to see it the way a buyer does."
          />
          <LeverExplorer levers={buyerLevers} />
        </div>
      </Section>

      <Section labelledBy="engagement-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="engagement-heading"
            title="How an engagement works"
            lead="Clear steps, measurable targets, and a business that is re-valued every year so you can see the progress."
          />
          <ProcessSteps
            layout="labeled"
            steps={[
              { title: 'Value snapshot', tag: 'Free', description: 'Your range today and the levers with the most potential.' },
              { title: 'Value plan', tag: '2 working sessions', description: 'A three-year plan built around three to five levers, with owners, targets and what each could add to value.' },
              { title: 'Work the plan', tag: 'Monthly', description: 'Working sessions with your advisor and your leadership team, plus a quarterly progress review.' },
              { title: 'Annual re-valuation', tag: 'Every year', description: 'We re-value the business so you can see what the work has added.' },
              { title: 'Sell with Tidal Point', tag: 'When you’re ready', description: 'Your progress and the remaining plan go into the sale package, so buyers pay for both.' },
            ]}
          />
          {/* “How you pay” price list hidden until fees are set (Jeff, Dec 22). */}
          <Card tone="cedar" title="Your advisor" titleAs="h3">
            <p>Tidal Point’s value creation advisors are former owners and senior operators. They work with you and your leadership team, not just with reports. Every engagement is connected to the eventual sale, so the work focuses on what a buyer will pay for.</p>
          </Card>
        </div>
      </Section>

      <Section tone="cedar" width="narrow" spacing="compact" labelledBy="faq-heading">
        <div className="flex flex-col gap-7">
          <h2 id="faq-heading" className="font-heading text-h2-sm font-bold">Common questions</h2>
          <FaqList
            items={[
              ...buildFaq.map(([question, answer]) => ({ question, answer: <p>{answer}</p> })),
            ]}
          />
        </div>
      </Section>

      {insights.length > 0 && (
        <Section spacing="compact" labelledBy="insights-heading">
          <InsightsStrip id="insights-heading" title="Insights on building value" items={insights} />
        </Section>
      )}

      <CtaBand
        title="A few years out? Start building now."
        lead="A confidential conversation about your timing and your levers. Free, with no obligation."
        action={planningAction}
        showPhone={false}
        photo="/images/people/jeff-lortz-2026.jpg"
      />
    </SiteShell>
  )
}
