import Image from 'next/image'
import clsx from 'clsx'

/**
 * Real Business Value Snapshot output for a fictional HVAC owner, captured from
 * the live snapshot (issue #19, Jeff, December 26): $420K owner earnings ×
 * 2.29–2.96 = $960K–$1.25M, selling in 2 to 3 years. Always labeled
 * “Fictional example”. The phone and desktop images carry the label in the
 * picture; the value panel gets a caption.
 *
 * - `phone`: the phone layout in a device frame, legible in a narrow column
 *   (Value snapshot page opening).
 * - `desktop`: the full desktop layout with what a buyer would notice; needs a
 *   wide column (Value snapshot page, “What’s in your snapshot”).
 * - `panel`: the value panel on its own, for dark bands (home page).
 */
const alt =
  'Example Business Value Snapshot for a fictional HVAC company: a starting range of $960,000 to $1,250,000, with a strength and a concern a buyer would notice.'

const images = {
  phone: { src: '/images/snapshot/snapshot-preview-phone.png', width: 1100, height: 1500 },
  desktop: { src: '/images/snapshot/snapshot-preview-desktop.png', width: 2400, height: 1460 },
  panel: { src: '/images/snapshot/snapshot-value-panel.png', width: 1700, height: 1000 },
}

export function SnapshotPreview({
  variant,
  dark = false,
  priority = false,
  sizes,
  className,
}: {
  variant: keyof typeof images
  dark?: boolean
  priority?: boolean
  sizes?: string
  className?: string
}) {
  const image = images[variant]
  return (
    <figure className={clsx('flex flex-col gap-3', className)}>
      {variant === 'panel' && (
        <figcaption className={clsx('text-caption font-semibold', dark ? 'text-on-dark' : 'text-muted')}>
          Fictional example · HVAC service
        </figcaption>
      )}
      <Image
        src={image.src}
        alt={variant === 'panel' ? 'Example Business Value Snapshot for a fictional HVAC company: a starting range of $960,000 to $1,250,000.' : alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes={sizes ?? (variant === 'desktop' ? '(min-width: 1200px) 1136px, 100vw' : '(min-width: 1024px) 480px, 100vw')}
        className={clsx('h-auto w-full', variant === 'panel' && 'rounded-card shadow-card')}
      />
    </figure>
  )
}
