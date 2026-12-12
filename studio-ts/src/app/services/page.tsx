import { type Metadata } from 'next'
import Link from 'next/link'
import { assessmentPath } from '@/components/AssessmentCta'
import { Container } from '@/components/Container'
import { PageSchema } from '@/components/PageSchema'
import { RootLayout } from '@/components/RootLayout'

const description = 'Compare Tidal Point Partners’ business sale advisory and business value creation services for owners of privately held businesses.'
export const metadata: Metadata = { title: 'How We Help Business Owners', description, alternates: { canonical: '/services' } }

export default function Services() {
  return <RootLayout><PageSchema path="/services" name="How We Help" description={description} />
    <section className="bg-tidal-warm-white py-16 sm:py-24"><Container><p className="text-sm font-semibold uppercase tracking-[.18em] text-tidal-teal-dark">How We Help</p><h1 className="mt-6 max-w-5xl font-display text-5xl leading-[1] text-tidal-navy sm:text-7xl">Choose the path that fits where you are today.</h1><p className="mt-7 max-w-3xl text-xl leading-9 text-tidal-body">Ready to sell, preparing to sell, or building for the future? Our two service lines help you take the next step that fits your timing.</p></Container></section>
    <section className="py-12 sm:py-20"><Container><div className="grid gap-6 lg:grid-cols-2"><article className="bg-tidal-navy p-8 text-white sm:p-12"><p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal">Ready to sell</p><h2 className="mt-5 font-display text-5xl">Sell Your Business</h2><p className="mt-6 text-lg leading-8 text-white/70">Operator-led sale preparation, guidance on buyer fit, and support with negotiation and diligence.</p><Link href="/sell-your-business" className="mt-8 inline-flex bg-white px-6 py-4 font-semibold text-tidal-navy">Explore Business Sale Advisory</Link></article><article className="border border-tidal-navy/15 bg-white p-8 sm:p-12"><p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">Planning ahead</p><h2 className="mt-5 font-display text-5xl">Build Business Value</h2><p className="mt-6 text-lg leading-8 text-tidal-body">Start with the complimentary assessment. Exit readiness reduces diligence and transfer risks; longer-term advisory helps strengthen earnings and reduce owner dependence. Detailed planning and implementation are separate engagements.</p><Link href="/build-business-value" className="mt-8 inline-flex bg-tidal-navy px-6 py-4 font-semibold text-white">Explore Value Creation</Link></article></div></Container></section>
    <section aria-labelledby="engagement-model" className="bg-tidal-sand py-14 sm:py-20">
      <Container>
        <h2 id="engagement-model" className="font-display text-4xl leading-tight sm:text-5xl">What’s free, and when does a paid engagement begin?</h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <article className="border border-tidal-navy/15 bg-white p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">Complimentary</p>
            <h3 className="mt-3 font-display text-3xl">Business Value Assessment</h3>
            <p className="mt-4 leading-7 text-tidal-body">Start by understanding what buyers may notice and where you could build value. The assessment is free and does not commit you to hiring us or selling. It is not an appraisal or a guarantee of sale price.</p>
            <Link href={assessmentPath} className="mt-5 inline-block font-semibold underline underline-offset-4">Explore the free assessment</Link>
          </article>
          <article className="border border-tidal-navy/15 bg-white p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">Paid advisory</p>
            <h3 className="mt-3 font-display text-3xl">Build Business Value</h3>
            <p className="mt-4 leading-7 text-tidal-body">If you want help preparing for a sale or improving the business over time, we’ll discuss what to tackle, what support you need, and the scope and fees before you decide. Detailed planning and implementation are not part of the free assessment.</p>
          </article>
          <article className="border border-tidal-navy/15 bg-white p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">Separate paid engagement</p>
            <h3 className="mt-3 font-display text-3xl">Sell Your Business</h3>
            <p className="mt-4 leading-7 text-tidal-body">Start with a complimentary, confidential conversation; no assessment is required. If we agree to work together, we’ll set out the scope and terms before beginning. The work can include preparing the business for market, discussing what to look for in a prospective buyer, and supporting negotiation and diligence through closing.</p>
            <Link href="/contact?journey=sell" className="mt-5 inline-block font-semibold underline underline-offset-4">Start a Confidential Conversation</Link>
          </article>
        </div>
      </Container>
    </section>
    <span id="growth" /><span id="team" /><span id="operations" />
  </RootLayout>
}
