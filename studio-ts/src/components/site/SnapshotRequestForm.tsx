'use client'

import { useId, useState } from 'react'
import clsx from 'clsx'

import { dependenceOptions, snapshotTimingOptions } from '@/lib/leads'
import { Field, FormStatus, Honeypot, SentMessage, SubmitButton, fieldClass } from './FormParts'
import { useLeadSubmit } from './useLeadSubmit'

const value = (data: FormData, name: string) => String(data.get(name) ?? '')

/** One question answered by choosing a rounded option (a real radio button underneath). */
function ChoiceGroup({
  name,
  question,
  options,
}: {
  name: string
  question: string
  options: readonly string[]
}) {
  const id = useId()
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 font-semibold text-ink">{question}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option, index) => (
          <div key={option}>
            <input
              id={`${id}-${index}`}
              type="radio"
              name={name}
              value={option}
              className="peer sr-only"
            />
            <label
              htmlFor={`${id}-${index}`}
              className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-muted/70 bg-white px-4 py-2 text-small text-ink transition-colors peer-checked:border-salt-marsh peer-checked:bg-salt-marsh peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-salt-marsh hover:border-salt-marsh"
            >
              {option}
            </label>
          </div>
        ))}
      </div>
    </fieldset>
  )
}

function StepCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 rounded-[10px] bg-white p-6">
      <p className="font-heading text-small font-bold text-cranberry">{label}</p>
      {children}
    </div>
  )
}

/**
 * The free value snapshot request (mockup: Snapshot, “Three short steps”).
 * Jeff answers each request personally; it is sent to HubSpot through /api/lead.
 */
export function SnapshotRequestForm({
  replyTime,
  demo = false,
  className,
}: {
  /** Building-blocks preview only: shows the form without sending anything. */
  demo?: boolean
  /** How soon Jeff replies, e.g. a Placeholder until Jeff confirms it. */
  replyTime: React.ReactNode
  className?: string
}) {
  const id = useId()
  const f = (name: string) => `${id}-${name}`
  const [unsure, setUnsure] = useState(false)
  const { state, submit } = useLeadSubmit({
    event: 'valuation_inquiry_submit',
    journey: 'valuation',
    formName: 'value_snapshot_request',
  }, demo)

  if (state.status === 'sent') {
    return (
      <div className={clsx('rounded-[10px] bg-cedar p-6 sm:p-9', className)}>
        <SentMessage title="Thank you. Your snapshot request is with Jeff.">
          <p>He’ll send your value range and your biggest levers within {replyTime}. If something is missing, he’ll ask.</p>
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
          form: 'snapshot',
          website: value(data, 'website'),
          timing: value(data, 'timing'),
          earnings: value(data, 'earnings'),
          earningsUnsure: unsure,
          dependence: value(data, 'dependence'),
          name: value(data, 'name'),
          email: value(data, 'email'),
          phone: value(data, 'phone'),
        })
      }}
      className={clsx('relative flex flex-col gap-6 rounded-[10px] bg-cedar p-5 sm:p-8', className)}
    >
      <Honeypot />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <StepCard label="Step 1 · Your direction">
          <ChoiceGroup name="timing" question="When might you sell?" options={snapshotTimingOptions} />
        </StepCard>
        <StepCard label="Step 2 · Your business">
          <div className="flex flex-col gap-3">
            <Field id={f('earnings')} label="Annual owner earnings">
              <input
                id={f('earnings')}
                name="earnings"
                type="text"
                inputMode="decimal"
                placeholder="e.g. $400,000"
                aria-describedby={f('earnings-note')}
                disabled={unsure}
                className={clsx(fieldClass, 'disabled:bg-cedar disabled:text-muted')}
              />
            </Field>
            <p id={f('earnings-note')} className="text-caption text-muted">
              Also called SDE: yearly profit plus the owner’s pay and benefits. A rough figure is fine.
            </p>
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-small text-ink">
              <input
                type="checkbox"
                checked={unsure}
                onChange={(event) => setUnsure(event.target.checked)}
                className="size-5 accent-salt-marsh"
              />
              I’m not sure
            </label>
          </div>
        </StepCard>
        <StepCard label="Step 3 · How it runs">
          <ChoiceGroup
            name="dependence"
            question="How much does the business depend on you?"
            options={dependenceOptions}
          />
        </StepCard>
      </div>

      <fieldset className="flex flex-col gap-4 rounded-[10px] bg-white p-6">
        <legend className="float-left mb-4 w-full font-semibold text-ink">
          Where should Jeff send your snapshot?
        </legend>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Field id={f('name')} label="Name">
            <input id={f('name')} name="name" type="text" autoComplete="name" required className={fieldClass} />
          </Field>
          <Field id={f('email')} label="Email">
            <input id={f('email')} name="email" type="email" autoComplete="email" required className={fieldClass} />
          </Field>
          <Field id={f('phone')} label="Phone" optional>
            <input id={f('phone')} name="phone" type="tel" autoComplete="tel" className={fieldClass} />
          </Field>
        </div>
        <p className="text-sm text-muted">
          Name and email are required. Your answers are kept confidential. See our{' '}
          <a href="/privacy" className="text-salt-marsh underline underline-offset-4 hover:text-ink">
            privacy policy
          </a>
          .
        </p>
        <SubmitButton sending={state.status === 'sending'}>Send my snapshot request</SubmitButton>
        <FormStatus state={state} />
      </fieldset>
    </form>
  )
}
