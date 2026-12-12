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
  className?: string
}) {
  return (
    <figure className={clsx('flex flex-col gap-3', className)}>
      <div className={clsx('relative w-full overflow-hidden rounded-[10px]', ratios[ratio])}>
        {src ? (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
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
