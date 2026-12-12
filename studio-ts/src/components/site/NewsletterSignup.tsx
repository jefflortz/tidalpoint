'use client'

import { useId } from 'react'

import { Field, FormStatus, Honeypot, SubmitButton, fieldClass } from './FormParts'
import { useLeadSubmit } from './useLeadSubmit'

/**
 * “New articles by email” (mockup: Insights). Sends the address to the
 * HubSpot form “TPP Website: Insights by email” through /api/lead.
 */
export function NewsletterSignup({ demo = false }: { demo?: boolean }) {
  const id = useId()
  const headingId = `${id}-heading`
  const { state, submit } = useLeadSubmit(
    { event: 'newsletter_signup', journey: 'insights', formName: 'insights_by_email', lead: false },
    demo,
  )

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
      <div className="flex flex-col gap-2 lg:flex-[1_1_30rem]">
        <h2 id={headingId} className="font-heading text-3xl font-bold">
          New articles by email
        </h2>
        <p className="text-body">About one a month. No sales pitches.</p>
      </div>
      {state.status === 'sent' ? (
        <p role="status" className="font-semibold text-salt-marsh lg:flex-[1_1_26rem]">
          Thank you. You’re signed up.
        </p>
      ) : (
        <form
          aria-labelledby={headingId}
          className="relative flex flex-col gap-3 lg:flex-[1_1_26rem]"
          onSubmit={(event) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            submit({
              form: 'newsletter',
              website: String(data.get('tpp_hp') ?? ''),
              email: String(data.get('email') ?? ''),
            })
          }}
        >
          <Honeypot />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <Field id={`${id}-email`} label="Email">
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                  className={fieldClass}
                />
              </Field>
            </div>
            <SubmitButton sending={state.status === 'sending'}>Subscribe</SubmitButton>
          </div>
          <FormStatus state={state} />
        </form>
      )}
    </div>
  )
}
