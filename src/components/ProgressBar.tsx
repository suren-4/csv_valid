interface ProgressBarProps {
  current: number
  total: number
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percent = total > 0 ? Math.min(100, (current / total) * 100) : 0

  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-zinc-500 tabular-nums">
          {current.toLocaleString()} / {total.toLocaleString()} rows
        </span>
        <span className="font-semibold text-zinc-900 tabular-nums">{Math.round(percent)}%</span>
      </div>
      <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
