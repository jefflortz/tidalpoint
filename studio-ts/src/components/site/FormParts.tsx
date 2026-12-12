import clsx from 'clsx'

import type { SubmitState } from './useLeadSubmit'

/** Field borders use muted at 70%: 3.1:1 against white (WCAG non-text contrast). */
export const fieldClass =
  'w-full rounded-md border border-muted/70 bg-white px-3.5 py-3 text-base text-ink focus:border-salt-marsh focus:outline-2 focus:outline-offset-0 focus:outline-salt-marsh'

export function Field({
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

/** Spam trap: hidden from people and screen readers; bots tend to fill it in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="tpp_hp" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )
}

export function SubmitButton({ sending, children }: { sending: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={sending}
      className="inline-flex min-h-11 items-center justify-center self-start rounded-md bg-salt-marsh px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salt-marsh disabled:cursor-wait disabled:opacity-80"
    >
      {sending ? 'Sending…' : children}
    </button>
  )
}

/** Live message under the button: errors, and the preview notice before HubSpot is connected. */
export function FormStatus({ state }: { state: SubmitState }) {
  const message =
    state.status === 'error'
      ? state.message
      : state.status === 'not_configured'
        ? state.live
          ? 'Sorry, your message didn’t go through. Please call us at (774) 203-4525.'
          : 'Preview only: this form isn’t connected to HubSpot yet, so nothing was sent.'
        : ''
  return (
    <p
      role={state.status === 'error' || state.status === 'not_configured' ? 'alert' : 'status'}
      className={clsx('text-sm', state.status === 'error' ? 'text-cranberry' : 'text-salt-marsh', !message && 'sr-only')}
    >
      {message}
    </p>
  )
}

/** Shown in place of the form once HubSpot has the submission. */
export function SentMessage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div role="status" className="flex flex-col gap-3">
      <p className="font-heading text-h3 font-bold text-ink">{title}</p>
      <div className="text-body">{children}</div>
    </div>
  )
}

export const formCard =
  'relative flex flex-col gap-[1.125rem] rounded-[10px] bg-white p-6 shadow-card sm:p-9'
