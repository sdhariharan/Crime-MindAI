import { MapPin, TrendingUp, TrendingDown, Clock } from 'lucide-react'
import { hotspots } from '@/data/mockData'
import { Badge } from '@/components/ui/Badge'

const riskOrder = { Critical: 0, High: 1, Moderate: 2, Low: 3 }

export default function Hotspots() {
  const sorted = [...hotspots].sort((a, b) => riskOrder[a.riskLevel] - riskOrder[b.riskLevel])

  return (
    <div className="h-full overflow-y-auto px-6 py-6 sm:px-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold tracking-wide text-ink-100">Crime Hotspots</h1>
        <p className="mt-1 text-sm text-ink-400">Geographic risk ranking across monitored districts, last 30 days</p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {sorted.map((h) => (
          <div key={h.id} className="rounded-lg border border-ink-800 bg-ink-900 p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" strokeWidth={1.75} />
                <div>
                  <p className="font-display text-base font-semibold text-ink-100">{h.area}</p>
                  <p className="text-xs text-ink-400">{h.district}</p>
                </div>
              </div>
              <Badge>{h.riskLevel}</Badge>
            </div>

            <p className="mt-3 text-sm text-ink-300">{h.crimeType}</p>

            <div className="mt-3 flex items-center justify-between border-t border-ink-800 pt-3">
              <div className="flex items-center gap-1.5 text-xs text-ink-400">
                <Clock className="h-3.5 w-3.5" />
                {h.peakTime}
              </div>
              <div className={`flex items-center gap-1 font-mono text-xs ${h.trend >= 0 ? 'text-alert-400' : 'text-teal-400'}`}>
                {h.trend >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                {h.trend >= 0 ? '+' : ''}{h.trend}%
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <span className="text-[11px] text-ink-500">Incidents (30d)</span>
              <span className="font-mono text-sm font-semibold text-ink-100">{h.incidents30d}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
