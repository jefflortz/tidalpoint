import clsx from 'clsx'

/**
 * A lever's heading on the Selling page: a large cranberry number, a small
 * “Lever 1” label and the h2 (Direction B, Jeff, December 2026). Replaces the
 * small photo beside the heading.
 */
export function LeverHeading({
  number,
  id,
  title,
  dark = false,
  label,
  headingAs: Heading = 'h2',
  layout = 'inline',
  className,
}: {
  /**
   * `inline`: the number beside the label and title (Selling page levers).
   * `stacked`: the number on its own line, with the label and title below it,
   * all flush left with the text that follows (two-column layouts on the
   * Value snapshot and About pages, Jeff, December 26).
   */
  layout?: 'inline' | 'stacked'
  number: number
  id: string
  title: React.ReactNode
  dark?: boolean
  /** Small label above the title. Defaults to “Lever 1”, “Lever 2”… */
  label?: React.ReactNode
  /** h3 when the numbered headings sit under a section h2 (Value snapshot page). */
  headingAs?: 'h2' | 'h3'
  className?: string
}) {
  return (
    <div className={clsx('flex', layout === 'stacked' ? 'flex-col gap-3' : 'items-baseline gap-5', className)}>
      <span
        aria-hidden="true"
        className={clsx(
          'font-heading text-[3.25rem] leading-[0.9] font-bold sm:text-[4rem]',
          dark ? 'text-cranberry-light' : 'text-cranberry',
        )}
      >
        {String(number).padStart(2, '0')}
      </span>
      <div className="flex flex-col gap-0.5">
        <p className={clsx('text-sm font-semibold tracking-wide', dark ? 'text-on-dark' : 'text-muted')}>{label ?? <>Lever {number}</>}</p>
        <Heading id={id} className={clsx('font-heading font-bold text-balance', Heading === 'h2' ? 'text-h2' : 'text-h2-sm')}>
          {title}
        </Heading>
      </div>
    </div>
  )
}
