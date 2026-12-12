import clsx from 'clsx'

/**
 * The sample Business Value Snapshot card. Always labeled “Fictional example”
 * (content rules): $420K owner earnings × 2.6–3.2 = $1.09M–$1.34M.
 */
export function SnapshotSample({ className }: { className?: string }) {
  return (
    <figure
      aria-label="Fictional example of a Business Value Snapshot"
      className={clsx(
        'flex flex-col gap-5 rounded-[10px] bg-white p-6 text-ink shadow-[0_1px_2px_rgba(31,42,46,0.06),0_16px_40px_rgba(31,42,46,0.10)] sm:p-7',
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="font-heading text-lg font-bold">Business Value Snapshot</p>
        <p className="text-caption text-muted">Fictional example · HVAC service</p>
      </div>
      <div className="flex flex-col gap-2.5">
        <p className="text-caption text-muted">Estimated value range today</p>
        <p className="font-heading text-[2.125rem] leading-none font-bold">$1.09M – $1.34M</p>
        <div aria-hidden="true" className="relative h-2.5 rounded-full bg-marsh-tint">
          <div className="absolute inset-y-0 left-[30%] w-[34%] rounded-full bg-salt-marsh" />
        </div>
        <p className="text-caption text-muted">
          $420K owner earnings (SDE) × 2.6–3.2, from comparable sales
        </p>
      </div>
      <div className="flex flex-col gap-2.5 border-t border-line pt-4">
        <p className="text-caption text-muted">Levers that could raise the price</p>
        <ol className="flex flex-col gap-2.5 text-small">
          <li className="flex gap-3">
            <span aria-hidden="true" className="font-bold text-salt-marsh">1</span>
            <span>Move the largest account’s relationship from you to your team</span>
          </li>
          <li className="flex gap-3">
            <span aria-hidden="true" className="font-bold text-salt-marsh">2</span>
            <span>Show buyers the service-agreement growth already underway</span>
          </li>
        </ol>
        <p className="flex gap-3 border-t border-line pt-2.5 text-small">
          <span aria-hidden="true" className="font-bold text-salt-marsh">→</span>
          <span>
            <strong>Suggested next step:</strong> a confidential sale conversation
          </span>
        </p>
      </div>
    </figure>
  )
}
