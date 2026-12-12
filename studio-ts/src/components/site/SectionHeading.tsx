import clsx from 'clsx'

/** Small label above a heading. Cranberry on light, cranberry light on dark. */
export function Eyebrow({
  dark = false,
  className,
  children,
}: {
  dark?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <p
      className={clsx(
        'text-small font-semibold',
        dark ? 'text-cranberry-light' : 'text-cranberry',
        className,
      )}
    >
      {children}
    </p>
  )
}

/**
 * Section heading with an optional label above and lead line below.
 * `action` sits to the right on wide screens (e.g. “All insights →”).
 */
export function SectionHeading({
  as: Heading = 'h2',
  id,
  eyebrow,
  title,
  lead,
  dark = false,
  size = 'default',
  action,
  className,
}: {
  as?: 'h1' | 'h2' | 'h3'
  id?: string
  eyebrow?: React.ReactNode
  title: React.ReactNode
  lead?: React.ReactNode
  dark?: boolean
  /** `small` (36px) for secondary sections such as the insights strip. */
  size?: 'default' | 'small'
  action?: React.ReactNode
  className?: string
}) {
  const text = (
    <div className="flex max-w-[47.5rem] flex-col gap-3">
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <Heading
        id={id}
        className={clsx('font-heading font-bold text-balance', size === 'small' ? 'text-h2-sm' : 'text-h2')}
      >
        {title}
      </Heading>
      {lead && (
        <p className={clsx('text-lead', dark ? 'text-on-dark' : 'text-body')}>{lead}</p>
      )}
    </div>
  )

  if (!action) return <div className={className}>{text}</div>

  return (
    <div
      className={clsx(
        'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8',
        className,
      )}
    >
      {text}
      <div className="shrink-0">{action}</div>
    </div>
  )
}
