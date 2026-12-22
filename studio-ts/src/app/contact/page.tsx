import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import { PageSchema } from '@/components/PageSchema'
import {
  ContactForm,
  Eyebrow,
  PhoneCallout,
  ProcessSteps,
  SiteButton,
  SiteContainer,
  SiteShell,
  snapshotAction,
} from '@/components/site'

const description = 'Selling soon or a few years out, start with a confidential conversation with Tidal Point Partners in Plymouth, MA. It’s free, and there’s no obligation.'

export const metadata: Metadata = {
  title: 'Talk to Us About Selling Your Business',
  description,
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Talk to Us About Selling Your Business | Tidal Point Partners', description, url: '/contact', type: 'website', images: [shareImage] },
}

export default async function Contact({ searchParams }: { searchParams: Promise<{ journey?: string }> }) {
  // “Talk to us about planning ahead” links here with ?journey=build.
  const interest = (await searchParams).journey === 'build' ? 'build' : 'sell'

  return (
    <SiteShell>
      <PageSchema path="/contact" name="Contact Tidal Point Partners" description={description} type="ContactPage" />
      <section className="bg-cedar text-ink">
        <SiteContainer className="grid grid-cols-1 gap-12 pt-14 pb-16 sm:pt-16 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-16 lg:pt-20 lg:pb-24">
          <div className="flex min-w-0 flex-col gap-6">
            <Eyebrow>Talk to us</Eyebrow>
            <h1 className="font-heading text-display font-bold text-balance">Let’s talk about your business.</h1>
            <p className="max-w-[34rem] text-lead text-body">
              Selling soon or a few years out, start with a confidential conversation. It’s free, and there’s no obligation.
            </p>
            <PhoneCallout className="mt-4" />
            <div className="mt-4 flex flex-col gap-2">
              <h2 className="font-heading text-h3 font-bold">What happens next</h2>
              <ProcessSteps
                layout="list"
                numbering="padded"
                ruled
                steps={[
                  { title: 'Jeff replies to set a time.' },
                  { title: 'A conversation about your goals, timing and business, by phone, video or at your shop.' },
                  { title: 'If it makes sense, a value review and a recommended path. You decide.' },
                ]}
                className="[&_p]:font-normal"
              />
            </div>
            <p className="text-body">
              Prefer to start with numbers?{' '}
              <SiteButton href={snapshotAction.href} variant="text" className="font-semibold">
                Get your free value snapshot
              </SiteButton>
            </p>
          </div>
          <div className="min-w-0">
            <ContactForm interest={interest} title="Send Jeff a message" />
          </div>
        </SiteContainer>
      </section>
    </SiteShell>
  )
}
