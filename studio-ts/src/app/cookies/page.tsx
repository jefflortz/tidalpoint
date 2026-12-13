import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import { PageOpening, Placeholder, Prose, Section, SiteShell } from '@/components/site'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'How Tidal Point Partners uses cookies and analytics technologies on this website.',
  alternates: { canonical: '/cookies' },
  openGraph: { title: 'Cookie Policy | Tidal Point Partners', description: 'How Tidal Point Partners uses cookies and analytics technologies on this website.', url: '/cookies', type: 'website', images: [shareImage] },
  robots: { index: false, follow: true },
}

// Wording kept from the existing policy. The addition marked DRAFT needs Jeff's
// approval before launch (it covers the campaign note kept for a visit).
export default function CookiePolicy() {
  return (
    <SiteShell>
      <PageOpening
        eyebrow="Legal"
        title="Cookie Policy"
        lead="We use cookies and similar technologies to enhance your experience on our website and understand how you use it."
      />
      <Section width="narrow">
        <Prose>
          <h2>1. What Are Cookies?</h2>
          <p>
            Cookies are small text files stored on your device when you visit a website. They help websites remember
            information about your visit, such as your preferences or login status.
          </p>

          <h2>2. Cookies We Use</h2>
          <h3>Google Analytics</h3>
          <p>
            We use Google Analytics to understand how visitors use our website, including pages visited, time spent,
            and traffic sources. Google Analytics sets cookies to track this information.
          </p>
          <p>Cookie ID: G-D29KDZN4XQ</p>
          <p>
            For more information about how Google uses data, see{' '}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              Google&apos;s Privacy Policy
            </a>
            .
          </p>
          <h3>
            <Placeholder>DRAFT: Visit storage</Placeholder>
          </h3>
          <p>
            <Placeholder>
              DRAFT: When you visit, your browser keeps a short note of the first page you saw, the website that sent
              you to us and, if you came through an ad or a campaign link, which one, until you close the tab. This is not a cookie. It stays in your
              browser unless you send us a form during that visit; then it goes with the form to HubSpot, so we know
              how you found us.
            </Placeholder>
          </p>

          <h2>3. Cookie Management</h2>
          <p>Most web browsers allow you to control cookies through their settings. You can:</p>
          <ul>
            <li>Block all cookies</li>
            <li>Allow only certain cookies</li>
            <li>Delete cookies after you close your browser</li>
            <li>Opt out of analytics tracking</li>
          </ul>
          <p>Please note that blocking cookies may affect the functionality of our website.</p>

          <h2>4. Third-Party Cookies</h2>
          <p>
            We use Google Analytics, which is a third-party service that sets cookies on your device. Google may use
            this information for their own purposes in accordance with their privacy policies.
          </p>

          <h2>5. Your Choices</h2>
          <p>
            You can opt out of Google Analytics tracking by using the{' '}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
              Google Analytics Opt-out Browser Add-on
            </a>
            .
          </p>

          <h2>6. Changes to This Policy</h2>
          <p>
            We may update this cookie policy to reflect changes in our practices or technology. We will notify you of
            material changes by updating the date at the bottom of this page.
          </p>

          <h2>7. Contact Us</h2>
          <p>
            If you have questions about our use of cookies, please contact us at{' '}
            <a href="mailto:info@tidalpointpartners.com">info@tidalpointpartners.com</a>
          </p>

          <p className="border-t border-line pt-5 text-small text-muted">Last updated: June 2026</p>
        </Prose>
      </Section>
    </SiteShell>
  )
}
