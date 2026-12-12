import clsx from 'clsx'

const ratios = {
  even: 'lg:grid-cols-2',
  'wide-first': 'lg:grid-cols-[1.25fr_1fr]',
  'wide-second': 'lg:grid-cols-[1fr_1.25fr]',
}

/**
 * Two columns side by side on wide screens, stacked on phones (first on top).
 */
export function TwoColumnSplit({
  first,
  second,
  ratio = 'even',
  align = 'center',
  className,
}: {
  first: React.ReactNode
  second: React.ReactNode
  ratio?: keyof typeof ratios
  align?: 'center' | 'start'
  className?: string
}) {
  return (
    <div
      className={clsx(
        'grid grid-cols-1 gap-12 lg:gap-16',
        ratios[ratio],
        align === 'center' ? 'lg:items-center' : 'lg:items-start',
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-5">{first}</div>
      <div className="flex min-w-0 flex-col gap-5">{second}</div>
    </div>
  )
}
