'use client'

import { useEffect, useState } from 'react'

import { attributionFields, type Attribution, type LeadPayload } from '@/lib/leads'

const firstTouchKey = 'tpp_first_touch'

/** First-visit attribution (UTM tags, ad click id, landing page, referrer), kept for the session. */
function readAttribution(): Attribution {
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

function hubspotCookie() {
  return document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/)?.[1]
}

export type SubmitState =
  | { status: 'idle' | 'sending' | 'sent' | 'not_configured' }
  | { status: 'error'; message: string }

/**
 * Sends a form to /api/lead and reports how it went. The GA conversion event
 * fires only after HubSpot has accepted the submission.
 */
export function useLeadSubmit(
  conversion: { event: string; journey: string; formName: string },
  /** Building-blocks preview: never send anything. */
  demo = false,
) {
  const [state, setState] = useState<SubmitState>({ status: 'idle' })
  const [attribution, setAttribution] = useState<Attribution>({})

  useEffect(() => {
    // Read once on load, so the first page visited is the one recorded.
    const captured = readAttribution()
    queueMicrotask(() => setAttribution(captured))
  }, [])

  async function submit(payload: Omit<LeadPayload, 'attribution' | 'pageUri' | 'pageName' | 'hutk'>) {
    if (demo) {
      setState({ status: 'not_configured' })
      return
    }
    setState({ status: 'sending' })
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          attribution,
          pageUri: window.location.href,
          pageName: document.title,
          hutk: hubspotCookie(),
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (response.ok) {
        setState({ status: 'sent' })
        if (typeof window.gtag === 'function') {
          const parameters = {
            journey: conversion.journey,
            form_name: conversion.formName,
            page_path: window.location.pathname,
          }
          window.gtag('event', conversion.event, parameters)
          window.gtag('event', 'generate_lead', parameters)
        }
        return
      }
      if (result.error === 'not_configured') {
        setState({ status: 'not_configured' })
        return
      }
      setState({
        status: 'error',
        message:
          response.status === 400 && typeof result.error === 'string'
            ? result.error
            : 'Sorry, your message didn’t go through. Please try again, or call us at (774) 203-4525.',
      })
    } catch {
      setState({
        status: 'error',
        message: 'Sorry, your message didn’t go through. Please try again, or call us at (774) 203-4525.',
      })
    }
  }

  return { state, submit }
}
