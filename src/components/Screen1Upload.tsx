import { useCallback, useRef, useState } from 'react'
import { MIN_CHUNK_SIZE } from '../config/constants'
import { delimiterLabel } from '../utils/delimiter'
import { parseFilePreview } from '../utils/parsePreview'
import { Button } from './ui/Button'
import { ContentCard, PageHeader, SectionLabel } from './ui/AppShell'
import type { CountryCode, FilePreview } from '../types'

interface Screen1UploadProps {
  country: CountryCode
  chunkSize: number
  filePreview: FilePreview | null
  onCountryChange: (country: CountryCode) => void
  onChunkSizeChange: (size: number) => void
  onFileReady: (preview: FilePreview) => void
  onContinue: () => void
}

const COUNTRIES: { value: CountryCode; label: string }[] = [
  { value: 'IN', label: 'India (IN)' },
  { value: 'SG', label: 'Singapore (SG)' },
  { value: 'US', label: 'United States (US)' },
  { value: 'GB', label: 'United Kingdom (GB)' },
  { value: 'Other', label: 'Other — skip phone validation' },
]

const CHECKS = [
  'Phone numbers (country-specific rules)',
  'Dates against predefined formats',
  'Required fields, amounts, payment modes',
  'Duplicate order IDs, email & SKU format',
]

export function Screen1Upload({
  country,
  chunkSize,
  filePreview,
  onCountryChange,
  onChunkSizeChange,
  onFileReady,
  onContinue,
}: Screen1UploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isParsing, setIsParsing] = useState(false)
  const [parseError, setParseError] = useState<string | null>(null)

  const handleFile = useCallback(
    async (file: File) => {
      if (!file.name.toLowerCase().endsWith('.csv')) {
        setParseError('Only .csv files are supported.')
        return
      }
      setIsParsing(true)
      setParseError(null)
      try {
        onFileReady(await parseFilePreview(file))
      } catch {
        setParseError('Unable to read this file. Verify it is a valid CSV.')
      } finally {
        setIsParsing(false)
      }
    },
    [onFileReady],
  )

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) void handleFile(file)
    },
    [handleFile],
  )

  return (
    <>
      <PageHeader
        eyebrow="Step 1"
        title="Import your data"
        description="Upload a CSV with order, product, and payment columns mixed together. Encoding and delimiter are detected automatically."
      />

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <ContentCard>
            <div
              role="button"
              tabIndex={0}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={onDrop}
              onClick={() => !isParsing && inputRef.current?.click()}
              onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
              className={`group relative flex flex-col items-center justify-center min-h-[260px] rounded-lg border-2 border-dashed transition-all duration-200 cursor-pointer ${
                isDragging
                  ? 'border-blue-500 bg-blue-50/50'
                  : filePreview
                    ? 'border-emerald-400/60 bg-emerald-50/30'
                    : 'border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50/80'
              }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) void handleFile(file)
                }}
              />

              {isParsing ? (
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 border-2 border-zinc-200 border-t-blue-600 rounded-full animate-spin" />
                  <p className="mt-4 text-sm font-medium text-zinc-600">Parsing file…</p>
                </div>
              ) : filePreview ? (
                <div className="text-center px-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mb-4">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-mono text-sm font-medium text-zinc-900">{filePreview.fileName}</p>
                  <dl className="mt-4 grid grid-cols-3 gap-4 text-center">
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-zinc-400">Rows</dt>
                      <dd className="text-sm font-semibold text-zinc-800 mt-0.5 tabular-nums">
                        {filePreview.totalRows.toLocaleString()}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-zinc-400">Delimiter</dt>
                      <dd className="text-sm font-semibold text-zinc-800 mt-0.5">
                        {delimiterLabel(filePreview.delimiter)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-zinc-400">Encoding</dt>
                      <dd className="text-sm font-semibold text-zinc-800 mt-0.5 truncate">
                        {filePreview.encoding}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-xs text-zinc-400 group-hover:text-zinc-500 transition-colors">
                    Click or drop to replace
                  </p>
                </div>
              ) : (
                <div className="text-center px-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-zinc-100 text-zinc-400 mb-4 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-zinc-800">
                    Drop your CSV here
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">
                    or <span className="text-blue-600 font-medium">browse files</span>
                  </p>
                  <p className="mt-3 text-xs text-zinc-400">
                    Comma, semicolon, or tab · UTF-8, UTF-16, Latin-1
                  </p>
                </div>
              )}
            </div>
            {parseError && <p className="mt-3 text-sm text-red-600">{parseError}</p>}
          </ContentCard>

          <ContentCard>
            <SectionLabel>Configuration</SectionLabel>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="country" className="field-label">Country</label>
                <select
                  id="country"
                  value={country}
                  onChange={(e) => onCountryChange(e.target.value as CountryCode)}
                  className="field-input"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
                <p className="field-hint">Phone validation rules for this region.</p>
              </div>
              <div>
                <label htmlFor="chunkSize" className="field-label">Chunk size</label>
                <input
                  id="chunkSize"
                  type="number"
                  min={MIN_CHUNK_SIZE}
                  step={1000}
                  value={chunkSize}
                  onChange={(e) => {
                    const n = parseInt(e.target.value, 10)
                    if (!Number.isNaN(n)) onChunkSizeChange(Math.max(MIN_CHUNK_SIZE, n))
                  }}
                  className="field-input font-mono"
                />
                <p className="field-hint">Min {MIN_CHUNK_SIZE.toLocaleString()}. Large outputs split into ZIP.</p>
              </div>
            </div>
          </ContentCard>

          <div className="flex justify-end">
            <Button size="lg" disabled={!filePreview || isParsing} loading={isParsing} onClick={onContinue}>
              Continue
            </Button>
          </div>
        </div>

        <div className="lg:col-span-2">
          <ContentCard className="h-full bg-zinc-50/50">
            <SectionLabel>What we validate</SectionLabel>
            <ul className="space-y-3">
              {CHECKS.map((check) => (
                <li key={check} className="flex gap-3 text-sm text-zinc-600">
                  <svg className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {check}
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-zinc-200">
              <p className="text-xs text-zinc-400 leading-relaxed">
                Processing runs in a background worker. Files with 100,000+ rows stay responsive with a live progress indicator.
              </p>
            </div>
          </ContentCard>
        </div>
      </div>
    </>
  )
}
