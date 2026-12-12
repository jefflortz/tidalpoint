import clsx from 'clsx'

/**
 * Bracketed placeholder text from the mockups (fees, timelines, names, quotes…).
 * Clearly marked on previews. Nothing in brackets may go live: before launch,
 * Jeff supplies the real text or the section is hidden (build brief).
 */
export function Placeholder({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <mark
      className={clsx(
        'rounded-sm bg-cranberry-light/45 px-1 text-inherit outline-1 outline-cranberry outline-dashed',
        className,
      )}
    >
      <span className="sr-only">Placeholder: </span>[{children}]
    </mark>
  )
}
