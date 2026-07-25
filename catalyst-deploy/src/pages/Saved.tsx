import { BookmarkCheck, ArrowUpRight } from 'lucide-react'
import { savedInvestigations } from '@/data/mockData'

export default function Saved() {
  return (
    <div className="h-full overflow-y-auto px-6 py-6 sm:px-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold tracking-wide text-ink-100">Saved Investigations</h1>
        <p className="mt-1 text-sm text-ink-400">Pinned briefs and investigation threads for quick recall</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {savedInvestigations.map((inv) => (
          <div key={inv.id} className="flex items-start justify-between gap-3 rounded-lg border border-ink-800 bg-ink-900 p-4 transition-colors hover:border-brass-500/30">
            <div className="flex items-start gap-2.5">
              <BookmarkCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brass-400" strokeWidth={1.75} />
              <div>
                <p className="text-sm font-medium text-ink-100">{inv.title}</p>
                <p className="mt-1 font-mono text-[10px] text-ink-500">{inv.id} · Pinned {inv.pinnedAt}</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-500" />
          </div>
        ))}
      </div>
    </div>
  )
}
