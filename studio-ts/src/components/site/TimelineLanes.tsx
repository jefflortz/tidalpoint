import clsx from 'clsx'

export type LaneStage = {
  title: string
  description: string
  tone: 'tint' | 'sage' | 'marsh' | 'blush' | 'ink'
  /** Relative width on wide screens. */
  span?: 1 | 2 | 3
}

export type Lane = { label: string; stages: LaneStage[] }

const tones: Record<LaneStage['tone'], string> = {
  tint: 'bg-marsh-tint text-ink',
  sage: 'bg-lane-sage text-ink',
  blush: 'bg-lane-blush text-ink',
  marsh: 'bg-salt-marsh text-white',
  ink: 'bg-ink text-white',
}

const spans = { 1: 'md:flex-[1_1_0]', 2: 'md:flex-[2_1_0]', 3: 'md:flex-[3_1_0]' }

/**
 * “Same levers, different timelines”: one row of stages per timeline.
 * Stages stack on phones and sit side by side, sized by length, on wider screens.
 */
export function TimelineLanes({ lanes, className }: { lanes: Lane[]; className?: string }) {
  return (
    <div className={clsx('flex flex-col gap-7', className)}>
      {lanes.map((lane) => (
        <div key={lane.label} className="flex flex-col gap-3 lg:flex-row lg:gap-5">
          <h3 className="font-heading text-xl font-bold lg:w-[14rem] lg:shrink-0 lg:pt-3.5">
            {lane.label}
          </h3>
          <ol className="flex min-w-0 flex-1 flex-col gap-1.5 md:flex-row">
            {lane.stages.map((stage) => {
              const dark = stage.tone === 'marsh' || stage.tone === 'ink'
              return (
                <li
                  key={stage.title}
                  className={clsx('rounded-md px-4 py-3.5 xl:min-w-max', tones[stage.tone], spans[stage.span ?? 1])}
                >
                  <p className="font-semibold">{stage.title}</p>
                  <p className={clsx('text-sm', dark ? 'text-on-dark' : 'text-body')}>
                    {stage.description}
                  </p>
                </li>
              )
            })}
          </ol>
        </div>
      ))}
    </div>
  )
}
