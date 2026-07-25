import { useEffect, useRef, useState } from 'react'
import { ShieldHalf } from 'lucide-react'
import { ContextPanel } from '@/components/layout/ContextPanel'
import { EmptyState } from '@/components/chat/EmptyState'
import { ChatInput } from '@/components/chat/ChatInput'
import { OfficerMessage, AiBriefMessage, TypingIndicator, type ChatMsg } from '@/components/chat/ChatMessage'
import { getInvestigationResponse } from '@/data/aiEngine'

let idCounter = 0
function nextId() {
  idCounter += 1
  return `msg-${idCounter}`
}

export default function Investigation() {
  const [messages, setMessages] = useState<ChatMsg[]>([])
  const [thinking, setThinking] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, thinking])

  function handleSend(text: string) {
    const officerMsg: ChatMsg = { id: nextId(), role: 'officer', text }
    setMessages((prev) => [...prev, officerMsg])
    setThinking(true)
    const delay = 900 + Math.random() * 700
    window.setTimeout(() => {
      const brief = getInvestigationResponse(text)
      setMessages((prev) => [...prev, { id: nextId(), role: 'ai', brief }])
      setThinking(false)
    }, delay)
  }

  const hasMessages = messages.length > 0

  return (
    <div className="flex h-full">
      <div className="flex min-w-0 flex-1 flex-col">
        {!hasMessages ? (
          <>
            <div className="border-b border-ink-800 px-6 pt-6 pb-4 sm:px-8">
              <h1 className="font-display text-3xl font-semibold tracking-wide text-ink-100">CrimeMind AI</h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-400">
                <ShieldHalf className="h-3.5 w-3.5 text-brass-400" />
                Police Investigation Assistant — ask about crimes, suspects, hotspots, FIRs and criminal networks.
              </p>
            </div>
            <div className="flex-1 overflow-y-auto">
              <EmptyState onAsk={handleSend} />
            </div>
          </>
        ) : (
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
            <div className="mx-auto flex max-w-3xl flex-col gap-5">
              {messages.map((m) => (
                m.role === 'officer'
                  ? <OfficerMessage key={m.id} text={m.text ?? ''} />
                  : <AiBriefMessage key={m.id} brief={m.brief!} />
              ))}
              {thinking && <TypingIndicator />}
            </div>
          </div>
        )}
        <ChatInput onSend={handleSend} disabled={thinking} />
      </div>
      <ContextPanel onPick={handleSend} />
    </div>
  )
}
