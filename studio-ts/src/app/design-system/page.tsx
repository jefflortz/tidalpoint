import { type Metadata } from 'next'
import { notFound } from 'next/navigation'

import {
  Card,
  CardRow,
  ComparisonTable,
  ContactForm,
  CtaBand,
  FaqList,
  InsightsStrip,
  OpeningCard,
  PageOpening,
  PhotoBlock,
  Placeholder,
  PriceList,
  ProcessSteps,
  QuoteBox,
  Section,
  SectionHeading,
  SiteButton,
  SiteShell,
  SnapshotRequestForm,
  SnapshotSample,
  TimelineLanes,
  TwoColumnSplit,
  ValueChart,
  ArticleGrid,
  FeaturedArticle,
  LocationHero,
  LocationTrail,
  NewsletterSignup,
  RegionCards,
  SnapshotPrompt,
  TopicTabs,
  TownsBox,
  PersonBadge,
  Prose,
  phone,
  planningAction,
  primaryAction,
  snapshotAction,
} from '@/components/site'

// Internal preview of the redesign building blocks. Never indexed, never live.
export const metadata: Metadata = {
  title: { absolute: 'Building blocks preview | Tidal Point Partners' },
  robots: { index: false, follow: false },
}

const colors = [
  { name: 'Ink', value: '#1F2A2E', use: 'Text, dark sections, footer', className: 'bg-ink', dark: true },
  { name: 'Salt marsh', value: '#2F4B3C', use: 'Main buttons, links, dark green sections', className: 'bg-salt-marsh', dark: true },
  { name: 'Cranberry', value: '#9B2C2C', use: 'Small accents only', className: 'bg-cranberry', dark: true },
  { name: 'Cranberry light', value: '#E8B4A8', use: 'Accent text on dark backgrounds', className: 'bg-cranberry-light' },
  { name: 'Cedar', value: '#EEEBE5', use: 'Alternating section backgrounds', className: 'bg-cedar' },
  { name: 'Marsh tint', value: '#E3E8E2', use: 'Highlighted cells, light chart fills', className: 'bg-marsh-tint' },
  { name: 'Body text', value: '#45504F', use: 'Paragraphs on light backgrounds', className: 'bg-body', dark: true },
  { name: 'Muted text', value: '#5B6461', use: 'Captions, notes', className: 'bg-muted', dark: true },
  { name: 'Lines', value: '#D9D6D0', use: 'Dividers and borders', className: 'bg-line' },
]

function BlockLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={
        dark
          ? 'mb-6 inline-block rounded-sm border border-white/40 px-2 py-0.5 font-mono text-caption text-white'
          : 'mb-6 inline-block rounded-sm border border-muted/60 px-2 py-0.5 font-mono text-caption text-muted'
      }
    >
      Block: {children}
    </p>
  )
}

export default function DesignSystemPage() {
  if (process.env.VERCEL_ENV === 'production') notFound()

  return (
    <SiteShell>
      <div className="border-b border-line bg-marsh-tint">
        <div className="mx-auto max-w-site px-6 py-4 text-small text-ink sm:px-8">
          <strong>Building blocks preview.</strong> Phase 1 of the redesign: every shared block,
          filled with wording from the mockups. This page is hidden from search engines and never
          goes live. Bracketed, outlined text marks a placeholder.
        </div>
      </div>

      {/* Page opening with side card */}
      <PageOpening
        eyebrow="Selling your business"
        title="How we raise your sale price"
        lead="Every business has value levers. Some are already working, and buyers just can’t see them. Others can be fixed before you list. We find both, put them in front of the right buyers, and manage the sale through closing. Jeff Lortz leads every sale personally."
        actions={
          <>
            <SiteButton href={primaryAction.href}>{primaryAction.label}</SiteButton>
            <SiteButton href={snapshotAction.href} variant="text">
              Or get your free value snapshot
            </SiteButton>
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

      {/* Page opening without a side card, with content under it (home layout).
          Uses h2 here only because this preview page already has its h1. */}
      <div className="border-t border-line bg-cedar">
        <div className="mx-auto max-w-site px-6 pt-8 sm:px-8">
          <BlockLabel>Page opening (home layout, no side card)</BlockLabel>
        </div>
      </div>
      <PageOpening
        titleAs="h2"
        className="-mt-px"
        eyebrow="Business brokerage · Southeastern New England"
        title="Get paid for what your business can become, not just what it earned last year."
        lead="Tidal Point is a business brokerage built around one goal: the highest price your business can support. Whether you’re selling soon or a few years out, we find the value levers in your business and put them to work."
      >
        <CardRow columns={2}>
          <Card
            tone="ink"
            eyebrow="Selling in the next year or two"
            title="Sell for more, on your timeline"
            titleSize="large"
            action={
              <SiteButton href={primaryAction.href} variant="light">
                {primaryAction.label}
              </SiteButton>
            }
          >
            <p>
              We fix what buyers would discount, show them the upside already in your business, and
              run a competitive sale through closing.
            </p>
          </Card>
          <Card
            tone="white"
            eyebrow="Selling in three to five years"
            title="Build the value first, then sell it"
            titleSize="large"
            action={<SiteButton href="/build-business-value">See how planning ahead works</SiteButton>}
          >
            <p>
              A Tidal Point advisor helps you pull the biggest levers now, so the business is worth
              more, and easier to sell, when you’re ready.
            </p>
          </Card>
        </CardRow>
        <p className="text-body">
          Not sure where you are?{' '}
          <SiteButton href={snapshotAction.href} variant="text">
            Get your free Business Value Snapshot
          </SiteButton>{' '}
          and see your range and your biggest levers.
        </p>
      </PageOpening>

      {/* Colours and type */}
      <Section tone="white" labelledBy="ds-colors">
        <BlockLabel>Colors and type</BlockLabel>
        <SectionHeading id="ds-colors" title="Colors and type" lead="A subtle Southern New England palette. Cranberry is for small accents only." />
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {colors.map((color) => (
            <li key={color.name} className="overflow-hidden rounded-lg border border-line">
              <div className={`h-20 ${color.className}`} />
              <div className="flex flex-col gap-0.5 p-3">
                <p className="font-semibold">{color.name}</p>
                <p className="font-mono text-caption text-muted">{color.value}</p>
                <p className="text-caption text-body">{color.use}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p className="text-caption text-muted">Headings: Libre Franklin 700</p>
            <p className="font-heading text-display font-bold">Page title</p>
            <p className="font-heading text-h2 font-bold">Section heading</p>
            <p className="font-heading text-card-title font-bold">Card title</p>
            <p className="font-heading text-h3 font-bold">Small heading</p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-caption text-muted">Body: Inter, 17px, line height 1.6</p>
            <p className="text-lead text-body">
              Lead line. Buyers pay for earnings times a multiple, and the multiple reflects risk.
            </p>
            <p className="text-body">
              Body text. A typical listing shows last year’s numbers and leaves buyers to guess at
              the rest. When buyers guess, they discount. <a href="#ds-buttons" className="font-semibold text-salt-marsh underline underline-offset-4">An inline link</a>.
            </p>
            <p className="text-caption text-muted">Caption. Illustration only. No price is guaranteed.</p>
            <p className="text-body">
              Placeholder: Jeff replies <Placeholder>within one business day</Placeholder> to set a time.
            </p>
          </div>
        </div>
      </Section>

      {/* Buttons */}
      <Section tone="cedar" spacing="compact" labelledBy="ds-buttons">
        <BlockLabel>Buttons and links</BlockLabel>
        <SectionHeading id="ds-buttons" title="One main action, one secondary" />
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col items-start gap-4 rounded-lg bg-white p-7">
            <p className="text-caption text-muted">On light sections</p>
            <SiteButton href={primaryAction.href}>{primaryAction.label}</SiteButton>
            <SiteButton href={planningAction.href}>{planningAction.label}</SiteButton>
            <SiteButton href={snapshotAction.href} variant="text">
              {snapshotAction.label}
            </SiteButton>
          </div>
          <div className="flex flex-col items-start gap-4 rounded-lg bg-ink p-7">
            <p className="text-caption text-on-dark">On dark sections</p>
            <SiteButton href={primaryAction.href} variant="light">
              {primaryAction.label}
            </SiteButton>
            <SiteButton href={snapshotAction.href} variant="light">
              {snapshotAction.label}
            </SiteButton>
            <SiteButton href={snapshotAction.href} variant="text-light">
              Or get your free value snapshot
            </SiteButton>
          </div>
        </div>
      </Section>

      {/* Section heading + card row */}
      <Section tone="white" labelledBy="ds-cards">
        <BlockLabel>Section heading and card row</BlockLabel>
        <SectionHeading
          id="ds-cards"
          title="Why most listings leave money on the table"
          lead="Buyers pay for earnings times a multiple, and the multiple reflects risk. A typical listing shows last year’s numbers and leaves buyers to guess at the rest. When buyers guess, they discount."
        />
        <CardRow columns={2} className="mt-10">
          <Card
            tone="cedar"
            title={<span className="text-muted">What a typical listing shows</span>}
            items={[
              'Last year’s revenue and earnings',
              'A list of equipment and customers',
              '“Great growth potential,” with nothing behind it',
              'Risks buyers find on their own, late in the deal',
            ]}
          />
          <Card
            tone="marsh"
            title="What we show buyers"
            items={[
              'Earnings that are documented and defensible',
              'The value drivers already working: recurring contracts, a capable team, loyal customers',
              'A credible value creation plan a buyer can execute after closing',
              'Known risks, already addressed or explained up front',
            ]}
          />
        </CardRow>

        <CardRow columns={3} gap="wide" className="mt-14">
          <Card tone="rule" title="We think like buyers">
            <p>
              Our founder ran companies for private-equity owners. We know what buyers pay for and
              what they discount.
            </p>
          </Card>
          <Card tone="rule" title="One firm, now or later">
            <p>
              The firm that helps you build value is the firm that sells the business. Nothing is
              lost in a hand-off.
            </p>
          </Card>
          <Card tone="rule" title="Confidential and straight">
            <p>
              Nothing goes to a buyer without your OK, and we’ll tell you plainly what the market
              will and won’t pay for.
            </p>
          </Card>
        </CardRow>
      </Section>

      {/* Two-column split + value chart */}
      <Section tone="cedar" labelledBy="ds-split">
        <BlockLabel>Two-column split and value chart</BlockLabel>
        <TwoColumnSplit
          ratio="even"
          first={
            <>
              <SectionHeading id="ds-split" title="Three levers between the asking price and the sale price" />
              <p className="text-lg text-body">
                <strong className="text-ink">Remove the discounts.</strong> Before listing, we fix
                what buyers would mark down: owner-held customer relationships, unsupported
                add-backs, messy books.
              </p>
              <p className="text-lg text-body">
                <strong className="text-ink">Sell the upside.</strong> We package the growth a buyer
                can realistically capture, so offers reflect what the business can become.
              </p>
              <p className="text-lg text-body">
                <strong className="text-ink">Create competition.</strong> We find and qualify more of
                the right buyers, and compare offers on cash at closing, not just the headline
                number.
              </p>
              <SiteButton href="/sell-your-business" variant="text" className="self-start">
                How we raise your sale price <span aria-hidden="true">&nbsp;→</span>
              </SiteButton>
            </>
          }
          second={<ValueChart />}
        />
      </Section>

      {/* Comparison tables */}
      <Section tone="white" labelledBy="ds-table">
        <BlockLabel>Comparison table</BlockLabel>
        <TwoColumnSplit
          ratio="wide-second"
          align="start"
          first={
            <>
              <SectionHeading
                id="ds-table"
                eyebrow="Lever 1"
                title="Remove the discounts"
                lead="Buyers mark down anything that looks risky or unproven. Many of those discounts can be fixed in a short preparation sprint before the business is listed, without delaying your sale for years."
              />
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

      <Section tone="cedar" width="medium" labelledBy="ds-table-2">
        <SectionHeading
          id="ds-table-2"
          eyebrow="Lever 3"
          title="Create competition"
          lead="A listing waits for whoever calls. We go looking for the buyers most likely to value your business, screen them before your name is shared, and compare offers on what you actually take home."
        />
        <div className="mt-8">
          <ComparisonTable
            caption="A typical listing compared with Tidal Point"
            surface="white"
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

      {/* Process steps */}
      <Section tone="white" labelledBy="ds-steps">
        <BlockLabel>Numbered process steps</BlockLabel>
        <SectionHeading id="ds-steps" title="From first conversation to closing" />
        <ProcessSteps
          className="mt-12"
          steps={[
            { title: 'Value and levers', description: 'Your range, your levers and a Business Value & Options Report.' },
            { title: 'Prepare', description: 'Fix the discounts and build the value creation plan.' },
            { title: 'Go to market', description: 'Anonymous profile, direct outreach, screened buyers.' },
            { title: 'Negotiate', description: 'Compare offers on more than price and set terms.' },
            { title: 'Close', description: 'Due diligence managed with your attorney and accountant.' },
          ]}
        />
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-lg font-bold">What happens next</h3>
            <ProcessSteps
              layout="list"
              steps={[
                { title: <span className="font-normal text-body">Jeff replies <Placeholder>within one business day</Placeholder> to set a time.</span> },
                { title: <span className="font-normal text-body">A conversation about your goals, timing and business, by phone, video or at your shop.</span> },
                { title: <span className="font-normal text-body">If it makes sense, a value review and a recommended path. You decide.</span> },
              ]}
            />
          </div>
          <div className="flex flex-col gap-4 rounded-card bg-ink p-7 text-white">
            <h3 className="border-b-2 border-white/40 pb-3 font-heading text-xl font-bold">
              In the sale package: the value creation plan
            </h3>
            <ProcessSteps
              layout="list"
              numbering="padded"
              dark
              steps={[
                { title: 'Value drivers already working', description: 'Recurring revenue, a capable team, loyal customers, with the evidence' },
                { title: 'Growth a new owner can capture', description: 'Specific opportunities, sized realistically, with what each would take' },
                { title: 'What’s already underway', description: 'Progress you’ve made before closing, so the upside is proven, not promised' },
                { title: 'A smooth handover', description: 'Who runs what after the sale, and how long you’ll help' },
              ]}
            />
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="white" width="narrow" spacing="compact" labelledBy="ds-faq" className="border-t border-line">
        <BlockLabel>FAQ list</BlockLabel>
        <SectionHeading id="ds-faq" title="Questions sellers ask first" className="mb-6" />
        <FaqList
          items={[
            {
              question: 'Do I have to fix everything before I sell?',
              answer: 'No. We focus on the few fixes that matter most to buyers and can be done quickly. Everything else goes into the value creation plan for the buyer, and it can still add to your price.',
            },
            {
              question: 'What’s my business worth?',
              answer: 'The free Business Value Snapshot gives you a first range right away. Ask for the detailed Business Value & Options Report and we’ll review it with you on a call: reviewed numbers, likely buyer concerns and how different offers would compare at closing.',
            },
            {
              question: 'How long does a sale take?',
              answer: <Placeholder>Typical timeframe from preparation to closing, in plain terms.</Placeholder>,
            },
            {
              question: 'What if I’m three to five years from selling?',
              answer: (
                <>
                  Then you have time to pull bigger levers. A Tidal Point value creation advisor can
                  work with you until you’re ready, and we’ll sell the business when you are.{' '}
                  <a href="/build-business-value">See how planning ahead works</a>.
                </>
              ),
            },
          ]}
        />
      </Section>

      {/* Quote with placeholder */}
      <Section tone="white" spacing="none" className="pb-16">
        <BlockLabel>Client quote box</BlockLabel>
        <QuoteBox
          quote={<Placeholder>A short quote from a client or referral partner.</Placeholder>}
          attribution={<Placeholder>Name, Title, Company, Town</Placeholder>}
        />
      </Section>

      {/* Insights strip */}
      <Section tone="cedar" spacing="compact" labelledBy="ds-insights">
        <BlockLabel>Insights strip</BlockLabel>
        <InsightsStrip
          id="ds-insights"
          items={[
            { category: 'Valuation', title: 'How buyers price a $1–5M business', href: '/articles' },
            { category: 'Selling', title: 'What happens between the offer and the closing', href: '/articles' },
            { category: 'Value creation', title: 'Owner dependence: the hidden discount on your sale price', href: '/articles' },
          ]}
        />
      </Section>

      {/* Photo block */}
      <Section tone="white" spacing="compact" labelledBy="ds-photo">
        <BlockLabel>Photo block</BlockLabel>
        <h2 id="ds-photo" className="sr-only">
          Photo block
        </h2>
        <PhotoBlock
          ratio="wide"
          placeholder="a working local business, e.g. a service crew outside a shop on a South Shore main street"
        />
      </Section>

      {/* Contact form */}
      <Section tone="cedar" labelledBy="ds-contact">
        <BlockLabel>Contact form</BlockLabel>
        <TwoColumnSplit
          ratio="wide-second"
          align="start"
          first={
            <>
              <SectionHeading
                id="ds-contact"
                eyebrow="Talk to us"
                title="Let’s talk about your business."
                lead="Selling soon or a few years out, start with a confidential conversation. It’s free, and there’s no obligation."
              />
              <p className="text-body">
                Prefer the phone?{' '}
                <a href={phone.href} className="font-semibold text-ink underline underline-offset-4">
                  {phone.display}
                </a>
              </p>
              <p className="text-body">
                Prefer to start with numbers?{' '}
                <SiteButton href={snapshotAction.href} variant="text" className="font-semibold">
                  {snapshotAction.label}
                </SiteButton>
              </p>
            </>
          }
          second={<ContactForm demo />}
        />
      </Section>

      {/* Phase 2 blocks */}
      <Section tone="ink" labelledBy="ds-sample">
        <BlockLabel dark>Sample snapshot card (always labeled “Fictional example”)</BlockLabel>
        <TwoColumnSplit
          ratio="wide-first"
          first={
            <SectionHeading
              id="ds-sample"
              dark
              eyebrow="Free Business Value Snapshot"
              title="Start with your number, and your levers."
            />
          }
          second={<SnapshotSample className="lg:ml-auto lg:max-w-[28.75rem]" />}
        />
      </Section>

      <Section tone="white" labelledBy="ds-lanes">
        <BlockLabel>Timeline lanes</BlockLabel>
        <div className="flex flex-col gap-10">
          <SectionHeading id="ds-lanes" title="Same levers, different timelines" />
          <TimelineLanes
            lanes={[
              {
                label: 'Selling in 1–2 years',
                stages: [
                  { title: 'Value snapshot', description: 'Your range and levers', tone: 'tint' },
                  { title: 'Prepare', description: 'Fix discounts in weeks', tone: 'sage' },
                  { title: 'Go to market', description: 'Upside packaged, buyers competing', tone: 'marsh', span: 2 },
                  { title: 'Close', description: 'Diligence to closing', tone: 'ink' },
                ],
              },
              {
                label: 'Selling in 3–5 years',
                stages: [
                  { title: 'Value snapshot', description: 'Your range and levers', tone: 'tint' },
                  { title: 'Value plan', description: 'Pick the levers worth pulling', tone: 'sage' },
                  { title: 'Build value with an advisor', description: 'Regular working sessions, re-valued every year', tone: 'blush', span: 3 },
                  { title: 'Sell', description: 'With Tidal Point', tone: 'ink' },
                ],
              },
            ]}
          />
        </div>
      </Section>

      <Section tone="cedar" labelledBy="ds-vertical">
        <BlockLabel>Process steps (vertical, with tags) and price list</BlockLabel>
        <TwoColumnSplit
          align="start"
          first={
            <>
              <h2 id="ds-vertical" className="font-heading text-h2-sm font-bold">How an engagement works</h2>
              <ProcessSteps
                layout="vertical"
                steps={[
                  { title: 'Value snapshot', tag: 'Free', description: 'Your range today and the levers with the most potential.' },
                  { title: 'Value plan', tag: <Placeholder>2 working sessions</Placeholder>, description: 'A three-year plan built around three to five levers.' },
                  { title: 'Sell with Tidal Point', tag: 'When you’re ready', description: 'Your progress and the remaining plan go into the sale package.' },
                ]}
              />
            </>
          }
          second={
            <PriceList
              items={[
                { label: 'Value snapshot', price: 'Free', free: true },
                { label: 'Value plan', price: <Placeholder>FIXED FEE</Placeholder> },
                { label: 'Ongoing advisory', price: <Placeholder>MONTHLY FEE</Placeholder> },
              ]}
            />
          }
        />
      </Section>

      <Section tone="white" labelledBy="ds-snapshot-form">
        <BlockLabel>Value snapshot request form</BlockLabel>
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="ds-snapshot-form"
            title="Three short steps"
            lead="“Not sure” is always an answer."
          />
          <SnapshotRequestForm demo replyTime={<Placeholder>reply time</Placeholder>} />
        </div>
      </Section>

      {/* Phase 3: insights, articles and locations */}
      <Section tone="cedar" labelledBy="ds-topics">
        <BlockLabel>Topic tabs, featured article and article cards</BlockLabel>
        <div className="flex flex-col gap-10">
          <SectionHeading id="ds-topics" title="Insights" size="small" />
          <TopicTabs
            label="Example topic tabs"
            tabs={[
              { label: 'All', href: '/design-system', current: true },
              { label: 'Selling', href: '/design-system?topic=selling', current: false },
              { label: 'Value creation', href: '/design-system?topic=value-creation', current: false },
            ]}
          />
          <FeaturedArticle
            headingLevel="h3"
            article={{
              href: '/articles',
              topic: 'Value creation',
              title: 'Owner dependence: the hidden discount on your sale price',
              description:
                'Buyers pay less for a business that runs through its owner. Here’s how they spot it, what it costs you, and what to change first.',
            }}
          />
          <ArticleGrid
            headingLevel="h3"
            articles={[
              { href: '/articles#a', topic: 'Selling', title: 'What happens between the offer and the closing', description: 'The six to twelve weeks after you accept an offer decide whether the deal closes on your terms.' },
              { href: '/articles#b', topic: 'Valuation', title: 'How buyers price a $1–5M business', description: 'Earnings times a multiple, and what moves each one.' },
              { href: '/articles#c', topic: 'Local markets', title: 'Selling a business on the South Coast', description: 'What buyers look for in South Coast industrial and field-service businesses.' },
            ]}
          />
        </div>
      </Section>

      <Section tone="white" labelledBy="ds-prompt">
        <BlockLabel>Article snapshot prompt and newsletter sign-up</BlockLabel>
        <div className="flex flex-col gap-10">
          <h2 id="ds-prompt" className="sr-only">Article snapshot prompt</h2>
          <SnapshotPrompt
            title="How much does your business depend on you?"
            lead="Your free value snapshot shows it, and what it may be costing you."
            action={snapshotAction}
          />
          <div className="rounded-card bg-cedar p-8">
            <NewsletterSignup demo />
          </div>
        </div>
      </Section>

      <LocationHero
        titleAs="h2"
        trail={<LocationTrail region="South Coast" />}
        title="Selling a business on the South Coast"
        lead={<p>Location page opening: a dark band over the region photo.</p>}
        photo={{ placeholder: 'brick mill buildings in Fall River or New Bedford' }}
        actions={
          <SiteButton href="/contact" variant="light">
            Talk to us about selling
          </SiteButton>
        }
      />

      <Section tone="cedar" labelledBy="ds-regions">
        <BlockLabel>Region cards and towns box</BlockLabel>
        <div className="flex flex-col gap-10">
          <SectionHeading id="ds-regions" title="Where we work" size="small" />
          <RegionCards
            regions={[
              { href: '/locations', name: 'South Coast', towns: 'Fall River, New Bedford, Dartmouth, Westport, Wareham', photo: { placeholder: 'brick mill buildings in Fall River or New Bedford' } },
              { href: '/locations#cape', name: 'Cape Cod', towns: 'Bourne, Falmouth, Barnstable, Yarmouth, Mashpee', photo: { placeholder: 'a year-round Cape business at work' } },
            ]}
          />
          <div className="max-w-[26rem] rounded-card bg-white">
            <TownsBox headingLevel="h3" towns={['Fall River', 'New Bedford', 'Dartmouth', 'Westport', 'Wareham']} />
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="ds-about">
        <BlockLabel>Labeled steps, person badge and policy text</BlockLabel>
        <div className="flex flex-col gap-10">
          <SectionHeading id="ds-about" title="How an engagement runs" size="small" />
          <ProcessSteps
            layout="labeled"
            steps={[
              { title: 'Value snapshot', description: 'Your value range and top levers.' },
              { title: 'Options report', description: 'Reviewed with you on a consultation call.' },
              { title: 'Choose a path', description: 'Sell now, build value first, or wait.' },
            ]}
          />
          <PersonBadge
            photo={{ src: '/images/people/jeff-lortz.jpg', alt: 'Jeff Lortz' }}
            name="Led by Jeff Lortz, Founder"
            detail="Former CEO of two private-equity-backed companies"
          />
          <div className="max-w-[55rem]">
            <Prose>
              <h3>1. Information We Collect</h3>
              <p>
                Policy pages use plain reading text with <a href="/privacy">links</a> and lists:
              </p>
              <ul>
                <li>Respond to your inquiries</li>
                <li>Comply with legal obligations</li>
              </ul>
            </Prose>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Thinking about selling, now or later?"
        lead="Start with a confidential conversation. Free, with no obligation."
      />
    </SiteShell>
  )
}
