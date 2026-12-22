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
  className,
}: {
  number: number
  id: string
  title: React.ReactNode
  dark?: boolean
  className?: string
}) {
  return (
    <div className={clsx('flex items-baseline gap-5', className)}>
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
        <p className={clsx('text-sm font-semibold tracking-wide', dark ? 'text-on-dark' : 'text-muted')}>Lever {number}</p>
        <h2 id={id} className="font-heading text-h2 font-bold text-balance">
          {title}
        </h2>
      </div>
    </div>
  )
}
