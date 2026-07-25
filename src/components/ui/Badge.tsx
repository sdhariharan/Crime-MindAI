import { cn } from '@/lib/utils'

const styles: Record<string, string> = {
  Wanted: 'bg-alert-500/15 text-alert-400 border-alert-500/30',
  'Under Surveillance': 'bg-brass-500/15 text-brass-300 border-brass-500/30',
  'In Custody': 'bg-teal-500/15 text-teal-400 border-teal-500/30',
  'Released on Bail': 'bg-ink-600/40 text-ink-300 border-ink-500/40',
  Active: 'bg-alert-500/15 text-alert-400 border-alert-500/30',
  Closed: 'bg-ink-600/40 text-ink-300 border-ink-500/40',
  'Under Investigation': 'bg-brass-500/15 text-brass-300 border-brass-500/30',
  'Cold Case': 'bg-ink-600/40 text-ink-400 border-ink-500/40',
  Critical: 'bg-alert-500/15 text-alert-400 border-alert-500/30',
  High: 'bg-brass-500/15 text-brass-300 border-brass-500/30',
  Moderate: 'bg-teal-500/15 text-teal-400 border-teal-500/30',
  Low: 'bg-ink-600/40 text-ink-300 border-ink-500/40',
  Monitoring: 'bg-teal-500/15 text-teal-400 border-teal-500/30',
  Dismantled: 'bg-ink-600/40 text-ink-400 border-ink-500/40',
}

export function Badge({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn(
      'inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide',
      styles[children] ?? 'border-ink-600 bg-ink-700 text-ink-300',
      className,
    )}
    >
      {children}
    </span>
  )
}
