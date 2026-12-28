'use client'

import { useId, useRef, useState } from 'react'
import clsx from 'clsx'

import type { BuyerLever } from './LeverTable'

/**
 * The six levers as a list beside one panel (Planning ahead, Jeff,
 * December 28). Choosing a lever shows what a buyer worries about and what we
 * work on. Built as accessible tabs: arrow keys move between levers.
 */
export function LeverExplorer({ levers }: { levers: BuyerLever[] }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const base = useId()
  const current = levers[active]

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = levers.length - 1
    const next =
      event.key === 'ArrowDown' || event.key === 'ArrowRight'
        ? index === last ? 0 : index + 1
        : event.key === 'ArrowUp' || event.key === 'ArrowLeft'
          ? index === 0 ? last : index - 1
          : event.key === 'Home' ? 0 : event.key === 'End' ? last : null
    if (next === null) return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[22rem_1fr] lg:gap-12">
      <div role="tablist" aria-orientation="vertical" aria-label="Levers" className="flex flex-col border-t-2 border-ink">
        {levers.map((lever, index) => {
          const selected = index === active
          return (
            <button
              key={lever.title}
              ref={(el) => { tabs.current[index] = el }}
              id={`${base}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${base}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={clsx(
                'group flex items-center justify-between gap-4 border-b border-line py-4 text-left font-heading text-[1.1875rem] font-bold transition-colors duration-200',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salt-marsh',
                selected ? 'text-ink' : 'text-muted hover:text-ink',
              )}
            >
              <span className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className={clsx('h-6 w-[3px] rounded-full transition-colors duration-200', selected ? 'bg-cranberry' : 'bg-transparent group-hover:bg-line')}
                />
                {lever.title}
              </span>
              <span aria-hidden="true" className={clsx('text-salt-marsh transition-opacity duration-200', selected ? 'opacity-100' : 'opacity-0')}>
                →
              </span>
            </button>
          )
        })}
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${active}`}
        tabIndex={0}
        className="rounded-card bg-white p-7 shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-salt-marsh sm:p-10"
      >
        <div key={active} className="lever-panel-in flex flex-col gap-8">
          <h3 className="font-heading text-h3 font-bold">{current.title}</h3>
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-cranberry">A buyer’s worry</p>
            <p className="font-heading text-[1.5rem] leading-snug font-semibold text-ink sm:text-[1.75rem]">“{current.worry}”</p>
          </div>
          <div className="flex flex-col gap-2 border-t border-line pt-6">
            <p className="text-sm font-semibold text-muted">What we work on</p>
            <p className="text-lg text-body">{current.work}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
