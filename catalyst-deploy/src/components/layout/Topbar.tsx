import { useEffect, useState } from 'react'
import { Search, Bell, Circle } from 'lucide-react'
import { firCases, hotspots } from '@/data/mockData'

const tickerItems = [
  ...firCases.slice(0, 6).map((f) => `${f.id} · ${f.type.toUpperCase()} · ${f.district}`),
  ...hotspots.filter((h) => h.riskLevel === 'Critical').map((h) => `ALERT · ${h.area} FLAGGED CRITICAL RISK`),
]

function useClock() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

export function Topbar() {
  const now = useClock()

  return (
    <div className="sticky top-0 z-20 border-b border-ink-800 bg-ink-900/90 backdrop-blur">
      <div className="flex h-14 items-center gap-4 px-5">
        <div className="flex flex-1 items-center gap-2 rounded-md border border-ink-700 bg-ink-850 px-3 py-1.5 max-w-md">
          <Search className="h-3.5 w-3.5 text-ink-400" />
          <input
            type="text"
            placeholder="Search FIR, suspect, station..."
            className="w-full bg-transparent text-sm text-ink-100 placeholder:text-ink-400 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-1 font-mono text-[11px] text-teal-400">
          <Circle className="h-2 w-2 fill-current" />
          SYSTEM ONLINE
        </div>

        <button type="button" aria-label="Notifications" className="relative flex h-8 w-8 items-center justify-center rounded-md text-ink-300 hover:bg-ink-800 hover:text-ink-100">
          <Bell className="h-4 w-4" strokeWidth={1.75} />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-alert-500" />
        </button>

        <div className="hidden font-mono text-xs text-ink-400 md:block">
          {now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
          <span className="mx-1.5 text-ink-600">|</span>
          {now.toLocaleTimeString('en-IN', { hour12: false })} IST
        </div>
      </div>

      <div className="flex h-7 items-center overflow-hidden border-t border-ink-800 bg-ink-950">
        <span className="z-10 flex h-full shrink-0 items-center bg-alert-500/15 px-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-alert-400">
          Live Feed
        </span>
        <div className="flex whitespace-nowrap">
          <div className="flex animate-ticker items-center gap-8 pl-6 font-mono text-[11px] text-ink-400">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span key={i} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-ink-500" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
