import clsx from 'clsx'

/**
 * Plain reading text for policy pages: h2 section headings, paragraphs,
 * bulleted lists and links, styled from the tags inside it.
 */
export function Prose({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={clsx(
        'flex flex-col gap-5 text-copy text-body',
        '[&_h2]:mt-6 [&_h2]:font-heading [&_h2]:text-h3 [&_h2]:font-bold [&_h2]:text-ink [&_h2:first-child]:mt-0',
        '[&_h3]:mt-2 [&_h3]:font-heading [&_h3]:font-bold [&_h3]:text-ink',
        '[&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6 [&_ul]:marker:text-muted',
        '[&_a]:rounded-sm [&_a]:font-medium [&_a]:text-salt-marsh [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-ink [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-salt-marsh',
        className,
      )}
    >
      {children}
    </div>
  )
}
