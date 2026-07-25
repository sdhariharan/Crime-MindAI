import { useState, type KeyboardEvent } from 'react'
import { SendHorizontal, Paperclip } from 'lucide-react'
import { quickExamples } from '@/data/aiEngine'

export function ChatInput({ onSend, disabled }: { onSend: (text: string) => void; disabled?: boolean }) {
  const [value, setValue] = useState('')

  function submit() {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <div className="border-t border-ink-800 bg-ink-950 px-4 pb-4 pt-3 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {quickExamples.map((ex) => (
            <button
              key={ex}
              type="button"
              disabled={disabled}
              onClick={() => onSend(ex)}
              className="rounded-full border border-ink-700 bg-ink-900 px-3 py-1 text-[11px] text-ink-400 transition-colors hover:border-brass-500/40 hover:text-ink-100 disabled:opacity-40"
            >
              {ex}
            </button>
          ))}
        </div>

        <div className="flex items-end gap-2 rounded-2xl border border-ink-700 bg-ink-900 px-3 py-2.5 focus-within:border-brass-500/50">
          <button type="button" aria-label="Attach evidence file" className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-ink-500 hover:text-ink-200">
            <Paperclip className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder="Ask about any investigation..."
            className="max-h-32 flex-1 resize-none bg-transparent py-1 text-sm text-ink-100 placeholder:text-ink-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={submit}
            disabled={disabled || !value.trim()}
            aria-label="Send message"
            className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brass-500 text-ink-950 transition-opacity hover:opacity-90 disabled:opacity-30"
          >
            <SendHorizontal className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
        <p className="mt-2 text-center font-mono text-[10px] text-ink-600">
          CrimeMind AI can make mistakes. Verify against primary FIR records before action.
        </p>
      </div>
    </div>
  )
}
