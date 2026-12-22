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
  snapshotStartUrl,
  TwoColumnSplit,
} from '@/components/site'

const description = 'Get an instant snapshot report: a value range, what a buyer would notice and the levers most likely to raise your price. Free. Schedule a detailed review when you want more.'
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
  // in, and its promises (“appears instantly”, “Tidal Point sees it only if you
  // ask”) are not yet true. Safety net, like Placeholder: a production build
  // fails while the stand-in form is still here.
  if (process.env.VERCEL_ENV === 'production') {
    throw new Error('The value snapshot page still uses the stand-in request form. Connect the assessment tool before launch.')
  }
  const start = snapshotStartUrl

  return (
    <SiteShell>
      <PageSchema path="/business-value-assessment" name="Free Business Value Snapshot" description={description} />

      <PageOpening
        eyebrow="Free Business Value Snapshot"
        title="What is your business worth today, and what could raise it?"
        backdrop={{ src: '/images/site/library/calculator.jpg', tone: 'ink' }}
        lead={
          <>
            Answer a few minutes of questions and your free snapshot report appears instantly: a value range, what a buyer would notice and the levers most likely to raise your price. Want more? Schedule a detailed review and we’ll go through the numbers with you on a call.
          </>
        }
        actions={
          <div className="flex flex-col gap-3">
            <SiteButton href={start} variant="light" className="self-start">Start your snapshot</SiteButton>
            <p className="text-small text-on-dark">Free. Private unless you choose to share it. Not a formal appraisal.</p>
          </div>
        }
        aside={<SnapshotSample />}
      />

      <Section labelledBy="levels-heading">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="levels-heading"
            title="Two levels of detail"
            lead="Start with your instant snapshot report. When you want the full picture, schedule a detailed review."
          />
          <CardRow columns={2}>
            <Card
              tone="cedar"
              eyebrow="Step 1 · Instant report · Free"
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
              eyebrow="Step 2 · Scheduled detailed review · Free"
              title="Business Value & Options Report"
              titleSize="large"
            >
              <p>Schedule it from your snapshot. We prepare a detailed report and go through it with you on a call, by phone, video or at your shop.</p>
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
              <p className="text-small">Schedule it once you have your snapshot.</p>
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
              <p className="text-body">Your snapshot is private. Tidal Point sees it only if you schedule a detailed review or choose to share it, and you can withdraw that at any time. We won’t call you unless you ask us to.</p>
            </>
          }
          second={
            <>
              <h2 className="font-heading text-h2-sm font-bold">What happens next is up to you</h2>
              <p className="text-body">Keep the snapshot for reference, or schedule a detailed review. Scheduling one shares your snapshot with us so we can prepare your Business Value &amp; Options Report and go through it with you on a call.</p>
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
