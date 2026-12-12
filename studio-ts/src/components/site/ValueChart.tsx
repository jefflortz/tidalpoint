import clsx from 'clsx'

/**
 * Illustration of how the three levers lift a sale price (a waterfall).
 * Deliberately has no numbers or axis values: it is not a forecast.
 */
const bars = [
  { label: 'Value as it stands', bottom: 0, height: 50, color: 'bg-chart-base' },
  { label: 'Remove discounts', bottom: 50, height: 12, color: 'bg-salt-marsh' },
  { label: 'Sell the upside', bottom: 62, height: 14, color: 'bg-salt-marsh' },
  { label: 'Competing offers', bottom: 76, height: 9, color: 'bg-cranberry' },
  { label: 'Your sale price', bottom: 0, height: 85, color: 'bg-ink' },
]

export function ValueChart({
  note = 'Illustration only. Every business and market is different, and no price is guaranteed.',
  className,
}: {
  note?: string
  className?: string
}) {
  return (
    <figure className={clsx('flex flex-col gap-3.5', className)}>
      <div
        role="img"
        aria-label="Illustration: starting from the value as it stands, removing discounts, selling the upside and competing offers each add to the price, ending at a higher sale price."
        className="flex h-56 items-end gap-2.5 border-b-2 border-ink px-1 sm:h-72 sm:gap-3.5 sm:px-2"
      >
        {bars.map((bar) => (
          <div key={bar.label} className="relative h-full flex-1">
            <div
              className={clsx('absolute inset-x-0 rounded-t', bar.color)}
              style={{ bottom: `${bar.bottom}%`, height: `${bar.height}%` }}
            />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="flex gap-2.5 px-1 text-center text-[0.75rem] leading-tight font-semibold sm:gap-3.5 sm:px-2 sm:text-caption">
        {bars.map((bar) => (
          <p key={bar.label} className="flex-1 hyphens-auto">
            {bar.label}
          </p>
        ))}
      </div>
      <figcaption className="text-caption text-muted">{note}</figcaption>
    </figure>
  )
}
