interface PassRateRingProps {
  valid: number
  total: number
}

export function PassRateRing({ valid, total }: PassRateRingProps) {
  const rate = total > 0 ? valid / total : 0
  const pct = Math.round(rate * 100)
  const circumference = 2 * Math.PI * 42
  const offset = circumference * (1 - rate)

  return (
    <div className="flex items-center gap-6">
      <div className="relative w-[100px] h-[100px] shrink-0">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" fill="none" stroke="#f4f4f5" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke={pct === 100 ? '#059669' : pct >= 80 ? '#2563eb' : '#d97706'}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-semibold text-zinc-900 tabular-nums">{pct}%</span>
          <span className="text-[10px] text-zinc-400 uppercase tracking-wide">pass rate</span>
        </div>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-zinc-500">Valid</span>
          <span className="font-semibold text-zinc-900 tabular-nums ml-auto">
            {valid.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-zinc-300" />
          <span className="text-zinc-500">Invalid</span>
          <span className="font-semibold text-zinc-900 tabular-nums ml-auto">
            {(total - valid).toLocaleString()}
          </span>
        </div>
        <div className="flex items-center gap-2 pt-1 border-t border-zinc-100">
          <span className="text-zinc-500">Total</span>
          <span className="font-semibold text-zinc-900 tabular-nums ml-auto">
            {total.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  )
}
