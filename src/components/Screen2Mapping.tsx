import { delimiterLabel } from '../utils/delimiter'
import { Button } from './ui/Button'
import {
  CATEGORY_LEGEND,
  getCategoryColumnClass,
  getCategorySelectClass,
} from './ui/CategoryBadge'
import { ContentCard, PageHeader } from './ui/AppShell'
import type { ColumnCategory, FilePreview } from '../types'

const CATEGORY_OPTIONS: { value: ColumnCategory; label: string }[] = [
  { value: 'order', label: 'Order' },
  { value: 'product', label: 'Product' },
  { value: 'payment', label: 'Payment' },
  { value: 'ignore', label: 'Ignore' },
]

interface Screen2MappingProps {
  filePreview: FilePreview
  mappings: Record<string, ColumnCategory>
  isValidating: boolean
  onMappingChange: (column: string, category: ColumnCategory) => void
  onRunValidation: () => void
  onBack: () => void
}

export function Screen2Mapping({
  filePreview,
  mappings,
  isValidating,
  onMappingChange,
  onRunValidation,
  onBack,
}: Screen2MappingProps) {
  const { headers, previewRows, delimiter, encoding, totalRows } = filePreview

  return (
    <>
      <PageHeader
        eyebrow="Step 2"
        title="Map your columns"
        description="Each column is auto-assigned to Order, Product, or Payment. Adjust any incorrect mapping before validating."
        actions={
          <div className="flex gap-2">
            {CATEGORY_LEGEND.map(({ category, label, color }) => (
              <span key={category} className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                <span className={`w-2 h-2 rounded-sm ${color}`} />
                {label}
              </span>
            ))}
          </div>
        }
      />

      <div className="flex flex-wrap gap-4 text-xs text-zinc-500 mb-5 px-1">
        <span>{totalRows.toLocaleString()} rows</span>
        <span className="text-zinc-300">|</span>
        <span>{delimiterLabel(delimiter)}</span>
        <span className="text-zinc-300">|</span>
        <span>{encoding}</span>
      </div>

      <ContentCard noPadding className="overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="data-table min-w-full">
            <thead>
              <tr>
                <th className="w-14 sticky left-0 z-20 bg-[#fafafa] border-r border-zinc-200">
                  <span className="block px-4 py-3">#</span>
                </th>
                {headers.map((header) => {
                  const cat = mappings[header] ?? 'ignore'
                  return (
                    <th
                      key={header}
                      className={`min-w-[156px] align-bottom ${getCategoryColumnClass(cat)}`}
                    >
                      <div className="px-3 pt-3 pb-2">
                        <p
                          className="font-mono text-[11px] font-medium text-zinc-800 normal-case tracking-normal mb-2 truncate"
                          title={header}
                        >
                          {header}
                        </p>
                        <select
                          value={cat}
                          onChange={(e) =>
                            onMappingChange(header, e.target.value as ColumnCategory)
                          }
                          disabled={isValidating}
                          className={`w-full h-8 px-2 text-xs font-medium rounded-md border cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-600/30 ${getCategorySelectClass(cat)}`}
                        >
                          {CATEGORY_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      </div>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {previewRows.map((row, i) => (
                <tr key={i}>
                  <td className="sticky left-0 z-10 bg-white font-mono text-xs text-zinc-400 border-r border-zinc-100 text-center">
                    {i + 1}
                  </td>
                  {headers.map((header) => (
                    <td
                      key={header}
                      className="font-mono text-xs max-w-[200px] truncate"
                      title={row[header] ?? ''}
                    >
                      {row[header] ?? <span className="text-zinc-300">—</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-zinc-200 bg-zinc-50 text-xs text-zinc-400">
          Preview · 5 of {totalRows.toLocaleString()} rows
        </div>
      </ContentCard>

      <div className="flex items-center justify-between">
        <Button variant="secondary" onClick={onBack} disabled={isValidating}>
          Back
        </Button>
        <Button size="lg" loading={isValidating} onClick={onRunValidation} disabled={isValidating}>
          {isValidating ? 'Validating…' : 'Run validation'}
        </Button>
      </div>
    </>
  )
}
