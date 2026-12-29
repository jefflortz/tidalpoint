// Shared definitions for the website forms (build brief, phases 2 and 3).
// Used by the browser forms and by the /api/lead route that passes them to HubSpot.

export type LeadForm = 'talk' | 'snapshot' | 'newsletter'
export type Interest = 'sell' | 'build'

export const revenueOptions = [
  'Under $1M',
  '$1M–$2M',
  '$2M–$5M',
  '$5M–$10M',
  '$10M+',
  'Prefer not to say',
] as const

/** “When might you sell?” on the Talk to us form (Jeff, December 28). */
export const contactTimingOptions = [
  'Ready to sell',
  'Selling in 2 to 3 years',
  'More than 3 years out',
  'Not sure yet',
] as const

/** “When might you sell?” on the snapshot request (Jeff, December 28). */
export const snapshotTimingOptions = [
  'Ready to sell',
  'Selling in 2 to 3 years',
  'More than 3 years out',
  'Not sure yet',
] as const

export const dependenceOptions = [
  'I handle key decisions',
  'The team runs most things',
  'Not sure',
] as const

/** Values of the HubSpot “TPP Inquiry Type” property. */
export const inquiryTypes = {
  sell: 'Selling',
  build: 'Planning ahead',
  snapshot: 'Value snapshot request',
} as const

export const attributionFields = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'landing_page',
  'referrer',
  'legacy_referral',
] as const

export type Attribution = Partial<Record<(typeof attributionFields)[number], string>>

export type LeadPayload = {
  form: LeadForm
  interest?: Interest
  /** Spam trap: a hidden field people never fill in. */
  website?: string
  /** Required on every form except the newsletter sign-up. */
  name?: string
  email: string
  phone?: string
  company?: string
  town?: string
  revenue?: string
  timing?: string
  earnings?: string
  earningsUnsure?: boolean
  dependence?: string
  message?: string
  attribution?: Attribution
  pageUri?: string
  pageName?: string
  hutk?: string
}
