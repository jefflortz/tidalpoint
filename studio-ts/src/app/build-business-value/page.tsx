import { type Metadata } from 'next'

import { PageSchema } from '@/components/PageSchema'
import {
  Card,
  CardRow,
  CtaBand,
  FaqList,
  InsightsStrip,
  OpeningCard,
  PageOpening,
  PhotoBlock,
  Placeholder,
  PriceList,
  ProcessSteps,
  Section,
  SectionHeading,
  SiteButton,
  SiteContainer,
  SiteShell,
  TwoColumnSplit,
  planningAction,
  snapshotAction,
} from '@/components/site'
import { getInsightLinks } from '@/lib/insight-links'

const description = 'Understand the drivers of business value, build a practical 12-month improvement roadmap and prepare your business for a future sale.'
export const metadata: Metadata = { title: 'Prepare Your Business for Sale & Build Value', description, alternates: { canonical: '/build-business-value' }, openGraph: { title: 'Build Business Value | Tidal Point Partners', description, url: '/build-business-value', type: 'website' } }

const levers = [
  ['Owner independence', 'Move decisions, customer relationships and know-how from you to your team.'],
  ['Recurring revenue', 'Grow service agreements and repeat work that buyers can count on.'],
  ['Management depth', 'Build a leadership team that can run the business after the sale.'],
  ['Margins and pricing', 'Price and cost jobs so more of every sale reaches the bottom line.'],
  ['Workforce productivity', 'Get more from the team you have with better scheduling, tools and training.'],
  ['Financial reporting', 'Monthly numbers a buyer and lender can trust.'],
]

export default async function BuildBusinessValue() {
  const insights = await getInsightLinks()

  return (
    <SiteShell>
      <PageSchema path="/build-business-value" name="Build Business Value" description={description} />

      <PageOpening
        eyebrow="Planning ahead · Selling in three to five years"
        title="Build the value now. Sell it when you’re ready."
        lead="With a few years before a sale, you can pull bigger levers: grow earnings, reduce how much the business depends on you, and make it easier to buy. A Tidal Point value creation advisor works alongside you, and when the time comes, we sell it."
        actions={
          <>
            <SiteButton href={planningAction.href}>{planningAction.label}</SiteButton>
            <SiteButton href={snapshotAction.href} variant="text">Or get your free value snapshot</SiteButton>
          </>
        }
        aside={
          <OpeningCard
            title="A good fit if:"
            items={[
              'You expect to sell in three to five years',
              'The business still runs through you',
              'You’ve heard a number and want it to be higher',
              'You want a plan with measurable targets, not general coaching',
            ]}
          />
        }
      />

      <div className="bg-cedar">
        <SiteContainer className="pb-16 lg:pb-[4.5rem]">
          <PhotoBlock ratio="wide" placeholder="an owner working with their team, e.g. a planning session in a South Coast shop office" />
        </SiteContainer>
      </div>

      <Section labelledBy="engagement-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="engagement-heading"
            title="How an engagement works"
            lead="Clear steps, measurable targets, and a business that is re-valued every year so you can see the progress."
          />
          <ProcessSteps
            layout="vertical"
            steps={[
              { title: 'Value snapshot', tag: 'Free', description: 'Your range today and the levers with the most potential.' },
              { title: 'Value plan', tag: <Placeholder>2 working sessions</Placeholder>, description: 'A three-year plan built around three to five levers, with owners, targets and what each could add to value.' },
              { title: 'Work the plan', tag: <Placeholder>Monthly</Placeholder>, description: 'Working sessions with your advisor and your leadership team, plus a quarterly progress review.' },
              { title: 'Annual re-valuation', tag: 'Every year', description: 'We re-value the business so you can see what the work has added.' },
              { title: 'Sell with Tidal Point', tag: 'When you’re ready', description: 'Your progress and the remaining plan go into the sale package, so buyers pay for both.' },
            ]}
          />
        </div>
      </Section>

      <Section tone="cedar" labelledBy="levers-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="levers-heading"
            title="The levers we work on"
            lead="Your snapshot and value plan decide which of these matter most for your business. Most engagements focus on three to five."
          />
          <CardRow columns={3}>
            {levers.map(([title, text]) => (
              <Card key={title} tone="white" title={title} className="!p-6 !shadow-none">
                <p>{text}</p>
              </Card>
            ))}
          </CardRow>
        </div>
      </Section>

      <Section labelledBy="advisor-heading">
        <TwoColumnSplit
          align="start"
          first={
            <>
              <h2 id="advisor-heading" className="font-heading text-h2-sm font-bold">Your advisor</h2>
              <p className="text-lg text-body">Tidal Point’s value creation advisors are former owners and senior operators. They work with you and your leadership team, not just with reports. Every engagement is connected to the eventual sale, so the work focuses on what a buyer will pay for.</p>
              <p><Placeholder>Advisor names and short backgrounds</Placeholder></p>
            </>
          }
          second={
            <PriceList
              items={[
                { label: 'Value snapshot', price: 'Free', free: true },
                { label: 'Value plan', price: <Placeholder>FIXED FEE</Placeholder> },
                { label: 'Ongoing advisory', price: <Placeholder>MONTHLY FEE</Placeholder> },
              ]}
            />
          }
        />
      </Section>

      <Section width="narrow" spacing="compact" labelledBy="faq-heading">
        <div className="flex flex-col gap-7">
          <h2 id="faq-heading" className="font-heading text-h2-sm font-bold">Common questions</h2>
          <FaqList
            items={[
              { question: 'Is this business coaching?', answer: <p>No. The work is on the business itself, with targets tied to what it would be worth to a buyer, and we measure progress by re-valuing the business each year.</p> },
              { question: 'What if I decide to sell sooner?', answer: <p>Then we switch to the sale. The progress you’ve made, and the rest of the plan, become part of what we show buyers.</p> },
              { question: 'Do I have to sell with Tidal Point?', answer: <p>No. But the plan is built for the sale, and we know the business by then, so most owners find it makes sense.</p> },
              { question: 'How long does an engagement last?', answer: <p><Placeholder>TYPICAL LENGTH.</Placeholder> We review the plan every year and adjust it as your timing changes.</p> },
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
      />
    </SiteShell>
  )
}
