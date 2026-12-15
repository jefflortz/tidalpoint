import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import { PageSchema } from '@/components/PageSchema'
import {
  ContactForm,
  Eyebrow,
  PhotoBackdrop,
  Placeholder,
  ProcessSteps,
  SiteButton,
  SiteContainer,
  SiteShell,
  phone,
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
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <PhotoBackdrop src="/images/site/library/steel-tubes.jpg" priority />
        <SiteContainer className="relative grid grid-cols-1 gap-12 pt-14 pb-16 sm:pt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pt-[4.5rem] lg:pb-24">
          <div className="flex min-w-0 flex-col gap-6">
            <Eyebrow dark>Talk to us</Eyebrow>
            <h1 className="font-heading text-display font-bold text-balance">Let’s talk about your business.</h1>
            <p className="text-lead text-on-dark">
              Selling soon or a few years out, start with a confidential conversation. It’s free, and there’s no obligation.
            </p>
            <div className="flex flex-col gap-4 rounded-card bg-white p-6 text-ink sm:p-7">
              <h2 className="font-heading text-h3 font-bold">What happens next</h2>
              <ProcessSteps
                layout="list"
                steps={[
                  { title: <>Jeff replies <Placeholder>within one business day</Placeholder> to set a time.</> },
                  { title: 'A conversation about your goals, timing and business, by phone, video or at your shop.' },
                  { title: 'If it makes sense, a value review and a recommended path. You decide.' },
                ]}
                className="[&_p]:font-normal"
              />
            </div>
            <p className="text-on-dark">
              Prefer the phone?{' '}
              <a href={phone.href} className="font-bold text-white underline underline-offset-4 hover:text-cranberry-light">
                {phone.display}
              </a>
            </p>
            <p className="text-on-dark">
              Prefer to start with numbers?{' '}
              <SiteButton href={snapshotAction.href} variant="text-light" className="font-semibold">
                Get your free value snapshot
              </SiteButton>
            </p>
          </div>
          <div className="min-w-0">
            <h2 className="sr-only">Send us a message</h2>
            <ContactForm interest={interest} />
          </div>
        </SiteContainer>
      </section>
    </SiteShell>
  )
}
