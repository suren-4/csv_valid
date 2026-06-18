import { useCallback, useRef, useState } from 'react'
import ValidationWorker from '../workers/validationWorker.ts?worker'
import type {
  ColumnCategory,
  CountryCode,
  FilePreview,
  ValidationResult,
  WorkerOutMessage,
  WorkerStartMessage,
} from '../types'

interface UseValidationOptions {
  onComplete: (result: ValidationResult) => void
  onError: (message: string) => void
}

export function useValidation({ onComplete, onError }: UseValidationOptions) {
  const workerRef = useRef<Worker | null>(null)
  const [isValidating, setIsValidating] = useState(false)
  const [progress, setProgress] = useState({ current: 0, total: 0 })

  const runValidation = useCallback(
    (
      preview: FilePreview,
      mappings: Record<string, ColumnCategory>,
      country: CountryCode,
      chunkSize: number,
      estimatedTotal: number,
    ) => {
      workerRef.current?.terminate()
      const worker = new ValidationWorker()
      workerRef.current = worker
      setIsValidating(true)
      setProgress({ current: 0, total: estimatedTotal })

      worker.onmessage = (event: MessageEvent<WorkerOutMessage>) => {
        const msg = event.data
        if (msg.type === 'PROGRESS') {
          setProgress({ current: msg.current, total: msg.total || estimatedTotal })
        } else if (msg.type === 'DONE') {
          setIsValidating(false)
          setProgress({ current: msg.result.totalRows, total: msg.result.totalRows })
          worker.terminate()
          workerRef.current = null
          onComplete(msg.result)
        } else if (msg.type === 'ERROR') {
          setIsValidating(false)
          worker.terminate()
          workerRef.current = null
          onError(msg.message)
        }
      }

      worker.onerror = () => {
        setIsValidating(false)
        worker.terminate()
        workerRef.current = null
        onError('Worker failed unexpectedly')
      }

      const message: WorkerStartMessage = {
        type: 'START',
        buffer: preview.buffer,
        encoding: preview.encoding,
        delimiter: preview.delimiter,
        mappings,
        country,
        chunkSize,
      }

      worker.postMessage(message)
    },
    [onComplete, onError],
  )

  return { isValidating, progress, runValidation }
}
