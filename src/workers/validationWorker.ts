import Papa from 'papaparse'
import { decodeBuffer } from '../utils/encoding'
import { buildCleanedOutput, buildErrorReport } from '../utils/chunkOutput'
import { summarizeRowErrors, validateRow } from '../utils/validateRow'
import type {
  ColumnCategory,
  CountryCode,
  InvalidRow,
  RowError,
  ValidationResult,
  WorkerOutMessage,
  WorkerStartMessage,
} from '../types'

const PROGRESS_INTERVAL = 100

self.onmessage = async (event: MessageEvent<WorkerStartMessage>) => {
  const { type, buffer, delimiter, mappings, country, chunkSize } = event.data

  if (type !== 'START') return

  try {
    const { text } = decodeBuffer(buffer)

    const errors: RowError[] = []
    const validRowData: Record<string, string>[] = []
    const invalidRowData: InvalidRow[] = []
    const seenOrderIds = new Set<string>()
    let headers: string[] = []
    let totalRows = 0
    let rowNumber = 0

    await new Promise<void>((resolve, reject) => {
      Papa.parse<Record<string, string>>(text, {
        header: true,
        delimiter,
        skipEmptyLines: true,
        step: (results, parser) => {
          if (headers.length === 0 && results.meta.fields) {
            headers = results.meta.fields
          }

          rowNumber++
          totalRows = rowNumber
          const row = results.data

          const rowErrors = validateRow({
            row,
            rowNumber,
            mappings,
            country,
            seenOrderIds,
          })

          if (rowErrors.length > 0) {
            errors.push(...rowErrors)
            const summary = summarizeRowErrors(rowErrors)
            invalidRowData.push({
              rowNumber,
              data: row,
              errors: rowErrors,
              errorTags: summary.errorTags,
              errorReason: summary.errorReason,
            })
          } else {
            validRowData.push(row)
          }

          if (rowNumber % PROGRESS_INTERVAL === 0) {
            const progress: WorkerOutMessage = {
              type: 'PROGRESS',
              current: rowNumber,
              total: rowNumber,
            }
            self.postMessage(progress)
          }

          if (rowNumber % 5000 === 0) {
            parser.pause()
            setTimeout(() => parser.resume(), 0)
          }
        },
        complete: () => resolve(),
        error: (err: Error) => reject(err),
      })
    })

    const errorBreakdown = {
      phone_error: errors.filter((e) => e.tag === 'phone_error').length,
      date_error: errors.filter((e) => e.tag === 'date_error').length,
      integrity_error: errors.filter((e) => e.tag === 'integrity_error').length,
    }

    const validRows = validRowData.length
    const invalidRows = invalidRowData.length

    const { cleanedCsvBlob, zipBlob, chunkCount } = await buildCleanedOutput(
      headers,
      validRowData,
      chunkSize,
    )

    const errorReportBlob = buildErrorReport(headers, invalidRowData)

    const result: ValidationResult = {
      totalRows,
      validRows,
      invalidRows,
      errorRate: totalRows > 0 ? (invalidRows / totalRows) * 100 : 0,
      errors,
      invalidRowData,
      validRowData,
      headers,
      errorBreakdown,
      chunkCount,
      cleanedCsvBlob,
      zipBlob,
      errorReportBlob,
    }

    const done: WorkerOutMessage = { type: 'DONE', result }
    self.postMessage(done)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Validation failed'
    self.postMessage({ type: 'ERROR', message })
  }
}

export type { WorkerStartMessage, ColumnCategory, CountryCode }
