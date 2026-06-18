import Papa from 'papaparse'
import { decodeBuffer } from './encoding'
import { detectDelimiter } from './delimiter'
import { autoMapColumns } from './columnMapper'
import type { FilePreview } from '../types'

export async function parseFilePreview(file: File): Promise<FilePreview> {
  const buffer = await file.arrayBuffer()
  const { text, encoding } = decodeBuffer(buffer)
  const delimiter = detectDelimiter(text)

  return new Promise((resolve, reject) => {
    const previewRows: Record<string, string>[] = []
    let headers: string[] = []
    let totalRows = 0

    Papa.parse<Record<string, string>>(text, {
      header: true,
      delimiter,
      skipEmptyLines: true,
      step: (results) => {
        if (headers.length === 0 && results.meta.fields) {
          headers = results.meta.fields
        }
        totalRows++
        if (previewRows.length < 5) {
          previewRows.push(results.data)
        }
      },
      complete: () => {
        resolve({
          fileName: file.name,
          buffer,
          text,
          encoding,
          delimiter,
          headers,
          previewRows,
          totalRows,
        })
      },
      error: (err: Error) => reject(err),
    })
  })
}

export function createInitialMappings(headers: string[]): Record<string, import('../types').ColumnCategory> {
  return autoMapColumns(headers)
}
