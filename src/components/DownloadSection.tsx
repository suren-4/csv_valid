import { downloadBlob } from '../utils/csvExport'
import { Button } from './ui/Button'
import { ContentCard, SectionLabel } from './ui/AppShell'
import type { ValidationResult } from '../types'

interface DownloadSectionProps {
  result: ValidationResult
  chunkSize: number
}

export function DownloadSection({ result, chunkSize }: DownloadSectionProps) {
  const { cleanedCsvBlob, zipBlob, chunkCount, validRows } = result
  const isChunked = validRows > chunkSize && zipBlob !== null

  const files: {
    name: string
    desc: string
    action: () => void
    primary?: boolean
    disabled?: boolean
  }[] = []

  if (isChunked && zipBlob) {
    files.push({
      name: 'output_chunks.zip',
      desc: `${chunkCount} files · ${validRows.toLocaleString()} rows`,
      action: () => downloadBlob(zipBlob, 'output_chunks.zip'),
      primary: true,
    })
  } else if (cleanedCsvBlob) {
    files.push({
      name: 'cleaned_output.csv',
      desc: `${validRows.toLocaleString()} valid rows`,
      action: () => downloadBlob(cleanedCsvBlob, 'cleaned_output.csv'),
      primary: true,
    })
  } else {
    files.push({
      name: 'cleaned_output.csv',
      desc: 'No valid rows to export',
      action: () => {},
      disabled: true,
    })
  }

  files.push({
    name: 'error_report.csv',
    desc: 'Failed rows with error_reason',
    action: () => downloadBlob(result.errorReportBlob, 'error_report.csv'),
  })

  return (
    <ContentCard>
      <SectionLabel>Export</SectionLabel>
      {isChunked && (
        <p className="text-sm text-zinc-500 mb-5 -mt-2">
          Output automatically split into {chunkCount} files of {chunkSize.toLocaleString()} rows.
        </p>
      )}
      <ul className="divide-y divide-zinc-100 -mx-2">
        {files.map((file) => (
          <li
            key={file.name}
            className="flex items-center justify-between gap-4 px-2 py-4 first:pt-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-zinc-900 font-mono truncate">{file.name}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{file.desc}</p>
            </div>
            <Button
              size="sm"
              variant={file.primary ? 'primary' : 'secondary'}
              onClick={file.action}
              disabled={file.disabled}
            >
              Download
            </Button>
          </li>
        ))}
      </ul>
    </ContentCard>
  )
}
