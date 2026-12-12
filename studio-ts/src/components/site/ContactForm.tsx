'use client'

import { useId, useState } from 'react'
import clsx from 'clsx'

const revenueOptions = [
  'Under $1M',
  '$1M–$2M',
  '$2M–$5M',
  '$5M–$10M',
  '$10M+',
  'Prefer not to say',
]

const timingOptions = ['Within 12 months', 'In 1–2 years', 'In 3–5 years', 'Not sure yet']

const fieldClass =
  'w-full rounded-md border border-muted/70 bg-white px-3.5 py-3 text-base text-ink focus:border-salt-marsh focus:outline-2 focus:outline-offset-0 focus:outline-salt-marsh'

function Field({
  id,
  label,
  optional = false,
  children,
}: {
  id: string
  label: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
    </div>
  )
}

/**
 * The “Talk to us” form, laid out as in the mockup.
 * Phase 1: layout only. It is connected to HubSpot in phase 2, so for now a
 * submit shows a preview notice and sends nothing.
 */
export function ContactForm({ className }: { className?: string }) {
  const id = useId()
  const [notice, setNotice] = useState(false)
  const f = (name: string) => `${id}-${name}`

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setNotice(true)
      }}
      className={clsx(
        'flex flex-col gap-[1.125rem] rounded-[10px] bg-white p-6 shadow-[0_1px_2px_rgba(31,42,46,0.06),0_16px_40px_rgba(31,42,46,0.08)] sm:p-9',
        className,
      )}
    >
      <p className="text-sm text-muted">Name and email are required. Everything else is optional.</p>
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
            <option value="" disabled>
              Select
            </option>
            {revenueOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id={f('timing')} label="When might you sell?">
        <select id={f('timing')} name="timing" defaultValue="" className={fieldClass}>
          <option value="" disabled>
            Select
          </option>
          {timingOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </Field>
      <Field id={f('message')} label="What’s on your mind?" optional>
        <textarea id={f('message')} name="message" rows={4} className={clsx(fieldClass, 'resize-y')} />
      </Field>
      <p className="text-sm text-muted">
        Please don’t include financial statements or other sensitive details here. Everything you
        share is kept confidential.
      </p>
      <button
        type="submit"
        className="inline-flex min-h-11 items-center justify-center self-start rounded-md bg-salt-marsh px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salt-marsh"
      >
        Send
      </button>
      <p role="status" className={clsx('text-sm text-salt-marsh', !notice && 'sr-only')}>
        {notice && 'Preview only: this form is not connected yet, so nothing was sent.'}
      </p>
    </form>
  )
}
