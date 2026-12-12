import Link from 'next/link'
import clsx from 'clsx'

export type ButtonVariant = 'primary' | 'light' | 'text' | 'text-light'

const base =
  'inline-flex min-h-11 items-center justify-center rounded-md font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2'

const variants: Record<ButtonVariant, string> = {
  // Salt marsh button: the one main action on a page.
  primary:
    'bg-salt-marsh px-6 py-3 text-copy text-white hover:bg-ink focus-visible:outline-salt-marsh',
  // White button for dark (ink / salt marsh) sections.
  light:
    'bg-white px-6 py-3 text-copy text-ink hover:bg-cedar focus-visible:outline-white',
  // Text link with an underline, for the secondary action on light sections.
  text: 'min-h-0 rounded-sm text-copy text-salt-marsh underline decoration-1 underline-offset-4 hover:text-ink hover:decoration-2 focus-visible:outline-salt-marsh',
  // Text link for dark sections.
  'text-light':
    'min-h-0 rounded-sm text-copy text-white underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-white',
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
  const classes = clsx(
    base,
    variants[variant],
    size === 'small' && (variant === 'primary' || variant === 'light') && 'px-[1.125rem] py-2.5 text-small',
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
export const planningAction = { label: 'Talk to us about planning ahead', href: '/contact' }
export const snapshotAction = {
  label: 'Get your free value snapshot',
  href: '/business-value-assessment',
}
export const phone = { display: '(774) 203-4525', href: 'tel:+17742034525' }
