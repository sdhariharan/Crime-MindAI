import { motion } from 'framer-motion'
import { ShieldHalf, Fingerprint, Radar } from 'lucide-react'
import { currentOfficer } from '@/data/mockData'
import { suggestedQuestions } from '@/data/aiEngine'

export function EmptyState({ onAsk }: { onAsk: (q: string) => void }) {
  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col items-center justify-center px-6 py-10 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-brass-500/25 bg-gradient-to-b from-ink-850 to-ink-900"
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <div
            className="absolute left-0 right-0 h-10 bg-gradient-to-b from-teal-400/20 to-transparent"
            style={{ animation: 'scan 3.2s ease-in-out infinite' }}
          />
        </div>
        <ShieldHalf className="h-11 w-11 text-brass-400" strokeWidth={1.5} />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="font-display text-2xl font-semibold tracking-wide text-ink-100"
      >
        Welcome, {currentOfficer.name.split(' ')[0]} {currentOfficer.name.split(' ')[1]}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.4 }}
        className="mt-2 max-w-md text-sm leading-relaxed text-ink-400"
      >
        You can ask CrimeMind AI anything about Karnataka Crime Records — suspects, hotspots,
        FIRs, criminal networks, and investigation insights.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.28, duration: 0.4 }}
        className="mt-5 flex items-center gap-4 font-mono text-[11px] text-ink-500"
      >
        <span className="flex items-center gap-1.5"><Fingerprint className="h-3.5 w-3.5" /> {currentOfficer.badgeId}</span>
        <span className="h-3 w-px bg-ink-700" />
        <span className="flex items-center gap-1.5"><Radar className="h-3.5 w-3.5" /> {currentOfficer.unit}</span>
      </motion.div>

      <div className="mt-9 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
        {suggestedQuestions.map((q, i) => (
          <motion.button
            key={q}
            type="button"
            onClick={() => onAsk(q)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 + i * 0.04, duration: 0.35 }}
            className="group rounded-lg border border-ink-800 bg-ink-900 px-4 py-3 text-left text-sm text-ink-300 transition-colors hover:border-brass-500/40 hover:bg-ink-850 hover:text-ink-100"
          >
            {q}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
