import clsx from 'clsx'

/**
 * Illustration of how the three levers lift a sale price (a waterfall), in the
 * “Hidden value” style Jeff chose (December 2026): the levers are dashed
 * outlines, value a buyer can’t see yet, and the sale price is the one
 * cranberry bar. Deliberately has no numbers or axis values: it is not a forecast.
 */
type Bar = { label: string; bottom: number; height: number; kind: 'base' | 'hidden' | 'price' }

const bars: Bar[] = [
  { label: 'Value as it stands', bottom: 0, height: 50, kind: 'base' },
  { label: 'Remove discounts', bottom: 50, height: 12, kind: 'hidden' },
  { label: 'Sell the upside', bottom: 62, height: 14, kind: 'hidden' },
  { label: 'Competing offers', bottom: 76, height: 9, kind: 'hidden' },
  { label: 'Your sale price', bottom: 0, height: 85, kind: 'price' },
]

const fills: Record<Bar['kind'], string> = {
  base: 'bg-chart-base',
  hidden: 'border-[2.5px] border-dashed border-salt-marsh bg-white text-salt-marsh',
  price: 'bg-cranberry',
}

export function ValueChart({
  lead = 'The outlined steps are value buyers can’t see yet. We make it solid.',
  note = 'Illustration only. Every business and market is different, and no price is guaranteed.',
  className,
}: {
  lead?: string
  note?: string
  className?: string
}) {
  return (
    <figure className={clsx('flex flex-col gap-3.5', className)}>
      <div
        role="img"
        aria-label="Illustration: from the value as it stands, three outlined steps of hidden value (removing discounts, selling the upside and competing offers) each add to the price, ending at a higher sale price."
        className="flex h-56 items-end gap-2.5 border-b-2 border-ink px-1 sm:h-72 sm:gap-3.5 sm:px-2"
      >
        {bars.map((bar, index) => {
          const top = bar.bottom + bar.height
          const next = bars[index + 1]
          return (
            <div key={bar.label} className="relative h-full flex-1">
              <div
                className={clsx('absolute inset-x-0 flex items-center justify-center rounded', fills[bar.kind])}
                style={{ bottom: `${bar.bottom}%`, height: `${bar.height}%` }}
              >
                {bar.kind === 'hidden' && (
                  <span aria-hidden="true" className="font-heading text-base leading-none font-bold sm:text-xl">
                    +
                  </span>
                )}
              </div>
              {next && (
                <div
                  aria-hidden="true"
                  className="absolute left-full w-2.5 border-t-[1.5px] border-dashed border-muted sm:w-3.5"
                  style={{ bottom: `${top}%` }}
                />
              )}
            </div>
          )
        })}
      </div>
      <div aria-hidden="true" className="flex gap-2.5 px-1 text-center text-[0.75rem] leading-tight font-semibold sm:gap-3.5 sm:px-2 sm:text-caption">
        {bars.map((bar) => (
          <p key={bar.label} className={clsx('flex-1 hyphens-auto', bar.kind === 'price' && 'text-cranberry')}>
            {bar.label}
          </p>
        ))}
      </div>
      {lead && <p className="text-small text-body">{lead}</p>}
      <figcaption className="text-caption text-muted">{note}</figcaption>
    </figure>
  )
}
