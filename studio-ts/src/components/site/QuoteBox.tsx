import clsx from 'clsx'

/** A short client quote with attribution, on a cedar panel. */
export function QuoteBox({
  quote,
  attribution,
  className,
}: {
  quote: React.ReactNode
  attribution: React.ReactNode
  className?: string
}) {
  return (
    <figure className={clsx('flex flex-col gap-2.5 rounded-[10px] bg-cedar px-7 py-8 sm:px-9', className)}>
      <blockquote className="font-heading text-[1.375rem] leading-snug font-semibold text-ink sm:text-2xl">
        {quote}
      </blockquote>
      <figcaption className="text-small text-muted">{attribution}</figcaption>
    </figure>
  )
}
