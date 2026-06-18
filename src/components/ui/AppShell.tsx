import type { ReactNode } from 'react'
import type { FilePreview } from '../../types'

const STEPS = [
  { id: 0, label: 'Upload', desc: 'Import CSV file' },
  { id: 1, label: 'Mapping', desc: 'Assign columns' },
  { id: 2, label: 'Results', desc: 'Review & export' },
] as const

interface SidebarProps {
  currentStep: number
  filePreview: FilePreview | null
}

export function Sidebar({ currentStep, filePreview }: SidebarProps) {
  return (
    <aside className="hidden lg:flex flex-col w-[260px] shrink-0 bg-[#0c0c0e] text-white min-h-screen border-r border-[#27272a]">
      <div className="px-5 pt-6 pb-5 border-b border-[#27272a]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <rect x="1" y="1" width="6" height="6" rx="1" fill="#0c0c0e" />
              <rect x="9" y="1" width="6" height="6" rx="1" fill="#0c0c0e" opacity="0.5" />
              <rect x="1" y="9" width="6" height="6" rx="1" fill="#0c0c0e" opacity="0.5" />
              <rect x="9" y="9" width="6" height="6" rx="1" fill="#0c0c0e" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold leading-none tracking-tight">CSV Validator</p>
            <p className="text-[11px] text-zinc-500 mt-1">Enterprise data quality</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5" aria-label="Workflow">
        <p className="px-3 mb-3 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
          Workflow
        </p>
        <ol className="space-y-1">
          {STEPS.map((step) => {
            const isComplete = step.id < currentStep
            const isCurrent = step.id === currentStep

            return (
              <li key={step.id}>
                <div
                  className={`flex items-start gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isCurrent
                      ? 'bg-white/10'
                      : isComplete
                        ? 'opacity-80'
                        : 'opacity-40'
                  }`}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                      isComplete
                        ? 'bg-emerald-500 text-white'
                        : isCurrent
                          ? 'bg-blue-600 text-white'
                          : 'bg-zinc-800 text-zinc-500 ring-1 ring-zinc-700'
                    }`}
                  >
                    {isComplete ? (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      step.id + 1
                    )}
                  </span>
                  <div>
                    <p className={`text-sm font-medium ${isCurrent ? 'text-white' : 'text-zinc-300'}`}>
                      {step.label}
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </nav>

      {filePreview && (
        <div className="px-4 py-4 mx-3 mb-4 rounded-lg bg-zinc-900 border border-zinc-800">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500 mb-2">
            Current file
          </p>
          <p className="text-xs font-mono text-zinc-200 truncate" title={filePreview.fileName}>
            {filePreview.fileName}
          </p>
          <p className="text-[11px] text-zinc-500 mt-1.5">
            {filePreview.totalRows.toLocaleString()} rows
          </p>
        </div>
      )}

      <div className="px-5 py-4 border-t border-[#27272a] text-[11px] text-zinc-600">
        Client-side · No data uploaded
      </div>
    </aside>
  )
}

interface MobileStepBarProps {
  currentStep: number
}

export function MobileStepBar({ currentStep }: MobileStepBarProps) {
  return (
    <div className="lg:hidden flex items-center gap-1 px-4 py-3 bg-white border-b border-zinc-200">
      {STEPS.map((step, i) => (
        <div key={step.id} className="flex items-center flex-1 min-w-0">
          <div
            className={`h-1 flex-1 rounded-full ${
              i <= currentStep ? 'bg-blue-600' : 'bg-zinc-200'
            }`}
          />
        </div>
      ))}
    </div>
  )
}

interface AppShellProps {
  currentStep: number
  filePreview: FilePreview | null
  children: ReactNode
}

export function AppShell({ currentStep, filePreview, children }: AppShellProps) {
  return (
    <div className="min-h-screen flex">
      <Sidebar currentStep={currentStep} filePreview={filePreview} />
      <div className="flex-1 flex flex-col min-w-0">
        <MobileStepBar currentStep={currentStep} />
        <div className="flex-1 canvas-grid">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 lg:py-10 w-full">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  actions?: ReactNode
}

export function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return (
    <header className="mb-8">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">
              {eyebrow}
            </p>
          )}
          <h1 className="text-2xl sm:text-[28px] font-semibold text-zinc-900 tracking-tight leading-tight">
            {title}
          </h1>
          {description && (
            <p className="mt-2 text-[15px] text-zinc-500 max-w-xl leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {actions}
      </div>
    </header>
  )
}

export function ContentCard({
  children,
  className = '',
  noPadding = false,
}: {
  children: ReactNode
  className?: string
  noPadding?: boolean
}) {
  return (
    <div className={`content-surface ${noPadding ? '' : 'p-6'} ${className}`}>
      {children}
    </div>
  )
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-4">
      {children}
    </h2>
  )
}
