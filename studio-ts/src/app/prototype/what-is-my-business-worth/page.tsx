import Link from 'next/link'

import { AssessmentCta } from '@/components/AssessmentCta'
import { Container } from '@/components/Container'
import { PrototypeFooter, PrototypeHeader } from '@/components/PrototypeShell'

const factors = [
  ['Earnings and cash flow', 'Buyers assess the quality, reliability and transferability of financial performance.'],
  ['Owner dependence', 'A business that relies on one person carries transition and continuity risk.'],
  ['Customers and revenue', 'Concentration, recurrence and retention can materially shape buyer interest.'],
  ['People and systems', 'Leadership depth, documented processes and operating discipline support transferability.'],
  ['Risk and growth', 'Legal, operational and market risks are weighed against credible future opportunity.'],
  ['Market and deal structure', 'Industry conditions, buyer type and transaction terms can change the result.'],
]

export default function BusinessWorthPrototype() {
  return (
    <div className="bg-tidal-warm-white text-tidal-navy">
      <PrototypeHeader />
      <main id="main-content" tabIndex={-1}>
      <section className="border-b border-tidal-navy/10 py-16 sm:py-24">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-tidal-teal-dark">Business Valuation Guide</p>
          <h1 className="mt-6 max-w-5xl font-display text-6xl font-medium leading-[0.98] tracking-tight sm:text-8xl">What Is My Business Worth?</h1>
          <p className="mt-8 max-w-3xl text-xl leading-9 text-tidal-body">Your business is worth more than a formula. Earnings matter, but so do the quality of those earnings, the role you play and the risks a buyer will inherit.</p>
          <AssessmentCta placement="guide-intro" className="mt-6" />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">What influences business value</p>
          <div className="mt-10 grid gap-px bg-tidal-navy/15 md:grid-cols-2 lg:grid-cols-3">
            {factors.map(([title, body]) => <article key={title} className="bg-white p-8"><h2 className="font-display text-3xl">{title}</h2><p className="mt-4 leading-7 text-tidal-body">{body}</p></article>)}
          </div>
        </Container>
      </section>

      <section className="bg-tidal-sand py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5"><p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">A useful starting point</p><h2 className="mt-5 font-display text-5xl leading-tight sm:text-6xl">Indicative discussion is not a formal appraisal.</h2></div>
            <div className="space-y-6 text-lg leading-8 text-tidal-body lg:col-span-6 lg:col-start-7"><p>An indicative range depends on the information you provide and the availability of relevant evidence. An estimate is not a formal appraisal or a guaranteed sale price. It should not be represented as a certified valuation, fairness opinion or formal appraisal unless that work is separately scoped and performed by an appropriately qualified provider.</p><p>Methods differ by company, industry, size, earnings quality and transaction context. The most responsible next step depends on whether you are ready to sell or planning ahead.</p></div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="bg-tidal-navy p-8 text-white sm:p-12"><p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal">Ready to sell</p><h2 className="mt-5 font-display text-4xl leading-tight">Discuss business value in the context of a confidential sale.</h2><p className="mt-5 leading-7 text-white/70">Explore buyer interest, readiness and the path to market with operator-led business sale representation.</p><Link href="/sell-your-business" className="mt-8 inline-flex rounded-sm bg-white px-6 py-3.5 font-semibold text-tidal-navy">Explore Selling Your Business</Link></article>
            <article className="border border-tidal-navy/15 bg-white p-8 sm:p-12"><p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">Planning ahead</p><h2 className="mt-5 font-display text-4xl leading-tight">Identify the changes that could make your business stronger.</h2><p className="mt-5 leading-7 text-tidal-body">Assess value drivers and risks, create a focused 12-month roadmap and prepare for a future sale without rushing into the market.</p><Link href="/build-business-value" className="mt-8 inline-flex rounded-sm bg-tidal-navy px-6 py-3.5 font-semibold text-white">Explore Building Business Value</Link></article>
          </div>
        </Container>
      </section>
      <section className="bg-white py-12"><Container><div className="flex flex-wrap gap-4"><AssessmentCta placement="guide-close" /><Link href="/contact?journey=sell" className="inline-flex items-center justify-center rounded-sm border border-current px-6 py-3.5 text-center font-semibold">Start a Confidential Conversation</Link></div></Container></section>
      <section aria-labelledby="sale-readiness-checklist" className="bg-tidal-sand py-12 sm:py-16">
        <Container>
          <h2 id="sale-readiness-checklist" className="font-display text-4xl leading-tight">Is your business ready for a sale?</h2>
          <p className="mt-4 max-w-2xl leading-7 text-tidal-body">Use the free checklist to spot gaps in your financial records, operations, and transfer readiness. Download it without sharing your email or signing up.</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a href="/resources/tpp-sale-readiness-checklist.txt" download className="inline-flex rounded-sm bg-tidal-navy px-6 py-3.5 text-center font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4">Download the sale-readiness checklist (TXT)</a>
            <Link href="/contact?journey=sell" className="font-semibold underline underline-offset-4">Talk with us confidentially (optional)</Link>
          </div>
        </Container>
      </section>
      </main>
      <PrototypeFooter />
    </div>
  )
}
