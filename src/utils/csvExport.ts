import Papa from 'papaparse'

export function rowsToCsv(
  headers: string[],
  rows: Record<string, string>[],
): string {
  return Papa.unparse({
    fields: headers,
    data: rows.map((row) => headers.map((h) => row[h] ?? '')),
  })
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}
