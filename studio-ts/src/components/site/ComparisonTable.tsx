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
}: {
  caption: string
  showCaption?: boolean
  columns: ComparisonColumn[]
  rows: ComparisonRow[]
  /** Optional heading above the row labels (visually hidden). */
  rowLabelHeading?: string
  /** Background of the table: white on cedar sections, cedar on white sections. */
  surface?: 'white' | 'cedar'
}) {
  const hasRowLabels = rows.some((row) => row.label)
  const surfaceClass = surface === 'white' ? 'bg-white' : 'bg-cedar'

  return (
    <div>
      {/* Wide screens: a real table */}
      <table
        className={clsx(
          'hidden w-full border-separate border-spacing-0 overflow-clip rounded-lg text-left text-copy sm:table',
          surfaceClass,
        )}
      >
        <caption className={clsx(showCaption ? 'pb-3 text-left text-small text-muted' : 'sr-only')}>
          {caption}
        </caption>
        <thead>
          <tr>
            {hasRowLabels && (
              <th scope="col" className="border-b border-line px-5 py-4">
                <span className="sr-only">{rowLabelHeading ?? 'Topic'}</span>
              </th>
            )}
            {columns.map((column) => (
              <th
                key={column.label}
                scope="col"
                className={clsx(
                  'border-b px-5 py-4 font-heading font-bold',
                  column.highlight
                    ? 'border-salt-marsh bg-salt-marsh text-white'
                    : clsx('border-line', hasRowLabels ? 'text-muted' : 'text-ink'),
                  hasRowLabels && 'text-lg',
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
                  className="border-b border-line px-5 py-4 align-top font-semibold group-last:border-b-0"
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
                      'border-b border-line px-5 py-4 align-top group-last:border-b-0',
                      column?.highlight ? 'bg-marsh-tint text-ink' : firstPlain ? 'text-ink' : 'text-body',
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
            <li key={rowIndex} className={clsx('rounded-lg p-5', surfaceClass)}>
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
