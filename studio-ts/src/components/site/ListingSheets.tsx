function QuestionMark() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-muted text-small font-semibold text-muted"
    >
      ?
    </span>
  )
}

function Check() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-salt-marsh"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2.5 7.5l3 3 6-7" />
      </svg>
    </span>
  )
}

/**
 * Two overlapping sheets (Home, “Why most listings leave money on the table”):
 * a plain listing on a small stack of paper behind, and what we show buyers
 * lifted in front. On phones they stack, with a slight overlap.
 */
export function ListingSheets({
  before,
  after,
}: {
  before: { title: React.ReactNode; items: React.ReactNode[] }
  after: { title: React.ReactNode; items: React.ReactNode[] }
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12">
      {/* The plain listing, with two sheets of paper under it. */}
      <div className="relative z-0 sm:mr-12 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:mr-0 lg:-rotate-2 lg:self-start">
        <div aria-hidden="true" className="absolute inset-0 translate-x-2.5 translate-y-3 rotate-2 rounded-card border border-line bg-cedar" />
        <div aria-hidden="true" className="absolute inset-0 translate-x-1 translate-y-1.5 rotate-1 rounded-card border border-line bg-white" />
        <div className="relative rounded-card border border-line bg-white p-6 shadow-md shadow-ink/10 sm:p-7 lg:pb-20">
          <h3 className="text-sm font-semibold tracking-[0.08em] text-muted uppercase">{before.title}</h3>
          <ul className="mt-3.5 flex flex-col text-base text-muted">
            {before.items.map((item, index) => (
              <li key={index} className="flex items-start gap-3 border-t border-dashed border-line py-3.5">
                <QuestionMark />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* What we show buyers, raised in front. */}
      <div className="relative z-10 -mt-6 ml-4 sm:ml-12 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:mt-32 lg:ml-0 lg:rotate-1">
        <div className="rounded-card bg-salt-marsh p-6 text-white shadow-2xl shadow-ink/40 ring-1 ring-white/10 sm:p-7">
          <h3 className="text-sm font-semibold tracking-[0.08em] text-cranberry-light uppercase">{after.title}</h3>
          <ul className="mt-3.5 flex flex-col text-base">
            {after.items.map((item, index) => (
              <li key={index} className="flex items-start gap-3 border-t border-white/20 py-3.5">
                <Check />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

