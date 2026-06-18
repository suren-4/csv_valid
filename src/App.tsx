import { useCallback, useState } from 'react'
import { Screen1Upload } from './components/Screen1Upload'
import { Screen2Mapping } from './components/Screen2Mapping'
import { Screen3Results } from './components/Screen3Results'
import { AppShell } from './components/ui/AppShell'
import { ValidationOverlay } from './components/ui/ValidationOverlay'
import { DEFAULT_CHUNK_SIZE } from './config/constants'
import { useValidation } from './hooks/useValidation'
import { createInitialMappings } from './utils/parsePreview'
import type { ColumnCategory, CountryCode, FilePreview, ValidationResult } from './types'

const STEPS = ['upload', 'mapping', 'results'] as const

function App() {
  const [step, setStep] = useState<(typeof STEPS)[number]>('upload')
  const [country, setCountry] = useState<CountryCode>('IN')
  const [chunkSize, setChunkSize] = useState(DEFAULT_CHUNK_SIZE)
  const [filePreview, setFilePreview] = useState<FilePreview | null>(null)
  const [columnMappings, setColumnMappings] = useState<Record<string, ColumnCategory>>({})
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const { isValidating, progress, runValidation } = useValidation({
    onComplete: (result) => {
      setValidationResult(result)
      setStep('results')
    },
    onError: (message) => {
      setErrorMessage(message)
    },
  })

  const handleFileReady = useCallback((preview: FilePreview) => {
    setFilePreview(preview)
    setColumnMappings(createInitialMappings(preview.headers))
    setValidationResult(null)
    setErrorMessage(null)
  }, [])

  const handleStartOver = useCallback(() => {
    setStep('upload')
    setFilePreview(null)
    setColumnMappings({})
    setValidationResult(null)
    setErrorMessage(null)
  }, [])

  const stepIndex = STEPS.indexOf(step)

  return (
    <>
      <AppShell currentStep={stepIndex} filePreview={filePreview}>
        {errorMessage && (
          <div
            role="alert"
            className="mb-6 flex gap-3 px-4 py-3 content-surface border-red-200 bg-red-50 text-red-800 text-sm animate-enter"
          >
            <svg className="w-5 h-5 shrink-0 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {errorMessage}
          </div>
        )}

        <div key={step} className="animate-enter">
          {step === 'upload' && (
            <Screen1Upload
              country={country}
              chunkSize={chunkSize}
              filePreview={filePreview}
              onCountryChange={setCountry}
              onChunkSizeChange={setChunkSize}
              onFileReady={handleFileReady}
              onContinue={() => setStep('mapping')}
            />
          )}

          {step === 'mapping' && filePreview && (
            <Screen2Mapping
              filePreview={filePreview}
              mappings={columnMappings}
              isValidating={isValidating}
              onMappingChange={(column, category) =>
                setColumnMappings((prev) => ({ ...prev, [column]: category }))
              }
              onRunValidation={() =>
                runValidation(
                  filePreview,
                  columnMappings,
                  country,
                  chunkSize,
                  filePreview.totalRows,
                )
              }
              onBack={() => setStep('upload')}
            />
          )}

          {step === 'results' && validationResult && (
            <Screen3Results
              result={validationResult}
              chunkSize={chunkSize}
              onStartOver={handleStartOver}
            />
          )}
        </div>
      </AppShell>

      {isValidating && (
        <ValidationOverlay current={progress.current} total={progress.total} />
      )}
    </>
  )
}

export default App
