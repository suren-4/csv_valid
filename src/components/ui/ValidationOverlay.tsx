import { ProgressBar } from '../ProgressBar'

interface ValidationOverlayProps {
  current: number
  total: number
}

export function ValidationOverlay({ current, total }: ValidationOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/60 backdrop-blur-[2px]">
      <div className="content-surface w-full max-w-md mx-4 p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 border-2 border-zinc-200 border-t-blue-600 rounded-full animate-spin" />
          <div>
            <h3 className="text-base font-semibold text-zinc-900">Validating</h3>
            <p className="text-xs text-zinc-500">Running in background worker</p>
          </div>
        </div>
        <ProgressBar current={current} total={total} />
      </div>
    </div>
  )
}
