import Image from 'next/image'
import clsx from 'clsx'

const ratios = {
  // Home page photo band in the mockups.
  wide: 'aspect-[4/3] sm:aspect-[21/9] lg:aspect-[21/8]',
  landscape: 'aspect-[4/3]',
  // Article and featured-article photos (16:10), region cards (16:9), article banner.
  article: 'aspect-[16/10]',
  video: 'aspect-video',
  banner: 'aspect-[16/10] sm:aspect-[2/1]',
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
}

/**
 * A photo with fixed proportions. Until licensed images arrive, leave out
 * `src` and give a `placeholder` description: a neutral block of the same size
 * and shape is shown instead.
 */
export function PhotoBlock({
  src,
  alt = '',
  placeholder,
  ratio = 'landscape',
  sizes = '(min-width: 1264px) 1200px, 100vw',
  caption,
  priority = false,
  treatment = 'wash',
  position,
  className,
}: {
  src?: string
  /** Required with `src`. Describe the photo; empty only if purely decorative. */
  alt?: string
  /** What photo goes here, shown in the placeholder block. */
  placeholder?: string
  ratio?: keyof typeof ratios
  sizes?: string
  caption?: React.ReactNode
  priority?: boolean
  /** Cedar wash (default) for site photos; `natural` for region photos. */
  treatment?: 'wash' | 'natural'
  /** Which part of the photo stays in view when it's cropped, e.g. 'center 60%'. */
  position?: string
  className?: string
}) {
  return (
    <figure className={clsx('flex flex-col gap-3', className)}>
      <div
        className={clsx(
          'relative w-full overflow-hidden rounded-card',
          ratios[ratio],
          src && treatment === 'wash' && 'photo-wash',
        )}
      >
        {src ? (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={position ? { objectPosition: position } : undefined} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-photo-slot p-4 text-center text-small text-body">
            <p>
              <span className="font-semibold">Photo placeholder</span>
              {placeholder && <>: {placeholder}</>}
            </p>
          </div>
        )}
      </div>
      {caption && <figcaption className="text-caption text-muted">{caption}</figcaption>}
    </figure>
  )
}

/**
 * A small square photo beside a point or heading (Idea 2). Decorative, so it
 * has no alt text: the words next to it carry the meaning.
 */
export function PhotoThumb({ src, className }: { src: string; className?: string }) {
  return (
    <div
      className={clsx(
        'photo-wash relative size-20 shrink-0 overflow-hidden rounded-card bg-photo-slot sm:size-28',
        className,
      )}
    >
      <Image src={src} alt="" fill sizes="7rem" className="object-cover" />
    </div>
  )
}

/**
 * A faint photo behind a dark band (Idea 5): texture, not a picture. Kept at
 * about 15% strength so text on it still meets WCAG AA. The band must be
 * `relative isolate` and its content `relative`.
 */
export function PhotoBackdrop({ src, priority = false }: { src: string; priority?: boolean }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes="100vw"
      priority={priority}
      className="pointer-events-none object-cover opacity-15 mix-blend-luminosity grayscale contrast-110"
    />
  )
}
