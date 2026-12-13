import type { Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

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

const description = 'Answer a few minutes of questions and see a value range, what a buyer would notice and the levers most likely to raise your price. Free, and not a formal appraisal.'
export const metadata: Metadata = {
  title: { absolute: 'Free Business Value Snapshot | What Is Your Business Worth?' },
  description,
  alternates: { canonical: '/business-value-assessment' },
  openGraph: { title: 'Free Business Value Snapshot | Tidal Point Partners', description, url: '/business-value-assessment', type: 'website', images: [shareImage] },
}

const replyTime = <Placeholder>reply time</Placeholder>

export default function AssessmentPage() {
  // Wording follows the mockup's instant snapshot, which the assessment tool
  // delivers. Until that tool is wired in, the request form on this page stands
  // in, and its promises (“appears right away”, “Tidal Point sees it only if you
  // ask”) are not yet true. Safety net, like Placeholder: a production build
  // fails while the stand-in form is still here.
  if (process.env.VERCEL_ENV === 'production') {
    throw new Error('The value snapshot page still uses the stand-in request form. Connect the assessment tool before launch.')
  }
  const start = '#start'

  return (
    <SiteShell>
      <PageSchema path="/business-value-assessment" name="Free Business Value Snapshot" description={description} />

      <PageOpening
        eyebrow="Free Business Value Snapshot"
        title="What is your business worth today, and what could raise it?"
        lead={
          <>
            Answer a few minutes of questions and your snapshot appears right away: a value range, what a buyer would notice and the levers most likely to raise your price. Want more? Ask for a detailed report and we’ll review it with you on a call.
          </>
        }
        actions={
          <div className="flex flex-col gap-3">
            <SiteButton href={start} className="self-start">Start your snapshot</SiteButton>
            <p className="text-small text-muted">Free. Private unless you choose to share it. Not a formal appraisal.</p>
          </div>
        }
        aside={<SnapshotSample />}
      />

      <Section labelledBy="levels-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="levels-heading"
            title="Two levels of detail"
            lead="Start with the snapshot on screen. When you want the full picture, ask for the detailed report and we’ll go through it with you."
          />
          <CardRow columns={2}>
            <Card
              tone="cedar"
              eyebrow="Step 1 · Instant, on screen · Free"
              title="Business Value Snapshot"
              titleSize="large"
              action={<SiteButton href={start}>Start your snapshot</SiteButton>}
            >
              <p>Delivered the moment you finish the questions. No call, no waiting.</p>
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
              <p>Ask for it from your snapshot. We prepare a detailed report and walk you through it in a consultation call, by phone, video or at your shop.</p>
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
              <p className="text-small">Available after you complete your snapshot.</p>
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
              <p className="text-body">Your snapshot is private. Tidal Point sees it only if you ask for the detailed report or choose to share it, and you can withdraw that at any time. We won’t call you unless you ask us to.</p>
            </>
          }
          second={
            <>
              <h2 className="font-heading text-h2-sm font-bold">What happens next is up to you</h2>
              <p className="text-body">Keep the snapshot for reference, or ask for the detailed Business Value &amp; Options Report. Asking for it shares your snapshot with us so we can prepare the report and review it with you on a call.</p>
            </>
          }
        />
      </Section>

      <CtaBand
        title="Ready to see your number?"
        lead="A few minutes of questions. Free and private."
        action={{ label: 'Start your snapshot', href: start }}
        secondary={{ label: 'Prefer to talk? Contact us', href: '/contact' }}
        showPhone={false}
      />
    </SiteShell>
  )
}
