import clsx from 'clsx'

export type ComparisonColumn = {
  label: string
  /** The Tidal Point column: salt marsh header, marsh tint cells. */
  highlight?: boolean
}

export type ComparisonRow = {
  /** Row label (first column). Leave out for tables without row labels. */
  label?: string
  cells: React.ReactNode[]
}

/**
 * A comparison table. On phones each row becomes a small stacked block,
 * so nothing has to scroll sideways.
 */
export function ComparisonTable({
  caption,
  showCaption = false,
  columns,
  rows,
  rowLabelHeading,
  surface = 'white',
  variant = 'boxed',
}: {
  caption: string
  showCaption?: boolean
  columns: ComparisonColumn[]
  rows: ComparisonRow[]
  /** Optional heading above the row labels (visually hidden). */
  rowLabelHeading?: string
  /** Background of the table: white on cedar sections, cedar on white sections. */
  surface?: 'white' | 'cedar'
  /**
   * `boxed` (default): a filled panel. `ruled`: thin rules on the section
   * background, a dark rule under the headings (Selling page, Direction B).
   */
  variant?: 'boxed' | 'ruled'
}) {
  const hasRowLabels = rows.some((row) => row.label)
  const ruled = variant === 'ruled'
  const surfaceClass = ruled ? '' : surface === 'white' ? 'bg-white' : 'bg-cedar'
  const pad = ruled ? 'px-4 py-3.5 first:pl-0' : 'px-5 py-4'

  return (
    <div>
      {/* Wide screens: a real table */}
      <table
        className={clsx(
          'hidden w-full border-separate border-spacing-0 text-left text-copy sm:table',
          !ruled && 'overflow-clip rounded-lg',
          surfaceClass,
        )}
      >
        <caption className={clsx(showCaption ? 'pb-3 text-left text-small text-muted' : 'sr-only')}>
          {caption}
        </caption>
        <thead>
          <tr>
            {hasRowLabels && (
              <th scope="col" className={clsx(pad, ruled ? 'border-b-2 border-ink' : 'border-b border-line')}>
                <span className="sr-only">{rowLabelHeading ?? 'Topic'}</span>
              </th>
            )}
            {columns.map((column) => (
              <th
                key={column.label}
                scope="col"
                className={clsx(
                  pad,
                  ruled
                    ? ['border-b-2 border-ink text-small font-semibold', column.highlight ? 'text-salt-marsh' : 'text-muted']
                    : [
                        'border-b font-heading font-bold',
                        column.highlight
                          ? 'border-salt-marsh bg-salt-marsh text-white'
                          : clsx('border-line', hasRowLabels ? 'text-muted' : 'text-ink'),
                        hasRowLabels && 'text-lg',
                      ],
                )}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="group">
              {hasRowLabels && (
                <th
                  scope="row"
                  className={clsx(pad, 'border-b border-line align-top font-semibold', !ruled && 'group-last:border-b-0')}
                >
                  {row.label}
                </th>
              )}
              {row.cells.map((cell, cellIndex) => {
                const column = columns[cellIndex]
                const firstPlain = !hasRowLabels && cellIndex === 0
                return (
                  <td
                    key={cellIndex}
                    className={clsx(
                      pad,
                      'border-b border-line align-top',
                      !ruled && 'group-last:border-b-0',
                      column?.highlight ? 'bg-marsh-tint text-ink' : firstPlain ? clsx('text-ink', ruled && 'font-semibold') : 'text-body',
                    )}
                  >
                    {cell}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phones: one block per row */}
      <div className="sm:hidden">
        <p className="sr-only">{caption}</p>
        <ul className="flex flex-col gap-3">
          {rows.map((row, rowIndex) => (
            <li key={rowIndex} className={clsx(ruled ? 'border-t border-line pt-4' : ['rounded-lg p-5', surfaceClass])}>
              {row.label && <p className="mb-3 font-heading font-bold">{row.label}</p>}
              <dl className="flex flex-col gap-3">
                {row.cells.map((cell, cellIndex) => {
                  const column = columns[cellIndex]
                  return (
                    <div
                      key={cellIndex}
                      className={clsx(column?.highlight && '-mx-2 rounded-md bg-marsh-tint px-2 py-2')}
                    >
                      <dt
                        className={clsx(
                          'text-caption font-semibold',
                          column?.highlight ? 'text-salt-marsh' : 'text-muted',
                        )}
                      >
                        {column?.label}
                      </dt>
                      <dd className="text-ink">{cell}</dd>
                    </div>
                  )
                })}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
