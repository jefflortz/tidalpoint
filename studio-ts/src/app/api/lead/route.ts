import { NextResponse } from 'next/server'

import { hubspotFormId, leadFields, submitToHubSpot } from '@/lib/hubspot'
import type { LeadPayload } from '@/lib/leads'

export const dynamic = 'force-dynamic'

/** HubSpot’s context.ipAddress: only plain IPv4 addresses are sent. */
const ipv4 = (value?: string) =>
  value && /^(\d{1,3}\.){3}\d{1,3}$/.test(value) ? value : undefined

export async function POST(request: Request) {
  let input: LeadPayload
  try {
    input = await request.json()
  } catch {
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 400 })
  }
  if (!['talk', 'snapshot', 'newsletter'].includes(input?.form)) {
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 400 })
  }

  // Spam trap filled in: answer as if it worked, send nothing. The browser
  // sees `trapped` and skips the analytics conversion.
  if (input.website) {
    console.warn('Lead form spam trap triggered', { form: input.form })
    return NextResponse.json({ ok: true, trapped: true })
  }

  const checked = leadFields(input)
  if (!checked.ok) return NextResponse.json({ error: checked.error }, { status: 400 })

  const formId = hubspotFormId(input.form)
  if (!formId) {
    const live = process.env.VERCEL_ENV === 'production'
    if (live) {
      console.error(`Lead form "${input.form}" has no HubSpot form id set; the submission was not saved.`)
    }
    return NextResponse.json({ error: 'not_configured', live }, { status: 503 })
  }

  try {
    await submitToHubSpot(formId, checked.fields, {
      pageUri: input.pageUri,
      pageName: input.pageName,
      hutk: input.hutk,
      ipAddress: ipv4(request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()),
    })
  } catch (error) {
    console.error('Lead submission failed', error)
    return NextResponse.json({ error: 'send_failed' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
