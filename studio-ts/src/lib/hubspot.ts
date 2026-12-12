import {
  attributionFields,
  contactTimingOptions,
  dependenceOptions,
  inquiryTypes,
  revenueOptions,
  snapshotTimingOptions,
  type LeadPayload,
} from './leads'

export const HUBSPOT_PORTAL_ID = '46259123'

/** The HubSpot forms the website sends to (“TPP Website: …” in HubSpot). Not secret. */
const defaultFormIds = {
  talk: '07370bd6-8871-4297-958a-65562a5c068c', // TPP Website: Talk to us
  snapshot: '02e80257-0c68-4f60-9006-3a96a46de9ab', // TPP Website: Value snapshot request
  newsletter: 'c4988a8e-4f0a-44a4-8115-ca7e17481cc2', // TPP Website: Insights by email
}

const formIdOverrides = {
  talk: 'HUBSPOT_TALK_FORM_ID',
  snapshot: 'HUBSPOT_SNAPSHOT_FORM_ID',
  newsletter: 'HUBSPOT_NEWSLETTER_FORM_ID',
} as const

/** Vercel settings HUBSPOT_TALK_FORM_ID, HUBSPOT_SNAPSHOT_FORM_ID and HUBSPOT_NEWSLETTER_FORM_ID can point a form elsewhere. */
export function hubspotFormId(form: LeadPayload['form']) {
  const id = process.env[formIdOverrides[form]] || defaultFormIds[form]
  return /^[0-9a-f-]{36}$/i.test(id) ? id : null
}

const clean = (value: unknown, max = 200) =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : ''

/** Like clean(), but keeps line breaks (for the message box). */
const cleanText = (value: unknown, max: number) =>
  typeof value === 'string'
    ? value
        .replace(/\r\n?/g, '\n')
        .split('\n')
        .map((line) => line.replace(/[ \t\f\v]+/g, ' ').trim())
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
        .slice(0, max)
    : ''

const oneOf = (value: unknown, options: readonly string[]) => {
  const text = clean(value)
  return options.includes(text) ? text : ''
}

export type LeadCheck =
  | { ok: true; fields: Array<{ name: string; value: string }> }
  | { ok: false; error: string }

/** Validate a submission and turn it into HubSpot contact fields. */
export function leadFields(input: LeadPayload): LeadCheck {
  const name = clean(input.name, 120)
  const email = clean(input.email, 254)
  if (!name && input.form !== 'newsletter') return { ok: false, error: 'Please enter your name.' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' }
  }

  const [firstname, ...rest] = name.split(' ')
  const fields: Record<string, string> = {
    firstname,
    lastname: rest.join(' '),
    email,
    phone: clean(input.phone, 40),
  }

  if (input.form === 'talk') {
    fields.company = clean(input.company, 120)
    fields.city = clean(input.town, 80)
    fields.tpp_revenue_range = oneOf(input.revenue, revenueOptions)
    fields.tpp_sale_timing = oneOf(input.timing, contactTimingOptions)
    fields.message = cleanText(input.message, 2000)
    fields.tpp_inquiry_type = input.interest === 'build' ? inquiryTypes.build : inquiryTypes.sell
  } else if (input.form === 'newsletter') {
    // Email only. The inquiry type is left alone so a seller who later
    // subscribes keeps “Selling” or “Value snapshot request”.
  } else {
    fields.tpp_sale_timing = oneOf(input.timing, snapshotTimingOptions)
    fields.tpp_owner_earnings = input.earningsUnsure ? 'Not sure' : clean(input.earnings, 40)
    fields.tpp_owner_dependence = oneOf(input.dependence, dependenceOptions)
    fields.tpp_inquiry_type = inquiryTypes.snapshot
  }

  const attribution = attributionFields
    .map((key) => [key, clean(input.attribution?.[key], 300)] as const)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n')
  if (attribution) fields.tpp_website_attribution = attribution

  return {
    ok: true,
    fields: Object.entries(fields)
      .filter(([, value]) => value)
      .map(([name, value]) => ({ name, value })),
  }
}

/** Send a checked submission to HubSpot’s form submission API. */
export async function submitToHubSpot(
  formId: string,
  fields: Array<{ name: string; value: string }>,
  context: { pageUri?: string; pageName?: string; hutk?: string; ipAddress?: string },
) {
  const pageUri = clean(context.pageUri, 500)
  const response = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${formId}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        submittedAt: Date.now(),
        fields,
        context: {
          ...(pageUri.startsWith('https://') ? { pageUri } : {}),
          ...(context.pageName ? { pageName: clean(context.pageName, 200) } : {}),
          ...(context.hutk && /^[0-9a-f]{32}$/i.test(context.hutk) ? { hutk: context.hutk } : {}),
          ...(context.ipAddress ? { ipAddress: context.ipAddress } : {}),
        },
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    },
  )
  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(`HubSpot returned ${response.status}: ${detail.slice(0, 500)}`)
  }
}
