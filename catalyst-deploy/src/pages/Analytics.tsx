import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { crimeTrendSeries, firCases } from '@/data/mockData'
import { Badge } from '@/components/ui/Badge'

export default function Analytics() {
  const byType = firCases.reduce<Record<string, number>>((acc, f) => {
    acc[f.type] = (acc[f.type] ?? 0) + 1
    return acc
  }, {})
  const typeData = Object.entries(byType).map(([type, count]) => ({ type, count }))

  return (
    <div className="h-full overflow-y-auto px-6 py-6 sm:px-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold tracking-wide text-ink-100">Crime Analytics</h1>
        <p className="mt-1 text-sm text-ink-400">Category breakdowns and multi-crime trend comparison</p>
      </div>

      <div className="rounded-lg border border-ink-800 bg-ink-900 p-4">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-400">Category Trend Comparison</h3>
        <div className="mt-3 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={crimeTrendSeries} margin={{ left: -20, top: 5, right: 10 }}>
              <CartesianGrid stroke="#1a222d" vertical={false} />
              <XAxis dataKey="month" stroke="#5c6f83" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#5c6f83" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: '#0d1218', border: '1px solid #1a222d', borderRadius: 8, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#8a9aac' }} />
              <Bar dataKey="robbery" fill="#c08a34" radius={[3, 3, 0, 0]} />
              <Bar dataKey="theft" fill="#3fb8ac" radius={[3, 3, 0, 0]} />
              <Bar dataKey="narcotics" fill="#e5484d" radius={[3, 3, 0, 0]} />
              <Bar dataKey="assault" fill="#5c6f83" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-ink-800 bg-ink-900 p-4">
          <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-400">Cases by Type</h3>
          <div className="mt-1 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={typeData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid stroke="#1a222d" horizontal={false} />
                <XAxis type="number" stroke="#5c6f83" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                <YAxis dataKey="type" type="category" stroke="#8a9aac" fontSize={11} tickLine={false} axisLine={false} width={110} />
                <Tooltip contentStyle={{ background: '#0d1218', border: '1px solid #1a222d', borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="count" fill="#c08a34" radius={[0, 3, 3, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-ink-800 bg-ink-900 p-4">
          <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-400">Case Registry</h3>
          <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
            {firCases.map((f) => (
              <div key={f.id} className="flex items-center justify-between gap-3 rounded-md border border-ink-800 bg-ink-850 px-3 py-2">
                <div className="min-w-0">
                  <p className="truncate text-xs text-ink-200">{f.title}</p>
                  <p className="font-mono text-[10px] text-ink-500">{f.id} · {f.type}</p>
                </div>
                <Badge>{f.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
