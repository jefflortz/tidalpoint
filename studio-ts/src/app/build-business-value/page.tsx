import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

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
import { buildFaq, buildFaqLength } from '@/lib/build-faq'
import { getFaqSchema } from '@/lib/faq-schema'
import { getInsightLinks } from '@/lib/insight-links'

const description = 'Selling in three to five years? Grow earnings, reduce how much the business depends on you and make it easier to buy, with a Tidal Point value creation advisor. Then we sell it.'
export const metadata: Metadata = { title: 'Prepare Your Business for Sale | Planning Ahead', description, alternates: { canonical: '/build-business-value' }, openGraph: { title: 'Prepare Your Business for Sale | Tidal Point Partners', description, url: '/build-business-value', type: 'website', images: [shareImage] } }

const levers = [
  ['Owner independence', '/images/site/library/empty-office.jpg', 'Move decisions, customer relationships and know-how from you to your team.'],
  ['Recurring revenue', '/images/site/library/pipelines.jpg', 'Grow service agreements and repeat work that buyers can count on.'],
  ['Management depth', '/images/site/library/steel-tubes.jpg', 'Build a leadership team that can run the business after the sale.'],
  ['Margins and pricing', '/images/site/library/calculator.jpg', 'Price and cost jobs so more of every sale reaches the bottom line.'],
  ['Workforce productivity', '/images/site/library/conveyor.jpg', 'Get more from the team you have with better scheduling, tools and training.'],
  ['Financial reporting', '/images/site/library/converging-pipes.jpg', 'Monthly numbers a buyer and lender can trust.'],
]

export default async function BuildBusinessValue() {
  const insights = await getInsightLinks()

  return (
    <SiteShell>
      <PageSchema path="/build-business-value" name="Planning ahead" description={description} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqSchema(buildFaq)) }} />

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
          <PhotoBlock
            ratio="wide"
            src="/images/site/planning-ahead-construction.jpg"
            alt="Workers on scaffolding as a new building goes up, with a crane against the evening sky"
            placeholder="an owner working with their team, e.g. a planning session in a South Coast shop office"
          />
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
            {levers.map(([title, photo, text]) => (
              <Card key={title} tone="white" title={title} photo={photo} className="!p-6 !shadow-none">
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
              ...buildFaq.map(([question, answer]) => ({ question, answer: <p>{answer}</p> })),
              { question: buildFaqLength.question, answer: <p><Placeholder>TYPICAL LENGTH.</Placeholder> {buildFaqLength.answerAfterPlaceholder}</p> },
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
