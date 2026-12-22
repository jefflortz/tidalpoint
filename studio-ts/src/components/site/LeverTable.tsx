import clsx from 'clsx'

export type BuyerLever = { title: string; worry: React.ReactNode; work: React.ReactNode }

/**
 * Levers as ruled rows: the lever, the question a buyer asks about it, and what
 * we work on (Planning ahead: “The levers, through a buyer’s eyes”). Three
 * columns on wide screens; stacks on phones.
 */
export function LeverTable({ levers, className }: { levers: BuyerLever[]; className?: string }) {
  return (
    <ul className={clsx('flex flex-col border-b border-line', className)}>
      {levers.map((lever) => (
        <li
          key={lever.title}
          className="grid grid-cols-1 gap-3 border-t border-line py-6 md:grid-cols-[13rem_1fr_1fr] md:gap-10"
        >
          <h3 className="font-heading text-[1.3125rem] leading-tight font-bold">{lever.title}</h3>
          <p className="text-body">
            <span className="block text-sm font-semibold text-cranberry">A buyer’s worry</span>
            {lever.worry}
          </p>
          <p className="text-body">
            <span className="block text-sm font-semibold text-salt-marsh">What we work on</span>
            {lever.work}
          </p>
        </li>
      ))}
    </ul>
  )
}
