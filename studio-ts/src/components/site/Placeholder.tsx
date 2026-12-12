import clsx from 'clsx'

/**
 * Bracketed placeholder text from the mockups (fees, timelines, names, quotes…).
 * Clearly marked on previews. Nothing in brackets may go live: before launch,
 * Jeff supplies the real text or the section is hidden (build brief).
 * Always ink text on a solid pale tint, so it stays readable on any section.
 */
export function Placeholder({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  // Safety net: bracketed placeholder text must never reach the live site.
  // A production build that still renders one fails here, naming the text.
  if (process.env.VERCEL_ENV === 'production') {
    throw new Error(
      `Placeholder text cannot go live: [${typeof children === 'string' ? children : '…'}]. Fill it in or hide the section.`,
    )
  }

  return (
    <mark
      className={clsx(
        'rounded-sm bg-placeholder px-1 text-ink outline-1 outline-cranberry outline-dashed',
        className,
      )}
    >
      <span className="sr-only">Placeholder: </span>[{children}]
    </mark>
  )
}
