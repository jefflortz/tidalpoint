import Image from 'next/image'
import clsx from 'clsx'

/**
 * A small round portrait with a name line and a detail line (About: “Led by
 * Jeff Lortz, Founder”). Leave out `photo` for a text-only badge.
 */
export function PersonBadge({
  photo,
  name,
  detail,
  dark = false,
}: {
  photo?: { src: string; alt: string }
  name: React.ReactNode
  detail?: React.ReactNode
  dark?: boolean
}) {
  return (
    <div className="flex items-center gap-4">
      {photo && (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={72}
          height={72}
          sizes="72px"
          className="size-[4.5rem] shrink-0 rounded-full object-cover object-[61%_42%]"
        />
      )}
      <div className="flex flex-col gap-0.5">
        <p className="font-semibold">{name}</p>
        {detail && <p className={clsx('text-small', dark ? 'text-on-dark' : 'text-muted')}>{detail}</p>}
      </div>
    </div>
  )
}
