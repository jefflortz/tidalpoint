import clsx from 'clsx'

export type Step = { title: React.ReactNode; description?: React.ReactNode }

/**
 * Numbered process steps.
 * - `timeline`: circles joined by a line across the page (“From first conversation
 *   to closing”); stacks vertically on phones with the line running down.
 * - `list`: compact numbered list (“What happens next”, sale package items).
 */
export function ProcessSteps({
  steps,
  layout = 'timeline',
  numbering = 'plain',
  dark = false,
  headingAs: StepHeading = 'h3',
  className,
}: {
  steps: Step[]
  /** Heading level for timeline step titles (h3 under an h2 by default). */
  headingAs?: 'h2' | 'h3' | 'h4'
  layout?: 'timeline' | 'list'
  /** `padded` shows 01, 02… */
  numbering?: 'plain' | 'padded'
  dark?: boolean
  className?: string
}) {
  const label = (index: number) =>
    numbering === 'padded' ? String(index + 1).padStart(2, '0') : String(index + 1)

  if (layout === 'list') {
    return (
      <ol className={clsx('flex flex-col gap-4', className)}>
        {steps.map((step, index) => (
          <li key={index} className="flex gap-3.5">
            <span
              aria-hidden="true"
              className={clsx(
                'min-w-6 font-heading font-bold',
                dark ? 'text-cranberry-light' : 'text-cranberry',
              )}
            >
              {label(index)}
            </span>
            <div>
              <span className="sr-only">Step {index + 1}: </span>
              <p className={clsx('font-semibold', dark ? 'text-white' : 'text-ink')}>{step.title}</p>
              {step.description && (
                <p className={clsx('text-small', dark ? 'text-on-dark' : 'text-body')}>
                  {step.description}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    )
  }

  const columns =
    steps.length >= 5 ? 'lg:grid-cols-5' : steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'

  return (
    <ol className={clsx('grid grid-cols-1 gap-0', columns, className)}>
      {steps.map((step, index) => {
        const last = index === steps.length - 1
        return (
          <li key={index} className="relative flex gap-5 pb-8 last:pb-0 lg:flex-col lg:gap-3 lg:pr-5 lg:pb-0">
            {/* Connector: down on phones, across on wide screens */}
            {!last && (
              <span
                aria-hidden="true"
                className={clsx(
                  'absolute top-10 bottom-0 left-5 w-0.5 lg:top-5 lg:right-0 lg:bottom-auto lg:left-10 lg:h-0.5 lg:w-auto',
                  dark ? 'bg-white/60' : 'bg-ink',
                )}
              />
            )}
            <span
              aria-hidden="true"
              className={clsx(
                'relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full font-heading font-bold text-white',
                last ? 'bg-salt-marsh' : 'bg-ink',
                dark && 'ring-2 ring-white/60',
              )}
            >
              {label(index)}
            </span>
            <div className="flex flex-col gap-2 pt-1.5 lg:pt-0">
              <StepHeading className="font-heading text-[1.3125rem] leading-tight font-bold">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </StepHeading>
              {step.description && (
                <p className={clsx('text-small', dark ? 'text-on-dark' : 'text-body')}>
                  {step.description}
                </p>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
