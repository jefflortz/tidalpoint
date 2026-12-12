'use client'

import { useEffect, useState } from 'react'

import { readAttribution } from '@/lib/attribution'
import type { Attribution, LeadPayload } from '@/lib/leads'

function hubspotCookie() {
  return document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/)?.[1]
}

export type SubmitState =
  | { status: 'idle' | 'sending' | 'sent' }
  | { status: 'not_configured'; live?: boolean }
  | { status: 'error'; message: string }

/**
 * Sends a form to /api/lead and reports how it went. The GA conversion event
 * fires only after HubSpot has accepted the submission.
 */
export function useLeadSubmit(
  conversion: {
    event: string
    journey: string
    formName: string
    /** Also send GA's generate_lead event (default). Off for the newsletter sign-up. */
    lead?: boolean
  },
  /** Building-blocks preview: never send anything. */
  demo = false,
) {
  const [state, setState] = useState<SubmitState>({ status: 'idle' })
  const [attribution, setAttribution] = useState<Attribution>({})

  useEffect(() => {
    // Recorded on the first page of the visit (see Analytics); read it back here.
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
        if (!result.trapped && typeof window.gtag === 'function') {
          const parameters = {
            journey: conversion.journey,
            form_name: conversion.formName,
            page_path: window.location.pathname,
          }
          window.gtag('event', conversion.event, parameters)
          if (conversion.lead !== false) window.gtag('event', 'generate_lead', parameters)
        }
        return
      }
      if (result.error === 'not_configured') {
        setState({ status: 'not_configured', live: result.live === true })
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
