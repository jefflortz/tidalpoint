import clsx from 'clsx'

export type FaqItem = { question: string; answer: React.ReactNode }

/** Questions that open and close. Works without JavaScript. */
export function FaqList({
  items,
  surface = 'cedar',
  className,
}: {
  items: FaqItem[]
  /** Card colour: cedar on white sections, white on cedar sections. */
  surface?: 'cedar' | 'white'
  className?: string
}) {
  return (
    <div className={clsx('flex flex-col gap-4', className)}>
      {items.map((item) => (
        <details
          key={item.question}
          className={clsx(
            'group rounded-lg',
            surface === 'cedar' ? 'bg-cedar' : 'bg-white',
          )}
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-6 py-5 text-lg font-semibold text-ink focus-visible:outline-2 focus-visible:outline-salt-marsh [&::-webkit-details-marker]:hidden">
            {item.question}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="size-5 shrink-0 text-salt-marsh transition group-open:rotate-45"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </summary>
          <div className="px-6 pb-5 text-body [&_a]:font-semibold [&_a]:text-salt-marsh [&_a]:underline [&_a]:underline-offset-4">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  )
}
