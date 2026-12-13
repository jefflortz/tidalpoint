import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import { PageSchema } from '@/components/PageSchema'
import {
  ArticleColumn,
  ArticleHeader,
  ArticleNote,
  ArticlePhotoFrame,
  CtaBand,
  PhotoBlock,
  SiteButton,
  SiteShell,
  SnapshotPrompt,
  articleTextLink,
  snapshotAction,
} from '@/components/site'

const description =
  'Learn how buyers evaluate earnings, owner dependence, customers, systems, risk and growth—and choose the right next step.'

export const metadata: Metadata = {
  title: 'What Is My Business Worth? Business Valuation Guide',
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

// Wording kept from the existing valuation guide (no mockup for this page).
const factors = [
  ['Earnings and cash flow', 'Buyers assess the quality, reliability and transferability of financial performance.'],
  ['Owner dependence', 'A business that relies on one person carries transition and continuity risk.'],
  ['Customers and revenue', 'Concentration, recurrence and retention can materially shape buyer interest.'],
  ['People and systems', 'Leadership depth, documented processes and operating discipline support transferability.'],
  ['Risk and growth', 'Legal, operational and market risks are weighed against credible future opportunity.'],
  ['Market and deal structure', 'Industry conditions, buyer type and transaction terms can change the result.'],
]

const h2 = 'mt-4 font-heading text-article-h2 font-bold'

export default function WhatIsMyBusinessWorth() {
  return (
    <SiteShell>
      <PageSchema
        path="/resources/what-is-my-business-worth"
        name="What Is My Business Worth?"
        description={description}
      />

      <article>
        <ArticleHeader
          topic={{ label: 'Valuation guide' }}
          title="What is my business worth?"
          lead="Your business is worth more than a formula. Earnings matter, but so do the quality of those earnings, the role you play and the risks a buyer will inherit."
        />

        <ArticlePhotoFrame>
          <PhotoBlock
            ratio="banner"
            src="/images/site/valuation-guide-factory.jpg"
            alt="A large, empty factory hall with light at the far end"
            placeholder="an owner going over the numbers with an advisor"
          />
        </ArticlePhotoFrame>

        <ArticleColumn className="text-article">
          <h2 className={h2}>What influences business value</h2>
          <dl className="flex flex-col gap-5">
            {factors.map(([title, body]) => (
              <div key={title} className="flex flex-col gap-1 border-t border-line pt-4">
                <dt className="font-heading text-h3 font-bold">{title}</dt>
                <dd className="text-body">{body}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-2">
            <p className="text-small font-semibold text-cranberry">A useful starting point</p>
            <h2 className={h2.replace('mt-4 ', '')}>Indicative discussion is not a formal appraisal.</h2>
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

          <div className="grid gap-5 pt-2 sm:grid-cols-2">
            <section aria-labelledby="ready-heading" className="flex flex-col gap-2 rounded-card bg-cedar p-6">
              <p className="text-small font-semibold text-cranberry">Ready to sell</p>
              <h3 id="ready-heading" className="font-heading text-h3 font-bold">
                Discuss business value in the context of a confidential sale.
              </h3>
              <p className="text-copy text-body">
                Explore buyer interest, readiness and the path to market with a business broker who manages
                the sale through closing.
              </p>
              <p className="mt-auto pt-2 text-copy">
                <SiteButton href="/sell-your-business" variant="text">
                  Explore selling your business <span aria-hidden="true">→</span>
                </SiteButton>
              </p>
            </section>
            <section aria-labelledby="ahead-heading" className="flex flex-col gap-2 rounded-card bg-cedar p-6">
              <p className="text-small font-semibold text-cranberry">Planning ahead</p>
              <h3 id="ahead-heading" className="font-heading text-h3 font-bold">
                Identify the changes that could make your business stronger.
              </h3>
              <p className="text-copy text-body">
                Assess value drivers and risks, create a focused 12-month roadmap and prepare for a future sale
                without rushing into the market.
              </p>
              <p className="mt-auto pt-2 text-copy">
                <SiteButton href="/build-business-value" variant="text">
                  Explore building business value <span aria-hidden="true">→</span>
                </SiteButton>
              </p>
            </section>
          </div>

          <div className="pt-4">
            <SnapshotPrompt
              title="Curious what your business is worth?"
              lead="Get your free snapshot report instantly."
              action={snapshotAction}
            />
          </div>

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
