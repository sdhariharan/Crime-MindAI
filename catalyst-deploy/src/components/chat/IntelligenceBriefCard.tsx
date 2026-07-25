import { motion } from 'framer-motion'
import {
  FileSearch, ListChecks, TrendingUp, TrendingDown, Minus, Users,
  FolderOpen, Compass, Database, ShieldAlert,
} from 'lucide-react'
import type { InvestigationResponse } from '@/data/aiEngine'
import { ConfidenceGauge } from '@/components/ui/ConfidenceGauge'
import { Badge } from '@/components/ui/Badge'

export function IntelligenceBriefCard({ brief }: { brief: InvestigationResponse }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full overflow-hidden rounded-xl border border-ink-800 bg-ink-900"
    >
      {/* Classification header */}
      <div className="flex items-center justify-between border-b border-ink-800 bg-ink-850 px-4 py-2">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-brass-400">
          <ShieldAlert className="h-3 w-3" />
          SCRB Internal — Intelligence Brief
        </div>
        <span className="font-mono text-[10px] text-ink-500">Auto-generated</span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <FileSearch className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brass-400" strokeWidth={1.75} />
            <h3 className="font-display text-lg font-semibold leading-snug tracking-wide text-ink-100">{brief.title}</h3>
          </div>
          <div className="flex shrink-0 flex-col items-center gap-1">
            <ConfidenceGauge value={brief.confidence} />
            <span className="font-mono text-[9px] uppercase tracking-wider text-ink-500">Confidence</span>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink-300">{brief.summary}</p>

        {/* Key findings */}
        <div className="mt-4">
          <SectionLabel icon={ListChecks} text="Key Findings" />
          <ul className="mt-2 space-y-1.5">
            {brief.keyFindings.map((f, i) => (
              <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink-300">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass-400" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Stats */}
        {brief.stats.length > 0 && (
          <div className="mt-4">
            <SectionLabel icon={TrendingUp} text="Crime Statistics" />
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {brief.stats.map((st) => (
                <div key={st.label} className="rounded-md border border-ink-800 bg-ink-850 px-3 py-2">
                  <p className="font-mono text-base font-semibold text-ink-100">{st.value}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink-400">
                    {st.trend === 'up' && <TrendingUp className="h-3 w-3 text-teal-400" />}
                    {st.trend === 'down' && <TrendingDown className="h-3 w-3 text-alert-400" />}
                    {st.trend === 'flat' && <Minus className="h-3 w-3 text-ink-500" />}
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Suspects */}
        {brief.suspectRefs.length > 0 && (
          <div className="mt-4">
            <SectionLabel icon={Users} text="Suspect Details" />
            <div className="mt-2 space-y-1.5">
              {brief.suspectRefs.map((sp) => (
                <div key={sp.id} className="flex items-center justify-between gap-3 rounded-md border border-ink-800 bg-ink-850 px-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink-100">{sp.name}</p>
                    <p className="font-mono text-[10px] text-ink-500">{sp.id}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="font-mono text-[11px] text-ink-400">Risk {sp.riskScore}</span>
                    <Badge>{sp.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related cases */}
        {brief.caseRefs.length > 0 && (
          <div className="mt-4">
            <SectionLabel icon={FolderOpen} text="Related Cases" />
            <div className="mt-2 space-y-1.5">
              {brief.caseRefs.map((cs) => (
                <div key={cs.id} className="flex items-center justify-between gap-3 rounded-md border border-ink-800 bg-ink-850 px-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm text-ink-200">{cs.title}</p>
                    <p className="font-mono text-[10px] text-ink-500">{cs.id}</p>
                  </div>
                  <Badge>{cs.status}</Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendation */}
        <div className="mt-4 rounded-md border border-teal-500/25 bg-teal-500/5 p-3">
          <SectionLabel icon={Compass} text="Recommended Next Action" tone="teal" />
          <p className="mt-1.5 text-sm leading-relaxed text-ink-200">{brief.recommendation}</p>
        </div>

        {/* Sources */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-ink-500">
            <Database className="h-3 w-3" /> Sources:
          </span>
          {brief.sources.map((src) => (
            <span key={src} className="rounded border border-ink-700 bg-ink-850 px-1.5 py-0.5 font-mono text-[10px] text-ink-400">
              {src}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function SectionLabel({ icon: Icon, text, tone = 'brass' }: { icon: typeof ListChecks; text: string; tone?: 'brass' | 'teal' }) {
  return (
    <div className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] ${tone === 'teal' ? 'text-teal-400' : 'text-ink-400'}`}>
      <Icon className="h-3 w-3" />
      {text}
    </div>
  )
}
