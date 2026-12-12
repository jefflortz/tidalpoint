import { attributionFields, type Attribution } from './leads'

const firstTouchKey = 'tpp_first_touch'

/**
 * First-visit attribution (UTM tags, ad click id, landing page, referrer).
 * The first call in a browser session records the current page; later calls
 * return what was recorded. Analytics calls it on every page load, so the
 * landing page is kept even if the visitor fills in a form somewhere else.
 */
export function readAttribution(): Attribution {
  try {
    const stored = sessionStorage.getItem(firstTouchKey)
    if (stored) return JSON.parse(stored)
    const params = new URLSearchParams(window.location.search)
    const captured: Attribution = {
      landing_page: window.location.href,
      referrer: document.referrer,
      legacy_referral:
        params.get('legacy_referral') || (document.referrer.includes('legacy') ? 'referral' : ''),
    }
    for (const key of attributionFields) {
      const value = params.get(key)
      if (value) captured[key] = value
    }
    sessionStorage.setItem(firstTouchKey, JSON.stringify(captured))
    return captured
  } catch {
    return {}
  }
}
