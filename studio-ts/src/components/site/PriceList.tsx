import clsx from 'clsx'

export type PriceItem = { label: React.ReactNode; price: React.ReactNode; free?: boolean }

/** “How you pay”: what each stage costs, one ruled row per item. */
export function PriceList({
  title = 'How you pay',
  id,
  items,
  dark = false,
  className,
}: {
  title?: string
  id?: string
  items: PriceItem[]
  dark?: boolean
  className?: string
}) {
  return (
    <div className={clsx('flex flex-col', className)}>
      <h2 id={id} className="mb-5 font-heading text-h2-sm font-bold">
        {title}
      </h2>
      <dl className={clsx('border-b', dark ? 'border-white/25' : 'border-line')}>
        {items.map((item, index) => (
          <div
            key={index}
            className={clsx(
              'flex flex-wrap items-baseline justify-between gap-3 py-4',
              index === 0
                ? clsx('border-t-2', dark ? 'border-white' : 'border-ink')
                : clsx('border-t', dark ? 'border-white/25' : 'border-line'),
            )}
          >
            <dt className="font-semibold">{item.label}</dt>
            <dd
              className={clsx(
                'font-bold',
                item.free && (dark ? 'text-cranberry-light' : 'text-salt-marsh'),
              )}
            >
              {item.price}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
