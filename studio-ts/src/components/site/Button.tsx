import Link from 'next/link'
import clsx from 'clsx'

export type ButtonVariant = 'primary' | 'light' | 'text' | 'text-light'

const base =
  'font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2'

// Solid buttons: a 44px+ tap target. Sizes and colours are kept in separate
// maps so no two classes ever compete for the same property.
const solidLayout = 'inline-flex min-h-11 items-center justify-center rounded-md'
const solidSizes = {
  default: 'px-6 py-3 text-copy',
  small: 'px-[1.125rem] py-2.5 text-small',
}

// Text links sit inline in sentences.
const textLayout = 'inline rounded-sm text-copy underline decoration-1 underline-offset-4 hover:decoration-2'

const variants: Record<ButtonVariant, string> = {
  // Salt marsh button: the one main action on a page.
  primary: 'bg-salt-marsh text-white hover:bg-ink focus-visible:outline-salt-marsh',
  // White button for dark (ink / salt marsh) sections.
  light: 'bg-white text-ink hover:bg-cedar focus-visible:outline-white',
  // Text link, for the secondary action on light sections.
  text: 'text-salt-marsh hover:text-ink focus-visible:outline-salt-marsh',
  // Text link for dark sections.
  'text-light': 'text-white focus-visible:outline-white',
}

type CommonProps = {
  variant?: ButtonVariant
  size?: 'default' | 'small'
  className?: string
  children: React.ReactNode
}

type LinkButtonProps = CommonProps &
  Omit<React.ComponentPropsWithoutRef<typeof Link>, keyof CommonProps> & {
    href: string
  }

type NativeButtonProps = CommonProps &
  Omit<React.ComponentPropsWithoutRef<'button'>, keyof CommonProps> & {
    href?: undefined
  }

export function SiteButton(props: LinkButtonProps | NativeButtonProps) {
  const { variant = 'primary', size = 'default', className, children, ...rest } = props
  const solid = variant === 'primary' || variant === 'light'
  const classes = clsx(
    base,
    solid ? [solidLayout, solidSizes[size]] : textLayout,
    variants[variant],
    className,
  )

  if (rest.href === undefined) {
    const { type = 'button', ...buttonProps } = rest as Omit<NativeButtonProps, keyof CommonProps>
    return (
      <button type={type} className={classes} {...buttonProps}>
        {children}
      </button>
    )
  }

  return (
    <Link className={classes} {...(rest as Omit<LinkButtonProps, keyof CommonProps>)}>
      {children}
    </Link>
  )
}

/** The site-wide main and secondary actions (build brief: “Buttons and links”). */
export const primaryAction = { label: 'Talk to us about selling', href: '/contact' }
export const planningAction = {
  label: 'Talk to us about planning ahead',
  href: '/contact?journey=build',
}
/** Where every “start the snapshot” button goes: the live snapshot app (issue #19). Change it here only. */
export const snapshotStartUrl = 'https://value.tidalpointpartners.com/'
export const snapshotAction = {
  label: 'Get your free value snapshot',
  href: snapshotStartUrl,
}
export const phone = { display: '(774) 203-4525', href: 'tel:+17742034525' }
