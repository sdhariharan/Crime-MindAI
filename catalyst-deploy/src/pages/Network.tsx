import { useState } from 'react'
import { Users, Network as NetworkIcon } from 'lucide-react'
import { gangs, suspects } from '@/data/mockData'
import { Badge } from '@/components/ui/Badge'

export default function NetworkPage() {
  const [activeGang, setActiveGang] = useState(gangs[0].id)
  const gang = gangs.find((g) => g.id === activeGang)!
  const members = suspects.filter((s) => s.gang === gang.name)

  const cx = 260
  const cy = 220
  const radius = 150

  return (
    <div className="h-full overflow-y-auto px-6 py-6 sm:px-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold tracking-wide text-ink-100">Criminal Network</h1>
        <p className="mt-1 text-sm text-ink-400">Gang affiliation graph and suspect linkage map</p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {gangs.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setActiveGang(g.id)}
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
              activeGang === g.id
                ? 'border-brass-500/50 bg-brass-500/15 text-brass-300'
                : 'border-ink-700 bg-ink-900 text-ink-400 hover:text-ink-100'
            }`}
          >
            {g.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-lg border border-ink-800 bg-ink-900 p-4 lg:col-span-2">
          <h3 className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-400">
            <NetworkIcon className="h-3.5 w-3.5" /> {gang.name}
          </h3>
          <svg viewBox="0 0 520 440" className="h-[420px] w-full">
            {members.map((m, i) => {
              const angle = (i / Math.max(members.length, 1)) * Math.PI * 2 - Math.PI / 2
              const x = cx + radius * Math.cos(angle)
              const y = cy + radius * Math.sin(angle)
              return (
                <line key={`line-${m.id}`} x1={cx} y1={cy} x2={x} y2={y} stroke="#26313f" strokeWidth={1.5} />
              )
            })}
            {/* central node */}
            <circle cx={cx} cy={cy} r={34} fill="#121821" stroke="#c08a34" strokeWidth={2} />
            <text x={cx} y={cy - 4} textAnchor="middle" fill="#e6bd76" fontSize="11" fontFamily="JetBrains Mono, monospace">{gang.members}</text>
            <text x={cx} y={cy + 12} textAnchor="middle" fill="#8a9aac" fontSize="8" fontFamily="JetBrains Mono, monospace">MEMBERS</text>

            {members.map((m, i) => {
              const angle = (i / Math.max(members.length, 1)) * Math.PI * 2 - Math.PI / 2
              const x = cx + radius * Math.cos(angle)
              const y = cy + radius * Math.sin(angle)
              const r = 12 + m.riskScore / 10
              const color = m.riskScore >= 80 ? '#e5484d' : m.riskScore >= 60 ? '#c08a34' : '#3fb8ac'
              return (
                <g key={m.id}>
                  <circle cx={x} cy={y} r={r} fill="#0d1218" stroke={color} strokeWidth={2} />
                  <text x={x} y={y + 3} textAnchor="middle" fill={color} fontSize="9" fontFamily="JetBrains Mono, monospace">{m.riskScore}</text>
                  <text x={x} y={y + r + 14} textAnchor="middle" fill="#b7c2cf" fontSize="10">{m.name.split(' ')[0]}</text>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="rounded-lg border border-ink-800 bg-ink-900 p-4">
          <h3 className="mb-3 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-400">
            <Users className="h-3.5 w-3.5" /> Gang Profile
          </h3>
          <div className="space-y-3 text-sm">
            <Row label="District" value={gang.district} />
            <Row label="Members" value={String(gang.members)} />
            <Row label="Primary Activity" value={gang.primaryActivity} />
            <div className="flex items-center justify-between">
              <span className="text-ink-400">Status</span>
              <Badge>{gang.status}</Badge>
            </div>
          </div>

          <h4 className="mb-2 mt-5 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-500">Tracked Members</h4>
          <div className="space-y-1.5">
            {members.map((m) => (
              <div key={m.id} className="flex items-center justify-between rounded-md border border-ink-800 bg-ink-850 px-3 py-2">
                <span className="truncate text-xs text-ink-200">{m.name}</span>
                <Badge>{m.status}</Badge>
              </div>
            ))}
            {members.length === 0 && (
              <p className="text-xs text-ink-500">No individually tracked members on file for this group.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-ink-400">{label}</span>
      <span className="text-right text-ink-200">{value}</span>
    </div>
  )
}
