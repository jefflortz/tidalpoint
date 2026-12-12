import Image from 'next/image'
import Link from 'next/link'
import { PortableText, type PortableTextComponents } from 'next-sanity'

import { imageUrl } from '@/sanity/content'

const linkClass =
  'rounded-sm font-medium text-salt-marsh underline decoration-1 underline-offset-4 hover:text-ink hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salt-marsh'

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => (
      <h2 className="mt-4 font-heading text-article-h2 font-bold text-ink">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-2 font-heading text-h3 font-bold text-ink">{children}</h3>
    ),
    // Pull quote (mockup: Article).
    blockquote: ({ children }) => (
      <blockquote className="my-2 border-l-4 border-cranberry py-1 pl-6 font-heading text-quote font-bold text-ink">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-muted">{children}</ul>,
    number: ({ children }) => (
      <ol className="flex list-decimal flex-col gap-2 pl-6 marker:font-semibold marker:text-cranberry">{children}</ol>
    ),
  },
  listItem: ({ children }) => <li className="pl-1">{children}</li>,
  marks: {
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ({ children, value }) => {
      const href: string | undefined = value?.href
      if (!href) return <>{children}</>
      if (href.startsWith('/')) {
        return (
          <Link href={href} className={linkClass}>
            {children}
          </Link>
        )
      }
      return (
        <a
          href={href}
          className={linkClass}
          target={value?.blank ? '_blank' : undefined}
          rel={value?.blank ? 'noreferrer' : undefined}
        >
          {children}
        </a>
      )
    },
  },
  types: {
    figure: ({ value }) => (
      <figure className="my-2 flex flex-col gap-3">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-photo-slot">
          <Image
            src={imageUrl(value, 1400, 875)}
            alt={value.alt ?? ''}
            fill
            sizes="(min-width: 768px) 44rem, 100vw"
            className="object-cover"
          />
        </div>
        {value.caption && <figcaption className="text-small text-muted">{value.caption}</figcaption>}
      </figure>
    ),
    // Highlighted observation: same treatment as the mockup's pull quote, with its label.
    callout: ({ value }) => (
      <aside className="my-2 flex flex-col gap-2 border-l-4 border-cranberry py-1 pl-6">
        {value.eyebrow && <p className="text-small font-semibold text-cranberry">{value.eyebrow}</p>}
        <p className="font-heading text-quote font-bold whitespace-pre-line text-ink">{value.body}</p>
      </aside>
    ),
    // Questions to consider: the mockup's cedar “Key takeaways” box.
    diagnostic: ({ value }) => {
      const questions: string[] = Array.isArray(value.questions) ? value.questions.filter(Boolean) : []
      return (
        <aside className="my-2 flex flex-col gap-3 rounded-[10px] bg-cedar px-6 py-7 sm:px-8">
          <p className="font-heading text-xl font-bold text-ink">{value.title || 'Questions to consider'}</p>
          {questions.length > 0 && (
            <ol className="flex list-decimal flex-col gap-2 pl-6 text-copy text-body marker:font-semibold marker:text-cranberry">
              {questions.map((question, index) => (
                <li key={index} className="pl-1">
                  {question}
                </li>
              ))}
            </ol>
          )}
        </aside>
      )
    },
  },
}

/** A Sanity article body in the redesign's reading style (mockup: Article). */
export function ArticleBody({ value }: { value: Array<Record<string, unknown>> }) {
  return (
    <div className="flex flex-col gap-6 text-article text-ink">
      <PortableText value={value} components={components} />
    </div>
  )
}
