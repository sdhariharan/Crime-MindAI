import type { LucideIcon } from 'lucide-react'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StatCard({
  label, value, trend, icon: Icon, accent = 'brass',
}: {
  label: string
  value: string | number
  trend?: number
  icon: LucideIcon
  accent?: 'brass' | 'teal' | 'alert'
}) {
  const accentMap = {
    brass: 'text-brass-400 bg-brass-500/10 border-brass-500/25',
    teal: 'text-teal-400 bg-teal-500/10 border-teal-500/25',
    alert: 'text-alert-400 bg-alert-500/10 border-alert-500/25',
  }
  const isUp = (trend ?? 0) >= 0

  return (
    <div className="rounded-lg border border-ink-800 bg-ink-900 p-4">
      <div className="flex items-start justify-between">
        <div className={cn('flex h-9 w-9 items-center justify-center rounded-md border', accentMap[accent])}>
          <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
        </div>
        {trend !== undefined && (
          <span className={cn(
            'flex items-center gap-0.5 font-mono text-[11px]',
            isUp ? 'text-teal-400' : 'text-alert-400',
          )}
          >
            {isUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-2xl font-semibold tracking-wide text-ink-100">{value}</p>
      <p className="mt-0.5 text-xs text-ink-400">{label}</p>
    </div>
  )
}
