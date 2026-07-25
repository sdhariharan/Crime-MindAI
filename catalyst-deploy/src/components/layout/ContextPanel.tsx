import { BookmarkCheck, History, Pin } from 'lucide-react'
import { savedInvestigations, recentSearches } from '@/data/mockData'

export function ContextPanel({ onPick }: { onPick?: (q: string) => void }) {
  return (
    <aside className="hidden h-full w-[280px] shrink-0 flex-col gap-5 overflow-y-auto border-l border-ink-800 bg-ink-900 p-4 xl:flex">
      <section>
        <h3 className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-400">
          <Pin className="h-3 w-3" /> Pinned Investigations
        </h3>
        <ul className="space-y-1.5">
          {savedInvestigations.map((inv) => (
            <li key={inv.id}>
              <button
                type="button"
                className="w-full rounded-md border border-ink-800 bg-ink-850 px-3 py-2.5 text-left transition-colors hover:border-brass-500/40 hover:bg-ink-800"
              >
                <p className="line-clamp-2 text-xs font-medium text-ink-200">{inv.title}</p>
                <p className="mt-1 font-mono text-[10px] text-ink-500">{inv.id} · {inv.pinnedAt}</p>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-400">
          <History className="h-3 w-3" /> Recent Searches
        </h3>
        <ul className="space-y-1">
          {recentSearches.map((q, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => onPick?.(q)}
                className="w-full truncate rounded-md px-2.5 py-1.5 text-left text-xs text-ink-400 transition-colors hover:bg-ink-800 hover:text-ink-100"
              >
                {q}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-auto rounded-md border border-brass-500/25 bg-brass-500/5 p-3">
        <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-brass-400">
          <BookmarkCheck className="h-3 w-3" /> Session Note
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-300">
          All AI-generated briefs are advisory. Verify findings against primary FIR records before acting.
        </p>
      </section>
    </aside>
  )
}
