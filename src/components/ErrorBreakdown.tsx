interface ErrorBreakdownProps {
  phone: number
  date: number
  integrity: number
}

export function ErrorBreakdown({ phone, date, integrity }: ErrorBreakdownProps) {
  const total = phone + date + integrity
  if (total === 0) return null

  const items = [
    { label: 'Phone', count: phone, pct: (phone / total) * 100, bar: 'bg-red-500', text: 'text-red-700', bg: 'bg-red-50' },
    { label: 'Date', count: date, pct: (date / total) * 100, bar: 'bg-amber-500', text: 'text-amber-800', bg: 'bg-amber-50' },
    { label: 'Integrity', count: integrity, pct: (integrity / total) * 100, bar: 'bg-violet-500', text: 'text-violet-800', bg: 'bg-violet-50' },
  ]

  return (
    <div className="content-surface p-6">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-5">
        Error distribution
      </h3>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-medium text-zinc-700">{item.label}</span>
              <span className={`font-semibold tabular-nums ${item.text}`}>{item.count}</span>
            </div>
            <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${item.bar} transition-all duration-500`}
                style={{ width: `${item.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
