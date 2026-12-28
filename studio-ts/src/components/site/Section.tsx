import clsx from 'clsx'

import { SiteContainer } from './Container'
import { PhotoBackdrop } from './PhotoBlock'

export type SectionTone = 'white' | 'cedar' | 'ink' | 'marsh'

const tones: Record<SectionTone, string> = {
  white: 'bg-white text-ink',
  cedar: 'bg-cedar text-ink',
  ink: 'bg-ink text-white',
  marsh: 'bg-salt-marsh text-white',
}

export const isDarkTone = (tone: SectionTone) => tone === 'ink' || tone === 'marsh'

/**
 * A full-width band with the standard content width.
 * Light tones: white, cedar. Dark tones: ink, marsh (salt marsh).
 */
export function Section({
  tone = 'white',
  width = 'site',
  spacing = 'default',
  id,
  labelledBy,
  backdrop,
  className,
  children,
}: {
  tone?: SectionTone
  width?: 'site' | 'medium' | 'narrow'
  spacing?: 'default' | 'compact' | 'none'
  id?: string
  labelledBy?: string
  /** A faint photo behind a dark band (ink or marsh only). */
  backdrop?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={clsx(tones[tone], backdrop && isDarkTone(tone) && 'relative isolate overflow-hidden', className)}
    >
      {backdrop && isDarkTone(tone) && <PhotoBackdrop src={backdrop} />}
      <SiteContainer
        width={width}
        data-reveal=""
        className={clsx(
          backdrop && isDarkTone(tone) && 'relative',
          spacing === 'default' && 'py-16 sm:py-20 lg:py-24',
          spacing === 'compact' && 'py-14 sm:py-16 lg:py-20',
        )}
      >
        {children}
      </SiteContainer>
    </section>
  )
}
