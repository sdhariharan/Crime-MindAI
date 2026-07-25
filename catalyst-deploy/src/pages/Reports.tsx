import { FileText, Download, Clock3 } from 'lucide-react'
import { firCases } from '@/data/mockData'

const reportTemplates = [
  { id: 'RPT-01', title: 'Weekly District Crime Summary', type: 'Statistical', updated: '24 Jul 2026' },
  { id: 'RPT-02', title: 'Repeat Offender Watchlist', type: 'Suspect Profile', updated: '23 Jul 2026' },
  { id: 'RPT-03', title: 'Hotspot Risk Assessment — Bengaluru Urban', type: 'Geospatial', updated: '22 Jul 2026' },
  { id: 'RPT-04', title: 'Gang Network Intelligence Digest', type: 'Network Analysis', updated: '21 Jul 2026' },
]

export default function Reports() {
  return (
    <div className="h-full overflow-y-auto px-6 py-6 sm:px-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold tracking-wide text-ink-100">Reports</h1>
        <p className="mt-1 text-sm text-ink-400">Generate and review investigation reports</p>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {reportTemplates.map((r) => (
          <div key={r.id} className="flex items-start justify-between gap-3 rounded-lg border border-ink-800 bg-ink-900 p-4">
            <div className="flex items-start gap-2.5">
              <FileText className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brass-400" strokeWidth={1.75} />
              <div>
                <p className="text-sm font-medium text-ink-100">{r.title}</p>
                <p className="mt-0.5 text-xs text-ink-400">{r.type}</p>
                <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-ink-500">
                  <Clock3 className="h-3 w-3" /> Updated {r.updated}
                </p>
              </div>
            </div>
            <button type="button" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-ink-700 text-ink-400 transition-colors hover:border-brass-500/40 hover:text-brass-300">
              <Download className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-ink-800 bg-ink-900 p-4">
        <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-400">Source Case Log</h3>
        <div className="space-y-1.5">
          {firCases.slice(0, 6).map((f) => (
            <div key={f.id} className="flex items-center justify-between rounded-md border border-ink-800 bg-ink-850 px-3 py-2 text-xs">
              <span className="truncate text-ink-300">{f.title}</span>
              <span className="font-mono text-ink-500">{f.dateFiled}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
