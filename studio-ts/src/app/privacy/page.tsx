import { type Metadata } from 'next'

import { shareImage } from '@/lib/share-image'

import { PageOpening, Prose, Section, SiteShell } from '@/components/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Tidal Point Partners collects, uses and protects information provided through this website.',
  alternates: { canonical: '/privacy' },
  openGraph: { title: 'Privacy Policy | Tidal Point Partners', description: 'How Tidal Point Partners collects, uses and protects information provided through this website.', url: '/privacy', type: 'website', images: [shareImage] },
  robots: { index: false, follow: true },
}

// Wording kept from the existing policy. The HubSpot forms, article sign-up and
// business value snapshot paragraphs were approved by Jeff in December 2026.
export default function PrivacyPolicy() {
  return (
    <SiteShell>
      <PageOpening
        eyebrow="Legal"
        title="Privacy Policy"
        lead="Your privacy is important to us. This policy explains how we collect, use, and protect your information."
      />
      <Section width="narrow">
        <Prose>
          <h2>1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us, such as when you contact us through our website or
            request our services. This may include your name, email address, phone number, and company information.
          </p>
          <p>
              When you send a form on this website (Talk to us or the sign-up for
              new articles by email), your answers are sent to HubSpot, the system we use to keep track of enquiries
              and reply to you. The form also records the page you sent it from, the first page of your visit, the
              website that sent you to us, your IP address and, if you arrived through an ad or a campaign link,
              which one.
          </p>
          <p>
            We also automatically collect certain information about your device and how you interact with our
            website through Google Analytics, including pages visited, time spent, and referring sources.
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and provide requested services</li>
            <li>Improve our website and services through analytics and user feedback</li>
            <li>Send you communications about our services</li>
            <li>Comply with legal obligations</li>
          </ul>
          <p>
              If you sign up for new articles by email, we use your email address to send those emails. It is
              kept in HubSpot with any other enquiry you have sent us. You can unsubscribe at any time.
          </p>

          <h2>3. Data Sharing</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties. We may share information with
            service providers who assist us in operating our website and conducting our business: our hosting and
            database providers, Vercel and Neon; our analytics service, Google Analytics; the AI service for the
            business value snapshot, OpenAI; and our customer records system, HubSpot.
          </p>

          <h2>4. Business value snapshot</h2>
          <p>
            When you use our business value snapshot at value.tidalpointpartners.com, your answers are used to prepare
            your snapshot on the page. Nothing is saved or sent to Tidal Point Partners unless you choose to share it.
            Like the rest of our website, this page uses Google Analytics to count visits and which steps people reach.
            Your answers are never sent to it.
          </p>
          <p>
            <strong>AI service.</strong> Some questions are chosen with the help of an AI service, OpenAI. It sees your
            answers and your own words with any figures removed, but never your revenue or earnings figures. It does
            not use them to train AI models, and may keep them for up to 30 days to check for misuse.
          </p>
          <p>
            <strong>If you share your snapshot,</strong> we keep the snapshot, your answers and your contact details so
            Jeff Lortz can contact you about an Exit Readiness Review. Your contact details and a summary go into our customer
            records system, HubSpot. We keep shared snapshots for 2 years after our last contact with you, unless you
            ask us to delete them sooner.
          </p>
          <p>
            To protect the service from misuse, we count how often it is used from each connection. We store only a
            scrambled code, never your address, and clear the counts within two days.
          </p>

          <h2>5. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your information against
            unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the
            internet is completely secure.
          </p>

          <h2>6. Your Rights</h2>
          <p>
            You have the right to access, update, or delete your personal information at any time by contacting us.
            You can also opt out of analytics tracking through your browser settings.
          </p>

          <h2>7. Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time to reflect changes in our practices or for other
            operational, legal, or regulatory reasons. We will notify you of any material changes by updating the date
            at the bottom of this page.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            If you have questions about this privacy policy or our privacy practices, please contact us at{' '}
            <a href="mailto:info@tidalpointpartners.com">info@tidalpointpartners.com</a>
          </p>

          <p className="border-t border-line pt-5 text-small text-muted">Last updated: December 22, 2026</p>
        </Prose>
      </Section>
    </SiteShell>
  )
}
