import Image from 'next/image'

/**
 * A person's portrait shown as shot, with a name and role under it
 * (About opening, Direction B). Jeff's headshot appears only on About and in
 * the home page “Meet Jeff Lortz” section.
 */
export function Portrait({
  src,
  alt,
  name,
  role,
  priority = false,
}: {
  src: string
  alt: string
  name: string
  role?: string
  priority?: boolean
}) {
  return (
    <figure className="flex flex-col gap-3">
      <Image
        src={src}
        alt={alt}
        width={760}
        height={920}
        priority={priority}
        sizes="(min-width: 1024px) 380px, 100vw"
        className="aspect-[38/46] w-full max-w-[24rem] rounded-card object-cover object-[center_20%]"
      />
      <figcaption className="text-small text-muted">
        <span className="font-semibold text-ink">{name}</span>
        {role && <> · {role}</>}
      </figcaption>
    </figure>
  )
}
