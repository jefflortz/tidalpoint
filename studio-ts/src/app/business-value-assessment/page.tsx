import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/Container'
import { PrototypeFooter, PrototypeHeader } from '@/components/PrototypeShell'
import { assessmentButton } from '@/components/AssessmentCta'
import { AssessmentReportPreview } from '@/components/AssessmentReportPreview'
import { PageSchema } from '@/components/PageSchema'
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

const steps = [
  'Tell us about your business and your goals.',
  'Get a personalized preliminary report based on the information available.',
  'If you choose, discuss the results confidentially with an experienced advisor.',
]
const questions = [
  ['Is this a formal valuation?', 'No. It is a preliminary assessment based on information you provide and relevant evidence where available. It is not an appraisal or a guarantee of sale price.'],
  ['What if I don’t know all the answers?', 'You can indicate what you don’t know. We’ll explain what additional information would help.'],
  ['Do I have to be ready to sell?', 'No. The assessment helps you explore your options, including improving the business before a future sale.'],
  ['Do I have to speak with an advisor?', 'No. You can choose whether to request a confidential conversation after receiving your preliminary report.'],
]

export default function AssessmentPage() {
  const entry = assessmentEntry()
  return <>
    <PrototypeHeader />
    <main id="main-content" tabIndex={-1}>
      <PageSchema path="/business-value-assessment" name="Free Business Value Assessment" description={description} />
      <section className="bg-tidal-navy py-12 text-white sm:py-20">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal">Complimentary Business Value Assessment</p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-tight sm:text-7xl">Understand what your business may be worth.</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/85">Get a clearer picture of your business today, what could make it more attractive to buyers, and the options available to you — whether you’re ready to sell or just starting to think about it.</p>
          <div className="mt-7">
            {entry ? <a href={entry} data-assessment-placement="entry" className={assessmentButton + ' bg-white text-tidal-navy'}>Start My Free Assessment</a> : <>
              <p className="max-w-2xl text-white/85">The online assessment isn’t available yet. The preview below shows what a report could cover. No information is collected and no report is generated here.</p>
              <Link href="/contact" className={assessmentButton + ' mt-4 border border-white/60 text-white'}>Start a Confidential Conversation</Link>
            </>}
          </div>
        </Container>
      </section>
      {!entry && (
        <section className="bg-white py-12 sm:py-16" aria-labelledby="report-preview">
          <Container>
            <div className="grid items-start gap-8 lg:grid-cols-2">
              <div>
                <h2 id="report-preview" className="font-display text-4xl">Preview an example report</h2>
                <p className="mt-4 max-w-xl leading-7 text-tidal-body">This sample is illustrative. The Business Value Assessment is a starting point for discussing what may affect business value and sale readiness. It is not a formal appraisal or a guarantee of sale price.</p>
                <Link href="/resources/what-is-my-business-worth" className="mt-5 inline-block font-semibold underline underline-offset-4">Read the Business Valuation Guide</Link>
              </div>
              <AssessmentReportPreview />
            </div>
          </Container>
        </section>
      )}
      <section className="bg-tidal-warm-white py-14 sm:py-20">
        <Container>
          <h2 className="font-display text-4xl">How it works</h2>
          <ol className="mt-7 grid gap-4 sm:grid-cols-3">{steps.map((step, i) => <li key={step} className="border border-tidal-navy/15 bg-white p-6"><span className="font-semibold text-tidal-teal-dark">0{i + 1}</span><p className="mt-3 leading-7">{step}</p></li>)}</ol>
          <h2 className="mt-12 font-display text-4xl">What you’ll learn</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-tidal-body">
            <li>Potential current value when the information and relevant market evidence support a range.</li>
            <li>Key assumptions, missing information, strengths and concerns a buyer may notice.</li>
            <li>What to do next: sell, prepare for a sale, or build more value. Where evidence supports it, explore how changes could affect future value.</li>
          </ul>
        </Container>
      </section>
      <section className="bg-tidal-sand py-14 sm:py-20">
        <Container>
          <h2 className="font-display text-4xl">Common questions</h2>
          <dl className="mt-6 max-w-3xl space-y-5">
            {questions.map(([question, answer]) => <div key={question}><dt className="font-semibold">{question}</dt><dd className="mt-1 leading-7 text-tidal-body">{answer}</dd></div>)}
            {!entry && <div><dt className="font-semibold">Does this preview collect information?</dt><dd className="mt-1 leading-7 text-tidal-body">The preview does not ask you for any business information. See our <Link href="/privacy" className="underline underline-offset-4">website privacy policy</Link>.</dd></div>}
          </dl>
        </Container>
      </section>
    </main>
    <PrototypeFooter />
  </>
}
