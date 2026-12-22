import Image from 'next/image'
import clsx from 'clsx'

export type CardTone = 'white' | 'cedar' | 'ink' | 'marsh' | 'rule'

const columnClasses = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
}

/** A row of cards that wraps to one column on phones. */
export function CardRow({
  columns = 3,
  gap = 'default',
  className,
  children,
}: {
  columns?: 2 | 3 | 4
  gap?: 'default' | 'wide'
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={clsx(
        'grid grid-cols-1',
        columnClasses[columns],
        gap === 'wide' ? 'gap-10' : 'gap-5 lg:gap-6',
        className,
      )}
    >
      {children}
    </div>
  )
}

const toneClasses: Record<CardTone, string> = {
  white: 'rounded-card bg-white p-7 text-ink shadow-[inset_0_0_0_1px_var(--color-line)] sm:p-8',
  cedar: 'rounded-card bg-cedar p-7 text-ink sm:p-8',
  ink: 'rounded-card bg-ink p-7 text-white sm:p-8',
  marsh: 'rounded-card bg-salt-marsh p-7 text-white sm:p-8',
  // A plain column with a dark rule on top (“Why owners choose Tidal Point”).
  rule: 'border-t-2 border-ink pt-5 text-ink',
}

const isDark = (tone: CardTone) => tone === 'ink' || tone === 'marsh'

/**
 * A card. Give it an eyebrow, a title, body text, an optional ruled list and
 * an optional action. Titles are h3 by default.
 */
export function Card({
  tone = 'cedar',
  eyebrow,
  title,
  titleAs: Title = 'h3',
  titleSize = 'default',
  items,
  action,
  photo,
  photoTreatment = 'wash',
  photoSize = 'small',
  className,
  children,
}: {
  tone?: CardTone
  eyebrow?: React.ReactNode
  title?: React.ReactNode
  titleAs?: 'h2' | 'h3' | 'h4' | 'p'
  titleSize?: 'default' | 'large'
  items?: React.ReactNode[]
  action?: React.ReactNode
  /** A short decorative photo across the top of the card (Idea 3). */
  photo?: string
  /** Cedar wash (default) or the photo as shot (home page, Jeff, December 2026). */
  photoTreatment?: 'wash' | 'natural'
  /** Height of the photo: small (default) or large. */
  photoSize?: 'small' | 'large'
  className?: string
  children?: React.ReactNode
}) {
  const dark = isDark(tone)
  const card = (
    <div
      className={clsx(
        'flex flex-col gap-3.5',
        toneClasses[tone],
        photo && 'flex-1',
        photo && tone !== 'rule' && 'rounded-t-none',
        className,
      )}
    >
      {eyebrow && (
        <p className={clsx('text-sm font-semibold', dark ? 'text-cranberry-light' : 'text-cranberry')}>
          {eyebrow}
        </p>
      )}
      {title && (
        <Title
          className={clsx(
            'font-heading font-bold',
            titleSize === 'large' ? 'text-card-title' : 'text-h3',
          )}
        >
          {title}
        </Title>
      )}
      {children && (
        <div className={clsx('flex flex-col gap-3', dark ? 'text-on-dark' : 'text-body')}>
          {children}
        </div>
      )}
      {items && (
        <ul className="flex flex-col">
          {items.map((item, index) => (
            <li
              key={index}
              className={clsx(
                'border-t py-3 last:pb-0',
                dark ? 'border-white/20 text-white' : 'border-line text-ink',
              )}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
      {action && <div className="mt-auto pt-2">{action}</div>}
    </div>
  )
  if (!photo) return card
  return (
    <div className={clsx('flex flex-col', tone === 'rule' ? 'gap-5' : 'overflow-hidden rounded-card')}>
      <div
        className={clsx(
          'relative shrink-0 overflow-hidden bg-photo-slot',
          photoTreatment === 'wash' && 'photo-wash',
          photoSize === 'large' ? 'h-48 sm:h-64' : 'h-32',
          tone === 'rule' && 'rounded-card',
        )}
      >
        <Image src={photo} alt="" fill sizes="(min-width: 1024px) 24rem, (min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
      {card}
    </div>
  )
}
