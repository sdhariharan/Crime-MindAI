import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, MessagesSquare, BarChart3, MapPinned, Share2,
  FileText, BookmarkCheck, Settings, ShieldHalf, LogOut, Radio,
} from 'lucide-react'
import { currentOfficer } from '@/data/mockData'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/', label: 'AI Investigation', icon: MessagesSquare, end: true },
  { to: '/analytics', label: 'Crime Analytics', icon: BarChart3 },
  { to: '/hotspots', label: 'Hotspots', icon: MapPinned },
  { to: '/network', label: 'Criminal Network', icon: Share2 },
  { to: '/reports', label: 'Reports', icon: FileText },
  { to: '/saved', label: 'Saved Investigations', icon: BookmarkCheck },
]

export function Sidebar() {
  return (
    <aside className="flex h-full w-[248px] shrink-0 flex-col border-r border-ink-800 bg-ink-900">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-md border border-brass-500/40 bg-brass-500/10">
          <ShieldHalf className="h-5 w-5 text-brass-400" strokeWidth={2} />
        </div>
        <div className="leading-tight">
          <p className="font-display text-lg font-semibold tracking-wide text-ink-100">CrimeMind AI</p>
          <p className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.15em] text-teal-400">
            <Radio className="h-2.5 w-2.5" /> SCRB Live Feed
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 px-3 py-2">
        <p className="px-2.5 pb-1.5 pt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-400">Operations</p>
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => cn(
              'group flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors',
              isActive
                ? 'bg-brass-500/10 text-brass-300 shadow-[inset_2px_0_0_0_theme(colors.brass.500)]'
                : 'text-ink-300 hover:bg-ink-800 hover:text-ink-100',
            )}
          >
            <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span className="truncate">{label}</span>
          </NavLink>
        ))}

        <p className="px-2.5 pb-1.5 pt-4 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-400">System</p>
        <NavLink
          to="/settings"
          className={({ isActive }) => cn(
            'group flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors',
            isActive ? 'bg-brass-500/10 text-brass-300' : 'text-ink-300 hover:bg-ink-800 hover:text-ink-100',
          )}
        >
          <Settings className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          Settings
        </NavLink>
      </nav>

      <div className="border-t border-ink-800 p-3">
        <div className="flex items-center gap-2.5 rounded-md px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-700 font-display text-sm font-semibold text-ink-100">
            KR
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-medium text-ink-100">{currentOfficer.name}</p>
            <p className="truncate font-mono text-[10px] text-ink-400">{currentOfficer.badgeId}</p>
          </div>
          <button
            type="button"
            aria-label="Log out"
            className="flex h-7 w-7 items-center justify-center rounded-md text-ink-400 transition-colors hover:bg-ink-800 hover:text-alert-400"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </aside>
  )
}
