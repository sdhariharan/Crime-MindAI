import { ShieldHalf, Bell, Lock, Moon } from 'lucide-react'
import { currentOfficer } from '@/data/mockData'

export default function Settings() {
  return (
    <div className="h-full overflow-y-auto px-6 py-6 sm:px-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold tracking-wide text-ink-100">Settings</h1>
        <p className="mt-1 text-sm text-ink-400">Officer profile and system preferences</p>
      </div>

      <div className="mb-4 rounded-lg border border-ink-800 bg-ink-900 p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-brass-500/30 bg-brass-500/10">
            <ShieldHalf className="h-6 w-6 text-brass-400" strokeWidth={1.75} />
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-ink-100">{currentOfficer.name}</p>
            <p className="text-sm text-ink-400">{currentOfficer.rank} · {currentOfficer.unit}</p>
            <p className="mt-0.5 font-mono text-[11px] text-ink-500">{currentOfficer.badgeId} · {currentOfficer.station}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <SettingRow icon={Bell} title="Alert Notifications" description="Critical hotspot and wanted-suspect alerts" enabled />
        <SettingRow icon={Moon} title="Dark Interface" description="Console theme optimised for operations rooms" enabled locked />
        <SettingRow icon={Lock} title="Two-Factor Authentication" description="Required for access to suspect records" enabled />
      </div>
    </div>
  )
}

function SettingRow({
  icon: Icon, title, description, enabled, locked,
}: { icon: typeof Bell; title: string; description: string; enabled?: boolean; locked?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-ink-800 bg-ink-900 p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-md border border-ink-700 bg-ink-850 text-ink-300">
          <Icon className="h-4 w-4" strokeWidth={1.75} />
        </div>
        <div>
          <p className="text-sm font-medium text-ink-100">{title}</p>
          <p className="text-xs text-ink-400">{description}</p>
        </div>
      </div>
      <div className={`flex h-5 w-9 items-center rounded-full px-0.5 ${enabled ? 'justify-end bg-brass-500/70' : 'justify-start bg-ink-700'} ${locked ? 'opacity-60' : ''}`}>
        <div className="h-4 w-4 rounded-full bg-ink-100" />
      </div>
    </div>
  )
}
