import { motion } from 'framer-motion'
import { ShieldHalf, User } from 'lucide-react'
import type { InvestigationResponse } from '@/data/aiEngine'
import { IntelligenceBriefCard } from './IntelligenceBriefCard'

export interface ChatMsg {
  id: string
  role: 'officer' | 'ai'
  text?: string
  brief?: InvestigationResponse
}

export function OfficerMessage({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex justify-end gap-2.5"
    >
      <div className="max-w-[75%] rounded-xl rounded-tr-sm bg-brass-500/15 border border-brass-500/25 px-4 py-2.5 text-sm text-ink-100">
        {text}
      </div>
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-700">
        <User className="h-4 w-4 text-ink-300" strokeWidth={1.75} />
      </div>
    </motion.div>
  )
}

export function AiMessageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brass-500/30 bg-ink-850">
        <ShieldHalf className="h-4 w-4 text-brass-400" strokeWidth={1.75} />
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

export function AiBriefMessage({ brief }: { brief: InvestigationResponse }) {
  return (
    <AiMessageShell>
      <IntelligenceBriefCard brief={brief} />
    </AiMessageShell>
  )
}

export function TypingIndicator() {
  return (
    <AiMessageShell>
      <div className="flex items-center gap-2 rounded-xl rounded-tl-sm border border-ink-800 bg-ink-900 px-4 py-3">
        <span className="font-mono text-xs text-ink-400">Analyzing SCRB records</span>
        <span className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-brass-400"
              animate={{ opacity: [0.25, 1, 0.25] }}
              transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18 }}
            />
          ))}
        </span>
      </div>
    </AiMessageShell>
  )
}
