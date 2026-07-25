import {
  ShieldAlert, FolderOpen, Repeat, MapPinned, UserSearch,
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'
import { StatCard } from '@/components/ui/StatCard'
import { Badge } from '@/components/ui/Badge'
import {
  analyticsSummary, crimeTrendSeries, districtCrimeShare, firCases, hotspots,
} from '@/data/mockData'

const pieColors = ['#c08a34', '#3fb8ac', '#5c6f83', '#e5484d', '#8a9aac', '#26313f']

export default function Dashboard() {
  return (
    <div className="h-full overflow-y-auto px-6 py-6 sm:px-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold tracking-wide text-ink-100">Command Dashboard</h1>
        <p className="mt-1 text-sm text-ink-400">Statewide crime intelligence overview — Karnataka SCRB</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard label="Total Crimes" value={analyticsSummary.totalCrimes.value.toLocaleString('en-IN')} trend={analyticsSummary.totalCrimes.trend} icon={ShieldAlert} accent="brass" />
        <StatCard label="Active Cases" value={analyticsSummary.activeCases.value} trend={analyticsSummary.activeCases.trend} icon={FolderOpen} accent="teal" />
        <StatCard label="Repeat Offenders" value={analyticsSummary.repeatOffenders.value} trend={analyticsSummary.repeatOffenders.trend} icon={Repeat} accent="brass" />
        <StatCard label="High Risk Areas" value={analyticsSummary.highRiskAreas.value} trend={analyticsSummary.highRiskAreas.trend} icon={MapPinned} accent="alert" />
        <StatCard label="Wanted Criminals" value={analyticsSummary.wantedCriminals.value} trend={analyticsSummary.wantedCriminals.trend} icon={UserSearch} accent="alert" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-lg border border-ink-800 bg-ink-900 p-4 lg:col-span-2">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-400">Crime Trend — Last 6 Months</h3>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={crimeTrendSeries} margin={{ left: -20, top: 5, right: 10 }}>
                <defs>
                  <linearGradient id="robbery" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c08a34" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#c08a34" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="theft" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3fb8ac" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#3fb8ac" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#1a222d" vertical={false} />
                <XAxis dataKey="month" stroke="#5c6f83" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#5c6f83" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: '#0d1218', border: '1px solid #1a222d', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: '#dde3e9' }}
                />
                <Area type="monotone" dataKey="robbery" stroke="#c08a34" fill="url(#robbery)" strokeWidth={2} />
                <Area type="monotone" dataKey="theft" stroke="#3fb8ac" fill="url(#theft)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-ink-800 bg-ink-900 p-4">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-400">Crime Share by District</h3>
          <div className="mt-1 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={districtCrimeShare} dataKey="value" nameKey="district" innerRadius={45} outerRadius={75} paddingAngle={2}>
                  {districtCrimeShare.map((_, i) => (
                    <Cell key={i} fill={pieColors[i % pieColors.length]} stroke="#0a0e13" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0d1218', border: '1px solid #1a222d', borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
            {districtCrimeShare.map((d, i) => (
              <div key={d.district} className="flex items-center gap-1.5 text-[11px] text-ink-400">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: pieColors[i % pieColors.length] }} />
                <span className="truncate">{d.district}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-ink-800 bg-ink-900 p-4">
          <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-400">Recent Case Activity</h3>
          <div className="space-y-1.5">
            {firCases.slice(0, 5).map((f) => (
              <div key={f.id} className="flex items-center justify-between gap-3 rounded-md border border-ink-800 bg-ink-850 px-3 py-2">
                <div className="min-w-0">
                  <p className="truncate text-sm text-ink-200">{f.title}</p>
                  <p className="font-mono text-[10px] text-ink-500">{f.id} · {f.district}</p>
                </div>
                <Badge>{f.status}</Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-ink-800 bg-ink-900 p-4">
          <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-400">Priority Hotspots</h3>
          <div className="space-y-1.5">
            {hotspots.filter((h) => h.riskLevel === 'Critical' || h.riskLevel === 'High').map((h) => (
              <div key={h.id} className="flex items-center justify-between gap-3 rounded-md border border-ink-800 bg-ink-850 px-3 py-2">
                <div className="min-w-0">
                  <p className="truncate text-sm text-ink-200">{h.area}</p>
                  <p className="font-mono text-[10px] text-ink-500">{h.crimeType} · {h.district}</p>
                </div>
                <Badge>{h.riskLevel}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
