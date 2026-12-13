import { type Metadata } from 'next'

import { PageOpening, SiteButton, SiteShell } from '@/components/site'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <SiteShell>
      <PageOpening
        eyebrow="404"
        title="Page not found"
        lead="Sorry, we couldn’t find the page you’re looking for."
        actions={
          <>
            <SiteButton href="/">Go to the home page</SiteButton>
            <SiteButton href="/contact" variant="text">
              Contact us <span aria-hidden="true">→</span>
            </SiteButton>
          </>
        }
      />
    </SiteShell>
  )
}
