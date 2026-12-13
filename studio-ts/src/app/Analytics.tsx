'use client'

import { useEffect } from 'react'
import Script from 'next/script'

import { readAttribution } from '@/lib/attribution'

const GA_MEASUREMENT_ID = 'G-D29KDZN4XQ'

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

function pageContext() {
  return {
    page_path: window.location.pathname,
    page_location: window.location.href,
  }
}

function useContactIntentTracking() {
  useEffect(() => {
    if (window.location.hostname !== 'tidalpointpartners.com' && window.location.hostname !== 'www.tidalpointpartners.com') return
    function onClick(event: MouseEvent) {
      let target = event.target
      if (!(target instanceof Element) || typeof window.gtag !== 'function') {
        return
      }

      let mailtoLink = target.closest('a[href^="mailto:"]')
      if (mailtoLink) {
        const parameters = {
          ...pageContext(),
          method: 'email_link',
        }
        window.gtag('event', 'email_click', parameters)
        return
      }

      let phoneLink = target.closest('a[href^="tel:"]')
      if (phoneLink) {
        const parameters = {
          ...pageContext(),
          method: 'phone_link',
        }
        window.gtag('event', 'phone_click', parameters)
        return
      }

      let contactLink = target.closest('a[href^="/contact"]')
      if (contactLink) {
        window.gtag('event', 'contact_cta_click', {
          ...pageContext(),
          link_text: contactLink.textContent?.trim(),
          link_url: contactLink.getAttribute('href'),
        })
      }
    }


    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
    }
  }, [])
}

export function Analytics() {
  useContactIntentTracking()
  // Record where this visit started, whichever page it lands on.
  useEffect(() => {
    readAttribution()
  }, [])

  return (
    <Script id="ga4-init" strategy="afterInteractive">
        {`
          if (location.hostname === 'tidalpointpartners.com' || location.hostname === 'www.tidalpointpartners.com') {
          var script = document.createElement('script');
          script.async = true;
          script.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
          document.head.appendChild(script);
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
          }
        `}
    </Script>
  )
}
