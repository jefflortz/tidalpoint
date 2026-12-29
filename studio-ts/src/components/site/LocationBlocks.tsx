import Image from 'next/image'
import Link from 'next/link'

import { SiteContainer } from './Container'
import { PhotoBlock } from './PhotoBlock'

/**
 * The dark photo opening of a location page (mockup: Location).
 * Until a licensed photo arrives, `photo` describes it and a label marks the spot.
 */
export function LocationHero({
  trail,
  title,
  titleAs: Title = 'h1',
  lead,
  actions,
  photo,
}: {
  trail: React.ReactNode
  title: React.ReactNode
  /** Always h1 on real pages. Only the building-blocks preview uses h2. */
  titleAs?: 'h1' | 'h2'
  lead: React.ReactNode
  actions: React.ReactNode
  photo: { src?: string; alt?: string; position?: string; placeholder: string }
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {photo.src ? (
        <>
          <Image
            src={photo.src}
            alt={photo.alt ?? ''}
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
            style={photo.position ? { objectPosition: photo.position } : undefined}
            data-parallax=""
          />
          {/* Shown as shot on the right, darkened behind the text so white text keeps AA contrast
              (Direction B, Jeff, December 2026). Phones darken the whole photo. */}
          <div
            className="absolute inset-0 -z-10 bg-ink/80 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(31,42,46,0.9)_0%,rgba(31,42,46,0.72)_48%,rgba(31,42,46,0.12)_85%)]"
            aria-hidden="true"
          />
        </>
      ) : (
        <p className="absolute right-5 bottom-4 -z-10 max-w-[18rem] text-right text-caption text-on-dark">
          <span className="font-semibold">Photo placeholder</span>: {photo.placeholder}
        </p>
      )}
      <SiteContainer className="flex flex-col gap-5 pt-20 pb-24 sm:pt-28 lg:pt-[7.5rem] lg:pb-24">
        <div className="text-small font-semibold text-cranberry-light">{trail}</div>
        <Title className="max-w-[40rem] font-heading text-display font-bold text-balance">{title}</Title>
        <div className="max-w-[40rem] text-lead text-on-dark">{lead}</div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-1">{actions}</div>
      </SiteContainer>
    </section>
  )
}

/** The “Where we work / region” trail at the top of a location page. */
export function LocationTrail({ region }: { region: string }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap gap-1.5">
        <li>
          <Link
            href="/locations"
            className="rounded-sm text-cranberry-light underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            Where we work
          </Link>
        </li>
        <li aria-current="page">
          <span aria-hidden="true">/ </span>
          {region}
        </li>
      </ol>
    </nav>
  )
}

/**
 * The towns a region covers. Default: a cedar box with the towns in a line.
 * `ruled`: a heading over a two-column list with thin rules (Direction B).
 */
export function TownsBox({
  title = 'Towns we serve',
  towns,
  headingLevel: Heading = 'h3',
  ruled = false,
}: {
  title?: string
  towns: string[]
  headingLevel?: 'h3' | 'h4'
  ruled?: boolean
}) {
  if (ruled) {
    return (
      <div className="flex flex-col gap-3">
        <Heading className="font-heading text-xl font-bold">{title}</Heading>
        <ul className="columns-2 gap-x-8 border-b border-line">
          {towns.map((town) => (
            <li key={town} className="break-inside-avoid border-t border-line py-2.5 text-ink">
              {town}
            </li>
          ))}
        </ul>
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-2.5 rounded-card bg-cedar p-7">
      <Heading className="font-heading text-lg font-bold">{title}</Heading>
      <p className="text-body">{towns.join(' · ')}</p>
    </div>
  )
}

export type RegionCardData = {
  href: string
  name: string
  towns: string
  photo: { src?: string; alt?: string; position?: string; placeholder: string }
}

/**
 * The four region cards on the Locations hub.
 * `cards` (default): four small white cards in a row (mockup: Locations).
 * `large`: two columns of large photos shown as shot, each with its name under a
 * heavy rule (Direction B, Jeff, December 2026).
 */
export function RegionCards({
  regions,
  layout = 'cards',
}: {
  regions: RegionCardData[]
  layout?: 'cards' | 'large'
}) {
  if (layout === 'large') {
    return (
      <ul className="grid gap-x-12 gap-y-14 md:grid-cols-2 lg:gap-y-16">
        {regions.map((region) => (
          <li key={region.href} data-reveal="">
            <Link
              href={region.href}
              className="group flex h-full flex-col text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-salt-marsh"
            >
              <PhotoBlock
                ratio="video"
                src={region.photo.src}
                alt={region.photo.alt}
                placeholder={region.photo.placeholder}
                sizes="(min-width: 768px) 36rem, 100vw"
                treatment="natural"
                position={region.photo.position}
              />
              <div className="mt-5 flex flex-col gap-3 border-t-2 border-ink pt-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div className="flex flex-col gap-1.5">
                  <h2 className="font-heading text-[1.75rem] leading-tight font-bold">{region.name}</h2>
                  <p className="text-body">{region.towns}</p>
                </div>
                <p className="shrink-0 font-semibold text-salt-marsh group-hover:underline group-hover:underline-offset-4">
                  Selling a business here <span aria-hidden="true">→</span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    )
  }
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {regions.map((region) => (
        <li key={region.href}>
          <Link
            href={region.href}
            className="group flex h-full flex-col overflow-hidden rounded-card bg-white text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-salt-marsh"
          >
            <PhotoBlock
              ratio="video"
              src={region.photo.src}
              alt={region.photo.alt}
              placeholder={region.photo.placeholder}
              sizes="(min-width: 1024px) 18rem, (min-width: 640px) 50vw, 100vw"
              treatment="natural"
              className="[&>div]:rounded-none"
            />
            <div className="flex flex-1 flex-col gap-1.5 p-6">
              <h2 className="font-heading text-2xl font-bold">{region.name}</h2>
              <p className="text-small text-body">{region.towns}</p>
              <p className="mt-auto pt-1.5 font-semibold text-salt-marsh group-hover:underline group-hover:underline-offset-4">
                Selling a business here <span aria-hidden="true">→</span>
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
