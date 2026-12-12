import type { ReactNode } from 'react'

export function AssessmentReportPreview({ acceptedReport }: { acceptedReport?: ReactNode }) {
  return (
    <figure className="w-full min-w-0 self-start border border-tidal-navy/15 bg-tidal-sand p-4 sm:p-6">
      <figcaption className="mb-4 text-sm font-semibold text-tidal-navy">
        {acceptedReport ? 'Business Value Assessment report example' : 'Illustrative report preview · Not an actual result'}
      </figcaption>
      {acceptedReport ?? (
        <div className="border border-tidal-navy/15 bg-white p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-tidal-teal-dark">Tidal Point Partners</p>
          <p className="mt-2 font-display text-3xl leading-tight">Business Value Assessment</p>
          <dl className="mt-5 divide-y divide-tidal-navy/15 border-y border-tidal-navy/15">
            {[
              ['Potential value range', 'Illustrative example: no range shown without enough supporting information.'],
              ['What buyers may notice', 'Illustrative finding: repeat customers can be a strength; heavy reliance on the owner can make a transfer harder.'],
              ['Your next steps', 'Illustrative suggestion: document key responsibilities and clarify which customer relationships depend on the owner.'],
            ].map(([title, detail]) => (
              <div key={title} className="py-3">
                <dt className="font-semibold text-tidal-navy">{title}</dt>
                <dd className="mt-1 text-sm leading-6 text-tidal-body">{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-tidal-body">Not an appraisal or a prediction of sale price.</p>
        </div>
      )}
    </figure>
  )
}
