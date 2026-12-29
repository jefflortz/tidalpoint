import type { Metadata } from 'next'
import Link from 'next/link'

import { shareImage } from '@/lib/share-image'

import { PageSchema } from '@/components/PageSchema'
import { getFaqSchema } from '@/lib/faq-schema'
import { snapshotFaq } from '@/lib/snapshot-faq'
import {
  Checklist,
  CtaBand,
  FaqList,
  LeverHeading,
  PageOpening,
  ProcessSteps,
  Section,
  SectionHeading,
  SiteButton,
  SiteShell,
  SnapshotPreview,
  snapshotStartUrl,
  TwoColumnSplit,
} from '@/components/site'

const description = 'Get a free, instant snapshot report: a value range, what a buyer would notice and the levers most likely to raise your price.'
export const metadata: Metadata = {
  title: { absolute: 'Free Business Value Snapshot | What Is Your Business Worth?' },
  description,
  alternates: { canonical: '/business-value-assessment' },
  openGraph: { title: 'Free Business Value Snapshot | Tidal Point Partners', description, url: '/business-value-assessment', type: 'website', images: [shareImage] },
}

export default function AssessmentPage() {
  const start = snapshotStartUrl

  return (
    <SiteShell>
      <PageSchema path="/business-value-assessment" name="Free Business Value Snapshot" description={description} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqSchema(snapshotFaq)) }} />

      <PageOpening
        eyebrow="Free Business Value Snapshot"
        title="What is your business worth today, and what could raise it?"
        lead={
          <>
            Answer a few minutes of questions and your free snapshot report appears instantly: a value range, what a buyer would notice and the levers most likely to raise your price. Want more? Schedule an Exit Readiness Review and we’ll go through the numbers with you on a call.
          </>
        }
        actions={
          <div className="flex flex-col gap-3">
            <SiteButton href={start} className="self-start">Start your snapshot</SiteButton>
            <p className="text-small text-muted">Free. Private unless you choose to share it. Not a formal appraisal.</p>
          </div>
        }
        aside={<SnapshotPreview variant="phone" priority className="mx-auto max-w-[24rem] lg:max-w-none" />}
      />

      <Section labelledBy="levels-heading">
        <div className="flex flex-col gap-12 lg:gap-14">
          <SectionHeading
            id="levels-heading"
            title="Two levels of detail"
            lead="Start with your instant snapshot report. When you want the full picture, schedule an Exit Readiness Review."
          />
          <TwoColumnSplit
            align="start"
            variant="divided"
            first={
              <>
                <LeverHeading layout="stacked" number={1} id="snapshot-heading" headingAs="h3" label="Instant report · Free" title="Business Value Snapshot" />
                <p className="text-body">Delivered the moment you finish the questions. No call, no waiting.</p>
                <div className="text-ink">
                  <Checklist
                    ruled
                    items={[
                      'A value range, with the earnings and comparable sales behind it',
                      'What a buyer would notice, good and bad',
                      'Up to three levers, ranked',
                      'A suggested next step',
                    ]}
                  />
                </div>
                <SiteButton href={start} className="mt-2 self-start">Start your snapshot</SiteButton>
              </>
            }
            second={
              <>
                <LeverHeading layout="stacked" number={2} id="review-heading" headingAs="h3" label="Scheduled · Free" title="Exit Readiness Review" />
                <p className="text-body">Schedule it from your snapshot. We prepare a detailed report and go through it with you on a call, by phone, video or at your shop.</p>
                <div className="text-ink">
                  <Checklist
                    ruled
                    items={[
                      'Everything in the snapshot, checked against your actual numbers',
                      'Add-backs and owner earnings reviewed, so the range holds up',
                      'Buyer risks in detail, and how to address each one',
                      'How different offers would compare: cash at closing, earn-outs, seller financing',
                      'What improvements could add to value, and your recommended path',
                    ]}
                  />
                </div>
                <p className="text-small text-muted">Schedule it once you have your snapshot.</p>
              </>
            }
          />
        </div>
      </Section>

      <Section tone="cedar" labelledBy="contents-heading">
        <div className="flex flex-col gap-9">
          <h2 id="contents-heading" className="font-heading text-h2 font-bold">What’s in your snapshot</h2>
          <SnapshotPreview variant="desktop" className="hidden md:flex" />
          <ProcessSteps
            layout="labeled"
            numbering="padded"
            announceSteps={false}
            steps={[
              { title: 'A value range', description: 'With the earnings, period and comparable sales behind it.' },
              { title: 'What a buyer would notice', description: 'Strengths that support the price and risks that could lower it.' },
              { title: 'Your top levers', description: 'Up to three, ranked, with why each matters now.' },
              { title: 'A suggested next step', description: 'Sell now, prepare first or plan ahead, based on your timing.' },
            ]}
          />
          <p className="max-w-[48rem] text-small text-muted">Smaller owner-run businesses are usually valued on seller’s discretionary earnings (SDE). Larger businesses, and most sales to investors, are valued on EBITDA, with a normal level of working capital included in the price. <Link href="/resources/what-is-my-business-worth" className="font-semibold text-salt-marsh underline underline-offset-4 hover:text-ink">Read the valuation guide</Link>.</p>
        </div>
      </Section>

      <Section labelledBy="privacy-heading">
        <TwoColumnSplit
          align="start"
          variant="ruled"
          first={
            <>
              <h2 id="privacy-heading" className="font-heading text-h2-sm font-bold">Your information stays yours</h2>
              <p className="text-body">Your snapshot is private. Tidal Point sees it only if you schedule an Exit Readiness Review or choose to share it, and you can withdraw that at any time. We won’t call you unless you ask us to.</p>
            </>
          }
          second={
            <>
              <h2 className="font-heading text-h2-sm font-bold">What happens next is up to you</h2>
              <p className="text-body">Keep the snapshot for reference, or schedule an Exit Readiness Review. Scheduling one shares your snapshot with us so we can prepare for it and go through it with you on a call.</p>
            </>
          }
        />
      </Section>

      <Section tone="cedar" width="narrow" spacing="compact" labelledBy="faq-heading">
        <div className="flex flex-col gap-7">
          <h2 id="faq-heading" className="font-heading text-h2-sm font-bold">Common questions</h2>
          <FaqList
            items={snapshotFaq.map(([question, answer], index) => ({
              question,
              answer:
                index === 2 ? (
                  <p>
                    {answer} <Link href="/resources/what-is-my-business-worth">Read the full valuation guide</Link>.
                  </p>
                ) : (
                  <p>{answer}</p>
                ),
            }))}
          />
        </div>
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
