import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'
import Link from 'next/link'

import { PageSchema } from '@/components/PageSchema'
import {
  ComparisonTable,
  CtaBand,
  Eyebrow,
  FaqList,
  InsightsStrip,
  OpeningCard,
  PageOpening,
  PhotoThumb,
  Placeholder,
  PriceList,
  ProcessSteps,
  Section,
  SectionHeading,
  SiteButton,
  SiteShell,
  TwoColumnSplit,
  primaryAction,
  snapshotAction,
} from '@/components/site'
import { getInsightLinks } from '@/lib/insight-links'
import { getFaqSchema } from '@/lib/faq-schema'
import { sellFaq, sellFaqSchemaItems } from '@/lib/sell-faq'

const description = 'Sell your business with a broker who finds the value levers buyers pay for, puts them in front of the right buyers and manages the sale through closing. Led by Jeff Lortz.'
export const metadata: Metadata = { title: { absolute: 'Sell Your Business | Business Broker in Southern New England' }, description, alternates: { canonical: '/sell-your-business' }, openGraph: { title: 'Sell Your Business | Tidal Point Partners', description, url: '/sell-your-business', type: 'website', images: [shareImage] } }

const faqSchema = getFaqSchema(sellFaqSchemaItems)

export default async function SellYourBusiness() {
  const insights = await getInsightLinks()

  return (
    <SiteShell>
      <PageSchema path="/sell-your-business" name="Sell Your Business" description={description} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <PageOpening
        eyebrow="Selling your business"
        title="How we raise your sale price"
        lead="Every business has value levers. Some are already working, and buyers just can’t see them. Others can be fixed before you list. We find both, put them in front of the right buyers, and manage the sale through closing. Jeff Lortz leads every sale personally."
        actions={
          <>
            <SiteButton href={primaryAction.href}>{primaryAction.label}</SiteButton>
            <SiteButton href={snapshotAction.href} variant="text">Or get your free value snapshot</SiteButton>
          </>
        }
        aside={
          <OpeningCard
            title="Before anything goes to market, you’ll know:"
            items={[
              'A realistic price range, and what it rests on',
              'Which levers can raise it before and during the sale',
              'Who the likely buyers are, and what they’ll question',
              'What you’d walk away with at closing, not just the headline price',
            ]}
          />
        }
      />

      <Section labelledBy="lever-1-heading">
        <TwoColumnSplit
          ratio="wide-second"
          align="start"
          first={
            <>
              <div className="flex items-center gap-5">
                <PhotoThumb src="/images/site/library/flanges.jpg" />
                <div className="flex flex-col gap-2">
                  <Eyebrow>Lever 1</Eyebrow>
                  <h2 id="lever-1-heading" className="font-heading text-h2 font-bold">Remove the discounts</h2>
                </div>
              </div>
              <p className="text-lg text-body">Buyers mark down anything that looks risky or unproven. Many of those discounts can be fixed in a short preparation sprint before the business is listed, without delaying your sale for years.</p>
            </>
          }
          second={
            <ComparisonTable
              caption="What a buyer discounts, and what we do before listing"
              surface="cedar"
              columns={[{ label: 'What a buyer discounts' }, { label: 'What we do before listing' }]}
              rows={[
                { cells: ['Key customers only know the owner', 'Introduce and document the team’s role in each relationship'] },
                { cells: ['Add-backs with no paperwork', 'Document every adjustment so earnings hold up in diligence'] },
                { cells: ['Contracts that may not transfer', 'Review assignment terms and plan for consents early'] },
                { cells: ['No one in charge but the owner', 'Name who runs what, and show buyers the transition plan'] },
                { cells: ['Late or unclear financials', 'Clean monthly reporting a buyer and lender can trust'] },
              ]}
            />
          }
        />
      </Section>

      <Section tone="ink" labelledBy="lever-2-heading">
        <TwoColumnSplit
          first={
            <>
              <div className="flex items-center gap-5">
                <PhotoThumb src="/images/site/library/scaffolding.jpg" />
                <div className="flex flex-col gap-2">
                  <Eyebrow dark>Lever 2</Eyebrow>
                  <h2 id="lever-2-heading" className="font-heading text-h2 font-bold">Sell the upside</h2>
                </div>
              </div>
              <p className="text-lg text-on-dark">Buyers pay for what they believe they can do with a business. Most listings leave them to work that out alone. We build a value creation plan into your sale package, so buyers see a specific, credible path to growth and compete on it.</p>
              <p className="text-on-dark">If you have some time before you list, you can start on parts of the plan yourself. Progress a buyer can see is worth more than a promise.</p>
            </>
          }
          second={
            <div className="flex flex-col gap-5 rounded-card bg-white p-7 text-ink sm:p-8">
              <h3 className="font-heading text-h3 font-bold">In the sale package: the value creation plan</h3>
              <ProcessSteps
                layout="list"
                numbering="padded"
                steps={[
                  { title: 'Value drivers already working', description: 'Recurring revenue, a capable team, loyal customers, with the evidence' },
                  { title: 'Growth a new owner can capture', description: 'Specific opportunities, sized realistically, with what each would take' },
                  { title: 'What’s already underway', description: 'Progress you’ve made before closing, so the upside is proven, not promised' },
                  { title: 'A smooth handover', description: 'Who runs what after the sale, and how long you’ll help' },
                ]}
              />
            </div>
          }
        />
      </Section>

      <Section tone="cedar" width="medium" labelledBy="lever-3-heading">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
            <PhotoThumb src="/images/site/library/converging-pipes.jpg" />
          <SectionHeading
              id="lever-3-heading"
              eyebrow="Lever 3"
              title="Create competition"
              lead="A listing waits for whoever calls. We go looking for the buyers most likely to value your business, screen them before your name is shared, and compare offers on what you actually take home."
            />
          </div>
          <ComparisonTable
            caption="A typical listing compared with Tidal Point"
            rowLabelHeading="Topic"
            columns={[{ label: 'A typical listing' }, { label: 'Tidal Point', highlight: true }]}
            rows={[
              { label: 'Who finds buyers', cells: ['Whoever answers the ad', 'A researched list of likely buyers, contacted directly'] },
              { label: 'What buyers see', cells: ['Last year’s numbers', 'Defensible earnings plus a value creation plan'] },
              { label: 'Screening', cells: ['Often light', 'NDA, proof of funds and fit before your name is shared'] },
              { label: 'Comparing offers', cells: ['Headline price', 'Cash at closing, earn-outs, seller financing and your role after the sale'] },
            ]}
          />
        </div>
      </Section>

      <Section labelledBy="process-heading">
        <div className="flex flex-col gap-12">
          <h2 id="process-heading" className="font-heading text-h2 font-bold">From first conversation to closing</h2>
          <ProcessSteps
            steps={[
              { title: 'Value and levers', description: 'Your range, your levers and a Business Value & Options Report.' },
              { title: 'Prepare', description: 'Fix the discounts and build the value creation plan.' },
              { title: 'Go to market', description: 'Anonymous profile, direct outreach, screened buyers.' },
              { title: 'Negotiate', description: 'Compare offers on more than price and set terms.' },
              { title: 'Close', description: 'Due diligence managed with your attorney and accountant.' },
            ]}
          />
        </div>
      </Section>

      <Section tone="cedar" labelledBy="confidential-heading">
        <TwoColumnSplit
          align="start"
          first={
            <>
              <h2 id="confidential-heading" className="font-heading text-h2-sm font-bold">Confidential from the first conversation</h2>
              <p className="text-body"><strong className="text-ink">1. Anonymous profile.</strong> Buyers first see a summary with no name, no town and nothing that identifies you.</p>
              <p className="text-body"><strong className="text-ink">2. Signed and screened.</strong> Interested buyers sign an NDA and show they can fund the deal.</p>
              <p className="text-body"><strong className="text-ink">3. Your OK, every time.</strong> Your name goes to a buyer only after you approve that buyer.</p>
            </>
          }
          second={
            <PriceList
              items={[
                { label: 'Value snapshot and first conversation', price: 'Free', free: true },
                { label: 'Preparation and marketing', price: <Placeholder>ENGAGEMENT FEE, IF ANY</Placeholder> },
                { label: 'When the sale closes', price: <Placeholder>SUCCESS FEE TERMS</Placeholder> },
              ]}
            />
          }
        />
      </Section>

      <Section width="narrow" labelledBy="faq-heading">
        <div className="flex flex-col gap-7">
          <h2 id="faq-heading" className="font-heading text-h2-sm font-bold">Questions sellers ask first</h2>
          <FaqList
            items={[
              { question: sellFaq.fixFirst.question, answer: <p>{sellFaq.fixFirst.answer}</p> },
              {
                question: sellFaq.worth.question,
                answer: <p>{sellFaq.worth.answer}</p>,
              },
              {
                question: sellFaq.timeline.question,
                answer: <p><Placeholder>TYPICAL TIMEFRAME FROM PREPARATION TO CLOSING, IN PLAIN TERMS.</Placeholder></p>,
              },
              {
                question: sellFaq.later.question,
                answer: (
                  <p>
                    {sellFaq.later.answer} <Link href="/build-business-value">See how planning ahead works</Link>.
                  </p>
                ),
              },
            ]}
          />
        </div>
      </Section>

      {insights.length > 0 && (
        <Section spacing="compact" labelledBy="insights-heading">
          <InsightsStrip id="insights-heading" title="Insights for sellers" items={insights} />
        </Section>
      )}

      <CtaBand
        title="Find out what your levers are worth."
        lead="A confidential conversation with Jeff. Free, with no obligation."
      />
    </SiteShell>
  )
}
