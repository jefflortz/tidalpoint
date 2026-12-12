import Image from 'next/image'
import Link from 'next/link'

import { AssessmentReportPreview } from '@/components/AssessmentReportPreview'
import { AssessmentCta } from '@/components/AssessmentCta'
import { Container } from '@/components/Container'
import { InsightsCarousel } from '@/components/InsightsCarousel'
import { PrototypeFooter, PrototypeHeader } from '@/components/PrototypeShell'
import { getArticles } from '@/sanity/content'

const valueDrivers = [
  ['Financial quality', 'Clear, reliable performance that a buyer can understand and trust.'],
  ['Owner independence', 'A business that works without every decision running through one person.'],
  ['Durable growth', 'Customers, capabilities and systems that support the next stage.'],
  ['Reduced risk', 'Fewer surprises across people, customers, operations and documentation.'],
]

export default async function PrototypeHome() {
  const articles = await getArticles()
  const featuredInsights = [...articles]
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 6)

  return (
    <div className="relative bg-tidal-warm-white text-tidal-navy">
      <PrototypeHeader invert />
      <main id="main-content" tabIndex={-1}>
      <section className="relative overflow-hidden bg-tidal-navy text-white">
        <Image
          src="/images/prototype/owner-operator-hero.png"
          alt="Owner-operator in a well-run service business workshop"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[66%_50%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,43,67,.98)_0%,rgba(18,43,67,.88)_40%,rgba(18,43,67,.18)_75%)]" />
        <Container className="relative flex min-h-[680px] items-center pb-12 pt-32 sm:pb-16 sm:pt-36 lg:min-h-[780px] lg:pb-20 lg:pt-40">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-tidal-teal">
              Business Value Creation &amp; M&amp;A Advisory
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[0.98] tracking-tight sm:mt-6 sm:text-7xl lg:text-8xl">
              Get More For the Business You&apos;ve Built.
            </h1>
            <p className="mt-5 font-display text-3xl text-white sm:mt-6 sm:text-4xl">Build Value. Realize Value.</p>
            <p className="mt-4 max-w-2xl text-lg leading-7 text-white/80 sm:mt-6 sm:text-xl sm:leading-8">
              Thinking about selling your business now or a few years down the road? Start by understanding what it may be worth, what buyers look for, and where you could build more value. Our complimentary Business Value Assessment helps you see your options, backed by the perspective of experienced business operators.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-4">
              <AssessmentCta placement="home-hero" inverse />
              <Link href="/contact?journey=sell" className="inline-flex items-center justify-center rounded-sm border border-white/60 px-6 py-3.5 text-center font-semibold">Talk About Selling My Business</Link>
            </div>
            <p className="mt-3 text-sm text-white/85">No obligation to sell. Not sure of an answer? That&apos;s OK.</p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
          <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">A smarter first step</p>
          <h2 className="mt-4 max-w-4xl font-display text-4xl leading-tight sm:text-5xl">What is your business worth — and what could it be worth?</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-tidal-body">A number alone doesn&apos;t tell you much. Understanding what drives that number, what might concern a buyer, and what you can do next is where the real value lies. Tell us a little about your business and your goals. We&apos;ll help you put the pieces together.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">{[
            ['Understand your potential value', 'An indicative range when your information and relevant market evidence support one, with the assumptions explained.'],
            ['See your business through a buyer’s eyes', 'Understand strengths, risks and opportunities that may affect buyer interest and transferability.'],
            ['Know what to do next', 'Explore whether selling now, preparing for a sale or building more value makes sense for you.'],
          ].map(([title, body]) => <article key={title} className="border border-tidal-navy/15 bg-tidal-warm-white p-6"><h3 className="font-display text-2xl">{title}</h3><p className="mt-3 leading-7 text-tidal-body">{body}</p></article>)}</div>
          <div className="mt-7"><AssessmentCta placement="home-outcomes" /></div>
          <p className="mt-3 text-sm text-tidal-body">If there isn&apos;t enough information to estimate value, you&apos;ll still receive useful guidance on what to clarify next.</p>
          <Link href="/resources/what-is-my-business-worth" className="mt-4 inline-block font-semibold underline underline-offset-4">Read the Business Valuation Guide</Link>
          </div>
          <AssessmentReportPreview />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            <article className="flex flex-col items-start bg-tidal-navy p-7 text-white sm:p-9">
              <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal">Ready to Sell</p>
              <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">Find the right buyer, not just a place to list.</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
                We bring an operator&apos;s perspective to preparing your business for sale, discussing what a good buyer fit could look like, and helping you navigate negotiation and diligence.
              </p>
              <Link href="/sell-your-business" className="mt-7 inline-flex rounded-sm bg-white px-6 py-3.5 font-semibold text-tidal-navy">Explore Selling Your Business</Link>
              <Link href="/contact?journey=sell" className="mt-4 block font-semibold underline underline-offset-4">Start a Confidential Conversation</Link>
            </article>
            <article className="flex flex-col items-start border border-tidal-navy/15 bg-tidal-sand p-7 sm:p-9">
              <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">Preparing to Sell</p>
              <h2 className="mt-5 font-display text-4xl leading-tight">Protect the value you&apos;ve already built.</h2>
              <p className="mt-6 text-lg leading-8 text-tidal-body">If a sale is on the horizon, strengthen documentation, reduce diligence surprises, and make the business easier to transfer.</p>
              <Link href="/build-business-value#exit-readiness" className="mt-7 inline-flex rounded-sm border border-tidal-navy px-6 py-3.5 font-semibold">Explore Exit Readiness</Link>
            </article>
            <article id="build" className="flex flex-col items-start border border-tidal-navy/15 border-t-4 border-t-tidal-teal-dark bg-white p-7 sm:p-9">
              <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">Building for the Future</p>
              <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">Make the business stronger before the market decides its value.</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-tidal-body">
                Build sustainable earnings, reduce dependence on the owner, and create durable growth.
              </p>
              <Link href="/build-business-value" className="mt-7 inline-flex rounded-sm bg-tidal-navy px-6 py-3.5 font-semibold text-white">Explore Building Business Value</Link>
            </article>
          </div>
        </Container>
      </section>

      <section id="who-we-help" className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">Who we help</p>
              <h2 className="mt-5 font-display text-5xl leading-tight sm:text-6xl">Built for owners who have real value on the line.</h2>
            </div>
            <div className="space-y-6 text-lg leading-8 text-tidal-body lg:col-span-6 lg:col-start-7">
              <p>We work with owners of established privately held businesses. Trades and service companies are primary examples, but the work is not limited to one industry or a public revenue threshold.</p>
              <p>What matters is that you have built something meaningful—and want an experienced operator beside you as you improve it, prepare it, or sell it.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-tidal-sand py-16 sm:py-24">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">What makes a business valuable</p>
          <h2 className="mt-5 max-w-3xl font-display text-5xl leading-tight sm:text-6xl">Value is built in the way the business performs without you.</h2>
          <div className="mt-14 grid gap-px bg-tidal-navy/15 md:grid-cols-2 lg:grid-cols-4">
            {valueDrivers.map(([title, body]) => (
              <article key={title} className="bg-tidal-warm-white p-7 sm:p-9">
                <h3 className="font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-4 text-base leading-7 text-tidal-body">{body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <InsightsCarousel articles={featuredInsights} />

      <section id="why-tidal-point" className="bg-tidal-navy py-20 text-white sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal">Why Tidal Point</p>
              <h2 className="mt-5 font-display text-5xl leading-tight sm:text-6xl">Hands-on operating experience, from assessment to sale.</h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">We’ve run and grown businesses ourselves. We use a structured assessment to look at earnings, customers, people, and how much depends on the owner. That helps us identify what to improve and what a buyer may question.</p>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-white/80">If you’re building value, we help turn those findings into practical operating priorities. If you’re ready to sell, the same understanding informs how we position the business, approach prospective buyers, and support negotiation, diligence, and closing.</p>
            </div>
            <div className="border-y border-white/15 py-8 lg:col-span-4 lg:col-start-9">
              <p className="font-display text-5xl">25+</p>
              <p className="mt-2 text-sm uppercase tracking-widest text-white/60">Years operating businesses</p>
              <p className="mt-8 text-sm leading-6 text-white/60">Hands-on leadership experience across privately held businesses and periods of consequential change.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="border border-tidal-navy/15 bg-white p-8 sm:p-12 lg:flex lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-tidal-teal-dark">A confidential first step</p>
              <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">Not sure what comes next? Start here.</h2>
              <p className="mt-4 max-w-xl leading-7 text-tidal-body">Get a clearer picture of your business and your options, or talk with us directly if you&apos;re ready to explore a sale.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 lg:mt-0"><AssessmentCta placement="home-close" /><Link href="/contact?journey=sell" className="inline-flex items-center justify-center rounded-sm border border-current px-6 py-3.5 text-center font-semibold">Start a Confidential Conversation</Link></div>
          </div>
        </Container>
      </section>
      </main>
      <PrototypeFooter />
    </div>
  )
}

