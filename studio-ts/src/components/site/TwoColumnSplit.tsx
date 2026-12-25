import clsx from 'clsx'

const ratios = {
  even: 'lg:grid-cols-2',
  'wide-first': 'lg:grid-cols-[1.25fr_1fr]',
  'wide-second': 'lg:grid-cols-[1fr_1.25fr]',
  /** A heading column beside a wide text column (About: “Why Tidal Point”). */
  'narrow-first': 'lg:grid-cols-[18rem_1fr]',
}

/**
 * Two columns side by side on wide screens, stacked on phones (first on top).
 */
export function TwoColumnSplit({
  first,
  second,
  ratio = 'even',
  align = 'center',
  variant = 'plain',
  className,
}: {
  first: React.ReactNode
  second: React.ReactNode
  ratio?: keyof typeof ratios
  align?: 'center' | 'start'
  /**
   * `divided`: a thin line between the columns on wide screens.
   * `ruled`: a heavy ink rule above each column (Direction B).
   */
  variant?: 'plain' | 'divided' | 'ruled'
  className?: string
}) {
  const col = clsx('flex min-w-0 flex-col gap-5', variant === 'ruled' && 'border-t-2 border-ink pt-6')
  return (
    <div
      className={clsx(
        'grid grid-cols-1 gap-12 lg:gap-16',
        ratios[ratio],
        align === 'center' ? 'lg:items-center' : 'lg:items-start',
        className,
      )}
    >
      <div className={col}>{first}</div>
      <div className={clsx(col, variant === 'divided' && 'border-t border-line pt-12 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16')}>{second}</div>
    </div>
  )
}
