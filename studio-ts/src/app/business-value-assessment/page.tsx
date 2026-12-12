import type { Metadata } from 'next'

import { PageSchema } from '@/components/PageSchema'
import {
  Card,
  CardRow,
  Checklist,
  CtaBand,
  PageOpening,
  Placeholder,
  Section,
  SectionHeading,
  SiteButton,
  SiteShell,
  SnapshotRequestForm,
  SnapshotSample,
  TwoColumnSplit,
} from '@/components/site'
import { assessmentEntry } from '@/lib/assessment-entry'

const description = 'Explore what your business may be worth, what buyers look for and your next steps with a complimentary business value assessment.'
export const dynamic = 'force-dynamic'
export function generateMetadata(): Metadata {
  return {
    title: { absolute: 'Free Business Value Assessment | Tidal Point Partners' },
    description,
    alternates: { canonical: '/business-value-assessment' },
    ...(!assessmentEntry() ? { robots: { index: false, follow: true } } : {}),
  }
}

const replyTime = <Placeholder>reply time</Placeholder>

export default function AssessmentPage() {
  // If the online snapshot tool is switched on, “Start your snapshot” opens it;
  // otherwise it goes to the request form on this page.
  const start = assessmentEntry() ?? '#start'

  return (
    <SiteShell>
      <PageSchema path="/business-value-assessment" name="Free Business Value Assessment" description={description} />

      <PageOpening
        eyebrow="Free Business Value Snapshot"
        title="What is your business worth today, and what could raise it?"
        lead={
          <>
            Answer a few short questions and Jeff will send you a value range, what a buyer would notice and the levers most likely to raise your price, personally, within {replyTime}. Want more? Ask for a detailed report and we’ll review it with you on a call.
          </>
        }
        actions={
          <div className="flex flex-col gap-3">
            <SiteButton href={start} className="self-start">Start your snapshot</SiteButton>
            <p className="text-small text-muted">Free and confidential. Not a formal appraisal.</p>
          </div>
        }
        aside={<SnapshotSample />}
      />

      <Section labelledBy="levels-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="levels-heading"
            title="Two levels of detail"
            lead="Start with the snapshot. When you want the full picture, ask for the detailed report and we’ll go through it with you."
          />
          <CardRow columns={2}>
            <Card
              tone="cedar"
              eyebrow="Step 1 · Sent to you by Jeff · Free"
              title="Business Value Snapshot"
              titleSize="large"
              action={<SiteButton href={start}>Start your snapshot</SiteButton>}
            >
              <p>Jeff prepares it from your answers and sends it to you by email. No call needed.</p>
              <div className="pt-1 text-ink">
                <Checklist
                  items={[
                    'A value range, with the earnings and comparable sales behind it',
                    'What a buyer would notice, good and bad',
                    'Your top three levers, ranked',
                    'A suggested next step',
                  ]}
                />
              </div>
            </Card>
            <Card
              tone="ink"
              eyebrow="Step 2 · On request · Reviewed with you on a call · Free"
              title="Business Value & Options Report"
              titleSize="large"
            >
              <p>Ask for it when you get your snapshot. We prepare a detailed report and walk you through it in a consultation call, by phone, video or at your shop.</p>
              <div className="pt-1 text-white">
                <Checklist
                  dark
                  items={[
                    'Everything in the snapshot, checked against your actual numbers',
                    'Add-backs and owner earnings reviewed, so the range holds up',
                    'Buyer risks in detail, and how to address each one',
                    'How different offers would compare: cash at closing, earn-outs, seller financing',
                    'What improvements could add to value, and your recommended path',
                  ]}
                />
              </div>
              <p className="text-small">Available after you receive your snapshot.</p>
            </Card>
          </CardRow>
        </div>
      </Section>

      <Section id="start" labelledBy="start-heading" className="scroll-mt-4">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="start-heading"
            title="Three short steps"
            lead="“Not sure” is always an answer. If your numbers don’t support a range yet, the snapshot tells you what’s missing instead of guessing."
          />
          <SnapshotRequestForm replyTime={replyTime} />
        </div>
      </Section>

      <Section tone="cedar" labelledBy="contents-heading">
        <div className="flex flex-col gap-10">
          <h2 id="contents-heading" className="font-heading text-h2 font-bold">What’s in your snapshot</h2>
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ['A value range', 'With the earnings, period and comparable sales behind it.'],
              ['What a buyer would notice', 'Strengths that support the price and risks that could lower it.'],
              ['Your top levers', 'Up to three, ranked, with why each matters now.'],
              ['A suggested next step', 'Sell now, prepare first or plan ahead, based on your timing.'],
              ['What improvements could add', 'When your numbers support it, a scenario showing how the levers could change value.'],
            ].map(([title, text]) => (
              <Card key={title} tone="rule" title={title}>
                <p>{text}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section labelledBy="privacy-heading">
        <TwoColumnSplit
          align="start"
          first={
            <>
              <h2 id="privacy-heading" className="font-heading text-h2-sm font-bold">Your information stays yours</h2>
              <p className="text-body">Your answers are confidential. Only Tidal Point sees them, and we use them to prepare your snapshot. We won’t call you unless you ask us to.</p>
            </>
          }
          second={
            <>
              <h2 className="font-heading text-h2-sm font-bold">What happens next is up to you</h2>
              <p className="text-body">Keep the snapshot for reference, or ask for the detailed Business Value &amp; Options Report, and we’ll prepare it and review it with you on a call.</p>
            </>
          }
        />
      </Section>

      <CtaBand
        title="Ready to see your number?"
        lead="A few short questions. Free and confidential."
        action={{ label: 'Start your snapshot', href: start }}
        secondary={{ label: 'Prefer to talk? Contact us', href: '/contact' }}
        showPhone={false}
      />
    </SiteShell>
  )
}
