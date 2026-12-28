import clsx from 'clsx'

type Width = 'site' | 'medium' | 'narrow'

const widths: Record<Width, string> = {
  // 1200px content + 32px side padding (build brief).
  site: 'max-w-site',
  // Lever 3 / comparison sections in the mockups (1000px).
  medium: 'max-w-[62.5rem]',
  // FAQ and reading-width sections in the mockups (880px).
  narrow: 'max-w-[55rem]',
}

export function SiteContainer({
  width = 'site',
  className,
  children,
  ...rest
}: {
  width?: Width
  className?: string
  children: React.ReactNode
} & Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'children'>) {
  return (
    <div {...rest} className={clsx('mx-auto w-full px-6 sm:px-8', widths[width], className)}>
      {children}
    </div>
  )
}
