'use client'

import { useId } from 'react'
import clsx from 'clsx'

import { contactTimingOptions, revenueOptions, type Interest } from '@/lib/leads'
import { Field, FormStatus, Honeypot, SentMessage, SubmitButton, fieldClass, formCard } from './FormParts'
import { phone } from './Button'
import { useLeadSubmit } from './useLeadSubmit'

const value = (data: FormData, name: string) => String(data.get(name) ?? '')

/**
 * The “Talk to us” form (mockup: Contact). Sends to HubSpot through /api/lead.
 * `interest` records whether the owner came from the selling or the planning-ahead path.
 */
export function ContactForm({
  interest = 'sell',
  demo = false,
  title,
  className,
}: {
  interest?: Interest
  /** A visible h2 at the top of the form card (Contact page: “Send Jeff a message”). */
  title?: string
  /** Building-blocks preview only: shows the form without sending anything. */
  demo?: boolean
  className?: string
}) {
  const id = useId()
  const f = (name: string) => `${id}-${name}`
  const { state, submit } = useLeadSubmit({
    event: interest === 'build' ? 'build_inquiry_submit' : 'sell_inquiry_submit',
    journey: interest,
    formName: 'talk_to_us',
  }, demo)

  if (state.status === 'sent') {
    return (
      <div className={clsx(formCard, className)}>
        <SentMessage title="Thank you. Your message is on its way to Jeff.">
          <p>
            He’ll reply to set a time to talk. If it’s urgent, call{' '}
            <a href={phone.href} className="font-semibold text-salt-marsh underline underline-offset-4">
              {phone.display}
            </a>
            .
          </p>
        </SentMessage>
      </div>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        submit({
          form: 'talk',
          interest,
          website: value(data, 'tpp_hp'),
          name: value(data, 'name'),
          email: value(data, 'email'),
          phone: value(data, 'phone'),
          company: value(data, 'company'),
          town: value(data, 'town'),
          revenue: value(data, 'revenue'),
          timing: value(data, 'timing'),
          message: value(data, 'message'),
        })
      }}
      className={clsx(formCard, className)}
      aria-labelledby={title ? f('title') : undefined}
    >
      {title && (
        <h2 id={f('title')} className="-mb-2 font-heading text-h3 font-bold">
          {title}
        </h2>
      )}
      <p className="text-sm text-muted">Name and email are required. Everything else is optional.</p>
      <Honeypot />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id={f('name')} label="Name">
          <input id={f('name')} name="name" type="text" autoComplete="name" required className={fieldClass} />
        </Field>
        <Field id={f('email')} label="Email">
          <input id={f('email')} name="email" type="email" autoComplete="email" required className={fieldClass} />
        </Field>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id={f('phone')} label="Phone">
          <input id={f('phone')} name="phone" type="tel" autoComplete="tel" className={fieldClass} />
        </Field>
        <Field id={f('company')} label="Company">
          <input id={f('company')} name="company" type="text" autoComplete="organization" className={fieldClass} />
        </Field>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id={f('town')} label="Town">
          <input id={f('town')} name="town" type="text" autoComplete="address-level2" className={fieldClass} />
        </Field>
        <Field id={f('revenue')} label="Approximate annual revenue">
          <select id={f('revenue')} name="revenue" defaultValue="" className={fieldClass}>
            <option value="">Select</option>
            {revenueOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id={f('timing')} label="When might you sell?">
        <select id={f('timing')} name="timing" defaultValue="" className={fieldClass}>
          <option value="">Select</option>
          {contactTimingOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </Field>
      <Field id={f('message')} label="What’s on your mind?" optional>
        <textarea id={f('message')} name="message" rows={4} maxLength={2000} className={clsx(fieldClass, 'resize-y')} />
      </Field>
      <p className="text-sm text-muted">
        Please don’t include financial statements or other sensitive details here. Everything you
        share is kept confidential. See our{' '}
        <a href="/privacy" className="text-salt-marsh underline underline-offset-4 hover:text-ink">
          privacy policy
        </a>
        .
      </p>
      <SubmitButton sending={state.status === 'sending'}>Send</SubmitButton>
      <FormStatus state={state} />
    </form>
  )
}
