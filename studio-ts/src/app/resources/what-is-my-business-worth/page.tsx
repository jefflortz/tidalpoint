import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import { PageSchema } from '@/components/PageSchema'
import {
  ArticleColumn,
  ArticleHeader,
  ArticleNote,
  CtaBand,
  FaqList,
  PlanPaths,
  ProcessSteps,
  SiteButton,
  SiteShell,
  SnapshotPreview,
  SnapshotPrompt,
  articleTextLink,
  snapshotAction,
} from '@/components/site'
import { fitTitle } from '@/app/schema'
import { getFaqSchema } from '@/lib/faq-schema'
import { buyerLevers } from '@/lib/levers'
import { valuationFaq } from '@/lib/valuation-faq'

const description =
  'How buyers value a privately held business: SDE or EBITDA, the multiple and what moves it, a worked example, and what raises your price.'

export const metadata: Metadata = {
  title: fitTitle('What Is My Business Worth? Business Valuation Guide'),
  description,
  alternates: { canonical: '/resources/what-is-my-business-worth' },
  openGraph: {
    title: 'What Is My Business Worth? | Tidal Point Partners',
    description,
    url: '/resources/what-is-my-business-worth',
    type: 'article',
    images: [shareImage],
  },
}

// Valuation guide, expanded from the original page with approved site wording
// (Jeff, December 29). The HVAC example matches the snapshot output exactly.
const factors = [
  ['Earnings and cash flow', 'Buyers assess the quality, reliability and transferability of financial performance.'],
  ['Owner dependence', 'A business that relies on one person carries transition and continuity risk.'],
  ['Customers and revenue', 'Concentration, recurrence and retention can materially shape buyer interest.'],
  ['People and systems', 'Leadership depth, documented processes and operating discipline support transferability.'],
  ['Risk and growth', 'Legal, operational and market risks are weighed against credible future opportunity.'],
  ['Market and deal structure', 'Industry conditions, buyer type and transaction terms can change the result.'],
]

const h2 = 'mt-6 font-heading text-article-h2 font-bold text-balance'

export default function WhatIsMyBusinessWorth() {
  return (
    <SiteShell>
      <PageSchema
        path="/resources/what-is-my-business-worth"
        name="What Is My Business Worth?"
        description={description}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqSchema(valuationFaq)) }} />

      <article>
        <ArticleHeader
          topic={{ label: 'Valuation guide' }}
          title="What is my business worth?"
          backdrop="/images/site/valuation-guide-factory.jpg"
          backdropTone="ink"
          lead="Your business is worth more than a formula. Earnings matter, but so do the quality of those earnings, the role you play and the risks a buyer will inherit."
          actions={
            <SiteButton href={snapshotAction.href} variant="light">
              {snapshotAction.label}
            </SiteButton>
          }
        />

        <ArticleColumn className="text-article">
          <aside aria-labelledby="short-heading" className="flex flex-col gap-3 border-t-2 border-ink pt-5">
            <h2 id="short-heading" className="font-heading text-xl font-bold">The short answer</h2>
            <p>
              Most privately held businesses sell for a multiple of their earnings. Smaller owner-run businesses are
              usually valued on seller’s discretionary earnings (SDE). Larger businesses, and most sales to investors,
              are valued on EBITDA. The multiple reflects risk: the more a buyer can see and trust, the more they pay.
            </p>
          </aside>

          <h2 className={h2}>How buyers put a number on a business</h2>
          <p>
            Buyers pay for earnings times a multiple, and the multiple reflects risk. A typical listing shows last
            year’s numbers and leaves buyers to guess at the rest. When buyers guess, they discount.
          </p>
          <p>
            So two businesses with the same earnings can sell for very different prices. The one with documented
            numbers, a team that keeps the work moving and customers who will stay after the sale earns the higher
            multiple.
          </p>

          <h2 className={h2}>Which earnings: SDE or EBITDA?</h2>
          <p>
            <strong>Seller’s discretionary earnings (SDE)</strong> is the profit the business produces for one
            owner-operator: net profit, plus the owner’s own pay and benefits, plus one-time or personal costs run
            through the business. It is the usual measure for smaller owner-run businesses, where the buyer is often
            the next owner-operator.
          </p>
          <p>
            <strong>EBITDA</strong> is earnings before interest, taxes, depreciation and amortization, after paying a
            market salary for the person who runs the business. Larger businesses, and most sales to investors, are
            valued on EBITDA, with a normal level of working capital included in the price.
          </p>
          <p>
            Either way, every add-back has to hold up. Buyers mark down add-backs they can’t check.
          </p>

          <h2 className={h2}>What moves the multiple</h2>
          <dl className="flex flex-col gap-5">
            {factors.map(([title, body]) => (
              <div key={title} className="flex flex-col gap-1 border-t border-line pt-4">
                <dt className="font-heading text-h3 font-bold">{title}</dt>
                <dd className="text-body">{body}</dd>
              </div>
            ))}
          </dl>
          <p>Buyers turn those factors into questions. These are the ones we hear most:</p>
          <ul className="flex flex-col border-b border-line">
            {buyerLevers.map((lever) => (
              <li key={lever.title} className="flex flex-col gap-0.5 border-t border-line py-3 sm:flex-row sm:gap-5">
                <span className="font-semibold text-ink sm:w-48 sm:shrink-0">{lever.title}</span>
                <span className="text-body">“{lever.worry}”</span>
              </li>
            ))}
          </ul>

          <h2 className={h2}>A worked example</h2>
          <p>
            Here is what the free snapshot shows for a fictional HVAC service company whose owner plans to sell in
            two to three years. With <strong>$420K</strong> of owner earnings and a multiple of{' '}
            <strong>2.29 to 2.96</strong>, its value range is <strong>$960K to $1.25M</strong>.
          </p>
          <SnapshotPreview variant="panel" sizes="(min-width: 800px) 47.5rem, 100vw" />
          <SnapshotPrompt
            title="See your own number"
            lead="Your instant snapshot report shows your value range, what a buyer would notice and the levers most likely to raise your price. Free."
            action={snapshotAction}
          />

          <h2 className={h2}>What buyers discount, and what raises the price</h2>
          <p>
            When buyers guess, they discount. We raise the price in three ways:
          </p>
          <ProcessSteps
            layout="list"
            ruled
            numbering="padded"
            announceSteps={false}
            steps={[
              { title: 'Remove the discounts', description: 'Before listing, we fix what buyers would mark down: owner-held relationships, unsupported add-backs, messy books.' },
              { title: 'Sell the upside', description: 'We document the growth already underway and the opportunities a buyer can realistically capture, so buyers have evidence to price it.' },
              { title: 'Create competition', description: 'Through the Legacy Business Brokers platform, which Tidal Point licenses, your business can reach more than 2,400 registered buyers, under NDA. (Network figure from Legacy Business Brokers.)' },
            ]}
          />
          <p>
            <SiteButton href="/sell-your-business" variant="text">
              How we raise your sale price <span aria-hidden="true">→</span>
            </SiteButton>
          </p>

          <div className="mt-6 flex flex-col gap-2">
            <p className="text-small font-semibold text-cranberry">A useful starting point</p>
            <h2 className="font-heading text-article-h2 font-bold text-balance">An estimate is not a formal appraisal.</h2>
          </div>
          <p>
            An indicative range depends on the information you provide and the availability of relevant evidence.
            An estimate is not a formal appraisal or a guaranteed sale price. It should not be represented as a
            certified valuation, fairness opinion or formal appraisal unless that work is separately scoped and
            performed by an appropriately qualified provider.
          </p>
          <p>
            Methods differ by company, industry, size, earnings quality and transaction context. The most
            responsible next step depends on whether you are ready to sell or planning ahead.
          </p>

          <PlanPaths
            className="pt-2"
            paths={[
              {
                eyebrow: 'Ready to sell',
                title: 'Sell for more, on your timeline',
                lead: 'We fix what buyers would discount, show them the upside already in your business, and run a competitive sale through closing.',
                link: { href: '/sell-your-business', label: 'How we raise your sale price' },
              },
              {
                eyebrow: 'Selling in 2 to 3 years',
                title: 'Build the value first, then sell it',
                lead: 'A Tidal Point advisor helps you pull the biggest levers now, so the business is worth more, and easier to sell, when you’re ready.',
                link: { href: '/build-business-value', label: 'See how planning ahead works' },
              },
            ]}
          />

          <div className="pt-4">
            <SnapshotPrompt
              title="Curious what your business is worth?"
              lead="Get your free snapshot report instantly, then schedule an Exit Readiness Review when you want more."
              action={snapshotAction}
            />
          </div>

          <h2 id="faq-heading" className={h2}>Common questions</h2>
          <FaqList items={valuationFaq.map(([question, answer]) => ({ question, answer: <p>{answer}</p> }))} />

          <ArticleNote id="checklist-heading" title="Is your business ready for a sale?">
            <p className="text-copy text-body">
              Use the free checklist to spot gaps in your financial records, operations, and transfer readiness.
              Download it without sharing your email or signing up.
            </p>
            <p className="text-copy">
              <a href="/resources/tpp-sale-readiness-checklist.txt" download className={articleTextLink}>
                Download the sale-readiness checklist (TXT)
              </a>
            </p>
          </ArticleNote>
        </ArticleColumn>
      </article>

      <CtaBand
        title="Thinking about selling, now or later?"
        lead="Start with a confidential conversation. Free, with no obligation."
      />
    </SiteShell>
  )
}
