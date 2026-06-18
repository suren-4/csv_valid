import type { ErrorTag, RowError } from '../types'
import { ContentCard } from './ui/AppShell'

interface ErrorTableProps {
  errors: RowError[]
}

const TAG: Record<ErrorTag, string> = {
  phone_error: 'Phone',
  date_error: 'Date',
  integrity_error: 'Integrity',
}

const TAG_STYLE: Record<ErrorTag, string> = {
  phone_error: 'bg-red-50 text-red-700 ring-red-600/20',
  date_error: 'bg-amber-50 text-amber-800 ring-amber-600/20',
  integrity_error: 'bg-violet-50 text-violet-800 ring-violet-600/20',
}

export function ErrorTable({ errors }: ErrorTableProps) {
  if (errors.length === 0) return null

  return (
    <ContentCard noPadding className="overflow-hidden">
      <div className="px-6 py-4 border-b border-zinc-200">
        <h3 className="text-sm font-semibold text-zinc-900">Row errors</h3>
        <p className="text-xs text-zinc-500 mt-0.5">{errors.length.toLocaleString()} issues</p>
      </div>
      <div className="max-h-[360px] overflow-y-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th><span className="block px-4 py-3">Row</span></th>
              <th><span className="block px-4 py-3">Column</span></th>
              <th><span className="block px-4 py-3">Reason</span></th>
              <th><span className="block px-4 py-3">Type</span></th>
            </tr>
          </thead>
          <tbody>
            {errors.map((err, i) => (
              <tr key={i}>
                <td className="font-mono text-xs text-zinc-500 w-16">{err.rowNumber}</td>
                <td className="font-mono text-xs font-medium text-zinc-800 w-32">{err.column}</td>
                <td className="text-zinc-600">{err.reason}</td>
                <td className="w-28">
                  <span className={`inline-flex px-2 py-0.5 text-[11px] font-semibold rounded-md ring-1 ring-inset ${TAG_STYLE[err.tag]}`}>
                    {TAG[err.tag]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ContentCard>
  )
}
