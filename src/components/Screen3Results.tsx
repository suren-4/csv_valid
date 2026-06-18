import { DownloadSection } from './DownloadSection'
import { ErrorBreakdown } from './ErrorBreakdown'
import { ErrorTable } from './ErrorTable'
import { Button } from './ui/Button'
import { ContentCard, PageHeader } from './ui/AppShell'
import { PassRateRing } from './ui/PassRateRing'
import type { ValidationResult } from '../types'

interface Screen3ResultsProps {
  result: ValidationResult
  chunkSize: number
  onStartOver: () => void
}

export function Screen3Results({ result, chunkSize, onStartOver }: Screen3ResultsProps) {
  const isPerfect = result.invalidRows === 0

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Step 3"
        title="Results"
        description={
          isPerfect
            ? 'Every row passed validation. Download your cleaned file below.'
            : 'Some rows failed validation. Review errors and export what you need.'
        }
        actions={
          <span
            className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full border ${
              isPerfect
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-amber-50 text-amber-800 border-amber-200'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${isPerfect ? 'bg-emerald-500' : 'bg-amber-500'}`}
            />
            {isPerfect ? 'All passed' : `${result.invalidRows.toLocaleString()} errors`}
          </span>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <ContentCard className="lg:col-span-1 flex items-center justify-center py-8">
          <PassRateRing valid={result.validRows} total={result.totalRows} />
        </ContentCard>

        <ContentCard className="lg:col-span-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { label: 'Total', value: result.totalRows },
              { label: 'Valid', value: result.validRows, accent: 'text-emerald-600' },
              { label: 'Invalid', value: result.invalidRows, accent: result.invalidRows ? 'text-red-600' : undefined },
              { label: 'Error rate', value: `${result.errorRate.toFixed(1)}%` },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">{s.label}</p>
                <p className={`mt-1 text-2xl font-semibold tabular-nums tracking-tight ${s.accent ?? 'text-zinc-900'}`}>
                  {typeof s.value === 'number' ? s.value.toLocaleString() : s.value}
                </p>
              </div>
            ))}
          </div>
        </ContentCard>
      </div>

      <ErrorBreakdown
        phone={result.errorBreakdown.phone_error}
        date={result.errorBreakdown.date_error}
        integrity={result.errorBreakdown.integrity_error}
      />

      <ErrorTable errors={result.errors} />

      <DownloadSection result={result} chunkSize={chunkSize} />

      <div className="pt-4">
        <Button variant="ghost" size="sm" onClick={onStartOver}>
          ← Start over with a new file
        </Button>
      </div>
    </div>
  )
}
