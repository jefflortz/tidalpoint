import { NextResponse } from 'next/server'

import { hubspotFormId, leadFields, submitToHubSpot } from '@/lib/hubspot'
import type { LeadPayload } from '@/lib/leads'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  let input: LeadPayload
  try {
    input = await request.json()
  } catch {
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 400 })
  }
  if (input?.form !== 'talk' && input?.form !== 'snapshot') {
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 400 })
  }

  // Spam trap filled in: answer as if it worked, send nothing.
  if (input.website) return NextResponse.json({ ok: true })

  const checked = leadFields(input)
  if (!checked.ok) return NextResponse.json({ error: checked.error }, { status: 400 })

  const formId = hubspotFormId(input.form)
  if (!formId) {
    return NextResponse.json({ error: 'not_configured' }, { status: 503 })
  }

  try {
    await submitToHubSpot(formId, checked.fields, {
      pageUri: input.pageUri,
      pageName: input.pageName,
      hutk: input.hutk,
      ipAddress: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim(),
    })
  } catch (error) {
    console.error('Lead submission failed', error)
    return NextResponse.json({ error: 'send_failed' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
