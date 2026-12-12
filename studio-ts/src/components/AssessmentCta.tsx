import Link from 'next/link'

import { assessmentEntry } from '@/lib/assessment-entry'

export const assessmentPath = '/business-value-assessment'
export const assessmentButton = 'inline-flex items-center justify-center rounded-sm px-6 py-3.5 text-center font-semibold focus-visible:outline-2 focus-visible:outline-offset-4'

export function AssessmentCta({ placement, inverse = false, className = '' }: {
  placement: string
  inverse?: boolean
  className?: string
}) {
  const label = assessmentEntry()
    ? 'Start My Free Assessment'
    : 'Preview the Business Value Assessment'

  return <Link href={assessmentPath} data-assessment-placement={placement} className={`${assessmentButton} ${inverse ? 'bg-white text-tidal-navy' : 'bg-tidal-navy text-white'} ${className}`}>{label}</Link>
}
