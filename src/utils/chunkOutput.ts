import JSZip from 'jszip'
import { rowsToCsv } from './csvExport'
import type { InvalidRow } from '../types'

export async function buildCleanedOutput(
  headers: string[],
  validRows: Record<string, string>[],
  chunkSize: number,
): Promise<{
  cleanedCsvBlob: Blob | null
  zipBlob: Blob | null
  chunkCount: number
}> {
  if (validRows.length === 0) {
    return { cleanedCsvBlob: null, zipBlob: null, chunkCount: 0 }
  }

  if (validRows.length > chunkSize) {
    const zip = new JSZip()
    const chunkCount = Math.ceil(validRows.length / chunkSize)

    for (let i = 0; i < chunkCount; i++) {
      const chunk = validRows.slice(i * chunkSize, (i + 1) * chunkSize)
      const csv = rowsToCsv(headers, chunk)
      const fileName = `chunk_${String(i + 1).padStart(3, '0')}.csv`
      zip.file(fileName, csv)
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' })
    return { cleanedCsvBlob: null, zipBlob, chunkCount }
  }

  const csv = rowsToCsv(headers, validRows)
  return {
    cleanedCsvBlob: new Blob([csv], { type: 'text/csv;charset=utf-8' }),
    zipBlob: null,
    chunkCount: 1,
  }
}

export function buildErrorReport(
  headers: string[],
  invalidRows: InvalidRow[],
): Blob {
  const reportHeaders = [...headers, 'error_reason', 'error_tags']
  const reportData = invalidRows.map((row) => {
    const record: Record<string, string> = { ...row.data }
    record.error_reason = row.errorReason
    record.error_tags = row.errorTags
    return record
  })

  const csv = rowsToCsv(reportHeaders, reportData)
  return new Blob([csv], { type: 'text/csv;charset=utf-8' })
}
