import clsx from 'clsx'
import Image from 'next/image'

/**
 * A short note in Jeff's own words, with his photo and credentials, in a white
 * card. On the home page it overlaps the bottom of the opening photo
 * (Direction B, Jeff, December 2026).
 */
export function FounderNote({
  photo,
  quote,
  name,
  details,
  className,
}: {
  photo: string
  quote: React.ReactNode
  name: string
  details: React.ReactNode
  className?: string
}) {
  return (
    <figure
      className={clsx(
        'flex flex-col gap-6 rounded-card bg-white p-7 shadow-[0_10px_30px_rgba(31,42,46,0.10)] sm:flex-row sm:items-center sm:gap-10 sm:p-10',
        className,
      )}
    >
      <Image
        src={photo}
        alt={name}
        width={132}
        height={132}
        className="size-24 shrink-0 rounded-full object-cover object-[center_25%] sm:size-[8.25rem]"
      />
      <div className="flex flex-col gap-3.5">
        <blockquote className="text-lg leading-relaxed text-ink sm:text-[1.375rem]">
          <p>{quote}</p>
        </blockquote>
        <figcaption className="text-small text-muted">
          <strong className="text-ink">{name}</strong>, {details}
        </figcaption>
      </div>
    </figure>
  )
}
