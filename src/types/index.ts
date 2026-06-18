export type ColumnCategory = 'order' | 'product' | 'payment' | 'ignore'

export type CountryCode = 'IN' | 'SG' | 'US' | 'GB' | 'Other'

export type ErrorTag = 'phone_error' | 'date_error' | 'integrity_error'

export interface RowError {
  rowNumber: number
  column: string
  reason: string
  tag: ErrorTag
}

export interface InvalidRow {
  rowNumber: number
  data: Record<string, string>
  errors: RowError[]
  errorTags: string
  errorReason: string
}

export interface ValidationResult {
  totalRows: number
  validRows: number
  invalidRows: number
  errorRate: number
  errors: RowError[]
  invalidRowData: InvalidRow[]
  validRowData: Record<string, string>[]
  headers: string[]
  errorBreakdown: {
    phone_error: number
    date_error: number
    integrity_error: number
  }
  chunkCount: number
  cleanedCsvBlob: Blob | null
  zipBlob: Blob | null
  errorReportBlob: Blob
}

export interface FilePreview {
  fileName: string
  buffer: ArrayBuffer
  text: string
  encoding: string
  delimiter: string
  headers: string[]
  previewRows: Record<string, string>[]
  totalRows: number
}

export interface AppState {
  step: 'upload' | 'mapping' | 'results'
  country: CountryCode
  chunkSize: number
  filePreview: FilePreview | null
  columnMappings: Record<string, ColumnCategory>
  validationResult: ValidationResult | null
  isValidating: boolean
  validationProgress: { current: number; total: number }
}

export type WorkerStartMessage = {
  type: 'START'
  buffer: ArrayBuffer
  encoding: string
  delimiter: string
  mappings: Record<string, ColumnCategory>
  country: CountryCode
  chunkSize: number
}

export type WorkerProgressMessage = {
  type: 'PROGRESS'
  current: number
  total: number
}

export type WorkerDoneMessage = {
  type: 'DONE'
  result: ValidationResult
}

export type WorkerErrorMessage = {
  type: 'ERROR'
  message: string
}

export type WorkerOutMessage =
  | WorkerProgressMessage
  | WorkerDoneMessage
  | WorkerErrorMessage
