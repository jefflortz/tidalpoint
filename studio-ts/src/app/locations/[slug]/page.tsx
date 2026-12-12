import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { RootLayout } from '@/components/RootLayout'
import { formatDate } from '@/lib/formatDate'
import { getRegionalGuide } from '../editorial'
import {
  getIndexableLocationSummaries,
  getLocationPage,
  getLocationSlugs,
  type LocationPageDocument,
  type LocationPageSummary,
} from '@/sanity/content'

export async function generateStaticParams() {
  return (await getLocationSlugs()).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const page = await getLocationPage(slug)
  if (!page) return {}
  const canonical = page.canonicalUrl ?? `/locations/${slug}`
  const guide = getRegionalGuide(slug)
  const title = guide?.title ?? page.seoTitle ?? page.heroTitle
  const description = guide?.description ?? page.metaDescription ?? page.heroIntroduction

  return {
    title,
    description,
    alternates: { canonical },
    robots: page.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      images: page.socialImage ? [page.socialImage] : undefined,
    },
  }
}

function LocationSchema({ page }: { page: LocationPageDocument }) {
  const url = `https://tidalpointpartners.com/locations/${page.slug}`
  const guide = getRegionalGuide(page.slug)
  const schema: Array<Record<string, unknown>> = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: guide?.title ?? page.seoTitle ?? page.heroTitle,
      description: guide?.description ?? page.metaDescription ?? page.heroIntroduction,
      about: {
        '@id': 'https://tidalpointpartners.com/#organization',
      },
      ...(!guide && { spatialCoverage: page.areasServed?.map((name) => ({
        '@type': 'Place',
        name,
      })),
      mainEntity: {
        '@type': 'Service',
        name: page.primarySearchPhrase ?? page.heroTitle,
        serviceType: 'Operating Partner support',
        provider: { '@id': 'https://tidalpointpartners.com/#organization' },
        areaServed: page.areasServed?.map((name) => ({
          '@type': 'Place',
          name,
        })),
        audience: {
          '@type': 'BusinessAudience',
          audienceType:
            'Owners and leadership teams of established privately held businesses',
        },
      } }),
      inLanguage: 'en-US',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://tidalpointpartners.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Locations',
          item: 'https://tidalpointpartners.com/locations',
        },
        { '@type': 'ListItem', position: 3, name: page.regionName, item: url },
      ],
    },
  ]

  if (!guide && page.faqs?.length) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    })
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

function Hero({ page }: { page: LocationPageDocument }) {
  const guide = getRegionalGuide(page.slug)
  return (
    <section className="relative isolate overflow-hidden bg-tidal-navy py-20 sm:py-28 lg:py-36">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="absolute top-[58%] right-[-8rem] h-[34rem] w-[34rem] rounded-full border border-tidal-teal/20 sm:right-[4%]" />
        <div className="absolute top-[58%] right-[-2rem] h-[22rem] w-[22rem] rounded-full border border-tidal-teal/25 sm:right-[10%]" />
        <div className="absolute top-[58%] right-[9rem] h-2 w-2 rounded-full bg-tidal-teal shadow-[0_0_28px_8px_rgba(127,174,159,.3)] sm:right-[21%]" />
      </div>
      <Container>
        <nav aria-label="Breadcrumb" className="mb-10 sm:mb-14">
          <ol className="flex flex-wrap items-center gap-2 text-[0.68rem] font-semibold tracking-[0.14em] text-white/55 uppercase">
            <li>
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/locations" className="transition hover:text-white">
                Locations
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-tidal-teal">
              {page.regionName}
            </li>
          </ol>
        </nav>
        <FadeIn className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-7 lg:pt-1">
            <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
              {guide ? page.regionName : page.heroEyebrow ?? page.regionName}
            </p>
            <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.98] font-medium tracking-tight text-white sm:text-7xl lg:text-[4.85rem]">
              {guide?.title ?? page.heroTitle}
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pt-1">
            <div className="border-l border-white/20 pl-6 sm:pl-8">
              <p className="text-lg leading-8 text-white/72">
                {guide?.lead ?? page.heroIntroduction}
              </p>
              {!guide && page.audienceFit?.length ? (
                <div className="mt-7 border-y border-white/15 py-6">
                  <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-tidal-teal uppercase">
                    A strong fit when
                  </p>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-white/72">
                    {page.audienceFit.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tidal-teal" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <Link
                href="/contact"
                className="mt-8 inline-flex border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-tidal-navy"
              >
                {guide ? 'Request a Confidential Conversation' : 'Start a conversation'}{' '}
                <span className="ml-3" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
              {guide && <Link href="/business-value-assessment" className="mt-4 block w-fit text-sm font-semibold text-white underline underline-offset-4">Explore the Business Value Assessment</Link>}
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}

function RegionalResources({ page }: { page: LocationPageDocument }) {
  if (!page.regionalResources?.length) return null

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <FadeIn className="grid gap-8 border-b border-tidal-navy/15 pb-9 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
              Regional resources
            </p>
            <h2 className="mt-5 font-display text-4xl leading-tight font-medium tracking-tight text-tidal-navy sm:text-5xl">
              Useful context for leaders in {page.regionName}.
            </h2>
          </div>
        </FadeIn>
        <FadeInStagger className="grid lg:grid-cols-2">
          {page.regionalResources.map((resource, index) => (
            <FadeIn
              key={resource._key}
              className={`border-b border-tidal-navy/12 py-8 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:border-l lg:pl-12'}`}
            >
              <h3 className="font-display text-2xl font-medium text-tidal-navy">
                <a
                  href={resource.url}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="transition hover:text-tidal-teal"
                >
                  {resource.title}
                </a>
              </h3>
              {resource.description ? (
                <p className="mt-3 text-sm leading-6 text-tidal-body">
                  {resource.description}
                </p>
              ) : null}
              <a
                href={resource.url}
                rel="noopener noreferrer"
                target="_blank"
                className="mt-5 inline-flex text-sm font-semibold text-tidal-navy transition hover:text-tidal-teal"
              >
                Visit resource{' '}
                <span className="ml-2" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </section>
  )
}

function OtherRegions({
  page,
  locations,
}: {
  page: LocationPageDocument
  locations: LocationPageSummary[]
}) {
  const isRegionalHub = page.slug === 'southeastern-new-england'
  const otherLocations = locations
    .filter((location) => location.slug !== page.slug)
    .slice(0, 3)
  if (!otherLocations.length) return null

  return (
    <section className="bg-[#e9efee] py-20 sm:py-24 lg:py-28">
      <Container>
        <FadeIn className="flex flex-col gap-5 border-b border-tidal-navy/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
              Local market perspectives
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-tight text-tidal-navy sm:text-5xl">
              {isRegionalHub
                ? 'Distinct markets within one connected region.'
                : 'More regional business guides.'}
            </h2>
            {isRegionalHub ? (
              <p className="mt-5 max-w-2xl text-base leading-7 text-tidal-body">
                Each local economy creates a different operating context. These
                focused pages address the conditions shaping established
                businesses in each market.
              </p>
            ) : null}
          </div>
          {!isRegionalHub ? (
            <Link
              href="/locations"
              className="text-sm font-semibold text-tidal-navy transition hover:text-tidal-teal"
            >
              Explore all locations{' '}
              <span className="ml-2" aria-hidden="true">
                &rarr;
              </span>
            </Link>
          ) : null}
        </FadeIn>
        <FadeInStagger className="grid lg:grid-cols-3">
          {otherLocations.map((location, index) => (
            <FadeIn
              key={location._id}
              className={`border-b border-tidal-navy/12 py-9 ${index > 0 ? 'lg:border-l lg:pl-9' : ''} ${index < otherLocations.length - 1 ? 'lg:pr-9' : ''}`}
            >
              <h3 className="font-display text-3xl leading-tight font-medium text-tidal-navy">
                <Link
                  href={`/locations/${location.slug}`}
                  className="transition hover:text-tidal-teal"
                >
                  {location.regionName}
                </Link>
              </h3>
              <p className="mt-4 line-clamp-3 text-sm leading-6 text-tidal-body">
                {getRegionalGuide(location.slug)?.lead ?? location.heroIntroduction}
              </p>
              <Link
                href={`/locations/${location.slug}`}
                className="mt-6 inline-flex text-sm font-semibold text-tidal-navy transition hover:text-tidal-teal"
              >
                View regional page{' '}
                <span className="ml-2" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </section>
  )
}

function RegionalContext({ page }: { page: LocationPageDocument }) {
  return (
    <section className="bg-tidal-warm-white py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
              {page.regionalContext.eyebrow ??
                'A Regional Operating Perspective'}
            </p>
            <h2 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] font-medium tracking-tight text-tidal-navy sm:text-6xl">
              {page.regionalContext.title}
            </h2>
          </FadeIn>
          <FadeIn className="lg:col-span-5 lg:col-start-8">
            <p className="text-lg leading-8 whitespace-pre-line text-tidal-body">
              {page.regionalContext.body}
            </p>
            {page.regionalContext.details?.length ? (
              <dl className="mt-9 divide-y divide-tidal-navy/12 border-y border-tidal-navy/12">
                {page.regionalContext.details.map((detail) => (
                  <div
                    key={detail._key}
                    className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6"
                  >
                    <dt className="text-[11px] font-semibold tracking-[0.15em] text-tidal-teal uppercase">
                      {detail.label}
                    </dt>
                    <dd className="font-display text-xl font-medium text-tidal-navy">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {page.areasServed?.length ? (
              <div className="mt-9">
                <p className="text-[11px] font-semibold tracking-[0.15em] text-tidal-teal uppercase">
                  Areas served
                </p>
                <ul
                  className="mt-4 flex flex-wrap gap-2"
                  aria-label="Areas served"
                >
                  {page.areasServed.map((area) => (
                    <li
                      key={area}
                      className="border border-tidal-navy/15 bg-white px-3 py-2 text-sm text-tidal-body"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}

function Situations({ page }: { page: LocationPageDocument }) {
  return (
    <section className="bg-white py-20 sm:py-28 lg:py-36">
      <Container>
        <FadeIn className="grid gap-7 border-b border-tidal-navy/15 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
              {page.situations.eyebrow ?? 'When Leaders Call Us'}
            </p>
            <h2 className="mt-5 font-display text-5xl leading-[1.02] font-medium tracking-tight text-tidal-navy sm:text-6xl">
              {page.situations.title}
            </h2>
          </div>
          {page.situations.introduction ? (
            <p className="max-w-lg text-base leading-7 text-tidal-body lg:col-span-4 lg:col-start-9">
              {page.situations.introduction}
            </p>
          ) : null}
        </FadeIn>
        <FadeInStagger className="grid lg:grid-cols-2">
          {page.situations.items.map((item, index) => (
            <FadeIn
              key={item._key}
              className={`grid grid-cols-[2.75rem_1fr] gap-5 border-b border-tidal-navy/12 py-9 sm:grid-cols-[3.5rem_1fr] sm:py-11 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:border-l lg:pl-12'}`}
            >
              <span className="pt-1 text-xs font-semibold tracking-[0.16em] text-tidal-teal">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-display text-2xl leading-tight font-medium text-tidal-navy sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-7 text-tidal-body">
                  {item.body}
                </p>
              </div>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </section>
  )
}

function SupportAreas({ page }: { page: LocationPageDocument }) {
  return (
    <section className="bg-[#e9efee] py-20 sm:py-28 lg:py-36">
      <Container>
        <FadeIn className="max-w-4xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
            {page.supportAreas.eyebrow ?? 'How We Help'}
          </p>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] font-medium tracking-tight text-tidal-navy sm:text-6xl">
            {page.supportAreas.title}
          </h2>
          {page.supportAreas.introduction ? (
            <p className="mt-7 max-w-2xl text-lg leading-8 text-tidal-body">
              {page.supportAreas.introduction}
            </p>
          ) : null}
          <Link
            href="/services"
            className="mt-7 inline-flex text-sm font-semibold text-tidal-navy transition hover:text-tidal-teal"
          >
            Explore operating support{' '}
            <span className="ml-2" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </FadeIn>
        <FadeInStagger className="mt-14 grid gap-px bg-tidal-navy/15 ring-1 ring-tidal-navy/15 lg:grid-cols-3">
          {page.supportAreas.items.map((item) => (
            <FadeIn
              key={item._key}
              className="bg-tidal-warm-white p-8 sm:p-10 lg:min-h-[24rem] lg:p-12"
            >
              <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
                {item.label}
              </p>
              <h3 className="mt-8 font-display text-3xl leading-tight font-medium text-tidal-navy sm:text-4xl">
                {item.title}
              </h3>
              <p className="mt-5 text-base leading-7 text-tidal-body">
                {item.body}
              </p>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </section>
  )
}

function BusinessProfile({ page }: { page: LocationPageDocument }) {
  return (
    <section className="bg-tidal-navy py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <FadeIn className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
              {page.businessProfile.eyebrow ?? 'The Regional Business Profile'}
            </p>
            <h2 className="mt-5 font-display text-5xl leading-[1.02] font-medium tracking-tight text-white sm:text-6xl">
              {page.businessProfile.title}
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 whitespace-pre-line text-white/68">
              {page.businessProfile.body}
            </p>
          </FadeIn>
          <FadeIn className="lg:col-span-5 lg:col-start-8">
            <div className="grid grid-cols-2 gap-px bg-white/15 ring-1 ring-white/15">
              {(
                page.regionalIndustries ?? page.businessProfile.industries
              )?.map((industry) => (
                <div
                  key={industry}
                  className="flex min-h-28 items-end bg-tidal-navy p-5 sm:min-h-32 sm:p-6"
                >
                  <p className="font-display text-xl leading-tight font-medium text-white sm:text-2xl">
                    {industry}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}

function LocalProof({ page }: { page: LocationPageDocument }) {
  if (!page.localProofPoints?.length) return null

  const hasPlymouthImage = page.slug === 'plymouth-south-shore'

  return (
    <section className="bg-tidal-warm-white py-20 sm:py-28 lg:py-32">
      <Container>
        <FadeIn className="grid gap-8 border-b border-tidal-navy/15 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
              Local presence
            </p>
            <h2 className="mt-5 font-display text-5xl leading-[1.02] font-medium tracking-tight text-tidal-navy sm:text-6xl">
              Connected to the region. Close to the work.
            </h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-tidal-body lg:col-span-4 lg:col-start-9">
            Geographic relevance should be grounded in how and where the
            partnership actually works.
          </p>
        </FadeIn>
        <div
          className={`mt-10 grid gap-10 ${hasPlymouthImage ? 'lg:grid-cols-12 lg:items-stretch' : ''}`}
        >
          {hasPlymouthImage ? (
            <FadeIn className="relative min-h-[22rem] overflow-hidden lg:col-span-7 lg:min-h-[34rem]">
              <Image
                src="/images/locations/plymouth-south-shore-business.png"
                alt="A contemporary New England workplace reflecting the character of established South Shore businesses"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-tidal-navy/85 to-transparent px-7 pt-24 pb-7 sm:px-9 sm:pb-9">
                <p className="max-w-md text-sm leading-6 text-white/82">
                  Close enough for the conversations that benefit from being in
                  the room—and connected enough to bring the right perspective
                  to the table.
                </p>
              </div>
            </FadeIn>
          ) : null}
          <FadeInStagger
            className={
              hasPlymouthImage
                ? 'border-t border-tidal-navy/12 lg:col-span-5'
                : 'grid lg:grid-cols-2'
            }
          >
            {page.localProofPoints.map((point, index) => (
              <FadeIn
                key={point._key}
                className={`border-b border-tidal-navy/12 py-8 sm:py-10 ${hasPlymouthImage ? 'lg:px-8' : index % 2 === 0 ? 'lg:pr-12' : 'lg:border-l lg:pl-12'}`}
              >
                <h3 className="font-display text-3xl leading-tight font-medium text-tidal-navy">
                  {point.title}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-7 text-tidal-body">
                  {point.body}
                </p>
              </FadeIn>
            ))}
          </FadeInStagger>
        </div>
      </Container>
    </section>
  )
}

function RegionalScenario({ page }: { page: LocationPageDocument }) {
  if (!page.regionalScenario) return null

  return (
    <section className="bg-white py-20 sm:py-28 lg:py-32">
      <Container>
        <FadeIn className="grid gap-12 border-y border-tidal-navy/15 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
              {page.regionalScenario.eyebrow ?? 'A Representative Situation'}
            </p>
            <h2 className="mt-5 max-w-4xl font-display text-5xl leading-[1.02] font-medium tracking-tight text-tidal-navy sm:text-6xl">
              {page.regionalScenario.title}
            </h2>
            <p className="mt-7 max-w-3xl text-lg leading-8 whitespace-pre-line text-tidal-body">
              {page.regionalScenario.body}
            </p>
          </div>
          {page.regionalScenario.outcomes?.length ? (
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-tidal-teal uppercase">
                The work should create
              </p>
              <ul className="mt-5 divide-y divide-tidal-navy/12 border-y border-tidal-navy/12">
                {page.regionalScenario.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex gap-4 py-5 font-display text-xl leading-tight font-medium text-tidal-navy"
                  >
                    <span className="text-tidal-teal" aria-hidden="true">
                      &rarr;
                    </span>
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </FadeIn>
      </Container>
    </section>
  )
}

function RegionalFaqs({ page }: { page: LocationPageDocument }) {
  if (!page.faqs?.length) return null

  return (
    <section className="bg-[#e9efee] py-20 sm:py-28 lg:py-32">
      <Container>
        <FadeIn className="grid gap-8 border-b border-tidal-navy/15 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
              Frequently asked questions
            </p>
            <h2 className="mt-5 font-display text-5xl leading-[1.02] font-medium tracking-tight text-tidal-navy sm:text-6xl">
              What South Shore leaders often want to know.
            </h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-tidal-body lg:col-span-4 lg:col-start-9">
            A practical introduction to the businesses, situations and working
            relationship Tidal Point is built to serve.
          </p>
        </FadeIn>
        <FadeInStagger className="mt-4 border-t border-tidal-navy/12">
          {page.faqs.map((faq) => (
            <FadeIn
              key={faq._key}
              className="border-b border-tidal-navy/12"
            >
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-8 py-7 sm:py-9">
                  <h3 className="max-w-4xl font-display text-2xl leading-tight font-medium text-tidal-navy sm:text-3xl">
                    {faq.question}
                  </h3>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center border border-tidal-navy/20 text-xl text-tidal-teal transition group-open:rotate-45 group-open:border-tidal-teal"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-3xl pb-8 text-base leading-7 text-tidal-body sm:pb-10">
                  {faq.answer}
                </p>
              </details>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </section>
  )
}

function RelatedPerspectives({ page }: { page: LocationPageDocument }) {
  if (!page.relatedArticles?.length) return null
  return (
    <section className="bg-tidal-warm-white py-20 sm:py-28 lg:py-32">
      <Container>
        <FadeIn className="flex flex-col gap-5 border-b border-tidal-navy/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
              Perspectives
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-tight text-tidal-navy sm:text-5xl">
              Useful thinking for the moment ahead.
            </h2>
          </div>
          <Link
            href="/articles"
            className="text-sm font-semibold text-tidal-navy transition hover:text-tidal-teal"
          >
            View all insights{' '}
            <span className="ml-2" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </FadeIn>
        <FadeInStagger className="grid lg:grid-cols-3">
          {page.relatedArticles.map((article, index) => (
            <FadeIn
              key={article._id}
              className={`border-b border-tidal-navy/12 py-9 lg:py-11 ${index > 0 ? 'lg:border-l lg:pl-9' : ''} ${index < 2 ? 'lg:pr-9' : ''}`}
            >
              <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-tidal-teal uppercase">
                {article.category}{' '}
                <span className="px-2 text-tidal-navy/25">/</span>{' '}
                {formatDate(article.date)}
              </p>
              <h3 className="mt-4 font-display text-3xl leading-[1.08] font-medium text-tidal-navy">
                <Link
                  href={article.href}
                  className="transition hover:text-tidal-teal"
                >
                  {article.title}
                </Link>
              </h3>
              <p className="mt-4 line-clamp-3 text-sm leading-6 text-tidal-body">
                {article.description}
              </p>
              <Link
                href={article.href}
                className="mt-6 inline-flex text-sm font-semibold text-tidal-navy transition hover:text-tidal-teal"
              >
                Read article{' '}
                <span className="ml-2" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </section>
  )
}

function ClosingCTA({ page }: { page: LocationPageDocument }) {
  if (!page.cta) return null
  return (
    <section className="bg-white py-20 sm:py-28 lg:py-32">
      <Container>
        <FadeIn className="grid gap-8 border-t border-tidal-navy/15 pt-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-tidal-teal uppercase">
              {page.cta.eyebrow ?? 'A Useful First Conversation'}
            </p>
            <h2 className="mt-5 max-w-4xl font-display text-5xl leading-[1.02] font-medium tracking-tight text-tidal-navy sm:text-6xl">
              {page.cta.title}
            </h2>
          </div>
          <div className="lg:col-span-3 lg:col-start-10">
            {page.cta.body ? (
              <p className="text-base leading-7 text-tidal-body">
                {page.cta.body}
              </p>
            ) : null}
            <Link
              href={page.cta.buttonHref ?? '/contact'}
              className="mt-7 inline-flex bg-tidal-navy px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-tidal-teal"
            >
              {page.cta.buttonLabel ?? 'Start a conversation'}
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = await getLocationPage(slug)
  if (!page) notFound()
  const locations = await getIndexableLocationSummaries()
  const isRegionalHub = page.slug === 'southeastern-new-england'
  const guide = getRegionalGuide(slug)

  return (
    <RootLayout>
      <LocationSchema page={page} />
      <Hero page={page} />
      {guide ? (
        <>
          <section className="bg-tidal-warm-white py-16 sm:py-24">
            <Container>
              <FadeIn className="max-w-3xl">
                <h2 className="font-display text-4xl text-tidal-navy">What to look at before a sale</h2>
                <p className="mt-5 text-lg leading-8 text-tidal-body">{guide.saleLens}</p>
                <div className="mt-7 flex flex-wrap gap-6 font-semibold text-tidal-navy">
                  <Link className="underline underline-offset-4" href="/sell-your-business">Sell Your Business</Link>
                  <Link className="underline underline-offset-4" href="/build-business-value">Build Business Value</Link>
                </div>
              </FadeIn>
            </Container>
          </section>
          <RegionalResources page={page} />
          <RelatedPerspectives page={page} />
          <OtherRegions page={page} locations={locations} />
        </>
      ) : <>
      <RegionalContext page={page} />
      {isRegionalHub ? (
        <>
          <OtherRegions page={page} locations={locations} />
          <Situations page={page} />
          <BusinessProfile page={page} />
          <RelatedPerspectives page={page} />
        </>
      ) : (
        <>
          <Situations page={page} />
          <SupportAreas page={page} />
          <BusinessProfile page={page} />
          <LocalProof page={page} />
          <RegionalScenario page={page} />
          <RegionalResources page={page} />
          <RelatedPerspectives page={page} />
          <RegionalFaqs page={page} />
          <OtherRegions page={page} locations={locations} />
        </>
      )}
      <ClosingCTA page={page} />
      </>}
    </RootLayout>
  )
}
